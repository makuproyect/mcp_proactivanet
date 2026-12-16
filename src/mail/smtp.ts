/**
 * Cliente SMTP mínimo (sin dependencias nuevas: solo node:net/node:tls), para enviar un correo de
 * texto plano a través de un relay interno. Pensado para relays sin usuario/contraseña (solo por
 * IP de origen) con STARTTLS opcional, como el que usa el panel de administración (ver
 * src/admin/admin.ts) para enviar la configuración de conexión de una instancia.
 *
 * No valida aquí que from/to/subject no contengan credenciales: eso es cosa de quien llama. Sí
 * rechaza cualquier salto de línea en from/to/subject (inyección de comandos SMTP o de cabeceras).
 */

import { randomUUID } from "node:crypto";
import { Socket } from "node:net";
import { connect as tlsConnect, type TLSSocket } from "node:tls";

export interface SmtpRelayConfig {
  readonly host: string;
  readonly port: number;
  /** Por defecto true: exige STARTTLS tras EHLO y falla si el relay no lo anuncia. */
  readonly starttls?: boolean;
  /** Por defecto false (NO verifica el certificado): pensado para relays internos con CA propia. */
  readonly rejectUnauthorized?: boolean;
  readonly timeoutMs?: number;
}

export interface MailMessage {
  readonly from: string;
  readonly to: readonly string[];
  readonly subject: string;
  /** Texto plano. Si se da `html`, va como parte alternativa (multipart/alternative). */
  readonly text: string;
  readonly html?: string;
}

export class SmtpError extends Error {}

const CRLF = "\r\n";
const HEADER_INJECTION_PATTERN = /[\r\n]/;

class LineReader {
  private buffer = "";
  private readonly pendingLines: string[] = [];
  private readonly waiters: { resolve: (line: string) => void; reject: (err: Error) => void }[] = [];
  private closedError: Error | null = null;

  feed(chunk: Buffer): void {
    this.buffer += chunk.toString("latin1");
    let idx: number;
    while ((idx = this.buffer.indexOf("\n")) !== -1) {
      const raw = this.buffer.slice(0, idx);
      this.buffer = this.buffer.slice(idx + 1);
      const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;
      const waiter = this.waiters.shift();
      if (waiter) waiter.resolve(line);
      else this.pendingLines.push(line);
    }
  }

  close(err: Error): void {
    if (this.closedError) return;
    this.closedError = err;
    for (const waiter of this.waiters.splice(0)) waiter.reject(err);
  }

  nextLine(): Promise<string> {
    const pending = this.pendingLines.shift();
    if (pending !== undefined) return Promise.resolve(pending);
    if (this.closedError) return Promise.reject(this.closedError);
    return new Promise((resolve, reject) => this.waiters.push({ resolve, reject }));
  }
}

interface SmtpResponse {
  code: number;
  lines: string[];
}

async function readResponse(reader: LineReader): Promise<SmtpResponse> {
  const lines: string[] = [];
  let code = 0;
  for (;;) {
    const line = await reader.nextLine();
    const m = /^(\d{3})([ -])(.*)$/.exec(line);
    if (!m) throw new SmtpError(`Respuesta SMTP inesperada: "${line}".`);
    code = Number(m[1] ?? "0");
    lines.push(m[3] ?? "");
    if ((m[2] ?? "-") === " ") break;
  }
  return { code, lines };
}

function expectCode(resp: SmtpResponse, allowed: readonly number[], step: string): void {
  if (!allowed.includes(resp.code)) {
    throw new SmtpError(`El relay SMTP rechazó ${step}: ${resp.code} ${resp.lines.join(" ")}`.trim());
  }
}

function encodeHeaderText(value: string): string {
  // eslint-disable-next-line no-control-regex
  if (/^[\x20-\x7e]*$/.test(value)) return value;
  return `=?UTF-8?B?${Buffer.from(value, "utf8").toString("base64")}?=`;
}

// Desdoblado de puntos (RFC 5321 4.5.2): una línea que empieza por "." se duplica, si no el
// servidor la interpretaría como el fin del cuerpo (la línea "." sola).
function dotStuff(body: string): string {
  return body
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => (line.startsWith(".") ? `.${line}` : line))
    .join(CRLF);
}

