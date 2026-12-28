# Aprendizajes del uso real del conector

**Origen:** informe de una sesión con el conector MCP: unas 3.170 llamadas reales de un agente
(Claude) entre el 11 y el 12 de diciembre de 2026, sobre inventario, CMDB, catálogo de servicios,
incidencias, contratos y auditoría. Los nombres e identificadores de la instancia se han omitido.

**Resultado de esas llamadas:** 414 fallaron (13 %): 224 con 500, 173 con 400 y 17 con 404.
Otras 49 respuestas fueron demasiado grandes para el cliente.

## Estado de cada punto

| Prioridad | Hallazgo | Estado | Dónde |
|---|---|---|---|
| P0 | Esquema de PATCH vacío | ✅ Ya corregido antes del informe (la sesión usaba una versión anterior). Además, un body `{"Campo": "valor"}` se convierte a `operations` | `src/tools/patch-document.ts`, `src/tools/response-shaping.ts` |
| P0 | El bloqueo de escrituras repetidas impedía reintentos válidos | ✅ Ventana de 5 min → 30 s; una escritura correcta sobre el mismo elemento desbloquea; el mensaje dice cuándo repetir; solo errores deterministas (400/404/409/422) | `src/server.ts` |
| P0 | 500 en `incidents_get_sources_by_id` | ✅ Pista: dato desconocido, no "sin fuentes"; no se reintenta. La causa es de la API (ver abajo) | `src/tools/error-hints.ts` |
| P1 | Escrituras que devuelven la ficha completa (~6.500 caracteres) | ✅ PATCH/PUT devuelven Id, nombre y campos modificados; `verbose=true` para todo. `Links` y nulos fuera en todas las respuestas | `src/tools/response-shaping.ts` |
| P1 | El comodín `%` no estaba documentado | ✅ En la descripción de los 858 filtros de texto + sugerencia cuando un filtro exacto no devuelve nada | `src/generator/generate-tools.ts` |
| P1 | Sin operaciones por lotes (1.044 PATCH de PC uno a uno) | ✅ `batch_patch` (hasta 200 ids, `dry_run`, resumen por motivo). Sin borrado en lote, a propósito | `src/tools/virtual-tools.ts` |
| P1 | Errores de negocio sin pista | ✅ Móviles, stacks, ids de otro recurso, `ElementAssociated_id`, fases y categorías de Portfolio, estado de CI, garantía manual, `Path not found` | `src/tools/error-hints.ts` |
| P2 | Respuestas que no caben (hasta ~525.000 caracteres) | ✅ Máximo `MAX_RESPONSE_CHARS` (100.000); listados recortados por registros con el `offset` siguiente; JSON sin sangría | `src/server.ts` |
| P2 | Recuentos por campo obligan a descargar el listado | ✅ `count_by` pagina en el servidor y devuelve `{valor: total}` | `src/tools/virtual-tools.ts` |
| P2 | Demasiadas tools / duplicadas con dos conectores | ✅ `MCP_READ_ONLY`, `MCP_TOOL_TAGS`, anotaciones `readOnlyHint`/`destructiveHint`; recomendación de un conector por instancia | `src/server.ts`, README |
| P2 | Trazabilidad: operaciones sin usuario en el histórico | ⏳ Pendiente de revisar: el MCP usa el token de API de la instancia; no hay forma de pasar el usuario real a la API hoy | — |
| — | Guía rápida para agentes | ✅ Enviada como `instructions` del servidor MCP | `src/server.ts` |
| — | Selección de columnas y fechas en `table_data` | ⏳ Pendiente: depende de lo que admita la API | — |

## Lo que ya funcionaba bien (se conserva)

- La línea `[Paginación]` con total, devueltos y siguiente página; contar con `limit=1`.
- `fields` con lista cerrada de valores.
- Los errores incluyen el detalle del servidor.
- "Sin resultados" no se presenta como fallo aunque la API responda 404.
- `table_data` para listados sin endpoint propio.

## Casos documentados

### Paso a producción en el catálogo

1. `portfolio_production` → 400 "status is incompatible".
2. `portfolio_post_related_categories_by_id` con la categoría por defecto → correcto.
3. `portfolio_production` igual que en el paso 1 → antes quedaba bloqueado; **ahora llega a la API**
   porque el paso 2 escribió sobre el mismo servicio.

Requisitos: estar en construcción o retirado y tener una categoría por defecto.

### PC con garantía manual

Con `ManualWarranty=true`, cambiar cualquier campo exige `WarrantyEndDate`, y la API solo la acepta
si es distinta de la guardada. Rodeo (documentado en la pista, no automatizado): enviar
`/ManualWarranty=true` y `/WarrantyEndDate` con la misma fecha y otra hora, y después restaurar la
hora original y comprobarlo leyendo el PC.

### Token rechazado que parecía un error de configuración (22-12-2026)

Una instancia del panel devolvía en todas las tools «Redirección no seguida (302): revise
PROACTIVANET_SCHEME, PROACTIVANET_HOST y PROACTIVANET_BASE_PATH». El agente trasladó ese
mensaje al usuario y le mandó revisar la configuración del servidor, que era correcta.

- Con la URL configurada, la API respondía 401 sin token: host, esquema y ruta estaban bien.
- Con cualquier token no válido respondía 302 a `/panet/common/exceptions/genericException.paw`.
- Causa: el token de esa instancia no era válido. Se arregló pegando uno nuevo en `/admin`, sin reiniciar.

