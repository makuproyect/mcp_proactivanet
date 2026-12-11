# mcp-proactivanet

Servidor [MCP](https://modelcontextprotocol.io) que expone el API REST de Proactivanet
(419 endpoints / 680 operaciones, generadas desde su swagger) como *tools* invocables
por un LLM (Claude u otro cliente compatible con MCP).

No añade funcionalidad nueva a Proactivanet: traduce 1 a 1 las operaciones que ya
existen en su API para que un LLM pueda invocarlas. Sus límites son los de esa API.

📘 **Manual completo con capturas, arquitectura y pasos de instalación**:
[`docs/MANUAL_IMPLEMENTACION.md`](docs/MANUAL_IMPLEMENTACION.md)

## Estructura del repo

```
spec/swagger.json           Contrato Swagger 2.0 exportado desde Proactivanet (fuente de verdad)
src/generator/               Generador: lee spec/swagger.json y produce src/tools/generated/
src/tools/generated/         Tools MCP generadas (NO editar a mano)
src/client/                  Cliente HTTP genérico hacia la API de Proactivanet
src/server.ts                Entrypoint del servidor MCP (stdio y HTTP)
Dockerfile, docker-compose.yml   Despliegue en Docker
deploy/iis/                  Despliegue en IIS (Windows Server, reverse proxy vía ARR)
```

## Desarrollo local

```bash
npm ci
npm run generate   # regenera src/tools/generated/ desde spec/swagger.json
npm run build       # compila a dist/
npm test            # tests del cliente HTTP
npm run dev          # arranca el servidor en modo stdio sin compilar (requiere PROACTIVANET_TOKEN)
```

## Variables de entorno

| Variable | Obligatoria | Default | Descripción |
|---|---|---|---|
| `PROACTIVANET_TOKEN` | Sí | — | Token de la API (Administración → Gestión de accesos → API REST) |
| `PROACTIVANET_HOST` | No | `celsoalexdiaz.proactivanet.com` | Host de la instancia |
| `PROACTIVANET_BASE_PATH` | No | `/panet` | `/panet` = demo, `/proactivanet` = producción |
| `PROACTIVANET_SCHEME` | No | `https` | |
| `PROACTIVANET_TOKEN_PREFIX` | No | *(vacío)* | Prefijo ante el token en `Authorization` (el esquema es `apiKey`, no Bearer estándar) |
| `PROACTIVANET_ACCEPT_LANGUAGE` | No | `es` | |
| `MCP_TRANSPORT` | No | `stdio` | `http` para exponerlo como servicio (Docker/IIS) |
| `PORT` / `MCP_HOST` | No | `3000` / `127.0.0.1` | Solo en modo `http` |

El token nunca debe pegarse en texto plano (chat, commits, logs). En esta sesión se
gestiona con el formulario seguro de credenciales del entorno; en producción, vía
`.env` (Docker, ignorado por git) o el fichero fuera del repo que describe `deploy/iis/README.md`.

## Flujo cuando Proactivanet publica una API nueva

1. Exporta el swagger actualizado desde el formulario de activación del API.
2. Reemplaza `spec/swagger.json` (ver `spec/README.md`).
3. `npm run generate` y revisa el diff en `src/tools/generated/`.
4. `npm run build && npm test`.
5. Redeploy:
   - **Docker**: `docker compose up -d --build`.
   - **IIS**: seguir el "Paso 9. Actualizar" de `deploy/iis/README.md` (detener servicio, `git pull`, `npm ci`, `npm run build`, reiniciar servicio).

## Despliegue

- **Docker** (recomendado para un servicio persistente en modo HTTP): ver `Dockerfile` y
  `docker-compose.yml`. `cp .env.example .env`, rellenar el token, `docker compose up -d --build`.
- **IIS** (Windows Server): ver `deploy/iis/README.md`. El proceso Node corre como
  servicio de Windows (NSSM); IIS solo hace de reverse proxy (ARR + URL Rewrite) hacia
  `127.0.0.1:3000`.
- **stdio directo** (Claude Desktop/Claude Code como MCP local): ejecutar
  `node dist/server.js` con `PROACTIVANET_TOKEN` en el entorno, sin `MCP_TRANSPORT`.

## Limitaciones conocidas

- El modo HTTP no tiene autenticación propia: cualquiera que alcance el puerto puede
  operar con el token del servidor. Debe protegerse por red (VPN, IP allowlist) o detrás
  de un proxy con autenticación — nunca exponerlo directo a Internet.
- Las 9 operaciones de subida de adjuntos (`multipart/form-data`) no están soportadas
  todavía por el cliente HTTP (solo envía JSON); fallarán con error de validación.
