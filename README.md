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
> **La configuración sigue siendo mayormente por archivo de texto.** El host/token/etc. de la
> instancia "clásica" (`/mcp`) se configuran en `.env` (Docker) o un fichero de config (IIS).
> La única parte con panel web es la **gestión de instancias multi-tenant** (dar de alta/editar/
> borrar instancias de `/mcp/<id>`, ver "Panel de administración" más abajo) — y ese panel está
> **apagado por defecto y solo accesible desde la red local**, nunca desde fuera.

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
deploy/npm/                  Publicar hacia Internet con Nginx Proxy Manager + login Bearer (recomendado)
deploy/nginx/                 Alternativa con nginx + Let's Encrypt + Basic Auth en el proxy
src/auth/                    Login Bearer de /mcp (MCP_AUTH_TOKEN)
src/oauth/                   Servidor OAuth 2.1 integrado (conectores personalizados de Claude)
docs/                        Manual de implementación + capturas
```

## ⚙️ Variables de entorno

Configuración **por variables de entorno** (la instancia `/mcp` clásica siempre; las instancias
multi-tenant también se pueden gestionar desde el panel `/admin`, ver más abajo):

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
| `MCP_AUTH_TOKEN` | No (sí si se publica) | *(sin login)* | Login de `/mcp`: exige `Authorization: Bearer <token>` (mín. 32 caracteres, varios separados por comas). `PROACTIVANET_<ID>_MCP_AUTH_TOKEN` da token propio a `/mcp/<id>`. Solo en modo `http` |
| `OAUTH_ISSUER` / `OAUTH_USER` / `OAUTH_PASSWORD` | No | *(deshabilitado)* | Las tres activan OAuth: conector personalizado en el chat de Claude (claude.ai/app) con pantalla de login. Ver `deploy/npm/README.md` |
| `DASHBOARD_USER` / `DASHBOARD_PASSWORD` | No | *(deshabilitado)* | Ambas definidas activan `/dashboard` con Basic Auth. Solo en modo `http` |
| `CACHE_TTL_SECONDS` | No | *(desactivada)* | Caché de consultas GET en memoria, en segundos (p. ej. `60`). Se ve y se vacía en `/dashboard` |
| `CACHE_TTL_INVENTORY_SECONDS` / `CACHE_TTL_CATALOG_SECONDS` | No | `900` / `1800` | Plazo de caché para inventario (PCs, CIs...) y catálogos (tipos, estados...). Tickets archivados o cerrados: `CACHE_TTL_HISTORY_SECONDS` (3600). `CACHE_TTL_OVERRIDES=Incidents=15,Pcs=900` ajusta por recurso |
| `METRICS_LOG_PATH` | No | `data/metrics.jsonl` | Fichero JSONL donde se añaden las métricas. Contiene IPs: protegerlo |
| `PROACTIVANET_INSTANCES` | No | *(instancia única)* | Lista `demo,prod` → sirve varios Proactivanet por URL (`/mcp/<id>`). Ver sección de abajo |
| `ADMIN_USER` / `ADMIN_PASSWORD` | No | *(deshabilitado)* | Ambas definidas activan el panel `/admin` (dar de alta/editar/borrar instancias desde el navegador) |
| `ADMIN_INSTANCES_PATH` | No | `data/instances.json` | Fichero donde el panel guarda las instancias. Contiene tokens: protegerlo igual que `.env` |

> El token nunca se pega en texto plano (chat, commits, logs). En Docker va en `.env`
> (ignorado por git); en IIS, en el fichero fuera del repo que describe `deploy/iis/README.md`.

## 🔄 Cuando Proactivanet publica una API nueva

1. Exporta el swagger actualizado desde el formulario de activación del API.
2. Reemplaza `spec/swagger.json` (ver `spec/README.md`).
3. `npm run generate` y revisa el diff en `src/tools/generated/`.
4. `npm run build && npm test`.
5. Redeploy: Docker → `docker compose up -d --build` · IIS → ver "Paso 9" de `deploy/iis/README.md`.

## 📊 Dashboard de observabilidad (solo modo HTTP)

Opcional. Con `MCP_TRANSPORT=http`, el mismo servidor sirve un panel **de solo lectura** en
`/dashboard` (mismo puerto que `/mcp`, sin proceso nuevo). Está **apagado por defecto**: solo se
activa si defines **ambas** `DASHBOARD_USER` y `DASHBOARD_PASSWORD`. Si falta una, `/dashboard`
responde 404, igual que cualquier ruta inexistente.

- Número de llamadas, tasa de error, latencia p50/p95 y llamadas por minuto (última hora).
- Las 20 llamadas más lentas, los últimos 50 errores (tool, hora, HTTP, mensaje e IP) y las IPs que más interactúan.
- Solo metadatos: nunca se guardan el token, la cabecera `Authorization` ni los cuerpos de petición o respuesta.
- Acceso con HTTP Basic Auth: ponlo siempre detrás de HTTPS (proxy o IIS), o las credenciales viajan sin cifrar.

> [!NOTE]
> En stdio no hay IP de cliente ni dashboard. Detalle en el manual, sección 12.

## 🧭 Multi-instancia por URL (solo modo HTTP)

Opcional. Sirve **varios Proactivanet bajo el mismo proceso/puerto**, seleccionados por un
segmento en la URL: `POST /mcp/demo` y `POST /mcp/prod` en vez de `POST /mcp` (y `GET
/health/demo`, `GET /health/prod`). Útil, por ejemplo, para exponer a la vez la demo (`/panet`)
y producción (`/proactivanet`) del mismo Proactivanet, o varios clientes distintos, sin levantar
un proceso/contenedor por cada uno.

```bash
PROACTIVANET_INSTANCES=demo,prod
PROACTIVANET_HOST=celsoalexdiaz.proactivanet.com   # compartido por ambas, si aplica
PROACTIVANET_DEMO_TOKEN=...
PROACTIVANET_DEMO_BASE_PATH=/panet
PROACTIVANET_PROD_TOKEN=...
PROACTIVANET_PROD_BASE_PATH=/proactivanet
```

- Si `PROACTIVANET_INSTANCES` **no** está definida, nada cambia: se sigue sirviendo `/mcp` con
  las variables `PROACTIVANET_*` de siempre.
- El id de la URL (`demo`, `prod`, ...) es solo una etiqueta elegida al desplegar. El token real
  **nunca viaja en la URL**: vive únicamente en `PROACTIVANET_<ID>_TOKEN`, que es obligatoria
  para cada instancia (no se reutiliza `PROACTIVANET_TOKEN` entre instancias, aunque sea el
  mismo valor, para que compartir token sea una decisión explícita, no un olvido).
- El resto de variables (`_HOST`, `_BASE_PATH`, `_SCHEME`, ...) heredan el valor genérico si no
  se sobrescriben por instancia — por eso el ejemplo de arriba no repite `PROACTIVANET_HOST`.
- El dashboard (si está activo) desglosa las llamadas por instancia.
- No aplica a `MCP_TRANSPORT=stdio`: un proceso stdio atiende a un único cliente MCP conectado,
  así que no hay URL con la que elegir instancia.

Detalle y variables completas en el manual, sección 13.

## 🛠️ Panel de administración de instancias (solo modo HTTP, apagado por defecto)

Opcional. Un panel en `/admin` para **dar de alta, editar o borrar instancias** (las de
`PROACTIVANET_INSTANCES`, más las que se creen aquí) desde el navegador, sin tocar `.env` ni
reiniciar el proceso. Se activa solo si defines **ambas** `ADMIN_USER` y `ADMIN_PASSWORD`; si
falta una, `/admin` responde 404 igual que el dashboard.

> [!WARNING]
> **Solo accesible desde la red local, nunca desde fuera.** Además de Basic Auth, el propio
> servidor rechaza con **403** cualquier petición cuya IP no sea privada/local (RFC1918,
> loopback, ULA IPv6) — **antes** de mirar la contraseña. Esto es defensa en profundidad: el
> control principal sigue siendo no publicar ese puerto a Internet (firewall, VPN, red interna).

```bash
MCP_TRANSPORT=http
ADMIN_USER=operador
ADMIN_PASSWORD=una-contraseña-larga
```

- Los cambios **se aplican al instante**: una instancia creada en el panel responde en
  `POST /mcp/<id>` en la siguiente petición, sin reiniciar nada.
- Se persisten en `ADMIN_INSTANCES_PATH` (default `data/instances.json`, permisos 0600): **mismo
  nivel de secreto que `.env`**, nunca se versiona.
- Las instancias de `PROACTIVANET_INSTANCES` (variables de entorno) se ven en el panel pero como
  **solo lectura** — se editan en `.env`, no aquí, para que quede claro quién manda en cada una.
- El token nunca se devuelve una vez guardado: la lista solo dice "configurado" / "falta".
- Peticiones que mutan algo (`POST`/`DELETE`) exigen `Content-Type: application/json` y, si
  llega `Origin`, que coincida con el host — bloquea el CSRF clásico vía `<form>`.

Detalle completo en el manual, sección 14.

## 🌐 Publicarlo hacia Internet (TLS + login)

Si el cliente MCP necesita llegar desde fuera de tu red (no solo VPN/red interna):

1. **Login en el servidor**: define `MCP_AUTH_TOKEN` (`openssl rand -hex 32`). `/mcp` exige
   entonces `Authorization: Bearer <token>` y responde 401 sin él, esté detrás del proxy que esté.
2. **Proxy con TLS delante**. Recomendado: [`deploy/npm/`](deploy/npm/README.md), con **Nginx
   Proxy Manager** (certificado Let's Encrypt desde su interfaz, `/admin` y `/dashboard`
   bloqueados, lista de IPs opcional y fail2ban adaptado a su formato de log). Ejemplos de
   conexión para Claude Code y Claude Desktop incluidos.

3. **Opcional, conector en el chat de Claude** (claude.ai, app de escritorio y móvil): define
   `OAUTH_ISSUER`, `OAUTH_USER` y `OAUTH_PASSWORD`. Al añadir la URL como conector personalizado,
   Claude abre una pantalla de login del propio servidor y recibe un token OAuth (con PKCE,
   registro dinámico, ligado a la ruta `/mcp/<id>` y renovable).

Alternativa sin NPM: [`deploy/nginx/`](deploy/nginx/README.md) (nginx + certbot a mano).

## 🚧 Limitaciones conocidas

- El login de `/mcp` en modo HTTP es un token Bearer compartido (`MCP_AUTH_TOKEN`) u OAuth, no usuarios
  individuales; para los conectores del chat de Claude está OAuth, con un único usuario
  (`OAUTH_USER`). Sin `MCP_AUTH_TOKEN` ni OAuth, `/mcp` no tiene login (el servidor lo avisa al
  arrancar): no lo publique así.
- Las 9 operaciones de subida de adjuntos (`multipart/form-data`) no están soportadas
  todavía por el cliente HTTP (solo envía JSON).
- Una sola instancia de Proactivanet por proceso en modo `stdio`. En modo `http` se pueden
  servir varias bajo el mismo puerto por URL (`PROACTIVANET_INSTANCES`, ver más arriba).
- Sin interfaz web para el token/host de la instancia `/mcp` clásica (ver aviso arriba); solo las
  instancias multi-tenant tienen panel, y apagado/solo-red-local por defecto. El dashboard de
  métricas es de solo lectura.
- Dashboard de métricas e IP de cliente: solo en modo HTTP (en stdio no hay IP ni dashboard).

---

<p align="center">📘 Todo el detalle, paso a paso: <a href="docs/MANUAL_IMPLEMENTACION.md"><b>docs/MANUAL_IMPLEMENTACION.md</b></a></p>
