/**
 * Comprueba si una IP pertenece a un rango privado/local (RFC 1918, loopback, link-local, ULA
 * IPv6). La usa el panel de administración (ver src/admin/admin.ts) para rechazar cualquier
 * petición que no venga de la red local, incluso si alguien expone el puerto a Internet por error.
 *
 * AVISO: esto es defensa en profundidad, NO el control principal. El control principal es no
 * exponer el puerto del servidor a Internet (firewall, red privada, VPN). Si el servidor está
 * detrás de un proxy inverso que reescribe X-Forwarded-For, esta comprobación es tan fiable como
 * ese proxy; si el puerto está expuesto directamente, un cliente podría falsear esa cabecera y
 * aparecer con una IP privada aunque no lo sea (mismo aviso que ya existe para clientIpOf en
 * src/server.ts).
 */

function ipv4ToInt(parts: readonly number[]): number {
  return ((parts[0] ?? 0) << 24) + ((parts[1] ?? 0) << 16) + ((parts[2] ?? 0) << 8) + (parts[3] ?? 0);
}

function parseIpv4(ip: string): number | null {
  const match = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(ip);
  if (!match) return null;
  const parts = match.slice(1, 5).map(Number);
  if (parts.some((n) => n > 255)) return null;
  return ipv4ToInt(parts) >>> 0;
}

function inIpv4Range(ipInt: number, base: string, maskBits: number): boolean {
  const baseInt = parseIpv4(base);
  if (baseInt === null) return false;
  const mask = maskBits === 0 ? 0 : (0xffffffff << (32 - maskBits)) >>> 0;
  return (ipInt & mask) === (baseInt & mask);
}

const IPV4_PRIVATE_RANGES: readonly [string, number][] = [
  ["10.0.0.0", 8],
  ["172.16.0.0", 12],
  ["192.168.0.0", 16],
  ["127.0.0.0", 8],
  ["169.254.0.0", 16], // link-local
];

function isPrivateIpv4(ip: string): boolean {
  const ipInt = parseIpv4(ip);
  if (ipInt === null) return false;
  return IPV4_PRIVATE_RANGES.some(([base, bits]) => inIpv4Range(ipInt, base, bits));
}

function isPrivateIpv6(ip: string): boolean {
  const lower = ip.toLowerCase();
  if (lower === "::1") return true; // loopback
  if (/^fe80:/.test(lower)) return true; // link-local
  if (/^f[cd][0-9a-f]{2}:/.test(lower)) return true; // fc00::/7 (ULA)
  // IPv4 mapeada en IPv6 (::ffff:a.b.c.d): se evalúa como IPv4.
  const mapped = /^::ffff:(\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3})$/i.exec(lower);
  if (mapped?.[1]) return isPrivateIpv4(mapped[1]);
  return false;
}

/** true si `ip` es una dirección de red local/privada (incluye loopback). */
export function isPrivateNetworkAddress(ip: string): boolean {
  return ip.includes(":") ? isPrivateIpv6(ip) : isPrivateIpv4(ip);
}