Cambios: el error incluye el destino de la redirección (sin query) y, si es
`genericException.paw`, dice «Token rechazado por Proactivanet» (`src/client/errors.ts`, con test).
Lección: un mensaje de error con una causa equivocada hace que el agente la repita con seguridad;
los mensajes deben dar la evidencia (a dónde redirige), no solo una hipótesis.

### Prompts que «no existen»

Un usuario pidió a Claude Desktop «la skill informe_auditoria» y la respuesta fue que no había
ninguna. Es un prompt MCP: se lanza desde **+** → conector, o en Claude Code con
`/mcp__<conector>__informe_auditoria`. Documentado en el manual (§19, «Cómo lanzar los prompts del MCP»).

## Límites de uso y ritmo recomendado

El swagger de Proactivanet documenta límites por volumen y simultaneidad (`429`), por cuota de hora,
día, semana o mes (`429`) y por coste (`503`), pero no publica las cifras: dependen de cada instancia.

**Observado en uso real** (1.355 llamadas a tools en sesiones de Claude Code, del 11 al 23 de
diciembre de 2026):

| Dato | Resultado |
|---|---|
| Lecturas ligeras | 497 en un minuto, todas de `incidents_get_sources_by_id` (190 con el 500 conocido) |
| PATCH de PC con `batch_patch` | 2 lotes de 69, en 13 y 23 s (22 y 15 rechazados por validación) |
| Escrituras en incidencias | 27 (4 con error), máximo 21 en un minuto; ninguna resolución |
| Respuestas `429` o `503` | Ninguna |

**Benchmark de lecturas** (24-12-2026, una instancia, `GET /api/Priorities` de un registro, desde un
solo equipo y con un solo token): 1.115 peticiones, todas correctas.

| Prueba | Resultado | p50 | p95 |
|---|---|---|---|
| Ráfaga de 16 simultáneas | 16/16 | 171 ms | 183 ms |
| 60 por minuto | 60/60 | 138 ms | 148 ms |
| 120 por minuto | 120/120 | 138 ms | 149 ms |
| 300 por minuto | 300/300 | 137 ms | 147 ms |
| 600 por minuto (10 por segundo) | 600/600 | 136 ms | 145 ms |

**Prueba de escrituras** (24-12-2026, misma instancia): 10 tickets ficticios con el ciclo completo, de
una en una y a 1 escritura por segundo como máximo. 40 escrituras, todas correctas.

| Operación | Correctas | Mediana | Máximo |
|---|---|---|---|
| Crear incidencia | 10/10 | 415 ms | 2.009 ms (la primera) |
| Anotar | 10/10 | 194 ms | 238 ms |
| Escalar | 10/10 | 211 ms | 481 ms |
| Resolver | 10/10 | 268 ms | 406 ms |

No se alcanzó el límite en ninguna prueba: son mínimos comprobados, no máximos. No cubren escrituras
simultáneas ni a más de 1 por segundo, listados grandes ni otras instancias.

**Ritmo recomendado** (margen prudente, no límite técnico ni garantía):

| Operación | Sostenido | Picos cortos | Simultáneas |
|---|---|---|---|
| Consultas ligeras | 2 por segundo | 5 por segundo | 5 |
| Escrituras | 1 por segundo | 2 por segundo | 2 |

- El MCP aplica por cada Proactivanet: 5 simultáneas (2 escrituras), 300 peticiones y 60 escrituras por
  minuto, con cola y pausa tras `429`/`503` (`src/client/request-limiter.ts`; variables en el manual, §7).
- `batch_patch` se detiene si la API no admite más o a los 40 s, y devuelve los ids `pendientes`. Cada
  elemento es al menos una solicitud a la API.
- Una creación que acaba en timeout o 5xx puede haberse guardado: comprobar antes de repetirla.
- Para medir una instancia: `scripts/benchmark-limites.mjs` (solo lecturas; sin `--confirmar` solo
  muestra el plan). Consume cuota: mejor en una instancia de pruebas.

## Pruebas de aceptación

| Prueba | Estado |
|---|---|
| PATCH con `{"Campo": "valor"}` se convierte | ✅ test + prueba E2E |
| Tras fallar `portfolio_production`, añadir la categoría y repetir llega a la API | ✅ prueba E2E con API simulada |
| El 500 de las fuentes se distingue de "sin fuentes" | ✅ test de la pista |
| Un PATCH de un campo devuelve menos de 500 caracteres | ✅ prueba E2E (≈90 caracteres) |
| Un filtro exacto sin resultados sugiere `%` | ✅ prueba E2E |
| Modificar un móvil con `devices_patch_by_id` indica la tool correcta | ✅ test de la pista |
| Cambiar el responsable de un PC con garantía manual conserva la fecha | ⚠️ Solo documentado en la pista (no se automatiza) |
| Ninguna respuesta supera el tamaño máximo | ✅ prueba E2E (1000 registros → 290 mostrados + offset) |

Las pruebas E2E se hicieron con una API simulada; conviene confirmarlas con la instancia real.

## Para notificar a Proactivanet (API, no MCP)

1. Error 500 por valor nulo en `GET /api/Incidents/{id}/sources`.
2. Validación de `WarrantyEndDate` al modificar cualquier campo de un PC con garantía manual.
3. `production` del catálogo devuelve el mismo mensaje para causas distintas, sin indicar el requisito que falta.
4. Con un token no válido, la API responde 302 a una página HTML (`genericException.paw`) en lugar de 401 con un JSON de error. Sin header `Authorization` sí responde 401.
