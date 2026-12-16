import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer, type Server, type Socket } from "node:net";
import { sendMail, SmtpError } from "./smtp.js";

interface FakeServer {
  server: Server;
  port: number;
  commands: string[];
  dataBody: string | null;
  close(): Promise<void>;
}

/** Servidor SMTP de pega: habla lo justo del protocolo para probar sendMail() sin red real. */
function startFakeServer(opts: { rejectRcpt?: boolean; announceStarttls?: boolean } = {}): Promise<FakeServer> {
  const commands: string[] = [];
  let dataBody: string | null = null;

  return new Promise((resolve, reject) => {
    const server = createServer((socket: Socket) => {
      let buffer = "";
      let inData = false;
      let dataLines: string[] = [];
      socket.write("220 fake.test ESMTP\r\n");

      socket.on("data", (chunk: Buffer) => {
        buffer += chunk.toString("utf8");
        let idx: number;
        while ((idx = buffer.indexOf("\n")) !== -1) {
          const raw = buffer.slice(0, idx);
          buffer = buffer.slice(idx + 1);
          const line = raw.endsWith("\r") ? raw.slice(0, -1) : raw;

          if (inData) {
            if (line === ".") {
              inData = false;
              dataBody = dataLines.join("\n");
              socket.write("250 2.0.0 Ok: queued\r\n");
            } else {
              dataLines.push(line);
            }
            continue;
          }

          commands.push(line);
          if (/^EHLO/i.test(line)) {
            const extra = opts.announceStarttls ? "250-STARTTLS\r\n" : "";
            socket.write(`250-fake.test\r\n${extra}250 PIPELINING\r\n`);
          } else if (/^MAIL FROM/i.test(line)) {
            socket.write("250 2.1.0 Ok\r\n");
          } else if (/^RCPT TO/i.test(line)) {
            socket.write(opts.rejectRcpt ? "550 5.1.1 No existe ese buzón\r\n" : "250 2.1.5 Ok\r\n");
          } else if (/^DATA/i.test(line)) {
            inData = true;
            dataLines = [];
            socket.write("354 End data with <CR><LF>.<CR><LF>\r\n");
          } else if (/^QUIT/i.test(line)) {
            socket.write("221 Bye\r\n");
            socket.end();
          } else if (/^STARTTLS/i.test(line)) {
            socket.write("500 5.5.1 Command not recognized (no soportado en este servidor de pega)\r\n");
          }
        }
      });
    });
    server.listen(0, "127.0.0.1", () => {
      const address = server.address();
      if (address === null || typeof address === "string") {
        reject(new Error("No se pudo abrir el servidor de pega."));
        return;
      }
      resolve({
        server,
        port: address.port,
        commands,
        get dataBody() {
          return dataBody;
        },
        close: () => new Promise((res) => server.close(() => res())),
      } as FakeServer);
    });
  });
}

test("sendMail completa EHLO/MAIL FROM/RCPT TO/DATA y manda el cuerpo con desdoblado de puntos", async () => {
  const fake = await startFakeServer();
  try {
    await sendMail(
      { host: "127.0.0.1", port: fake.port, starttls: false },
      {
        from: "mcp-proactivanet@cadm-home.com",
        to: ["destino@example.com"],
        subject: "Prueba",
        text: "Línea normal\n.Línea que empieza con punto\nOtra línea",
      },
    );
    assert.ok(fake.commands.some((c) => /^EHLO/i.test(c)));
    assert.ok(fake.commands.some((c) => c === "MAIL FROM:<mcp-proactivanet@cadm-home.com>"));
    assert.ok(fake.commands.some((c) => c === "RCPT TO:<destino@example.com>"));
    assert.match(fake.dataBody ?? "", /^From: mcp-proactivanet@cadm-home\.com/);
    assert.match(fake.dataBody ?? "", /\.\.Línea que empieza con punto/);
  } finally {
    await fake.close();
  }
});

test("sendMail con html manda multipart/alternative (texto plano primero, luego HTML)", async () => {
  const fake = await startFakeServer();
  try {
    await sendMail(
      { host: "127.0.0.1", port: fake.port, starttls: false },
      {
        from: "a@cadm-home.com",
        to: ["b@example.com"],
        subject: "Prueba HTML",
        text: "versión en texto",
        html: "<p>versión en <b>HTML</b></p>",
      },
    );
    const body = fake.dataBody ?? "";
    assert.match(body, /Content-Type: multipart\/alternative; boundary="(mcp-proactivanet-[^"]+)"/);
    const boundaryMatch = /boundary="(mcp-proactivanet-[^"]+)"/.exec(body);
    const boundary = boundaryMatch?.[1] ?? "";
    assert.ok(boundary.length > 0);
    const textIdx = body.indexOf("versión en texto");
    const htmlIdx = body.indexOf("<p>versión en <b>HTML</b></p>");
    assert.ok(textIdx > -1 && htmlIdx > -1 && textIdx < htmlIdx, "el texto plano debe ir antes que el HTML");
    assert.ok(body.includes(`--${boundary}--`), "debe cerrar el multipart con el boundary final");
  } finally {
    await fake.close();
  }
});

test("sendMail lanza SmtpError con el motivo cuando el relay rechaza el destinatario", async () => {
  const fake = await startFakeServer({ rejectRcpt: true });
  try {
    await assert.rejects(
      () =>
        sendMail(
          { host: "127.0.0.1", port: fake.port, starttls: false },
          { from: "a@cadm-home.com", to: ["nadie@example.com"], subject: "x", text: "x" },
        ),
      (err: unknown) => {
        assert.ok(err instanceof SmtpError);
        assert.match(err.message, /RCPT TO/);
        assert.match(err.message, /550/);
        return true;
      },
    );
  } finally {
    await fake.close();
  }
});

test("sendMail exige STARTTLS y no llega a MAIL FROM si el relay no lo anuncia", async () => {
  const fake = await startFakeServer({ announceStarttls: false });
  try {
    await assert.rejects(
      () =>
        sendMail(
          { host: "127.0.0.1", port: fake.port, starttls: true },
          { from: "a@cadm-home.com", to: ["b@example.com"], subject: "x", text: "x" },
        ),
      /STARTTLS/,
    );
    assert.equal(fake.commands.some((c) => /^MAIL FROM/i.test(c)), false);
  } finally {
    await fake.close();
  }
});

test("sendMail rechaza from/to/subject con saltos de línea (inyección de cabeceras)", async () => {
  await assert.rejects(
    () => sendMail({ host: "127.0.0.1", port: 1, starttls: false }, { from: "a@b.com\nBcc: x@y.com", to: ["c@d.com"], subject: "x", text: "x" }),
    SmtpError,
  );
});
