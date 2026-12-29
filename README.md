<div align="center">

# 🔌 mcp-proactivanet

**Servidor [MCP](https://modelcontextprotocol.io) que expone la API REST de Proactivanet como *tools* para un LLM**

![Node](https://img.shields.io/badge/node-%E2%89%A520-339933?logo=node.js&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Tools](https://img.shields.io/badge/tools%20MCP-680-brightgreen)
![Endpoints](https://img.shields.io/badge/endpoints%20Proactivanet-419-blue)
![Tests](https://img.shields.io/badge/tests-83%2F83%20✓-success)
![OAuth](https://img.shields.io/badge/OAuth%202.1-conector%20Claude-6a4ce2)
![Cache](https://img.shields.io/badge/caché-por%20tipo%20de%20elemento-00b894)
![Docker](https://img.shields.io/badge/Docker-ready-2496ED?logo=docker&logoColor=white)
![IIS](https://img.shields.io/badge/IIS-reverse%20proxy-5391FE?logo=windows&logoColor=white)

</div>

---

### ¿Qué hace?

Traduce **1 a 1** las 680 operaciones (419 endpoints) de la API REST de Proactivanet en
*tools* que un LLM (Claude u otro cliente MCP) puede invocar de forma conversacional,
con validación de parámetros y manejo de errores ya resueltos.

Además de traducir, ayuda a que el LLM se equivoque menos y gaste menos llamadas:

| | |
|---|---|
| ⚡ **Caché por tipo de elemento** | Tickets 60 s, inventario 15 min, catálogos 30 min, archivados/cerrados 1 h. Una escritura solo invalida lo relacionado. |
| 🛑 **Errores repetidos** | Si la misma escritura acaba de fallar (mismo destino y datos), no se reenvía a la API: se devuelve el error con la explicación. |
| 💡 **Pistas de error** | Errores de negocio conocidos (móviles, stacks, fases de Portfolio, garantías...) llegan al LLM con qué hacer en su lugar. |
| ✂️ **Respuestas compactas** | Sin `Links` ni nulos, escrituras resumidas y tamaño máximo con offset para seguir. |
| 🧰 **Tools propias** | `batch_patch` (cambios en lote con `dry_run`) y `count_by` (recuentos por campo). |
| 🧩 **Esquemas fieles a la API** | PATCH con el formato real, filtros con operadores (`>=,10`, `IN(a,b)`, `BETWEEN`), campos personalizados y adjuntos. |
| 📊 **Dashboard** | Rendimiento, volumen, métodos, recursos, caché y errores, filtrable por fecha e instancia. |
| 🎨 **Imagen de marca** | Pantallas con los colores y la letra de Proactivanet; guía `report_style` y prompts `informe_auditoria`, `analisis_kb` y `arquitectura_catalogo` para informes. |
| 🔐 **OAuth 2.1** | Conector personalizado en el chat de Claude (web, escritorio y móvil) con pantalla de login propia. |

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

> Capturas del dashboard tomadas con tráfico de prueba contra una API simulada (IPs anonimizadas).

<p align="center"><img src="docs/images/10-dashboard-resumen.png" width="900" alt="Dashboard: indicadores de llamadas, éxito, latencia, registros, datos, caché y clientes; actividad por método HTTP"></p>

<table>
<tr>
<td width="50%"><img src="docs/images/11-dashboard-recursos.png" alt="Recursos más consultados: llamadas, errores, latencia media y registros por recurso"></td>
<td width="50%"><img src="docs/images/14-dashboard-metodos.png" alt="Métodos HTTP y reparto de respuestas: correctas, desde caché, rechazadas"></td>
</tr>
<tr>
<td colspan="2"><img src="docs/images/12-dashboard-cache.png" alt="Caché de consultas: entradas por endpoint con tipo y TTL, caducidad, aciertos y tamaño; consultas evitadas por tool y tiempo ahorrado"></td>
</tr>
<tr>
<td colspan="2"><img src="docs/images/15-dashboard-instancia.png" alt="Filtro por instancia: el dashboard muestra solo las llamadas de la instancia elegida"></td>
</tr>
</table>

<details>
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
<summary><b>Tests del cliente HTTP (captura inicial)</b></summary>
<br>
<p align="center"><img src="docs/images/02-test.png" width="620" alt="16 tests pasando: headers, errores 401/429/503, token nunca expuesto"></p>
</details>

---

## 📁 Estructura del repo

```
spec/swagger.json           Contrato Swagger 2.0 exportado desde Proactivanet (fuente de verdad)
src/generator/               Generador: lee spec/swagger.json y produce src/tools/generated/
src/tools/generated/         Tools MCP generadas (NO editar a mano)
src/client/                  Cliente HTTP genérico hacia la API de Proactivanet (JSON y multipart)
src/cache/                   Caché de consultas GET por tipo de elemento e invalidación selectiva
src/metrics/                 Métricas en memoria + JSONL y el dashboard /dashboard
src/ui/                      Imagen de marca (brand.ts) y guía/prompt de informes (report-style.ts)
src/tools/                   Formato PATCH, parámetros, pistas de error, respuestas compactas y tools propias (batch_patch, count_by)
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
| `PROACTIVANET_TOKEN` | **Sí**, salvo en multi-instancia o con el panel `/admin` | — | Token de la API (Administración → Gestión de accesos → API REST). Si falta en esos dos casos, el servidor arranca sin la ruta `/mcp` |
| `PROACTIVANET_HOST` | No | `celsoalexdiaz.proactivanet.com` | Host de la instancia |
| `PROACTIVANET_BASE_PATH` | No | `/panet` | `/panet` = demo, `/proactivanet` = producción |
| `PROACTIVANET_SCHEME` | No | `https` | |
| `PROACTIVANET_TOKEN_PREFIX` | No | *(vacío)* | Prefijo ante el token en `Authorization` (esquema `apiKey`, no Bearer estándar) |
| `PROACTIVANET_ACCEPT_LANGUAGE` | No | `es` | |
| `PROACTIVANET_MAX_PER_MINUTE` / `PROACTIVANET_MAX_WRITES_PER_MINUTE` | No | `300` / `60` | Máximo de peticiones y de escrituras por minuto hacia cada Proactivanet. Con `PROACTIVANET_<ID>_MAX_...` se fija por instancia |
| `PROACTIVANET_MAX_CONCURRENT` / `PROACTIVANET_MAX_CONCURRENT_WRITES` | No | `5` / `2` | Máximo de peticiones y de escrituras simultáneas hacia cada Proactivanet |
| `PROACTIVANET_MAX_QUEUE_SECONDS` | No | `25` | Espera máxima en cola; pasado ese tiempo la petición se rechaza sin enviarse |
| `MCP_TRANSPORT` | No | `stdio` | `http` para exponerlo como servicio (Docker/IIS) |
| `PORT` / `MCP_HOST` | No | `3000` / `127.0.0.1` | Solo en modo `http` |
| `MCP_AUTH_TOKEN` | No (sí si se publica) | *(sin login)* | Login de `/mcp`: exige `Authorization: Bearer <token>` (mín. 32 caracteres, varios separados por comas). `PROACTIVANET_<ID>_MCP_AUTH_TOKEN` da token propio a `/mcp/<id>`. Solo en modo `http` |
| `OAUTH_ISSUER` / `OAUTH_USER` / `OAUTH_PASSWORD` | No | *(deshabilitado)* | Las tres activan OAuth: conector personalizado en el chat de Claude (claude.ai/app) con pantalla de login. Ver `deploy/npm/README.md` |
| `DASHBOARD_USER` / `DASHBOARD_PASSWORD` | No | *(deshabilitado)* | Ambas definidas activan `/dashboard`, con login en `/dashboard/login`. Solo en modo `http` |
| `CACHE_TTL_SECONDS` | No | *(desactivada)* | Caché de consultas GET en memoria, en segundos (p. ej. `60`). Se ve y se vacía en `/dashboard` |
| `CACHE_TTL_INVENTORY_SECONDS` / `CACHE_TTL_CATALOG_SECONDS` | No | `900` / `1800` | Plazo de caché para inventario (PCs, CIs...) y catálogos (tipos, estados...). Tickets archivados o cerrados: `CACHE_TTL_HISTORY_SECONDS` (3600). `CACHE_TTL_OVERRIDES=Incidents=15,Pcs=900` ajusta por recurso. Ver "Caché de consultas" |
| `CACHE_MAX_MB` | No | `50` | Memoria máxima de la caché |
| `MAX_RESPONSE_CHARS` | No | `100000` | Tamaño máximo de una respuesta para el LLM; los listados se recortan e indican el offset |
| `MCP_READ_ONLY` | No | `false` | `true`: solo tools de lectura (y `count_by`) |
| `MCP_TOOL_TAGS` | No | *(todas)* | Lista de recursos a exponer, p. ej. `Pcs,Devices,Incidents` |
| `BRAND_LOGO_PATH` | No | *(sin logo)* | Logo `.svg`/`.png` local (máx. 200 KB) para login, dashboard y admin |
| `METRICS_LOG_PATH` | No | `data/metrics.jsonl` | Fichero JSONL donde se añaden las métricas. Contiene IPs: protegerlo |
| `METRICS_LOG_MAX_BYTES` | No | `20971520` (20 MiB) | Al superarlo, el fichero rota (`metrics.jsonl` → `metrics.jsonl.1` → `.2`...) |
| `METRICS_LOG_MAX_FILES` | No | `5` | Ficheros rotados a conservar; el más antiguo se borra al superarlo |
| `METRICS_MEMORY_CAPACITY` | No | (automático) | Llamadas que guarda en memoria el dashboard. Sin definir, se calcula al arrancar con la memoria del contenedor o de la máquina (ver abajo), entre 2.000 y 50.000 |
| `METRICS_MEMORY_RESERVE_MB` | No | mayor de 512 MB y 25 % | Memoria que se deja libre para el sistema operativo y el resto del proceso antes de calcular |
| `METRICS_MEMORY_PERCENT` | No | `5` | Porcentaje de la memoria disponible que pueden ocupar las métricas |
| `PROACTIVANET_INSTANCES` | No | *(instancia única)* | Lista `demo,prod` → sirve varios Proactivanet por URL (`/mcp/<id>`). Ver sección de abajo |
| `ADMIN_USER` / `ADMIN_PASSWORD` | No | *(deshabilitado)* | Ambas definidas activan el panel `/admin` (dar de alta/editar/borrar instancias desde el navegador) |
| `SMTP_RELAY_HOST` / `SMTP_FROM_ADDRESS` | No | *(deshabilitado)* | Respaldo si no se configura el relay desde el propio `/admin`. Ambas definidas (aquí o en el panel) activan el envío por correo de la configuración de conexión |
| `SMTP_RELAY_PORT` | No | `25` | Puerto del relay SMTP |
| `SMTP_RELAY_STARTTLS` | No | `true` | `false` para hablar en claro (relays locales sin TLS) |
| `SMTP_RELAY_TLS_INSECURE` | No | `true` | `false` para exigir un certificado válido (por defecto no se verifica: pensado para relays internos con CA propia) |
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

**Filtros** (en una sola barra, se recuerdan en el navegador):
- **Desde**: fecha y hora, "última hora", "15 min" o "desde ahora" (útil para ver si un error vuelve a salir tras un cambio).
- **Gráficos**: ventana de 1 h, 6 h o 24 h.
- **Instancia**: todas o una sola (`cadm`, `rick`...). Filtra indicadores, gráficos, tablas y la caché.

**Qué muestra**:
- **Versión**, en la cabecera: el commit en ejecución (hash corto, fecha y mensaje) y si coincide con
  el más reciente de la rama en GitHub (comprobado cada 5 min, sin autenticación). Si no coincide,
  avisa de que hay una versión nueva sin desplegar aquí. Sin `.git` en el despliegue (p. ej. una
  imagen Docker sin el repo) se muestra como desconocida, sin romper el resto del dashboard.
- **Indicadores**: llamadas (a la API y resueltas sin llamar), % de éxito con estado, latencia p50/p95/p99, la llamada más lenta, registros obtenidos, datos recibidos, consultas desde caché y clientes.
- **Actividad por método** (GET/POST/PUT/PATCH/DELETE apilados, con marca de errores), **latencia** media y p95, e histograma de tiempos.
- **Métodos, respuestas, recursos e instancias** como barras con columnas alineadas: llamadas, errores (en rojo dentro de la barra), latencia media y registros.
- **Tools** (uso, % de error, media, p95, registros), **registro de llamadas** con filtro "solo errores", las **20 más lentas**, los **últimos 50 errores** (con la ruta real y el mensaje) y las **IPs**.
- **Caché**: cada entrada con su tipo y TTL, caducidad, aciertos y tamaño; por qué fueron a la API las que no se sirvieron de caché (nueva, caducada, invalidada por escritura, otros parámetros); botón **Vaciar caché**.
- **Consultas evitadas** por tool y tiempo ahorrado (caché + errores repetidos no reenviados).

Solo se guardan metadatos: nunca el token, la cabecera `Authorization` ni los cuerpos de petición
o respuesta. Acceso con HTTP Basic Auth: ponlo siempre detrás de HTTPS (proxy o IIS).

> [!NOTE]
> En stdio no hay IP de cliente ni dashboard. Detalle en el manual, sección 12.

## ⚡ Caché de consultas

Se activa con `CACHE_TTL_SECONDS` (p. ej. `60`). Solo guarda **respuestas GET correctas**, en memoria
y por instancia (máx. 500 entradas y `CACHE_MAX_MB`, 50 MB por defecto). Cada recurso tiene un plazo
según lo a menudo que cambia:

| Tipo | Plazo por defecto | Ejemplos | Variable |
|---|---|---|---|
| Operativo | `CACHE_TTL_SECONDS` | Incidencias, peticiones, problemas, cambios | `CACHE_TTL_SECONDS` |
| Inventario | 15 min | PCs, dispositivos, móviles, CIs, usuarios, contratos, Portfolio | `CACHE_TTL_INVENTORY_SECONDS` |
| Catálogo | 30 min | Categorías, tipos, estados, prioridades, clasificaciones | `CACHE_TTL_CATALOG_SECONDS` |
| Histórico | 1 h | Listados con `Archived=true` o solo estados cerrados/rechazados | `CACHE_TTL_HISTORY_SECONDS` |
| Sin caché | — | `Auth` | — |

`CACHE_TTL_OVERRIDES=Incidents=15,Pcs=1800` ajusta el plazo de recursos concretos.

**Invalidación selectiva**: una escritura correcta (POST/PUT/PATCH/DELETE) desde el MCP borra la caché
de su recurso y de los relacionados (tickets entre sí, inventario entre sí, CMDB y servicios), más
cualquier entrada cuya ruta contenga el id modificado. Los catálogos y lo archivado se conservan.
Lo que se cambie desde la consola de Proactivanet no invalida la caché: se refresca al caducar.

Al arrancar, el log muestra los plazos activos:

```text
Caché de consultas GET activada: operativo 60 s, inventario 900 s, catálogo 1800 s, histórico 3600 s; máx. 500 entradas.
```

## 💡 Ayudas para el LLM

Mejoras basadas en el uso real del conector (≈3.170 llamadas de un agente; resumen y estado de cada
punto en [`docs/APRENDIZAJES_USO.md`](docs/APRENDIZAJES_USO.md)):

- **Instrucciones del servidor**: al conectar, el cliente recibe una guía corta de uso (filtros, PATCH, lotes, borrados...).
- **Formato PATCH**: el esquema publica `{"operations":[{op, path, value}]}` con ejemplo. Si el LLM envía `{"Campo": "valor"}`, se convierte solo y se le avisa. Si la API rechaza el formato, se reintenta una vez como JSON Patch (array).
- **Respuestas compactas**:
  - se quitan los bloques `Links` y los campos `null` (se indica en una nota);
  - PATCH y PUT devuelven solo Id, nombre y campos modificados (`verbose=true` para la ficha completa);
  - ninguna respuesta pasa de `MAX_RESPONSE_CHARS` (100.000): los listados se recortan por registros completos y se indica el `offset` para seguir.
- **Filtros**: los de texto son **exactos**; su descripción explica el comodín `%texto%` y, si un listado vuelve vacío con un filtro exacto, la respuesta sugiere repetir con `%`. Números y fechas aceptan operadores (`>=,10`, `<>,3`, `IN(a,b)`, `BETWEEN(a,b)`, `!null`). Campos personalizados: `custom_field_filters`.
- **Errores repetidos**: un GET con 5xx se recuerda 60 s. Una escritura con 400/404/409/422 y los mismos datos se bloquea **30 s**, pero se desbloquea en cuanto otra escritura correcta toca el mismo elemento (p. ej. añadir la categoría y repetir el paso a producción). El mensaje dice cuándo se podrá repetir.
- **Pistas de error conocidas** (`src/tools/error-hints.ts`):

  | Mensaje de la API | Pista |
  |---|---|
  | *Can not modify mobile devices* / *stack device* | Usar `mobiles_get` + `mobiles_patch_by_id` (otro id); los stacks no se modifican |
  | *No data found on X with PATCH* | Ese id no existe en X; no reutilizar ids entre recursos |
  | *ElementAssociated_id must have value* | Enviarlo junto con `AssociatedTo`, o no tocar `AssociatedTo` |
  | *Portfolio ... status is incompatible* | Fases en orden y categoría por defecto antes de `portfolio_production` |
  | *Two categories within the same route* / *PadCategories_id not valid* | Una categoría por rama; usar un id de `categories_get` |
  | *El objeto que acepta valores Null...* (500) | Dato **desconocido**, no vacío; no reintentar |
  | *Status not compatible with the CI type* | Usar un estado válido para ese tipo (`cmdbstatus_get`) |
  | *ManualWarranty ... WarrantyEndDate* | Fallo de la API; rodeo documentado (otra hora y restaurar) |
  | *Path not found* | Ese campo no se modifica por PATCH |

- **Tools propias** (además de las 680 generadas):
  - `batch_patch`: el mismo PATCH sobre hasta 200 ids, al ritmo que admite la instancia (unos 60 por llamada; el resto vuelve en `pendientes`), con `dry_run` (muestra el valor actual) y resumen de correctos/fallidos por motivo. No hay borrado masivo a propósito.
  - `count_by`: recuento de un listado por un campo (p. ej. PCs por `OsName`), paginando en el servidor sin traer el listado al contexto.
- **Anotaciones MCP**: `readOnlyHint` en lecturas y `destructiveHint` en borrados; los DELETE piden confirmar con el usuario.
- **Menos tools**: `MCP_READ_ONLY=true` expone solo lecturas; `MCP_TOOL_TAGS=Pcs,Devices,Incidents` limita a esos recursos. Use **un solo conector por instancia**: dos conectores a la misma instancia duplican todas las tools.
- **Adjuntos**: las operaciones `multipart/form-data` aceptan el fichero en base64 y su nombre.

## 🎨 Imagen de marca e informes

Todas las pantallas del conector (login OAuth, `/dashboard` y `/admin`) usan la imagen de Proactivanet,
tomada de su web: azul marino `#0b2540`, azul vivo `#00a0dd`, celeste `#8fd0ea`, gris `#7d909f` y la
letra **Plus Jakarta Sans** (si está instalada; sin descargas externas por la CSP). La paleta vive
en un solo sitio, [`src/ui/brand.ts`](src/ui/brand.ts).

<table>
<tr>
<td width="50%"><img src="docs/images/16-login-oauth.png" alt="Pantalla de login OAuth con la imagen de marca"></td>
<td width="50%"><img src="docs/images/17-admin.png" alt="Panel de administración con la imagen de marca"></td>
</tr>
</table>

- **Logo**: el repositorio no incluye el logotipo oficial. Si su organización puede usarlo, defina
  `BRAND_LOGO_PATH` con un fichero `.svg` o `.png` local (máx. 200 KB): se incrusta en las tres
  pantallas como `data:` URI. Sin él se muestra el nombre en texto.
- Las pantallas indican que es un **conector independiente**, no un producto oficial de Proactivanet.
- **Informes**: la tool `report_style` devuelve la guía de diseño (colores, tipografía, componentes,
  accesibilidad y CSS base) y las instrucciones del servidor piden usarla antes de generar cualquier
  informe, página o documento con los datos del conector.
- **Prompt `informe_auditoria`**: auditoría ITAM / ITSM / ciberseguridad de solo lectura con informe
  web interactivo para dirección. En Claude aparece en el menú de prompts del conector; admite
  `cliente`, `conector`, `alcance` y `consultas`.
- **Prompt `analisis_kb`**: detecta incidencias recurrentes y brechas de KB con el mínimo consumo
  de tokens (cuenta con `count_by` antes de leer, resumen antes que detalle, solo redacta un
  borrador de KB —Síntoma / Causa Raíz / Solución— cuando hay un ticket cerrado real sin artículo
  vinculado). Admite `dias` (por defecto 30), `umbral` (por defecto 3), `categoria` y `conector`.
- **Prompt `arquitectura_catalogo`**: detecta categorías genéricas («Otros», «General»...) que
  concentran tickets y propone subcategorías, con el nº de tickets que lo justifica. No cambia el
  catálogo sin confirmación. Admite `dias` (por defecto 90), `categorias_genericas`, `umbral` (por
  defecto 5) y `conector`.
- **Cómo lanzarlos**: son prompts MCP, no skills. En Claude web / Desktop: **+** → el conector →
  el prompt. En Claude Code: `/mcp__<nombre-del-conector>__informe_auditoria` (`/mcp` o
  `claude mcp list` dan el nombre). Si no aparecen en Desktop, reconecte el conector. Detalle en
  el [manual, §19](docs/MANUAL_IMPLEMENTACION.md#cómo-lanzar-los-prompts-del-mcp).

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
- **Enviar la configuración de conexión por correo**: botón "Correo" por instancia (si hay algo
  que enviarle). Ofrece dos formas, cada una solo si está disponible en el servidor:
  - *Enlace de inicio de sesión* (OAuth): la URL del conector y el usuario (nunca la contraseña).
    Igual en Windows, Mac, Linux o móvil.
  - *Token Bearer*: la URL + token, con el comando de `claude mcp add` y el JSON para Claude
    Desktop (puente `mcp-remote`), con la ruta del fichero de configuración para Windows y para
    Mac.
  El relay SMTP (host, puerto, STARTTLS, TLS inseguro, remitente) se configura directamente desde
  el propio panel — sección "Configuración del envío de correo" — sin tocar el `.env` ni reiniciar
  el proceso; si no se guarda nada ahí, se usan `SMTP_RELAY_HOST`/`SMTP_FROM_ADDRESS` y el resto de
  variables de la tabla de arriba como respaldo. Sin ninguna de las dos, el botón no aparece.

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
- La caché es en memoria: se pierde al reiniciar y no ve los cambios hechos fuera del MCP hasta que caduca.
- Una sola instancia de Proactivanet por proceso en modo `stdio`. En modo `http` se pueden
  servir varias bajo el mismo puerto por URL (`PROACTIVANET_INSTANCES`, ver más arriba).
- Sin interfaz web para el token/host de la instancia `/mcp` clásica (ver aviso arriba); solo las
  instancias multi-tenant tienen panel, y apagado/solo-red-local por defecto. El dashboard de
  métricas es de solo lectura.
- Dashboard de métricas e IP de cliente: solo en modo HTTP (en stdio no hay IP ni dashboard).
- El cliente no sigue redirecciones (para no reenviar el token a otro host). Si Proactivanet
  responde 302 a `genericException.paw`, el MCP lo indica como **token rechazado**; en otro 3xx
  muestra a dónde redirige. Ver [Diagnóstico de un 302](docs/MANUAL_IMPLEMENTACION.md#diagnóstico-de-un-302-redirección-no-seguida).
- Los cambios de una instancia en `/admin` (token, host, ruta…) se aplican al guardar, sin reiniciar.

---

<p align="center">📘 Todo el detalle, paso a paso: <a href="docs/MANUAL_IMPLEMENTACION.md"><b>docs/MANUAL_IMPLEMENTACION.md</b></a></p>