function buildMessageSource(message: MailMessage): string {
  const commonHeaders =
    `From: ${message.from}${CRLF}` +
    `To: ${message.to.join(", ")}${CRLF}` +
    `Subject: ${encodeHeaderText(message.subject)}${CRLF}` +
    `MIME-Version: 1.0${CRLF}`;

  if (!message.html) {
    const headers = `${commonHeaders}Content-Type: text/plain; charset=utf-8${CRLF}Content-Transfer-Encoding: 8bit${CRLF}${CRLF}`;
    return `${headers}${dotStuff(message.text)}${CRLF}.${CRLF}`;
  }

  // multipart/alternative: el texto plano va primero (RFC 2046 5.1.4: el orden es de "menos" a
  // "más" fiel; los clientes que no entienden HTML se quedan con la primera parte que sí entienden).
  const boundary = `mcp-proactivanet-${randomUUID()}`;
  const headers = `${commonHeaders}Content-Type: multipart/alternative; boundary="${boundary}"${CRLF}${CRLF}`;
  const body =
    `--${boundary}${CRLF}Content-Type: text/plain; charset=utf-8${CRLF}Content-Transfer-Encoding: 8bit${CRLF}${CRLF}${message.text}${CRLF}` +
    `--${boundary}${CRLF}Content-Type: text/html; charset=utf-8${CRLF}Content-Transfer-Encoding: 8bit${CRLF}${CRLF}${message.html}${CRLF}` +
    `--${boundary}--${CRLF}`;
  return `${headers}${dotStuff(body)}${CRLF}.${CRLF}`;
}

function upgradeToTls(plain: Socket, host: string, rejectUnauthorized: boolean, reader: LineReader): Promise<TLSSocket> {
  plain.removeAllListeners("data");
  return new Promise((resolve, reject) => {
    const onError = (err: Error): void => reject(err);
    const tlsSocket = tlsConnect({ socket: plain, host, servername: host, rejectUnauthorized }, () => {
      tlsSocket.removeListener("error", onError);
      resolve(tlsSocket);
    });
    tlsSocket.once("error", onError);
    tlsSocket.on("data", (chunk: Buffer) => reader.feed(chunk));
    tlsSocket.on("error", (err: Error) => reader.close(err));
    tlsSocket.on("close", () => reader.close(new Error("La conexión SMTP (TLS) se cerró antes de tiempo.")));
  });
}

function assertNoHeaderInjection(value: string, field: string): void {
  if (HEADER_INJECTION_PATTERN.test(value)) {
    throw new SmtpError(`El campo "${field}" no puede contener saltos de línea.`);
  }
}

/** Envía un correo de texto plano. Lanza SmtpError con un mensaje claro ante cualquier fallo. */
export async function sendMail(relay: SmtpRelayConfig, message: MailMessage): Promise<void> {
  assertNoHeaderInjection(message.from, "from");
  for (const to of message.to) assertNoHeaderInjection(to, "to");
  assertNoHeaderInjection(message.subject, "subject");
  if (message.to.length === 0) throw new SmtpError("No hay destinatarios.");

  const port = relay.port;
  const timeoutMs = relay.timeoutMs ?? 15_000;
  const useStarttls = relay.starttls ?? true;
  const rejectUnauthorized = relay.rejectUnauthorized ?? false;
  const reader = new LineReader();

  let socket: Socket = new Socket();
  socket.on("data", (chunk: Buffer) => reader.feed(chunk));
  socket.on("error", (err: Error) => reader.close(err));
  socket.on("close", () => reader.close(new Error("La conexión SMTP se cerró antes de tiempo.")));
  socket.setTimeout(timeoutMs, () => socket.destroy(new Error(`Tiempo de espera agotado hablando con ${relay.host}:${port}.`)));

  function send(line: string): void {
    socket.write(line + CRLF, "utf8");
  }

  try {
    await new Promise<void>((resolve, reject) => {
      const onError = (err: Error): void => reject(err);
      socket.once("error", onError);
      socket.connect(port, relay.host, () => {
        socket.removeListener("error", onError);
        resolve();
      });
    });

    expectCode(await readResponse(reader), [220], "el saludo inicial");
    send("EHLO mcp-proactivanet");
    let ehlo = await readResponse(reader);
    expectCode(ehlo, [250], "EHLO");

    if (useStarttls) {
      if (!ehlo.lines.some((l) => /^STARTTLS\s*$/i.test(l))) {
        throw new SmtpError("El relay no anuncia STARTTLS en su EHLO.");
      }
      send("STARTTLS");
      expectCode(await readResponse(reader), [220], "STARTTLS");
      socket = await upgradeToTls(socket, relay.host, rejectUnauthorized, reader);
      send("EHLO mcp-proactivanet");
      ehlo = await readResponse(reader);
      expectCode(ehlo, [250], "EHLO (tras STARTTLS)");
    }

    send(`MAIL FROM:<${message.from}>`);
    expectCode(await readResponse(reader), [250], "MAIL FROM");

    for (const to of message.to) {
      send(`RCPT TO:<${to}>`);
      expectCode(await readResponse(reader), [250, 251], `RCPT TO <${to}>`);
    }

    send("DATA");
    expectCode(await readResponse(reader), [354], "DATA");
    socket.write(buildMessageSource(message), "utf8");
    expectCode(await readResponse(reader), [250], "el envío del mensaje");

    send("QUIT");
    await readResponse(reader).catch(() => undefined);
  } finally {
    socket.destroy();
  }
}
