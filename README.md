<div align="center">

# 🔌 mcp-proactivanet

**Servidor [MCP](https://modelcontextprotocol.io) que expone la API REST de Proactivanet como *tools* para un LLM**

![Node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tools](https://img.shields.io/badge/tools%20MCP-680-brightgreen)
![Endpoints](https://img.shields.io/badge/endpoints%20Proactivanet-419-blue)
![Tests](https://img.shields.io/badge/tests-16%2F16%20✓-success)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)
![IIS](https://img.shields.io/badge/IIS-reverse%20proxy-5391FE?logo=windows&logoColor=white)

</div>

---

### ¿Qué hace?

Traduce **1 a 1** las 680 operaciones (419 endpoints) de la API REST de Proactivanet en
*tools* que un LLM (Claude u otro cliente MCP) puede invocar de forma conversacional,
con validación de parámetros y manejo de errores ya resueltos.

> [!IMPORTANT]
> **No añade ninguna funcionalidad nueva a Proactivanet.** Es una capa de traducción:
> si algo no se puede hacer por API hoy, tampoco se puede por aquí. Sus límites son
> los mismos permisos, cuotas y reglas que ya tiene la API.

> [!WARNING]
> **❌ No existe interfaz web de configuración.** Hoy el token, el host y el resto de
> valores se configuran editando un archivo de texto (`.env` en Docker, un fichero de
> config en IIS) — no hay ningún panel ni formulario en el navegador. Si la quieres,
> es una funcionalidad nueva por construir, no algo que ya exista.

---

## 🗺️ Arquitectura

<p align="center"><img src="docs/images/00-arquitectura.png" width="820" alt="Arquitectura: swagger → generador → tools → servidor MCP → cliente HTTP → API Proactivanet, empaquetado en Docker o IIS"></p>

- **Generación (una vez, offline)**: `spec/swagger.json` → generador → 680 tools en `src/tools/generated/`.
- **Ejecución (en producción)**: servidor MCP (`src/server.ts`) → cliente HTTP (`src/client/`) → API real de Proactivanet.
- Se empaqueta y ejecuta de tres formas, sin excluirse: **stdio** (Claude Desktop/Code local), **Docker** (HTTP), **IIS** (reverse proxy).

📘 **Manual completo, con todo el detalle y más capturas**: [`docs/MANUAL_IMPLEMENTACION.md`](docs/MANUAL_IMPLEMENTACION.md)

---

## 🚀 Inicio rápido

<table>
<tr><th>Local / desarrollo</th><th>Docker</th></tr>
<tr><td>

```bash
npm ci
npm run generate   # swagger → tools
npm run build
npm test
PROACTIVANET_TOKEN=xxx npm run dev
```

</td><td>

```bash
cp .env.example .env
# rellenar PROACTIVANET_TOKEN en .env
docker compose up -d --build
curl http://localhost:3000/health
```

</td></tr>
</table>

Para IIS (Windows Server): ver [`deploy/iis/README.md`](deploy/iis/README.md).

---

## 📸 Capturas reales

<details open>
<summary><b>Compilación y tests</b></summary>
<br>
<p align="center">
<img src="docs/images/01-build.png" width="620" alt="npm run build sin errores"><br><br>
<img src="docs/images/03-generate.png" width="620" alt="npm run generate: 680 tools desde 419 endpoints">
</p>
</details>

<details>
<summary><b>Sesión MCP real por stdio (token de prueba)</b></summary>
<br>
<p align="center"><img src="docs/images/04-server-stdio.png" width="620" alt="initialize, tools/call con error de validación, tool desconocida -32602"></p>
</details>

<details>
<summary><b>16/16 tests del cliente HTTP</b></summary>
<br>
<p align="center"><img src="docs/images/02-test.png" width="620" alt="16 tests pasando: headers, errores 401/429/503, token nunca expuesto"></p>
</details>

---

## 📁 Estructura del repo

```
spec/swagger.json           Contrato Swagger 2.0 exportado desde Proactivanet (fuente de verdad)
src/generator/               Generador: lee spec/swagger.json y produce src/tools/generated/
src/tools/generated/         Tools MCP generadas (NO editar a mano)
src/client/                  Cliente HTTP genérico hacia la API de Proactivanet
src/server.ts                Entrypoint del servidor MCP (stdio y HTTP)
Dockerfile, docker-compose.yml   Despliegue en Docker
deploy/iis/                  Despliegue en IIS (Windows Server, reverse proxy vía ARR)
docs/                        Manual de implementación + capturas
```

## ⚙️ Variables de entorno

Configuración **solo por variables de entorno** (sin interfaz web, ver aviso arriba):

| Variable | Obligatoria | Default | Descripción |
|---|:---:|---|---|
| `PROACTIVANET_TOKEN` | **Sí** | — | Token de la API (Administración → Gestión de accesos → API REST) |
| `PROACTIVANET_HOST` | No | `celsoalexdiaz.proactivanet.com` | Host de la instancia |
| `PROACTIVANET_BASE_PATH` | No | `/panet` | `/panet` = demo, `/proactivanet` = producción |
| `PROACTIVANET_SCHEME` | No | `https` | |
| `PROACTIVANET_TOKEN_PREFIX` | No | *(vacío)* | Prefijo ante el token en `Authorization` (esquema `apiKey`, no Bearer estándar) |
| `PROACTIVANET_ACCEPT_LANGUAGE` | No | `es` | |
| `MCP_TRANSPORT` | No | `stdio` | `http` para exponerlo como servicio (Docker/IIS) |
| `PORT` / `MCP_HOST` | No | `3000` / `127.0.0.1` | Solo en modo `http` |

> El token nunca se pega en texto plano (chat, commits, logs). En Docker va en `.env`
> (ignorado por git); en IIS, en el fichero fuera del repo que describe `deploy/iis/README.md`.

## 🔄 Cuando Proactivanet publica una API nueva

1. Exporta el swagger actualizado desde el formulario de activación del API.
2. Reemplaza `spec/swagger.json` (ver `spec/README.md`).
3. `npm run generate` y revisa el diff en `src/tools/generated/`.
4. `npm run build && npm test`.
5. Redeploy: Docker → `docker compose up -d --build` · IIS → ver "Paso 9" de `deploy/iis/README.md`.

## 🚧 Limitaciones conocidas

- El modo HTTP no tiene autenticación propia: debe protegerse por red (VPN, IP
  allowlist) o detrás de un proxy con autenticación — nunca expuesto directo a Internet.
- Las 9 operaciones de subida de adjuntos (`multipart/form-data`) no están soportadas
  todavía por el cliente HTTP (solo envía JSON).
- Una sola instancia de Proactivanet por proceso (ver manual, sección 10).
- Sin interfaz web de configuración (ver aviso arriba).

---

<p align="center">📘 Todo el detalle, paso a paso: <a href="docs/MANUAL_IMPLEMENTACION.md"><b>docs/MANUAL_IMPLEMENTACION.md</b></a></p>
