# Manual de implementación — MCP Proactivanet

Este manual documenta, con capturas reales, qué hace cada parte del repositorio, cómo
se verificó, y cómo instalarlo paso a paso en cada entorno de despliegue soportado.

> **Nota sobre las capturas**: las de esta sección (build, tests, generador, sesión MCP)
> son ejecuciones reales de este repositorio, hechas en el momento de escribir este
> manual. Las de **IIS** (sección 6) no pudieron capturarse en vivo porque este
> repositorio se desarrolló en un entorno Linux sin interfaz gráfica de Windows; esa
> sección describe los mismos pasos con el mismo nivel de detalle, con los comandos
> exactos a ejecutar, pero sin captura de pantalla real de IIS Manager. Se recomienda
> añadir esas capturas la primera vez que se despliegue en un Windows Server real.

## Índice

0. [Qué es (y qué no es) este proyecto](#0-qué-es-y-qué-no-es-este-proyecto)
1. [Arquitectura general](#1-arquitectura-general)
2. [Qué hay en cada carpeta del repo](#2-qué-hay-en-cada-carpeta-del-repo)
3. [El spec (`spec/swagger.json`) y el generador](#3-el-spec-specswaggerjson-y-el-generador)
4. [El cliente HTTP y el servidor MCP](#4-el-cliente-http-y-el-servidor-mcp)
5. [Despliegue con Docker](#5-despliegue-con-docker)
6. [Despliegue en IIS (Windows Server)](#6-despliegue-en-iis-windows-server)
7. [Variables de entorno — referencia completa](#7-variables-de-entorno--referencia-completa)
8. [Actualizar cuando Proactivanet publique un API nuevo](#8-actualizar-cuando-proactivanet-publique-un-api-nuevo)
9. [Seguridad](#9-seguridad)
10. [Limitaciones conocidas](#10-limitaciones-conocidas)
11. [Resolución de problemas](#11-resolución-de-problemas)
12. [Dashboard de observabilidad (solo modo HTTP)](#12-dashboard-de-observabilidad-solo-modo-http)
13. [Multi-instancia por URL (solo modo HTTP)](#13-multi-instancia-por-url-solo-modo-http)
14. [Panel de administración de instancias (solo modo HTTP)](#14-panel-de-administración-de-instancias-solo-modo-http)
15. [Publicarlo hacia Internet (nginx + TLS)](#15-publicarlo-hacia-internet-nginx--tls)
16. [Login Bearer de /mcp y publicación con Nginx Proxy Manager (recomendado)](#16-login-bearer-de-mcp-y-publicación-con-nginx-proxy-manager-recomendado)
17. [OAuth integrado: conector personalizado en el chat de Claude](#17-oauth-integrado-conector-personalizado-en-el-chat-de-claude)
18. [Ayudas para el LLM y tools propias](#18-ayudas-para-el-llm-y-tools-propias)
19. [Imagen de marca e informes](#19-imagen-de-marca-e-informes)

---

## 0. Qué es (y qué no es) este proyecto

**Este MCP no añade ninguna funcionalidad nueva a Proactivanet.** Es una capa de
traducción: expone, 1 a 1, las mismas 680 operaciones que ya existen hoy en la API REST
oficial (419 endpoints × sus métodos HTTP). No crea campos, no cambia reglas de
negocio, no agrega permisos. Lo único que cambia es **cómo se opera**: en vez de que un
desarrollador escriba código contra cada endpoint, un modelo de lenguaje (LLM) puede
invocar esas mismas operaciones de forma conversacional, con validación de parámetros y
manejo de errores ya resueltos.

Por eso, **los límites de este MCP son exactamente los límites de la API de Proactivanet
hoy**, ni más ni menos:

- Si un dato no se puede leer o escribir por API, tampoco se puede por MCP.
- Si el técnico cuyo token se usa no tiene permiso sobre una entidad, la llamada falla
  igual que fallaría llamando directamente a la API (401/403).
- Las cuotas, límites de volumen/concurrencia y bloqueos (`429`, `503`) que documenta el
  propio swagger de Proactivanet aplican igual aquí — el cliente HTTP los respeta, no
  los evita.
- Las 9 tools de subida de adjuntos (multipart) están soportadas: el fichero va en base64
  y se envía como `multipart/form-data` real.

### ¿Hay una interfaz web para configurarlo?

**Parcialmente.** La instancia "clásica" (`/mcp`, la que usa `PROACTIVANET_TOKEN`/`_HOST`/...)
sigue siendo solo por variables de entorno:

- En Docker: editando el fichero `.env` antes de `docker compose up`.
- En IIS: editando el fichero de configuración fuera del repositorio que carga el
  servicio de Windows (ver `deploy/iis/README.md`).
- En stdio local: variables de entorno del proceso que lanza el cliente MCP.

Para esa instancia no hay panel: es edición de texto plano y reiniciar el proceso para que
tome efecto.

**La gestión de instancias multi-tenant (`/mcp/<id>`) sí tiene panel web**, en `/admin`
(ver [sección 14](#14-panel-de-administración-de-instancias-solo-modo-http)): da de alta,
edita o borra instancias ahí, en caliente, sin reiniciar nada. Está **apagado por defecto**
(exige definir `ADMIN_USER`/`ADMIN_PASSWORD`) y, aunque se active, **rechaza cualquier
petición que no venga de la red local** antes incluso de mirar la contraseña — pensado
explícitamente para no ser alcanzable desde fuera, ni por error.

---

## 1. Arquitectura general

![Arquitectura](images/00-arquitectura.png)

El flujo tiene dos partes claramente separadas:

- **Generación (fila superior, offline)**: `spec/swagger.json` (el contrato oficial que
  exporta Proactivanet) se procesa una vez con el generador y produce
  `src/tools/generated/`: 680 definiciones de *tools* MCP (419 endpoints del swagger,
  varios métodos HTTP por endpoint), agrupadas en 88 ficheros por entidad/tag
  (CIs, Incidents, RFCs, Problems, Technicians, etc.).

- **Ejecución (fila inferior, en producción)**: el servidor MCP carga esas 680 tools,
  las expone a un cliente MCP (Claude u otro LLM) por `stdio` o por HTTP, valida los
  argumentos de cada llamada y los traduce a una petición real contra la API REST de
  Proactivanet a través del cliente HTTP.

El mismo servidor se puede **empaquetar y ejecutar de tres formas** (no son excluyentes,
son alternativas): como proceso directo por `stdio` (para Claude Desktop/Code locales),
como contenedor Docker en modo HTTP, o como servicio de Windows detrás de IIS.

---

## 2. Qué hay en cada carpeta del repo

```
spec/                   Contrato de la API (fuente de verdad)
  swagger.json            Swagger 2.0 exportado desde Proactivanet: 419 paths, 327 definitions
  README.md                Cómo reemplazarlo cuando Proactivanet publique una versión nueva

src/
  generator/
    generate-tools.ts      Lee spec/swagger.json y escribe src/tools/generated/
  tools/
    types.ts                Interfaz ToolDefinition (contrato entre el generador y el servidor)
    generated/              SALIDA DEL GENERADOR — no editar a mano. 88 ficheros + index.ts
  client/
    proactivanet-client.ts  Cliente HTTP genérico: arma la petición, headers, token
    errors.ts                ProactivanetApiError / ClientError / NetworkError
    proactivanet-client.test.ts   16 tests (node:test), sin red real
  server.ts                 Entrypoint: registra las 680 tools en un servidor MCP

Dockerfile                Build multi-stage para desplegar como contenedor
docker-compose.yml         Servicio Docker en modo HTTP, con healthcheck
.dockerignore / .env.example   Soporte del despliegue Docker

deploy/iis/
  web.config                Configuración de IIS (ARR reverse proxy hacia Node)
  README.md                  Pasos completos de instalación en Windows Server
  .env.example                Plantilla de variables para ese entorno

docs/
  MANUAL_IMPLEMENTACION.md  Este documento
  images/                     Capturas y diagramas usados aquí

package.json / package-lock.json / tsconfig.json   Proyecto Node.js/TypeScript (ESM, Node ≥20)
README.md                 Resumen rápido del repo (este manual entra en más detalle)
```

---

## 3. El spec (`spec/swagger.json`) y el generador

### Qué es

`spec/swagger.json` es la exportación oficial del contrato de la API REST de
Proactivanet (Administración → Gestión de accesos → API REST). Es Swagger 2.0, con:

- **419 paths** (rutas), cada una con uno o varios métodos HTTP → **680 operaciones**.
- **327 definitions** (modelos de datos, ej. `Models.UserAuth`, `KeyValuePair<Guid,PatchDocumentJSON>`).
- **88 tags** (entidades de negocio: `CIs`, `Incidents`, `RFCs`, `Problems`, `Technicians`, `Auth`...).
- Seguridad declarada como `apiKey` en un header llamado `Authorization` (no es OAuth2
  Bearer estándar, aunque el nombre del header coincida).

### Qué hace el generador

`src/generator/generate-tools.ts` lee ese JSON y, por cada operación, produce una
`ToolDefinition` (ver `src/tools/types.ts`) con: nombre único, descripción, método,
path, y un JSON Schema de entrada derivado de los parámetros `path`/`query`/`body`
del swagger (excluyendo `Authorization` y `Accept-Language`, que gestiona el servidor,
no el LLM).

Se ejecuta con:

```bash
npm run generate
```

![npm run generate](images/03-generate.png)

El generador es **determinista**: ejecutarlo dos veces sobre el mismo swagger produce
exactamente el mismo contenido en `src/tools/generated/` (verificado). Por eso esos
ficheros sí se versionan en git, aunque sean "generados": así no hace falta ejecutar
el generador en cada despliegue, solo cuando cambia `spec/swagger.json`.

Decisiones de mapeo que tomó el generador (documentadas también en los mensajes de
commit correspondientes):

- Nombres: usa el `operationId` del swagger cuando es significativo; si es genérico
  (`*_DefaultAction`) o se repite, deriva el nombre de `tag + método + path`.
- Parámetros `array` en query sin `items` definido: se tipan como array de strings,
  con el `enum` (si existe) movido a `items.enum`.
- Los 9 endpoints de subida de ficheros (`.../attachments`) se marcan con
  `contentType: "multipart/form-data"`; el servidor arma el multipart a partir del base64.
- Las propiedades `readOnly` del swagger se excluyen del body (las genera el servidor).
- Nombres de parámetro no válidos para los clientes MCP se renombran. La API de Claude solo
  acepta propiedades `^[a-zA-Z0-9_.-]{1,64}$` y **descarta la tool entera** si una no cumple.
  Proactivanet usa `$sort`, `$limit`, `$offset` y `$fields` en todas sus consultas, así que
  antes Claude Code descartaba **361 tools** (todos los listados `GET`) y no podía, por ejemplo,
  contar activos. Ahora se exponen como `sort`, `limit`, `offset` y `fields`; el nombre real se
  guarda en `apiName` del parámetro, que es el que el servidor envía a la API, y la descripción
  lo menciona (`(En la API: "$sort")`). `src/tools/schema-validity.test.ts` impide que vuelva a
  generarse un nombre inválido.
- Paginación: en las tools de listado, `limit` declara `minimum: 1, maximum: 1000` (el máximo
  por defecto del API) y `offset` declara `minimum: 0`. La descripción de la tool explica cómo
  contar.

### Paginación, conteos y caché

La API devuelve el total de registros en cabeceras (`X-Total-Count`, `X-Count` y `Link` en
modo Offset/Limit, o `Content-Range` en modo Range) y responde `206` cuando la página no trae
todos. El cliente (`parsePagination`) lee esas cabeceras y el servidor (`src/tools/pagination.ts`)
antepone al resultado de la tool una línea como:

```
[Paginación] total=720, devueltos=50, offset=0; siguiente página: offset=50, limit=50.
```

Así, para contar basta con una llamada con `limit=1`. Antes de este cambio el LLM no veía las
cabeceras y recorría la lista a ciegas hasta dar con el final.

Cuando un filtro o un offset no tiene resultados, la API de listados responde
`404 "No data found on X with GET"`. El servidor lo convierte en un resultado vacío
(`devueltos=0`), no en un error, y en el dashboard cuenta como `ok`.

**Caché (opcional, desactivada por defecto).** Sin configurar nada, cada llamada consulta
Proactivanet en vivo. Con `CACHE_TTL_SECONDS=60` (por ejemplo), una consulta GET idéntica (misma
instancia, endpoint y parámetros) repetida dentro de ese plazo se responde desde memoria
(`src/cache/response-cache.ts`):

- Solo respuestas GET correctas; los errores nunca se guardan.
- Una escritura correcta desde el MCP (POST/PUT/PATCH/DELETE) borra la caché de su recurso, de
  los recursos de su mismo ámbito (tickets; inventario; CMDB/servicios/contratos) y cualquier
  entrada cuya ruta contenga el id modificado. Los catálogos (tipos, estados, prioridades...) se
  conservan, salvo que la escritura sea en el propio catálogo (entonces se vacía la instancia).
  Los cambios hechos fuera del MCP (consola, otros usuarios) pueden tardar hasta el TTL en verse.
- El dashboard clasifica cada consulta que fue a la API: nueva, caducada, invalidada por
  escritura u otros parámetros (mismo endpoint con otro limit, filtro o campos).
- El resultado de la tool lo avisa al LLM con una línea `[Caché] Respuesta guardada hace N s`.
- Límites: `CACHE_MAX_ENTRIES` (500) y `CACHE_MAX_MB` (50), con descarte LRU. Solo memoria.
- El plazo depende de cuánto cambia cada tipo de elemento (clasificado por recurso del swagger):

  | Tipo | Ejemplos | Plazo |
  |---|---|---|
  | operativo | Incidents, Problems, RFCs, TasksMilestones, QuickIssues | `CACHE_TTL_SECONDS` |
  | inventario | Pcs, Devices, Software, CIs, Users, Contracts, Suppliers | `CACHE_TTL_INVENTORY_SECONDS` (900) |
  | histórico | Incidents/Problems/RFCs con `Archived=true` o solo estados finales (`Status=Closed`...) | `CACHE_TTL_HISTORY_SECONDS` (3600) |
  | catálogo | Types, Status, Priorities, Categories, CustomFields, Locations, SLAs | `CACHE_TTL_CATALOG_SECONDS` (1800) |
  | sin caché | Auth | — |

  `CACHE_TTL_OVERRIDES=Incidents=15,Pcs=900` ajusta recursos concretos (0 = no cachear). Con
  `CACHE_TTL_SECONDS` vacío o 0 la caché está apagada entera. La tabla de caché del dashboard
  muestra el tipo y el TTL de cada entrada. Si se cambia un catálogo desde la consola de
  Proactivanet, se puede ver al instante pulsando «Vaciar caché».

**Formato de filtros y escrituras (lo que ve el LLM).** El generador corrige huecos del swagger
para que el LLM pueda construir peticiones válidas:

- Filtros de búsqueda (query sin `$`) de tipo número, fecha o id: se exponen como texto con los
  operadores de la API (`>=,10`, `<>,3`, `IN(a,b)`, `BETWEEN(a,b)`, `!null`, fechas `yyyy-mm-dd`).
- Filtros por campo personalizado (`cf.<id>.value` / `cf.<id>.view`, en `cis_get` e
  `incidents_get`): parámetro `custom_field_filters` = `[{customFieldId, by, filter}]`.
- PATCH: body `{"operations":[{"op":"replace","path":"/Campo","value":...}]}`; en
  `*_patch_custom_fields_by_id`, `[{"Key":"<CustomField_id>","Value":{"operations":[...]}}]`. Si la
  API rechaza ese formato al deserializarlo, el servidor reintenta una vez con el array sin envolver
  (JSON Patch) y lo deja en el log.
- Valor de campo personalizado (`Value`): admite texto, número, fecha o código (no solo objeto).
- Objetos de escritura cerrados (`additionalProperties: false`, la API rechaza miembros
  desconocidos) y con los límites del swagger (`maxLength`, `minimum`, `pattern`...).
- Adjuntos (`*_post_attachments_by_id`): multipart real; el fichero en base64 y su nombre en
  `FileData_name`. Los DELETE que llevan body (relaciones de CI, entre otros) lo envían.

**Errores internos de Proactivanet (5xx).** Algunos endpoints fallan en el propio Proactivanet
para registros concretos. Por ejemplo, `GET /api/Incidents/{id}/sources` responde `500 "El objeto
que acepta valores Null debe tener un valor"`, una excepción de .NET al leer un campo vacío de
ese registro. No depende de los parámetros que envía el MCP: el endpoint solo exige el id. Para
que el LLM no lo reintente en bucle:
- El mensaje de error le indica que no repita la llamada, que continúe con los demás registros y
  que informe de cuál falló.
- Si repite la misma consulta GET en menos de 60 s, se le devuelve el mismo error sin volver a
  llamar a la API. En el dashboard aparece como "error (repetido)". No aplica a `503`
  (sobrecarga, sí tiene sentido reintentar más tarde) ni a escrituras.
- El dashboard muestra la **ruta real con el id** (columna "Ruta (con id)"), sin querystring,
  para identificar el registro que falla y reportarlo a Proactivanet.

**Depuración desde el dashboard** (sección 12):
- Filtro **Desde** para todo el panel, con botones *Todo*, *Última hora*, *Últimos 15 min* y
  *Desde ahora*. Este último sirve para comprobar si un error deja de aparecer después de un
  cambio. Se recuerda entre recargas.
- **Registro de llamadas**: las últimas 100 en orden cronológico, con la opción *solo errores*,
  e indicando cuáles se respondieron desde caché.
- Todas las tablas se ordenan haciendo clic en la cabecera (otro clic invierte el orden).
- Panel **Caché de consultas**: qué endpoints hay guardados (con sus parámetros), cuándo se
  guardaron, cuándo caducan, aciertos, tamaño, tasa de aciertos y botón *Vaciar caché*. El botón
  exige una cabecera propia y el mismo origen, para que otra web no pueda activarlo.
- Las métricas siguen sin guardar parámetros ni respuestas. Solo el panel de caché muestra los
  parámetros de las consultas guardadas en ese momento, porque forman la clave; el dashboard
  exige login y no se publica a Internet.

---

## 4. El cliente HTTP y el servidor MCP

### Compilar y testear

```bash
npm ci
npm run build
```

![npm run build](images/01-build.png)

```bash
npm test
```

![npm test](images/02-test.png)

Los 16 tests del cliente HTTP (`src/client/proactivanet-client.test.ts`) cubren, sin
red real (usan un `fetch` simulado): construcción de la URL con parámetros de ruta y
query, envío de JSON, el prefijo configurable del token, errores 400/401/429 (con
`Retry-After`)/503, que una redirección no se sigue, y — el más importante — que **el
token nunca aparece en ningún mensaje de error ni en el cuerpo de respuesta capturado**.

### Arrancar el servidor y probarlo por stdio

```bash
PROACTIVANET_TOKEN=un-token-valido node dist/server.js
```

Sin transporte HTTP (por defecto), el servidor habla el protocolo MCP por `stdio`: lee
peticiones JSON-RPC de `stdin` y responde por `stdout`; cualquier log de diagnóstico va
a `stderr`, nunca a `stdout` (si no, rompería el protocolo). Así se ve una sesión real
contra el servidor (con un token de prueba, sin red):

![Sesión MCP por stdio](images/04-server-stdio.png)

Se observa: el `initialize` del protocolo, una llamada a una tool con un parámetro
obligatorio ausente (devuelve error claro, no una excepción), una tool inexistente
(error estándar MCP `-32602`), y que el token de prueba no aparece en ninguna salida.

### Modo HTTP

Con `MCP_TRANSPORT=http`, el mismo servidor expone:

- `GET /health` → `200 {"status":"ok"}`
- `POST /mcp` → protocolo MCP sobre HTTP (Streamable HTTP), usado por Docker e IIS.

Este modo **no tiene autenticación propia**: quien alcance el puerto puede operar con
el token configurado en el servidor. Ver [seguridad](#9-seguridad).

---

## 5. Despliegue con Docker

### Paso a paso

```bash
cp .env.example .env
```

Edita `.env` y rellena `PROACTIVANET_TOKEN` (y `PROACTIVANET_BASE_PATH` si vas a
producción: `/proactivanet` en vez de `/panet`). El resto de variables ya traen un
default razonable.

```bash
docker compose up -d --build
```

Esto construye la imagen (`Dockerfile`, multi-stage: una etapa compila TypeScript con
las dependencias de desarrollo, la etapa final solo copia `dist/` y las dependencias de
producción, y corre como usuario no root) y levanta el contenedor en modo HTTP, puerto
`3000` por defecto.

Verificar que está arriba:

```bash
curl http://localhost:3000/health
# {"status":"ok"}
```

Ver logs:

```bash
docker compose logs -f
```

Parar:

```bash
docker compose down
```

### Qué hace cada fichero

- **`Dockerfile`**: build multi-stage. La imagen final no contiene `spec/`, `src/` ni
  dependencias de desarrollo — solo `dist/` compilado y lo necesario para ejecutarlo.
- **`docker-compose.yml`**: pasa todo el `.env` al contenedor (el propio servidor valida los
  tokens al arrancar), healthcheck contra `/health` usando el propio
  Node (la imagen alpine no trae `curl`/`wget`), `init: true` para que `docker stop`
  cierre el proceso limpio (el servidor no gestiona `SIGTERM` por sí mismo).
- **`.dockerignore`**: excluye `spec/`, `*.md`, `.git`, `node_modules`, `.env` — nada de
  eso hace falta dentro de la imagen ni debe poder filtrarse a ella.

Verificado en este repositorio: build real de la imagen, arranque con un token de
prueba, `GET /health` → 200, `POST /mcp` con `initialize` → responde con las 680 tools,
y sin token el proceso termina con un mensaje de error claro.

---

## 6. Despliegue en IIS (Windows Server)

> Documentado con el mismo detalle que Docker, pero **sin capturas reales** de IIS
> Manager: este repositorio se desarrolló en un contenedor Linux sin GUI de Windows.
> Los comandos y la configuración (`deploy/iis/web.config`) sí se verificaron (XML
> válido, build real), pero no el comportamiento de IIS/ARR en un Windows Server real.

### Por qué reverse proxy y no iisnode

Se eligió que IIS actúe solo como **reverse proxy** (módulo ARR + URL Rewrite) hacia un
proceso Node independiente, en vez de `iisnode` (que aloja Node directamente dentro de
IIS). Motivo: `iisnode` tiene mantenimiento limitado y bufferiza las respuestas, lo cual
rompe el streaming que usa el transporte HTTP del SDK MCP (Server-Sent Events). Con ARR
configurado con `responseBufferLimit="0"`, las respuestas llegan al cliente tal cual las
emite Node.

### Pasos (resumen — el detalle completo con cada comando está en `deploy/iis/README.md`)

1. **Instalar Node.js 22 LTS** en el servidor.
2. **Obtener el código y compilarlo**: `git clone`, `npm ci`, `npm run build`.
3. **Crear el fichero de configuración con el token**, fuera del repositorio (con ACL
   restringida por SID), para no dejar el secreto en el árbol de archivos desplegado.
4. **Probar el proceso a mano** antes de convertirlo en servicio (`node --env-file=... dist/server.js`,
   confirmar `GET /health`).
5. **Registrar el servicio de Windows con NSSM**, apuntando a `node dist/server.js`,
   con `MCP_TRANSPORT=http`, `MCP_HOST=127.0.0.1` y el resto de variables.
6. **Instalar IIS + los módulos ARR y URL Rewrite** (enlaces de descarga de Microsoft
   en el README de `deploy/iis/`).
7. **Crear el sitio en IIS**: una carpeta vacía que solo contiene `deploy/iis/web.config`,
   con un pool sin runtime administrado (el sitio no ejecuta código .NET, solo reenvía).
8. **Verificar**: `Invoke-RestMethod` contra `/health` y un `initialize` MCP contra `/mcp`
   desde el dominio público del sitio.
9. **Actualizar** cuando cambie el código o el swagger: parar el servicio, `git pull`,
   `npm ci`, `npm run build`, reiniciar el servicio.

El documento completo (`deploy/iis/README.md`) incluye los comandos PowerShell/NSSM
exactos, la gestión de HTTPS, una sección de seguridad y una de resolución de problemas
propia de IIS/ARR.

**Pendiente de verificar en un Windows Server real** (listado también en ese README):
que ARR acepte `web.config` con los módulos instalados, que el streaming SSE no se
corte, la sintaxis exacta de los comandos NSSM/`icacls`/`New-Website` tal como se
ejecutarían allí, y el comportamiento de reinicio automático del servicio.

---

## 7. Variables de entorno — referencia completa

| Variable | Obligatoria | Default | Dónde se usa | Descripción |
|---|---|---|---|---|
| `PROACTIVANET_TOKEN` | **Sí**, salvo con `PROACTIVANET_INSTANCES` o con el panel `/admin` (modo HTTP) | — | cliente HTTP | Token de la API. Sin él, el proceso no arranca; en esos dos casos sí arranca, pero sin la ruta `/mcp` (solo `/mcp/<id>`). |
| `PROACTIVANET_HOST` | No | `celsoalexdiaz.proactivanet.com` | cliente HTTP | Host de la instancia de Proactivanet. |
| `PROACTIVANET_BASE_PATH` | No | `/panet` | cliente HTTP | `/panet` = demo, `/proactivanet` = producción. |
| `PROACTIVANET_SCHEME` | No | `https` | cliente HTTP | `http` solo para pruebas locales. |
| `PROACTIVANET_TOKEN_PREFIX` | No | *(vacío)* | cliente HTTP | Texto antepuesto al token en `Authorization` (apiKey, no Bearer estándar). |
| `PROACTIVANET_ACCEPT_LANGUAGE` | No | `es` | cliente HTTP | Header `Accept-Language` de cada petición. |
| `PROACTIVANET_MAX_PER_MINUTE` / `_MAX_WRITES_PER_MINUTE` | No | `300` / `60` | cliente HTTP | Peticiones y escrituras por minuto hacia cada Proactivanet. Ver «Límite de ritmo por instancia» más abajo. |
| `PROACTIVANET_MAX_CONCURRENT` / `_MAX_CONCURRENT_WRITES` | No | `5` / `2` | cliente HTTP | Peticiones y escrituras simultáneas hacia cada Proactivanet. |
| `PROACTIVANET_MAX_QUEUE_SECONDS` | No | `25` | cliente HTTP | Espera máxima en cola antes de rechazar la petición sin enviarla. |
| `PROACTIVANET_<ID>_MAX_...` | No | hereda la genérica | cliente HTTP (modo multi-instancia) | Cualquiera de los cinco límites anteriores, solo para esa instancia. |
| `MCP_TRANSPORT` | No | `stdio` | servidor | `http` para Docker/IIS; cualquier otro valor (u omitido) usa stdio. |
| `MCP_HOST` | No | `127.0.0.1` | servidor (modo http) | Debe ser `0.0.0.0` dentro de un contenedor para ser alcanzable. |
| `PORT` | No | `3000` | servidor (modo http) | Puerto del endpoint `/mcp` y `/health`. |
| `MCP_AUTH_TOKEN` | No (sí si se publica fuera de una red de confianza) | *(vacío = sin login)* | servidor (modo http) | Token(s) Bearer que el cliente MCP debe enviar en `Authorization` para usar `/mcp` y `/mcp/<id>`. Mínimo 32 caracteres; varios separados por comas para rotar. Ver [sección 16](#16-login-bearer-de-mcp-y-publicación-con-nginx-proxy-manager-recomendado). |
| `PROACTIVANET_<ID>_MCP_AUTH_TOKEN` | No | hereda `MCP_AUTH_TOKEN` | servidor (modo http) | Token(s) propios de `/mcp/<id>`; sustituyen a `MCP_AUTH_TOKEN` en esa ruta. |
| `DASHBOARD_USER` | No | *(vacío = dashboard deshabilitado)* | servidor (modo http) | Usuario del login del dashboard. Debe definirse junto con `DASHBOARD_PASSWORD`. Ver [sección 12](#12-dashboard-de-observabilidad-solo-modo-http). |
| `DASHBOARD_PASSWORD` | No | *(vacío = dashboard deshabilitado)* | servidor (modo http) | Contraseña del login del dashboard. Ambas variables deben estar definidas, si no el dashboard queda apagado. |
| `METRICS_LOG_PATH` | No | `data/metrics.jsonl` | servidor (ambos modos) | Fichero JSONL donde se añade una línea por llamada a tool. Contiene IPs de clientes: protegerlo. Rota solo según `METRICS_LOG_MAX_BYTES`/`_FILES`; para retención por antigüedad, limpiar aparte (p. ej. cron con `find -mtime`). |
| `METRICS_LOG_MAX_BYTES` | No | `20971520` (20 MiB) | servidor | Tamaño máximo del fichero activo antes de rotar a `metrics.jsonl.1`. |
| `METRICS_LOG_MAX_FILES` | No | `5` | servidor | Ficheros rotados a conservar (`.1` a `.N`); al superarlo se borra el más antiguo. |
| `METRICS_MEMORY_CAPACITY` | No | (automático) | servidor | Llamadas que se guardan en memoria para el dashboard. Si se define, se salta el cálculo automático. |
| `METRICS_MEMORY_RESERVE_MB` | No | mayor de 512 MB y 25 % | servidor | Memoria reservada para el sistema operativo y el proceso antes de calcular la capacidad. |
| `METRICS_MEMORY_PERCENT` | No | `5` | servidor | Porcentaje de la memoria disponible que pueden ocupar las métricas. |
| `PROACTIVANET_INSTANCES` | No | *(instancia única)* | servidor (modo http) | Lista de ids separados por comas (p. ej. `demo,prod`). Activa el modo multi-instancia: ver [sección 13](#13-multi-instancia-por-url-solo-modo-http). |
| `PROACTIVANET_<ID>_TOKEN` | Sí, una por cada id de `PROACTIVANET_INSTANCES` | — | cliente HTTP (modo multi-instancia) | Token de esa instancia. Obligatoria por instancia; nunca hereda `PROACTIVANET_TOKEN`. |
| `PROACTIVANET_<ID>_HOST` / `_BASE_PATH` / `_SCHEME` / `_TOKEN_PREFIX` / `_ACCEPT_LANGUAGE` | No | hereda el `PROACTIVANET_*` genérico de arriba | cliente HTTP (modo multi-instancia) | Igual que su homónima sin prefijo, pero solo para esa instancia. |
| `ADMIN_USER` | No | *(vacío = panel deshabilitado)* | servidor (modo http) | Usuario de Basic Auth del panel `/admin`. Debe definirse junto con `ADMIN_PASSWORD`. Ver [sección 14](#14-panel-de-administración-de-instancias-solo-modo-http). |
| `ADMIN_PASSWORD` | No | *(vacío = panel deshabilitado)* | servidor (modo http) | Contraseña de Basic Auth del panel `/admin`. |
| `ADMIN_INSTANCES_PATH` | No | `data/instances.json` | servidor (modo http) | Fichero donde el panel guarda las instancias que da de alta (contiene tokens: misma sensibilidad que `.env`). |
| `ADMIN_SETTINGS_PATH` | No | `data/settings.json` | servidor (modo http) | Fichero donde el panel guarda ajustes editados desde él (hoy, la configuración del relay SMTP). Sin credenciales (el relay no usa usuario/contraseña), pero se crea con permiso 0600 igualmente. |
| `SMTP_RELAY_HOST` | No | *(deshabilitado)* | servidor (modo http) | Respaldo si no se configura el relay desde el propio `/admin` (sección "Configuración del envío de correo", `data/settings.json`). Junto con `SMTP_FROM_ADDRESS`, activa el envío por correo de la configuración de conexión. |
| `SMTP_RELAY_PORT` | No | `25` | servidor | Puerto del relay SMTP. |
| `SMTP_RELAY_STARTTLS` | No | `true` | servidor | `false` para hablar en claro, sin STARTTLS (relays locales sin TLS). |
| `SMTP_RELAY_TLS_INSECURE` | No | `true` | servidor | `false` para exigir un certificado TLS válido del relay; por defecto NO se verifica (pensado para un relay interno con CA propia). |
| `SMTP_FROM_ADDRESS` | No | *(deshabilitado)* | servidor | Dirección "De:" de los correos que envía `/admin`. |
| `MAX_RESPONSE_CHARS` | No | `100000` | servidor | Tamaño máximo de una respuesta para el LLM; los listados se recortan e indican el offset. |
| `MCP_READ_ONLY` | No | `false` | servidor | `true`: solo se exponen las tools de lectura (y `count_by`). |
| `MCP_TOOL_TAGS` | No | *(todas)* | servidor | Recursos (tags) a exponer, separados por comas: `Pcs,Devices,Incidents`. |
| `BRAND_LOGO_PATH` | No | *(sin logo)* | servidor | Logo `.svg`/`.png` local (máx. 200 KB) incrustado en login, dashboard y admin. |

### Límite de ritmo por instancia

`src/client/request-limiter.ts` controla todas las llamadas antes de que salgan:

- **Un cupo por Proactivanet de destino** (esquema + host + ruta base). Instancias con destinos
  distintos no se afectan. Si dos ids apuntan al mismo, comparten cupo y se aplica el límite más estricto.
- Lo que no cabe **espera en cola**. Si no puede salir a tiempo, se rechaza con «Petición NO enviada»,
  que se puede repetir sin riesgo de duplicar.
- Además de los límites por minuto, separa las salidas: como mucho 5 por segundo y 2 escrituras por
  segundo, salvo que se configuren límites por minuto mayores.
- Tras un `429` o `503`, **pausa ese destino** lo que indique `Retry-After` (30 s o 10 s si no viene;
  máximo 15 min, y entonces vuelve a probar). No reintenta por su cuenta.
- Las instancias del panel `/admin` usan los límites genéricos. Subir un límite requiere reiniciar.
- **No cubre**: otras aplicaciones que usen la misma API, ni varios procesos del MCP a la vez (cada uno
  tiene su cupo), ni cuotas o límites de la instancia menores que los configurados aquí.

El token (y en general cualquier secreto) **nunca se pega en texto plano** en chats,
commits o logs: en Docker se inyecta vía `.env` (ignorado por git), y en IIS vía el
fichero de configuración fuera del repositorio que describe `deploy/iis/README.md`.

---

## 8. Actualizar cuando Proactivanet publique un API nuevo

1. Exportar el swagger actualizado (Administración → Gestión de accesos → API REST).
2. Reemplazar `spec/swagger.json` con el nuevo export completo (no editar a mano).
3. `npm run generate` y revisar el diff de `src/tools/generated/` antes de hacer commit.
4. `npm run build && npm test`.
5. Redeploy:
   - Docker: `docker compose up -d --build`.
   - IIS: parar el servicio NSSM, `git pull`, `npm ci`, `npm run build`, reiniciar el servicio.

---

## 9. Seguridad

- En modo HTTP (Docker/IIS), `/mcp` exige un token Bearer **solo si `MCP_AUTH_TOKEN` está
  definida** ([sección 16](#16-login-bearer-de-mcp-y-publicación-con-nginx-proxy-manager-recomendado)).
  Sin ella, cualquiera que alcance el puerto puede operar la API de Proactivanet con el token
  del servidor (el proceso lo avisa al arrancar con una línea `AVISO: ... SIN login`). Para
  publicarlo fuera de una red de confianza: `MCP_AUTH_TOKEN` + TLS delante.
- El token nunca se loguea: verificado con tests automáticos (`proactivanet-client.test.ts`)
  y con una sesión MCP real (sección 4) en la que un token de prueba no aparece en
  ninguna salida de `stdout`/`stderr`.
- `spec/swagger.json` y el código fuente no entran en la imagen Docker final ni se
  exponen por HTTP; solo viaja el `dist/` compilado.

---

## 10. Limitaciones conocidas

- **Caché en memoria**: se pierde al reiniciar y no ve los cambios hechos desde la consola de
  Proactivanet hasta que caduca la entrada (ver sección 12, "Caché").
- **Una sola instancia de Proactivanet por proceso en modo `stdio`**: cada proceso stdio
  atiende a un único cliente MCP conectado, con un único Proactivanet. En modo `http` esto
  ya no aplica: `PROACTIVANET_INSTANCES` permite servir varias bajo el mismo puerto,
  seleccionadas por URL (`/mcp/<id>`) — ver [sección 13](#13-multi-instancia-por-url-solo-modo-http).
- **Validación en vivo pendiente**: todo lo documentado aquí se probó con tokens de
  prueba, sin red hacia `celsoalexdiaz.proactivanet.com`. La primera llamada real con un
  token válido debe hacerse con cuidado (empezar por operaciones `GET` de solo lectura).

---

## 11. Resolución de problemas

| Síntoma | Causa probable | Solución |
|---|---|---|
| El proceso termina al arrancar con "Falta PROACTIVANET_TOKEN" | No se definió la variable, y tampoco `PROACTIVANET_INSTANCES` ni el panel `/admin` | Definirla en `.env` (Docker) o en el fichero de configuración del servicio (IIS) |
| `npm run build` falla con errores de TypeScript | `node_modules` desactualizado o corrupto | `rm -rf node_modules && npm ci` |
| `docker build` falla en `npm ci` con errores de TLS/certificado | Proxy de red que intercepta TLS (típico de sandboxes/CI) | No ocurre en un host normal con salida directa a npm registry; si el host sí tiene un proxy TLS, inyectar su CA (`NODE_EXTRA_CA_CERTS`) en el build |
| Respuesta HTTP se corta o llega bufferizada (modo HTTP / IIS) | ARR sin `responseBufferLimit="0"` o usando iisnode | Usar la configuración de `deploy/iis/web.config` tal cual, no iisnode |
| Una tool de subida de adjuntos falla con error de validación | El fichero no está en base64 o falta su nombre | Enviar el contenido en base64 (sin o con prefijo `data:`) y el nombre en `<campo>_name` |
| Se lee un dato antiguo tras cambiarlo en la consola | La respuesta salió de la caché | Esperar al TTL de su tipo, bajarlo con `CACHE_TTL_OVERRIDES` o usar "Vaciar caché" en `/dashboard` |
| `/dashboard` responde 404 | Falta `DASHBOARD_USER` o `DASHBOARD_PASSWORD` (el dashboard queda apagado a propósito), o el proceso no está en `MCP_TRANSPORT=http` | Definir ambas variables y reiniciar el proceso |
| El login del dashboard dice «Usuario o contraseña incorrectos» | Usuario o contraseña distintos a las variables (o al id y token MCP de la instancia) | Revisar ambos valores; tras 5 fallos, esa IP queda bloqueada 15 minutos |
| El login del dashboard dice «Origen no permitido» | El proxy delante cambia la cabecera `Host` | Configurar el proxy para conservar el `Host` original |
| El dashboard no muestra el histórico tras reiniciar | `METRICS_LOG_PATH` apunta a otra ruta, o el contenedor no conserva `data/` | Fijar la ruta con un volumen persistente o revisar el log de arranque (`Métricas: N eventos cargados`) |
| Todas las tools devuelven «Token rechazado por Proactivanet (302 a la página de error genérico)» | Proactivanet no acepta el token de esa instancia: caducado, revocado, generado en otro entorno o pegado con espacios. La API responde 302 a `/panet/common/exceptions/genericException.paw` cuando el token no es válido (sin header `Authorization` responde 401) | Generar un token nuevo en esa instancia de Proactivanet y pegarlo en `/admin` (o en `PROACTIVANET[_<ID>]_TOKEN`). Dejar vacío el prefijo de Authorization salvo que la instancia lo pida. Ver [Diagnóstico de un 302](#diagnóstico-de-un-302-redirección-no-seguida) |
| Todas las tools devuelven «Redirección no seguida (3xx)… El servidor redirige a: …» | `PROACTIVANET_SCHEME`, `PROACTIVANET_HOST` o `PROACTIVANET_BASE_PATH` no apuntan a la URL definitiva de la API | Comparar la URL de «redirige a» con la configurada y corregir la que difiera. Ver [Diagnóstico de un 302](#diagnóstico-de-un-302-redirección-no-seguida) |
| He cambiado el token o el host de una instancia en `/admin` y sigue fallando | Normalmente el valor nuevo también es incorrecto: al guardar, el cambio se aplica al momento, sin reiniciar | Repetir la consulta: si el error persiste, revisar el valor guardado. Reiniciar no cambia nada |
| Un prompt del MCP (`informe_auditoria`, `analisis_kb`, `arquitectura_catalogo`) no aparece en Claude Desktop, o Claude dice que «no existe esa skill» | Es un prompt MCP, no una skill; o el conector se conectó antes de desplegar la versión con prompts; o no está activo en ese chat | Ver [Cómo lanzar los prompts del MCP](#cómo-lanzar-los-prompts-del-mcp) |

### Diagnóstico de un 302 (redirección no seguida)

El cliente **no sigue redirecciones** (`redirect: "manual"`), a propósito: seguirlas podría
reenviar el token a otro host. Un 3xx se devuelve como error, y el mensaje incluye a dónde
redirige Proactivanet (solo esquema, host y ruta; nunca la query, que puede llevar sesiones).

| Destino de la redirección | Qué significa |
|---|---|
| `…/panet/common/exceptions/genericException.paw` | **Token rechazado.** El MCP lo reporta como «Token rechazado por Proactivanet». La configuración de host y ruta es correcta |
| `…/panet/library/loginform/default.paw…` | La URL llega a la consola web, no a la API: revisar `PROACTIVANET_BASE_PATH` (la API vive en `<base>/api/...`) |
| `https://…` cuando se configuró `http` | Falta `PROACTIVANET_SCHEME=https` |
| Otro host | `PROACTIVANET_HOST` no es el definitivo (alias, dominio antiguo…) |

Comprobación manual, sin token real (no envía credenciales):

```bash
H=https://<instancia>.proactivanet.com/panet
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' -H 'Accept: application/json' "$H/api/auth/info"
# 401            -> host, esquema y ruta correctos (falta token, como se espera)
curl -s -o /dev/null -w '%{http_code} %{redirect_url}\n' -H 'Accept: application/json' -H 'Authorization: x' "$H/api/auth/info"
# 302 -> …/genericException.paw  -> así responde Proactivanet a un token no válido
```

Si con la URL configurada sale 401 sin token, y el MCP devuelve 302 a `genericException.paw`,
el problema es el token de esa instancia y no el despliegue.

Caso real (diciembre de 2026): una instancia del panel devolvía 302 en todas las consultas,
mientras otra instancia del mismo servidor funcionaba. Host, esquema y ruta eran correctos; el
token no era válido para ese entorno. Se resolvió pegando un token nuevo en `/admin`, sin
reiniciar. El mensaje antiguo («revise PROACTIVANET_SCHEME, PROACTIVANET_HOST y
PROACTIVANET_BASE_PATH») llevaba a buscar el fallo en el sitio equivocado; por eso ahora el MCP
distingue el token rechazado y muestra el destino de la redirección.

---

## 12. Dashboard de observabilidad (solo modo HTTP)

### Qué es

Un panel de **solo lectura** que sirve el mismo proceso HTTP, en el mismo puerto que `/mcp`
(no hay proceso ni puerto nuevo). Sirve para saber si hay errores, cuántas interacciones se
producen, qué tools tardan más y qué IP ha interactuado con el servidor.

**Limitación: solo existe en modo HTTP.** En stdio no hay IP de cliente ni dashboard (el
proceso lo lanza directamente el cliente MCP, sin red).

### Qué muestra

![Dashboard: indicadores y actividad por método](images/10-dashboard-resumen.png)

- **Filtros**: desde una fecha/hora, ventana de los gráficos (1 h, 6 h, 24 h) e **instancia**
  (todas o una). Se recuerdan en el navegador de cada persona.
- **Versión**, en la cabecera: commit en ejecución (hash corto, fecha, mensaje) leído con `git`
  desde el propio despliegue (memoizado: no cambia hasta reiniciar), comparado cada 5 min contra
  el más reciente de la rama en GitHub (`api.github.com`, sin autenticación, mismo criterio que
  `mcp-proactivanet-actualizar.sh`: `main` si existe o si no la rama por defecto). "Al día" si
  coinciden; aviso si GitHub tiene un commit distinto; "desconocida" si no hay `.git` en el
  despliegue (p. ej. imagen Docker) o falla la consulta a GitHub — nunca rompe el resto del panel.
  Implementado en `src/metrics/version-info.ts`.
- **Indicadores**: llamadas (a la API y resueltas sin llamar), % de éxito con estado, latencia
  p50/p95/p99, la llamada más lenta, registros obtenidos, datos recibidos, consultas desde
  caché y clientes.
- **Gráficos** (SVG sin librerías): actividad por método HTTP apilada con marca de errores,
  latencia media y p95, histograma de tiempos.
- **Barras con columnas alineadas**: métodos HTTP, respuestas (2xx, caché, 4xx, 5xx, error
  repetido), recursos más consultados e instancias, con llamadas, errores, latencia media y
  registros.

![Recursos más consultados](images/11-dashboard-recursos.png)

- **Tablas ordenables**: tools, registro de las últimas 100 llamadas (con "solo errores"), las
  20 más lentas, los últimos 50 errores, IPs.
- **Caché**: entradas con tipo y TTL, caducidad, aciertos y tamaño; motivo de las consultas que
  fueron a la API; consultas evitadas por tool y tiempo ahorrado; botón "Vaciar caché".

![Caché de consultas y consultas evitadas](images/12-dashboard-cache.png)

Con el selector **Instancia** todo el panel se limita a esa instancia:

![Filtro por instancia](images/15-dashboard-instancia.png)

La página se refresca sola cada 10 segundos (polling simple).

### Caché

Se activa con `CACHE_TTL_SECONDS`. Solo respuestas GET correctas, en memoria, por instancia.
Plazos por tipo: operativo (`CACHE_TTL_SECONDS`), inventario 900 s, catálogo 1800 s,
histórico (archivado o solo estados cerrados) 3600 s; `Auth` nunca. Ajustes:
`CACHE_TTL_INVENTORY_SECONDS`, `CACHE_TTL_CATALOG_SECONDS`, `CACHE_TTL_HISTORY_SECONDS`,
`CACHE_TTL_OVERRIDES=Recurso=segundos,...` y `CACHE_MAX_MB`. Una escritura correcta desde el
MCP invalida su recurso, los relacionados y las entradas que contienen el id modificado; los
catálogos y lo archivado se conservan.

### Activación (apagado por defecto)

| Variable | Obligatoria | Default | Descripción |
|---|---|---|---|
| `DASHBOARD_USER` | Sí, junto con la otra | *(vacío)* | Usuario del login |
| `DASHBOARD_PASSWORD` | Sí, junto con la otra | *(vacío)* | Contraseña del login |

- **Ambas definidas**: `/dashboard` queda activo y se entra por `/dashboard/login`. Con estas
  credenciales se ven todas las instancias; con el id de una instancia y su token MCP, solo esa.
- La sesión dura 12 horas y se cierra con «Cerrar sesión», al reiniciar el servidor o, si se entró
  con una instancia, al rotar su token. Tras 5 fallos en el formulario, la IP se bloquea 15 minutos.
- Los scripts pueden seguir enviando esas credenciales por HTTP Basic, sin cookie.
- **Falta cualquiera**: todas las rutas `/dashboard*` responden **404**, igual que una ruta
  inexistente. No se revela que la funcionalidad existe.

```bash
MCP_TRANSPORT=http
DASHBOARD_USER=operador
DASHBOARD_PASSWORD=una-contraseña-larga
```

Comprobación rápida:

```bash
curl -i http://127.0.0.1:3000/dashboard                  # 303 a /dashboard/login
curl -i -u operador:una-contraseña-larga http://127.0.0.1:3000/dashboard   # 200, HTML
```

Endpoints JSON del dashboard (con sesión abierta o HTTP Basic; si no, 401): `/dashboard/api/summary`,
`/dashboard/api/timeseries?bucket=1&window=60` (minutos), `/dashboard/api/slowest?limit=`,
`/dashboard/api/errors?limit=`, `/dashboard/api/ips?limit=`, `/dashboard/api/calls?limit=&errors=1`
y `/dashboard/api/cache`. Todos aceptan `since=<epoch ms>` e `instance=<id>`.

> **Las credenciales y la cookie viajan en claro** salvo que haya HTTPS delante. Publique el dashboard siempre
> detrás de un proxy o IIS con TLS, nunca directamente.

### Qué se registra (y qué no)

Por cada llamada a una tool se guarda **solo metadatos**, en memoria y en el fichero JSONL:

| Campo | Contenido |
|---|---|
| `ts` | Inicio de la llamada, epoch en ms |
| `tool`, `method`, `path` | Nombre de la tool, método y **plantilla** de la ruta (`/api/incidents/{incidentId}`, nunca los valores) |
| `durationMs` | Duración de la llamada |
| `outcome` | `ok` o `error` |
| `httpStatus` | Código HTTP devuelto por la API de Proactivanet (si lo hubo) |
| `errorMessage` | Mensaje de error ya saneado y truncado a 300 caracteres |
| `clientIp` | IP del cliente en modo HTTP; `null` en stdio |

Ejemplo de una línea del fichero:

```json
{"ts":1797005297890,"tool":"auth_info","method":"GET","path":"/api/auth/info","durationMs":18.5,"outcome":"ok","httpStatus":200,"clientIp":"203.0.113.7"}
```

**Nunca se registra** el token de Proactivanet, la cabecera `Authorization` ni el cuerpo de la
petición o de la respuesta. Hay dos capas: el módulo solo copia campos permitidos, y el texto
del error se sanea otra vez (quita patrones tipo `Bearer ...` o `token=...`) antes de guardarse.

### Memoria y fichero

- En memoria se guardan los últimos eventos (anillo). Todas las vistas se calculan sobre esa
  ventana. Cuántos caben se decide al arrancar según la memoria (`src/metrics/capacity.ts`):
  - sistema = límite del contenedor (cgroup) o, si no hay, la RAM total;
  - se resta una reserva para el sistema operativo y el proceso (`METRICS_MEMORY_RESERVE_MB`;
    por defecto, el mayor de 512 MB y el 25 % del sistema), sin pasar del heap de Node;
  - las métricas pueden usar el 5 % de lo que queda (`METRICS_MEMORY_PERCENT`), a 1 KB por evento;
  - el resultado se acota entre **2.000 y 50.000** eventos. El tope es por CPU: cada refresco del
    dashboard recalcula todo el buffer (unos 50 ms con 50.000 eventos).
  - `METRICS_MEMORY_CAPACITY` fija el número a mano.
  El log de arranque muestra la decisión: `Métricas: … hasta N en memoria (contenedor 1024 MB − reserva 512 MB …)`.
  Cuando el buffer se llena, el dashboard marca «límite de memoria» en la tarjeta Llamadas y avisa
  en los gráficos si la ventana elegida empieza antes que el dato más antiguo en memoria.
- El fichero está en `METRICS_LOG_PATH` (default `data/metrics.jsonl`, relativo al directorio
  desde donde arranca el proceso). Cada evento se **añade** al final; nunca se reescribe. Al
  arrancar se cargan las últimas líneas que quepan en memoria para que el dashboard tenga histórico.
- **Rotación por tamaño**: antes de cada escritura se comprueba el tamaño; al superar
  `METRICS_LOG_MAX_BYTES` (default 20 MiB) se renombra en cadena a `metrics.jsonl.1`, `.2`...
  hasta `METRICS_LOG_MAX_FILES` (default 5), borrando el más antiguo. No hay retención por
  antigüedad (un `.1` puede ser de hace un minuto o de hace un año): para eso, gestiónelo con
  `logrotate` o un cron de limpieza aparte.
- **El fichero contiene IPs de clientes**, que son datos personales. Protéjalo en disco y defina
  una política de retención.
- Docker: `data/` está en `.dockerignore`, así que no entra en la imagen. Para conservar el
  histórico entre recreaciones del contenedor, monte un volumen y apunte `METRICS_LOG_PATH` a él.

### IP del cliente

- Modo HTTP: se usa la IP del socket. Si llega la cabecera `X-Forwarded-For`, se toma su primera
  IP válida.
- **`X-Forwarded-For` solo es fiable detrás de un proxy de confianza** que la sobrescriba (IIS con
  ARR, un reverse proxy). Si el puerto está expuesto directamente, cualquier cliente puede
  falsearla y aparecer con la IP que quiera.
- Modo stdio: `clientIp` siempre es `null`.

### Limitaciones

- Dashboard e IPs: solo en modo HTTP. En stdio las llamadas se registran en el fichero, pero sin IP
  y sin vista.
- Basic Auth sin HTTPS viaja sin cifrar (ver arriba).

---

## 14. Panel de administración de instancias (solo modo HTTP)

### Qué es

Un panel web en `/admin` (mismo proceso y puerto que `/mcp`, `/health` y `/dashboard`) para dar
de alta, editar o borrar instancias multi-tenant (las de la [sección 13](#13-multi-instancia-por-url-solo-modo-http))
desde el navegador, **sin editar `.env` ni reiniciar el proceso**: los cambios se aplican a la
petición siguiente.

**No gestiona la instancia clásica `/mcp`** (la de `PROACTIVANET_TOKEN`/`_HOST`/...): esa sigue
siendo solo por variables de entorno, a propósito — mezclar ambas rutas de configuración para la
misma instancia abriría la puerta a inconsistencias entre lo que dice `.env` y lo que dice el
panel.

### Activación (apagado por defecto) y doble barrera de acceso

| Variable | Obligatoria | Default | Descripción |
|---|---|---|---|
| `ADMIN_USER` | Sí, junto con la otra | *(vacío)* | Usuario de Basic Auth |
| `ADMIN_PASSWORD` | Sí, junto con la otra | *(vacío)* | Contraseña de Basic Auth |

- **Falta cualquiera**: todas las rutas `/admin*` responden **404**, igual que una ruta
  inexistente (no revela que el panel existe) — mismo patrón que el dashboard de la sección 12.
- **Ambas definidas**: el panel queda activo, pero protegido por **dos barreras independientes**,
  en este orden:
  1. **Red local únicamente.** Se calcula la IP del cliente (igual que en el dashboard: IP del
     socket, o la primera de `X-Forwarded-For` si llega) y, si no es una dirección privada/local
     (`10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`, `127.0.0.0/8`, link-local, `::1`, ULA
     IPv6 `fc00::/7`), la petición recibe **403** antes de leer ninguna cabecera de autenticación.
     Código en `src/admin/private-network.ts`.
  2. **HTTP Basic Auth** (comparación timing-safe): si la IP pasa el filtro
     anterior pero las credenciales no coinciden, **401**.
  - **Esto es defensa en profundidad, no el control principal.** El control principal sigue
    siendo no exponer el puerto a Internet (firewall, VPN, red interna, IIS/ARR solo en una red
    interna). El mismo aviso que ya existe para `X-Forwarded-For` en el dashboard aplica aquí: si
    el servidor está detrás de un proxy de confianza, la IP es fiable; si el puerto está expuesto
    directamente, un cliente podría intentar falsear esa cabecera — aunque, al no ser el socket
    real, normalmente seguiría viendo la IP real de origen salvo que el propio proxy la reescriba
    mal.

```bash
MCP_TRANSPORT=http
ADMIN_USER=operador
ADMIN_PASSWORD=una-contraseña-larga
```

Comprobación rápida:

```bash
curl -i http://127.0.0.1:3000/admin                                       # 401 (red local, falta auth)
curl -i -H "X-Forwarded-For: 203.0.113.9" -u operador:x http://127.0.0.1:3000/admin   # 403 (IP no local)
curl -i -u operador:una-contraseña-larga http://127.0.0.1:3000/admin      # 200, HTML
```

### Qué permite hacer

- **Listar** instancias: las de `PROACTIVANET_INSTANCES` (etiquetadas "entorno", de solo
  lectura aquí) y las dadas de alta por el panel (etiquetadas "panel", editables/borrables). El
  token nunca se devuelve una vez guardado: solo se informa si está "configurado" o "falta".
- **Dar de alta / editar** (`POST /admin/api/instances`, cuerpo JSON `{id, token, host?,
  basePath?, scheme?, tokenPrefix?, acceptLanguage?}`): mismas reglas de validación e
  "hereda el genérico si falta" que las instancias por entorno (ver sección 13) — se construyen
  con la misma función (`buildClientForInstance` en `src/client/instances.ts`). Al editar, un
  `token` vacío conserva el token ya guardado (para no tener que volver a pegarlo cada vez que
  se cambia solo el `basePath`, por ejemplo).
- **Borrar** (`DELETE /admin/api/instances/<id>`): dejará de responder en `/mcp/<id>` de
  inmediato. No se puede borrar (ni editar) una instancia que venga de `PROACTIVANET_INSTANCES`.
- Un id no puede estar a la vez en `PROACTIVANET_INSTANCES` y en el panel: si colisionan, manda
  el de entorno y se registra un aviso en los logs al arrancar.
- **Los cambios se aplican al guardar, sin reiniciar**: el panel reconstruye el cliente de esa
  instancia y lo pone en uso para la siguiente petición. Tampoco hay errores antiguos que esperar:
  el servidor solo recuerda durante 60 s los 5xx de lectura y algunos errores de escritura, nunca
  un 3xx ni un 401.

### Persistencia

- Las instancias del panel se guardan en `ADMIN_INSTANCES_PATH` (default
  `data/instances.json`), en JSON, **incluido el token en texto plano** — exactamente la misma
  sensibilidad que `.env` o que `METRICS_LOG_PATH`. Mismo endurecimiento de permisos: directorio
  `0700`, fichero `0600` (ver `src/admin/store.ts`), y `data/` nunca se versiona ni entra en la
  imagen Docker (`.gitignore` / `.dockerignore`).
- Al arrancar, el servidor carga ese fichero y reconstruye los clientes antes de empezar a
  escuchar: una instancia dada de alta en una sesión anterior del panel sigue respondiendo tras
  reiniciar el proceso/contenedor.
- Docker: igual que con las métricas, para conservar `data/instances.json` entre recreaciones del
  contenedor, móntelo con un volumen.

### Seguridad adicional (CSRF)

Las peticiones que mutan algo (`POST`, `DELETE`) exigen `Content-Type: application/json`, lo que
obliga a un *preflight* CORS en cualquier intento desde otro origen (un `<form>` HTML clásico no
puede enviar ese `Content-Type` sin JavaScript) — bloquea el CSRF más simple. Si llega la
cabecera `Origin`, además se exige que coincida con el `Host` de la petición; si no coincide, se
rechaza con 415 antes de tocar nada.

### Limitaciones

- No gestiona `DASHBOARD_USER`/`DASHBOARD_PASSWORD`/`ADMIN_USER`/`ADMIN_PASSWORD` ni ninguna otra
  variable de arranque del proceso — solo instancias multi-tenant. Cambiar esas credenciales
  sigue siendo editar `.env`/el fichero de IIS y reiniciar.
- No valida en vivo el token contra la API de Proactivanet al guardarlo (solo valida el formato
  de host/basePath/scheme): un token inválido se detecta en la primera llamada real a esa
  instancia, no al darla de alta.
- Solo modo HTTP, igual que el dashboard: no tiene sentido en stdio.

### Enviar la configuración de conexión por correo

Además de gestionar instancias, el panel puede enviar por correo cómo conectarse a una de ellas,
para no tener que dictar por chat una URL y un token. Botón "Correo" junto a cada instancia (solo
aparece si hay algo que enviarle, ver más abajo), que abre un diálogo: correo destino y qué
método(s) incluir.

**Activación** (apagada por defecto, independiente del resto del panel): se configura directamente
en el panel, sección "Configuración del envío de correo" (host, puerto, STARTTLS, TLS inseguro y
remitente) — se guarda en `data/settings.json` (0600, ver `ADMIN_SETTINGS_PATH`) y se aplica de
inmediato, sin reiniciar el proceso ni tocar el `.env`. Si no se ha guardado nada ahí, se usa como
respaldo `SMTP_RELAY_HOST`/`SMTP_FROM_ADDRESS` (variables, con sus defaults, en la tabla de la
[sección 7](#7-variables-de-entorno--referencia-completa)). Pensado para un relay interno sin
usuario/contraseña (acceso solo por IP de origen) con STARTTLS; si el relay no ofrece STARTTLS,
desmarque la casilla (o `SMTP_RELAY_STARTTLS=false` si se configura por entorno). El cliente SMTP
es propio (`src/mail/smtp.ts`, sin dependencias nuevas): EHLO, STARTTLS si aplica, MAIL FROM, RCPT
TO, DATA, con desdoblado de puntos (RFC 5321) y codificación RFC 2047 del asunto si lleva tildes/ñ.

**Dos métodos, cada uno opcional** (el diálogo solo ofrece los que de verdad están disponibles):

- **Enlace de inicio de sesión** (recomendado): necesita `OAUTH_ISSUER`/`OAUTH_USER`/
  `OAUTH_PASSWORD` activos ([sección 17](#17-oauth-integrado-conector-personalizado-en-el-chat-de-claude)).
  El correo lleva la URL del conector y el usuario; **la contraseña nunca va en el correo**. Igual
  en Windows, Mac, Linux o móvil: es un login web.
- **Token Bearer**: necesita que esa ruta tenga `MCP_AUTH_TOKEN` o
  `PROACTIVANET_<ID>_MCP_AUTH_TOKEN` configurado
  ([sección 16](#16-login-bearer-de-mcp-y-publicación-con-nginx-proxy-manager-recomendado)). El correo incluye:
  - el comando `claude mcp add --transport http ... --header "Authorization: Bearer <token>"`
    (igual en Windows -PowerShell- y Mac -Terminal-, para Claude Code);
  - el JSON para Claude Desktop vía el puente `mcp-remote` (Desktop no admite aún servidores
    remotos con cabecera propia), con la ruta del fichero de configuración para cada sistema
    (`%APPDATA%\Claude\claude_desktop_config.json` en Windows,
    `~/Library/Application Support/Claude/claude_desktop_config.json` en Mac).
  Este método manda el token en claro por correo: adviértalo al destinatario y rote el token si
  se filtra.

Si se piden los dos métodos pero solo uno está disponible, se manda igualmente con el que sí lo
está (nunca falla por eso); si ninguno de los pedidos está disponible, o el relay rechaza el
envío, el panel muestra el error exacto — a diferencia del script de auto-actualización del
servidor (fuera de este repositorio), que ante un fallo de envío solo lo registra y sigue, sin
bloquear el despliegue por eso.

El correo sale en texto plano y HTML (`multipart/alternative`, con el texto plano primero);
contenido en `src/mail/connection-email.ts`.

### Qué es

Sirve **varios Proactivanet bajo el mismo proceso y puerto**, seleccionados por un segmento de
la URL: `POST /mcp/demo` y `POST /mcp/prod` en vez de `POST /mcp` (y `GET /health/demo`, `GET
/health/prod` junto al `GET /health` general). Pensado para casos como el de este mismo
proyecto: un Proactivanet con `/panet` (demo) y `/proactivanet` (producción), o varios clientes
distintos, servidos todos desde un único despliegue en vez de uno por instancia.

**Por qué por URL y no por parámetro de tool**: la alternativa de añadir un parámetro
`instance` a cada tool obligaría a duplicar ese campo en las 680 tools generadas (y a que el
LLM lo rellene en cada llamada). Seleccionar por URL no toca las tools: cada despliegue de
`/mcp/<id>` es, para el cliente MCP que se conecta ahí, indistinguible de un servidor de
instancia única.

### Activación (apagado por defecto)

Si `PROACTIVANET_INSTANCES` no está definida, nada cambia respecto al resto de este manual:
se sigue sirviendo `/mcp` con las variables `PROACTIVANET_*` de siempre.

```bash
# .env (Docker) o fichero de configuración del servicio (IIS)
PROACTIVANET_INSTANCES=demo,prod

# Compartido por ambas instancias si no se sobrescribe por instancia:
PROACTIVANET_HOST=celsoalexdiaz.proactivanet.com

# Por instancia: PROACTIVANET_<ID>_* (el id en MAYÚSCULAS, guiones "-" -> "_").
PROACTIVANET_DEMO_TOKEN=eyJ...           # obligatorio, sin fallback
PROACTIVANET_DEMO_BASE_PATH=/panet
PROACTIVANET_PROD_TOKEN=eyJ...           # obligatorio, sin fallback (aunque fuera el mismo valor que el de arriba)
PROACTIVANET_PROD_BASE_PATH=/proactivanet
```

Reglas de los ids (`PROACTIVANET_INSTANCES=id1,id2,...`):

- Minúsculas, dígitos y guiones; debe empezar por minúscula o dígito; máximo 32 caracteres
  (p. ej. `demo`, `cliente-a`, `qa2`). Un id fuera de ese formato, o repetido en la lista,
  hace que el proceso termine al arrancar con un mensaje que lo señala.
- El id es **solo una etiqueta de la URL**, elegida por quien despliega. No es ni contiene el
  token: el token real vive exclusivamente en `PROACTIVANET_<ID>_TOKEN`, una variable de
  entorno del servidor que el cliente MCP nunca ve ni envía.

Herencia de variables por instancia — cada una, si no se sobrescribe para un id concreto, toma
el valor genérico `PROACTIVANET_*` (o su default) de la sección 7:

| Variable por instancia | Obligatoria | Si falta |
|---|---|---|
| `PROACTIVANET_<ID>_TOKEN` | **Sí**, siempre | El proceso no arranca; el error nombra la instancia y la variable que falta. Nunca hereda `PROACTIVANET_TOKEN`: si dos instancias comparten token, hay que copiarlo explícitamente en cada `_TOKEN`. |
| `PROACTIVANET_<ID>_HOST` | No | Hereda `PROACTIVANET_HOST`. |
| `PROACTIVANET_<ID>_BASE_PATH` | No | Hereda `PROACTIVANET_BASE_PATH`. |
| `PROACTIVANET_<ID>_SCHEME` | No | Hereda `PROACTIVANET_SCHEME`. |
| `PROACTIVANET_<ID>_TOKEN_PREFIX` | No | Hereda `PROACTIVANET_TOKEN_PREFIX`. |
| `PROACTIVANET_<ID>_ACCEPT_LANGUAGE` | No | Hereda `PROACTIVANET_ACCEPT_LANGUAGE`. |

### Rutas

| Ruta | Modo instancia única | Modo multi-instancia (`PROACTIVANET_INSTANCES` definida) |
|---|---|---|
| `POST /mcp` | Endpoint MCP | 404 (ambiguo: hay que indicar el id) |
| `POST /mcp/<id>` | 404 | Endpoint MCP de la instancia `<id>`; 404 si `<id>` no está en la lista |
| `GET /health` | 200 siempre que el proceso esté vivo | Igual: 200 siempre que el proceso esté vivo (no valida ninguna instancia en concreto) |
| `GET /health/<id>` | 404 | 200 si `<id>` existe, 404 si no |
| `GET /dashboard...` | Igual en ambos modos (ver sección 12); las métricas quedan etiquetadas con la instancia cuando aplica. | |

### Comprobación rápida

```bash
MCP_TRANSPORT=http PROACTIVANET_INSTANCES=demo,prod \
PROACTIVANET_HOST=celsoalexdiaz.proactivanet.com \
PROACTIVANET_DEMO_TOKEN=... PROACTIVANET_DEMO_BASE_PATH=/panet \
PROACTIVANET_PROD_TOKEN=... PROACTIVANET_PROD_BASE_PATH=/proactivanet \
node dist/server.js
# proactivanet MCP v... escuchando por HTTP en http://127.0.0.1:3000 — /mcp/<id> (instancias: demo, prod) ...

curl -i http://127.0.0.1:3000/health/demo        # 200
curl -i http://127.0.0.1:3000/health/otracosa     # 404
curl -i -X POST http://127.0.0.1:3000/mcp         # 404 (hay que usar /mcp/demo o /mcp/prod)
```

Cada cliente MCP (Claude Desktop, otro LLM, etc.) apunta a la URL `/mcp/<id>` de la instancia
que le corresponde, exactamente igual que apuntaría a `/mcp` en modo instancia única.

### Docker e IIS

- **Docker**: `docker-compose.yml` pasa todo `.env` al contenedor (`env_file`), así que
  `PROACTIVANET_INSTANCES` y cada `PROACTIVANET_<ID>_*` se definen igual que cualquier otra
  variable, sin tocar `docker-compose.yml`.
- **IIS**: `deploy/iis/web.config` ya reenvía cualquier ruta bajo `/mcp`, `/health` y
  `/dashboard` (con o sin un segmento extra) al proceso Node, así que `/mcp/<id>` y
  `/health/<id>` funcionan sin cambios en el `web.config`; solo hay que añadir las variables al
  fichero de entorno del servicio (ver `deploy/iis/.env.example`).

### Por qué no en stdio

En modo `stdio`, el proceso Node se lanza directamente como subproceso de un único cliente MCP
(p. ej. Claude Desktop), comunicándose por `stdin`/`stdout` — no hay URL ni petición HTTP con la
que elegir instancia. Definir `PROACTIVANET_INSTANCES` con `MCP_TRANSPORT=stdio` (u omitido, su
default) hace que el proceso termine al arrancar con un mensaje explicándolo. Para varias
instancias en stdio, la alternativa sigue siendo un proceso por instancia, cada uno con su
propio `.env` apuntando a su Proactivanet — exactamente como antes de esta funcionalidad.

### Qué no cambia

- Las 680 tools son las mismas para todas las instancias: no se duplican ni llevan ningún
  parámetro nuevo. Solo cambia, según la URL por la que entra la petición, a qué Proactivanet
  apunta el cliente que la atiende.
- Todo lo demás de este manual (seguridad, dashboard, límites de la API, actualización del
  swagger) aplica igual, por instancia.
- Tras un reinicio, la memoria solo recupera las últimas líneas del fichero que quepan (ver «Memoria y fichero»).
- Las llamadas a nombres de tool que no existen no se registran.
- Las gráficas muestran la ventana elegida (1, 6 o 24 h) y el resto de vistas los eventos en memoria; si la memoria no llega tan atrás, el dashboard lo indica.

---

## 15. Publicación hacia Internet con TLS (nginx + Let's Encrypt + fail2ban)

### Qué es

Una plantilla de despliegue en `deploy/nginx/` (ficheros de ejemplo, no se versiona nada con
datos reales — ver su `.gitignore`) para los casos en que el cliente MCP necesita llegar al
servidor **desde fuera de la red local o de la VPN**. Si el cliente está en la misma red, no
hace falta nada de esto: se usa `docker-compose.yml` de la raíz tal cual, sin publicar puertos a
Internet.

### Por qué hace falta algo más que TLS

`/mcp` no tiene autenticación propia (ver el aviso en `src/server.ts`): quien lo alcance puede
operar la API de Proactivanet con el token configurado en el servidor. Un certificado TLS cifra
el transporte pero no autentica a nadie. Por eso la plantilla exige, delante de `/mcp`, un
usuario/contraseña **propios del proxy, nunca el token de Proactivanet** (HTTP Basic Auth en
nginx) — así una fuga de uno no compromete el otro.

### Piezas de la plantilla

- `deploy/nginx/docker-compose.yml`: stack separado (no un override del compose de la raíz, a
  propósito — un override heredaría y *concatenaría* la lista `ports:` en vez de reemplazarla,
  arriesgando publicar igualmente el puerto 3000 al host). Aquí `mcp-proactivanet` **no publica
  ningún puerto**: solo `nginx`, en el mismo stack, lo alcanza por nombre de servicio Docker
  (`http://mcp-proactivanet:3000`). Incluye también `certbot`, con un bucle de renovación cada
  12h (la emisión del primer certificado es manual, una vez, por el problema clásico de huevo y
  gallina entre "nginx no arranca sin certificado" y "Let's Encrypt necesita que nginx responda
  en el puerto 80").
- `deploy/nginx/conf.d/mcp-proactivanet.conf.example`: vhost de nginx. `auth_basic` delante de
  `/mcp`, `limit_req_zone` (5 req/s, ráfaga 10) contra fuerza bruta/DoS básico, proxy sin búfer
  para no romper las respuestas SSE del modo Streamable HTTP (mismo motivo que en IIS/ARR,
  sección anterior sobre despliegue en IIS), y **sin ningún `location` para `/admin` ni
  `/dashboard`** — caen en el 404 por defecto del vhost, sin llegar nunca a Node por esta vía.
  Esto es una segunda barrera, independiente de que `/admin` ya se autoprotege por red local
  (sección 14).
- `deploy/nginx/fail2ban/`: filtro (`filter.d/mcp-proactivanet.conf`) y jail
  (`jail.d/mcp-proactivanet.local`) para banear, a nivel de firewall del host, a quien falle el
  usuario/contraseña del proxy repetidas veces (5 fallos en 10 min → baneo de 1h por defecto).
  Complementa al `limit_req_zone`: ese limita el ritmo, fail2ban corta del todo tras varios
  fallos. Requiere fail2ban instalado en el host (no dentro de un contenedor, porque necesita
  poder tocar el firewall), leyendo el log de nginx por un **bind mount** a
  `deploy/nginx/logs/` (no un volumen nombrado de Docker, para que el host pueda leer el fichero
  por una ruta normal).
- `deploy/nginx/README.md`: paso a paso completo (variables, credencial del proxy, emisión del
  primer certificado, arranque, comprobación, restricción opcional por IP, instalación de
  fail2ban).

### Qué se validó en esta sesión y qué no

La lógica de seguridad (auth_basic exigido, `/admin`/`/dashboard` nunca alcanzables, proxy
SSE-safe) se probó en vivo con nginx instalado directamente (sin Docker, que no tenía daemon
disponible en el entorno de desarrollo) contra una instancia real y compilada del servidor, en
HTTP plano: sin credenciales → 401; credenciales incorrectas → 401; credenciales correctas →
respuesta MCP válida; `/admin` y `/dashboard` por el proxy → 404; `/health` sin autenticar → 200;
cabeceras de seguridad presentes. El filtro de fail2ban se validó por separado con una expresión
regular contra una línea de log de ejemplo en formato `combined` (el por defecto de nginx).

**No probado en esta sesión** (requiere un dominio público real, que el entorno de desarrollo no
tiene): la emisión real de un certificado de Let's Encrypt, el stack completo vía
`docker compose up` (sin daemon Docker disponible), y fail2ban baneando de verdad contra tráfico
real. El README recomienda probar primero contra el entorno de *staging* de Let's Encrypt
(`certbot certonly --staging`) antes de gastar los límites de emisión reales.

### Limitaciones

- Solo cubre `/mcp` (y `/health`, sin autenticar, por no ser sensible). Si algún día hace falta
  exponer `/dashboard` hacia fuera, necesita su **propio** `auth_basic` (no reutilizar
  `mcp.htpasswd`) y pensarlo dos veces — por defecto se queda fuera a propósito.
- El Basic Auth del proxy no sustituye ninguna validación de "quién debería tener acceso a
  Proactivanet": esa decisión la toma quien reparte la credencial del proxy.
- fail2ban banea por IP: si quien llama tiene IP dinámica o está detrás de un NAT compartido con
  otros usuarios legítimos, un baneo puede afectar a más que al atacante. Ajustar
  `maxretry`/`findtime`/`bantime` en `jail.d/mcp-proactivanet.local` según el caso.


---

## 16. Login Bearer de /mcp y publicación con Nginx Proxy Manager (recomendado)

### Por qué

Hasta esta versión `/mcp` no tenía login propio y dependía de que el proxy (sección 15) pusiera
uno delante. Eso tenía dos problemas: si alguien alcanzaba el puerto 3000 saltándose el proxy,
operaba Proactivanet sin credenciales; y con Nginx Proxy Manager (NPM) la forma natural de poner
login (Access List con usuarios = Basic Auth) obliga a usar Basic Auth en el cliente MCP, cosa
que la mayoría de clientes no ofrecen de forma directa (sí permiten una cabecera
`Authorization: Bearer`).

Se evaluaron tres opciones:

| Opción | Veredicto |
|---|---|
| Solo NPM con Access List (Basic Auth) | Descartada como única barrera: el servidor sigue abierto por detrás, y choca con el Bearer (misma cabecera). |
| **Token Bearer en el servidor + NPM para TLS/IPs** | **Elegida.** Protege en cualquier despliegue, sirve para Claude Code/Desktop, VS Code y n8n. |
| OAuth 2.1 (especificación de autorización de MCP) | Pendiente: solo necesaria para los conectores web de Claude.ai/ChatGPT, que no admiten cabeceras propias. Requiere un proveedor de identidad. |

### Cómo funciona (`src/auth/mcp-auth.ts`)

- `MCP_AUTH_TOKEN` definido → `/mcp` y `/mcp/<id>` exigen `Authorization: Bearer <token>`. Sin
  él o con uno incorrecto: `401` con `WWW-Authenticate: Bearer realm="mcp-proactivanet"` y un
  cuerpo JSON-RPC de error, **antes** de crear el Server MCP o llamar a Proactivanet.
- Varios tokens separados por comas → rotación sin corte.
- `PROACTIVANET_<ID>_MCP_AUTH_TOKEN` → token propio para `/mcp/<id>` que **sustituye** al genérico
  en esa ruta. También se aplica a instancias dadas de alta desde `/admin`.
- Para un id inexistente se responde `404` antes de comprobar el token: no se revela qué ids
  existen.
- Cada token debe tener al menos 32 caracteres y no contener espacios; si no, el proceso **no
  arranca**.
- Solo se guardan en memoria digests SHA-256; la comparación es de tiempo constante y recorre
  todos los tokens sin cortocircuito.
- `/health` sigue sin login (no devuelve datos). `/admin` mantiene su propio Basic
  Auth y `/dashboard` su propio login.
- Sin `MCP_AUTH_TOKEN`, el comportamiento es el de antes (sin login), con un `AVISO` al arrancar
  que lista las rutas abiertas. No se hizo obligatorio para no romper despliegues internos
  existentes (IIS, red local).

### Publicación con NPM (`deploy/npm/`)

Paso a paso completo en [`deploy/npm/README.md`](../deploy/npm/README.md). Resumen:

- `docker-compose.yml`: `mcp-proactivanet` sin puerto publicado + NPM (80/443, y el panel de NPM
  en el puerto 81 **solo en `127.0.0.1`**, al que se accede con un túnel SSH). Variante para
  quien ya tiene NPM: red `external`.
- `advanced.conf`: se pega en la pestaña *Advanced* del Proxy Host. Bloquea `/admin` y
  `/dashboard` en el propio NPM; desactiva el búfer en `/mcp` (SSE); y fija `X-Forwarded-For` a la
  IP real del cliente para que no se pueda falsear. Esto último importa porque, detrás de NPM, la
  IP del socket que ve Node es la privada del contenedor de NPM.
- `fail2ban/`: filtro para el formato de log propio de NPM (`[Client <IP>]`) y jail que banea en
  la cadena `DOCKER-USER` de iptables. La cadena `INPUT` por defecto no afecta al tráfico que
  Docker reenvía a los contenedores.

### Uso con `deploy/nginx/` (sección 15)

Esa plantilla pone Basic Auth en nginx y nginx reenvía esa cabecera `Authorization: Basic` a
Node. Con `MCP_AUTH_TOKEN` definido a la vez, Node esperaría un Bearer y respondería 401. Hay que
elegir una de las dos: o se quitan `auth_basic` / `auth_basic_user_file` de `location /mcp` y se
usa `MCP_AUTH_TOKEN` (recomendado), o se deja `MCP_AUTH_TOKEN` vacío y el login lo hace solo
nginx.

### Validación

- 6 tests nuevos en `src/auth/mcp-auth.test.ts` (35/35 en total).
- En vivo contra el servidor compilado: 401 sin token o con token incorrecto, 200 con el token
  correcto, token por instancia, 404 para id inexistente, `/health` abierto, arranque rechazado
  con un token corto, y `AVISO` cuando no hay token.
- `advanced.conf` con nginx real (`nginx -t` y tráfico), dentro de un bloque `server` que imita el
  generado por NPM. Filtro de fail2ban con `fail2ban-regex` contra ese log, y jail interpretada con
  `fail2ban-client -d`.
- **No probado**: el contenedor real de NPM, la emisión del certificado y fail2ban baneando contra
  tráfico real (no había Docker ni dominio público en el entorno de desarrollo).

---

## 17. OAuth integrado: conector personalizado en el chat de Claude

### Por qué

Los conectores personalizados de Claude (claude.ai, app de escritorio y móvil) solo piden la URL:
no permiten añadir la cabecera `Authorization: Bearer` de `MCP_AUTH_TOKEN` (sección 16). Solo
admiten servidores sin login u OAuth. Por eso el servidor incluye su propio servidor OAuth 2.1
(`src/oauth/`), sin depender de Keycloak, Authentik ni otro proveedor.

Al añadir el conector, escriba solo la URL (p. ej. `https://mcp.example.com/mcp/cadm`) y deje
**vacíos** los campos «OAuth Client ID» y «OAuth Client Secret» de la configuración avanzada:
Claude se registra solo (registro dinámico, RFC 7591). Si se rellena el Client ID (p. ej. con el
id de instancia `cadm`), el servidor no reconoce ese cliente y la página de login muestra
«Cliente desconocido».

### Configuración

| Variable | Default | Descripción |
|---|---|---|
| `OAUTH_ISSUER` | — | URL pública (solo esquema y host, `https://`). Hace falta porque detrás del proxy el servidor no conoce su URL pública. |
| `OAUTH_USER` / `OAUTH_PASSWORD` | — | Credenciales de la pantalla de login (contraseña de 12 caracteres o más). |
| `OAUTH_STORE_PATH` | `data/oauth.json` | Clientes registrados y hashes de los tokens (0600). |
| `OAUTH_ALLOWED_REDIRECT_HOSTS` | `claude.ai,claude.com,localhost,127.0.0.1,[::1]` | Hosts a los que se puede volver tras el login. |

Las tres primeras van juntas: si solo hay alguna, el proceso no arranca (mensaje claro).

### Flujo (especificación de autorización de MCP)

1. Claude llama a `/mcp/<id>` sin token → `401` con
   `WWW-Authenticate: Bearer resource_metadata=".../.well-known/oauth-protected-resource/mcp/<id>"` (RFC 9728).
2. Lee esos metadatos y los del servidor de autorización
   (`/.well-known/oauth-authorization-server`, RFC 8414).
3. Se registra en `/oauth/register` (RFC 7591). Solo se aceptan `redirect_uri` de los hosts
   permitidos.
4. Abre `/oauth/authorize` en el navegador: pantalla de login propia, sin JavaScript, con CSP
   estricta y sin poder mostrarse en iframes. PKCE `S256` obligatorio.
5. Canjea el código en `/oauth/token`. El código es de un solo uso, caduca en 60 s y exige el
   `code_verifier` correcto. Recibe un access token (1 h) y un refresh token (30 días, rotativo:
   cada uso emite uno nuevo e invalida el anterior).
6. El token queda ligado al recurso pedido (RFC 8707): uno emitido para `/mcp/cadm` no vale en
   `/mcp/prod`.
7. Revocación en `/oauth/revoke` (RFC 7009).

`MCP_AUTH_TOKEN` sigue funcionando en paralelo: con OAuth activo, `/mcp*` acepta cualquiera de
los dos.

### Seguridad

- Tokens opacos aleatorios (256 bits), guardados solo como SHA-256: quien lea `data/oauth.json`
  no puede usarlos.
- Bloqueo por IP tras 5 logins fallidos en 15 min. Responde `401`, que fail2ban recoge con los
  filtros de `deploy/npm/` y `deploy/nginx/`. Detrás de NPM la IP es fiable porque
  `advanced.conf` fija `X-Forwarded-For` a la IP real en `/oauth/`.
- Máximo de 200 clientes registrados (el registro es abierto y no debe llenar el disco).
- Un solo usuario (`OAUTH_USER`): es un login de operador, no una gestión de usuarios.

### Validación

- `src/oauth/oauth.test.ts`: configuración, flujo completo (metadatos, registro, login, PKCE,
  código de un solo uso, token ligado al recurso, refresh con rotación, revocación),
  cancelación, bloqueo por intentos y cliente confidencial. 46/46 tests en total.
- De punta a punta con el servidor compilado, imitando a Claude: 401 → descubrimiento →
  registro → login → token → `tools/list` con 680 tools. Token falso → 401 `invalid_token`.
  `MCP_AUTH_TOKEN` sigue en 200. El token sobrevive a un reinicio y no vale en otra ruta.
- A través de nginx con el `advanced.conf` de NPM: metadatos y login accesibles; un
  `X-Forwarded-For` falso no evita el bloqueo; fail2ban detecta los 401 del login.
- **No probado** contra claude.ai real (requiere el dominio público): pruébelo al configurarlo.

---

## 18. Ayudas para el LLM y tools propias

Mejoras hechas a partir del uso real del conector (ver [`APRENDIZAJES_USO.md`](APRENDIZAJES_USO.md)).
El código está en `src/server.ts` (`runTool`), `src/tools/response-shaping.ts`,
`src/tools/virtual-tools.ts` y `src/tools/error-hints.ts`.

### Instrucciones del servidor

En `initialize` el servidor envía `instructions`: una guía corta (lecturas con `fields` y `limit`,
filtros exactos y comodín `%`, formato PATCH, `batch_patch` con `dry_run`, móviles y stacks, fases
del catálogo, errores 500 = dato desconocido, confirmar borrados). Los clientes MCP la añaden al
contexto del modelo.

### Respuestas compactas

| Qué | Cómo |
|---|---|
| `Links` y campos `null` | Se quitan de todas las respuestas; una nota `[Compacto]` lo indica. La caché guarda la respuesta original. |
| Escrituras PATCH/PUT | Devuelven Id, nombre (Name/Title/Code...) y los campos modificados. `verbose=true` (parámetro añadido por el servidor, no se envía a la API) devuelve la ficha completa. |
| Tamaño | Máximo `MAX_RESPONSE_CHARS`. Un listado se corta por registros completos con la nota `[Recorte]` y el `offset` para seguir; otro tipo de respuesta se corta y se avisa. |
| JSON | Compacto (sin sangría): ocupa bastante menos contexto. |

### PATCH

- Esquema publicado: `{"operations":[{"op":"replace","path":"/Campo","value":...}]}` con ejemplo.
- Un body plano `{"Campo": "valor"}` se convierte a `operations` con `replace` y se avisa con `[Formato]`.
- Si la API rechaza el formato envuelto, se reintenta una vez con el array (JSON Patch).

### Filtros de texto

Las descripciones de los filtros de texto (858) dicen que la coincidencia es exacta y que `%` es el
comodín. Si un listado vuelve vacío (o 404 "No data found") con algún filtro de texto sin `%`, la
respuesta añade `[Sugerencia]` para repetir con `%texto%`. No se aplica a `url` (table_data),
`Token` ni `Base64File`.

### Errores repetidos

- GET con 5xx (salvo 503): misma consulta bloqueada 60 s.
- Escritura con 400/404/409/422: la misma escritura (mismo destino y body) bloqueada 30 s.
- Una escritura correcta cuyo destino contiene el mismo id (el elemento o sus subrecursos) borra los
  bloqueos de ese id: el estado ha cambiado y el reintento puede ser válido.
- El mensaje dice hace cuánto falló y en cuántos segundos se podrá repetir.

### Tools propias

**`batch_patch`** `{tool, ids[], operations[], dry_run?}`

- `tool`: una `*_patch_by_id` (con `entity_id`). Máximo 200 ids; 2 escrituras en paralelo (4 lecturas
  con `dry_run`) y al ritmo del limitador (§7), unos 60 por llamada.
- `dry_run=true`: lee cada elemento con la `*_get_by_id` correspondiente y devuelve el valor
  actual de los campos que cambiarían; no modifica nada.
- Respuesta: `correctos`, `fallidos`, `motivos` (agrupados) y `detalle_fallidos`. Si la API no admite más o
  pasan 40 s, deja de enviar y devuelve los ids restantes en `pendientes`.
- Cada PATCH pasa por el mismo camino que una llamada normal (métricas, caché, pistas de error).
- No existe borrado en lote, a propósito.

**`count_by`** `{tool, field, filters?, max_records?}`

- `tool`: una `*_get` paginada. Pide páginas de 1000 con `fields=[field]` hasta acabar o
  llegar a `max_records` (20.000 por defecto, máximo 100.000).
- Respuesta: `registros_contados`, `completo`, `valores_distintos` y `recuento` (los 100 valores
  más frecuentes; el resto en `otros`).

### Anotaciones y reducción de tools

- Cada tool lleva `annotations`: `readOnlyHint` (GET), `destructiveHint` (DELETE),
  `idempotentHint` (GET/PUT/DELETE). Las de borrado añaden a su descripción que hay que confirmar
  con el usuario.
- `MCP_READ_ONLY=true`: solo lecturas y `count_by` (sin `batch_patch`).
- `MCP_TOOL_TAGS=Pcs,Devices,...`: solo esos recursos.
- Recomendación: **un solo conector por instancia** en el cliente; dos conectores a la misma
  instancia duplican todas las tools.

---

## 19. Imagen de marca e informes

### Pantallas

El login OAuth, `/dashboard` y `/admin` usan la imagen de Proactivanet (tomada de su web):

| Uso | Color |
|---|---|
| Cabeceras, títulos, texto y botones primarios | Azul marino `#0b2540` |
| Color de marca: bordes, barras, foco | Azul vivo `#00a0dd` |
| Texto y enlaces en azul sobre blanco (contraste AA) | `#0077a8` |
| Detalles y serie secundaria | Celeste `#8fd0ea` |
| Totales y neutros | Gris `#7d909f` |

Letra: Plus Jakarta Sans, con alternativas del sistema. No se descargan fuentes externas: la CSP
de las pantallas no lo permite. Los gráficos del dashboard mantienen su paleta por método HTTP
(validada para daltonismo); solo cambia el marco de marca.

La paleta está en `src/ui/brand.ts` (pantallas) y la usa también la guía de informes.

![Login OAuth](images/16-login-oauth.png)

### Logo

El repositorio no incluye el logotipo oficial. Para mostrarlo, si su organización puede usarlo:

```bash
BRAND_LOGO_PATH=/etc/mcp-proactivanet/logo.svg   # .svg o .png, máx. 200 KB
```

Se lee al arrancar (el log lo confirma) y se incrusta como `data:` URI; las CSP admiten
`img-src data:`. Todas las pantallas indican que es un conector independiente, no un producto
oficial de Proactivanet.

### Informes generados con el conector

- **Tool `report_style`** (solo lectura, también en `MCP_READ_ONLY`): devuelve la guía de diseño
  (colores, orden de series, tipografía, composición, accesibilidad y CSS base). Las instrucciones
  del servidor piden llamarla antes de crear un informe, página o documento con los datos.
- **Prompt MCP `informe_auditoria`**: encargo completo de auditoría ITAM / ITSM / ciberseguridad,
  de solo lectura, con informe web interactivo para dirección. Argumentos opcionales: `cliente`,
  `conector`, `alcance` (automático, solo ITAM, solo ITSM, ambos) y `consultas`. Usa `count_by`,
  el comodín `%` y `report_style`.
- **Prompt MCP `analisis_kb`**: detección de incidencias recurrentes y brechas de KB, de solo
  lectura, optimizado para el mínimo consumo de tokens: cuenta con `count_by` antes de leer
  ningún registro, pide un resumen (Id, Code, Title, Status, categoría, fechas) antes que el
  detalle, y solo redacta un borrador de KB (Síntoma / Causa Raíz / Solución) para los 3-5 tickets
  cerrados más repetidos que no tengan ya un artículo vinculado; nunca para tickets sin resolver
  ni para datos de prueba. Argumentos opcionales: `dias` (por defecto 30), `umbral` (nº mínimo de
  incidencias para considerarlo patrón, por defecto 3), `categoria` y `conector`.
- **Prompt MCP `arquitectura_catalogo`**: limpieza de la taxonomía de categorías. Cuenta con
  `count_by` los tickets de las categorías genéricas, lee solo una muestra de títulos y propone de 2
  a 4 subcategorías por cada una. Pide confirmación antes de crear, editar o inactivar categorías.
  Argumentos opcionales: `dias` (por defecto 90), `categorias_genericas` (nombres separados por
  comas; por defecto `Otros,General,Varios,Sin categorizar,Pendiente`), `umbral` (nº mínimo de
  tickets, por defecto 5) y `conector`.

### Cómo lanzar los prompts del MCP

`informe_auditoria`, `analisis_kb` y `arquitectura_catalogo` son **prompts MCP**, no skills ni tools. El servidor los
publica en stdio y en HTTP (también en `/mcp/<id>`). Si se le pide a Claude «usa la skill
informe_auditoria», busca entre sus skills, no la encuentra y responde que no existe.

| Cliente | Cómo lanzarlo |
|---|---|
| Claude web / Claude Desktop | En el chat, botón **+** → el conector (por ejemplo `proactivanet-demo`) → «Informe de auditoría ITAM / ITSM / ciberseguridad». Ahí se rellenan los argumentos |
| Claude Code | `/mcp__<nombre-del-conector>__informe_auditoria`, por ejemplo `/mcp__proactivanet-demo__informe_auditoria` |
| Cualquier cliente, sin menú | Pedirlo en texto libre: «hazme un informe de auditoría de Proactivanet siguiendo report_style». No ejecuta el prompt, pero las instrucciones del servidor hacen que use `report_style` |

**Saber el nombre del conector** (cada persona ve el que puso al añadirlo; lo que identifica este
MCP es la URL `…/mcp` o `…/mcp/<id>` de su despliegue):

- Claude Code, en el chat: `/mcp` lista los servidores; al elegir uno, **View tools** muestra
  sus tools. Escribir `/mcp__<nombre>__` sin pulsar Enter autocompleta sus prompts.
- Claude Code, en la terminal: `claude mcp list` (nombre, URL y estado) y
  `claude mcp get <nombre>` (configuración de uno).
- Claude web / Desktop: Ajustes → Conectores.

**Argumentos en Claude Code**: el texto que se escribe tras el comando se reparte **por orden**
entre los argumentos (`cliente`, `conector`, `alcance`, `consultas`). Una frase libre acaba como
valores de esos campos. Para lanzarlo sin argumentos, escribir solo el comando.

**Si no aparece en Claude Desktop**, por orden de probabilidad:

1. El conector se añadió antes de desplegar la versión con prompts y Desktop conserva la lista
   antigua: Ajustes → Conectores → desconectar y volver a conectar, o cerrar Desktop del todo
   (Cmd+Q / bandeja) y abrirlo.
2. Se busca en el sitio equivocado: no sale escribiendo `/`, sale en **+** → conector.
3. El conector no está activo en ese chat (interruptor en el menú de herramientas).
4. El conector apunta a otro servidor MCP de Proactivanet que no tiene estos prompts. Para
   comprobarlo: pedir «lista las herramientas del conector de Proactivanet»; si aparece
   `report_style`, es este MCP.
5. La versión del cliente no muestra prompts de conectores remotos. En ese caso, usar la
   petición en texto libre.

