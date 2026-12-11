import { test } from "node:test";
import assert from "node:assert/strict";

import { isPrivateNetworkAddress } from "./private-network.js";

test("direcciones privadas IPv4 (RFC1918, loopback, link-local)", () => {
  for (const ip of ["127.0.0.1", "10.0.0.5", "10.255.255.255", "172.16.0.1", "172.31.255.255", "192.168.1.1", "169.254.1.1"]) {
    assert.equal(isPrivateNetworkAddress(ip), true, ip);
  }
});

test("direcciones públicas IPv4 no se consideran privadas", () => {
  for (const ip of ["8.8.8.8", "1.1.1.1", "172.32.0.1", "11.0.0.1", "203.0.113.5"]) {
    assert.equal(isPrivateNetworkAddress(ip), false, ip);
  }
});

test("direcciones IPv6: loopback, link-local y ULA son privadas", () => {
  for (const ip of ["::1", "fe80::1", "fc00::1", "fd12:3456:789a::1"]) {
    assert.equal(isPrivateNetworkAddress(ip), true, ip);
  }
});

test("IPv6 pública no se considera privada", () => {
  assert.equal(isPrivateNetworkAddress("2001:4860:4860::8888"), false);
});

test("IPv4 mapeada en IPv6 se evalúa como IPv4", () => {
  assert.equal(isPrivateNetworkAddress("::ffff:192.168.1.1"), true);
  assert.equal(isPrivateNetworkAddress("::ffff:8.8.8.8"), false);
});
