/**
 * Prompts MCP del servidor. Un prompt es una plantilla de instrucciones que el cliente (Claude
 * Desktop, Claude Code, claude.ai...) muestra al usuario para lanzarla con un clic; el servidor
 * solo devuelve el texto, las tools se ejecutan después como en cualquier conversación.
 *
 * informe_auditoria reproduce el método del informe «Auditoría ITAM/ITSM» (dic-2026): lectura
 * completa de la plataforma con las tools de solo consulta, madurez por dominio, matriz de
 * hallazgos con evidencia, obsolescencia, ciberseguridad, uso y licencias, actividad de la API,
 * correlaciones, hoja de ruta y brechas, publicado como página interactiva con la identidad visual
 * de proactivanet.com.
 */
import type { GetPromptResult, Prompt } from "@modelcontextprotocol/sdk/types.js";

export const AUDIT_PROMPT_NAME = "informe_auditoria";

export const AUDIT_PROMPT: Prompt = {
  name: AUDIT_PROMPT_NAME,
  title: "Informe de auditoría ITAM/ITSM",
  description:
    "Audita la instancia de Proactivanet con todas las tools de lectura y publica un informe " +
    "interactivo: madurez por dominio, hallazgos con evidencia, obsolescencia, ciberseguridad, " +
    "uso y licencias, actividad de la API, correlaciones, hoja de ruta y brechas.",
  arguments: [
    {
      name: "organizacion",
      description: "Nombre de la organización o del cliente que aparecerá en el informe (opcional).",
      required: false,
    },
    {
      name: "enfoque",
      description:
        "Dominios o preguntas a priorizar, p. ej. «licencias y obsolescencia» o «% de P1 sobre " +
        "servidores sin soporte» (opcional; por defecto, todos).",
      required: false,
    },
    {
      name: "formato",
      description: "«pagina» (por defecto: página web interactiva) o «documento» (texto para compartir y editar).",
      required: false,
    },
  ],
};

/** Texto de instrucciones. Exportado para los tests y para quien quiera copiarlo a mano. */
export function auditPromptText(args: Record<string, string | undefined> = {}): string {
  const today = new Date().toISOString().slice(0, 10);
  const org = args.organizacion?.trim();
  const focus = args.enfoque?.trim();
  const asDocument = /^doc/i.test(args.formato?.trim() ?? "");

  return [
    `# Informe de auditoría ITAM/ITSM sobre Proactivanet${org ? ` — ${org}` : ""}`,
    "",
    `Fecha de corte: ${today}. Haz una auditoría de la gestión de activos (ITAM) y de servicios (ITSM) ` +
      "con los datos de esta instancia de Proactivanet, leídos con las tools de este conector. " +
      (focus ? `Prioriza: ${focus}. Cubre igualmente el resto de dominios, con menos detalle. ` : "") +
      "Escribe en español, en frases cortas y con cifras exactas.",
    "",
    "## Reglas",
    "- SOLO LECTURA: no crees, modifiques ni borres nada. Nada de PATCH, PUT, POST, DELETE ni batch_patch.",
    "- Cada cifra sale de una consulta real. Si un dato no existe o la API no lo expone, dilo y llévalo a «Brechas»; no lo estimes sin marcarlo como estimación.",
    "- Para contar usa limit=1 y lee el total de [Paginación]; para repartos por campo usa count_by. Pide solo los fields que necesites.",
    "- Los filtros de texto son exactos: para buscar por contenido usa %texto%.",
    "- Un error 500 al leer un registro es «dato desconocido», no «vacío».",
    "- Separa siempre «sin dato» de «desactivado» o «no».",
    "- Revisa la calidad de los datos antes de sacar tendencias: fechas concentradas en pocos días, cierres anteriores a la apertura, cargas masivas o limpiezas recientes. Si las hay, avisa en una nota de que tiempos y tendencias son orientativos.",
    "",
    "## 1. Lectura de datos (anota cuántos registros lee cada consulta: van al pie del informe)",
    "- Inventario: pcs_get (activos, SO, firewall, escritorio remoto, garantía, ubicación), devices_get, mobiles_get, dbms_get (motores de base de datos y su equipo).",
    "- Software y licencias: software_categories_get (licencias contratadas frente a instaladas), software_categories_pcs, software_get, contracts_get, suppliers_get.",
    "- CMDB: cis_get (propietario, estado, tipo), cis_get_relations_by_id en los servicios de negocio y los CIs críticos.",
    "- Servicios: incidents_get (incidencias y peticiones: estado, prioridad, grupo, técnico, fechas, fecha estimada), incidents_get_related_elements_by_id en P1/P2 y en las de hardware, problems_get, rfcs_get (cambios y su CI), portfolio_get (catálogo), workflows_get, quick_issues_get, rule_sets_get, slas_get.",
    "- Seguridad y continuidad: windows_updates_get (críticas e importantes pendientes), risks_get, threats_get, mtas_get, drps_get, más los tickets de virus o seguridad.",
    "- Uso de la herramienta: logins_get (accesos por usuario, día y hora) y technicians_get (técnicos activos).",
    "- Actividad de la API: el histórico de operaciones (table_data, si la instancia lo expone): quién llama, área, tipo de operación, resultado, latencia y hora.",
    "- Fin de soporte: cruza SO y versiones de Office, SQL Server, Visual Studio, Exchange, Python, Node.js, VirtualBox, Oracle, etc. con endoflife.date (o con el fabricante si no está). Los navegadores van aparte porque caducan cada pocas semanas.",
    "",
    "## 2. Análisis",
    "- Madurez de 1 a 5, con un decimal, en ocho dominios: Ciclo de vida de activos, Obsolescencia, Contratos y proveedores, Incidencias y problemas, Cambios, Catálogo y peticiones, SLA y Ciberseguridad. La global es la media.",
    "- Matriz de hallazgos (unos 30–40): título, riesgo (Crítico, Alto, Medio, Bajo), dominio, evidencia con cifras y nombres concretos (equipos, productos, servicios) e impacto de negocio. Ordena de más a menos grave.",
    "- Los tres riesgos más urgentes para este mes, con sus cifras.",
    "- Cinco KPIs de cabecera (p. ej. % de PC con SO sin soporte, PC con licencia vencida, tickets abiertos con más de 30 días, incidencias enlazadas a un activo, CIs sin propietario).",
    "- Obsolescencia: PC con algún software sin soporte, reparto por producto, calendario de fin de soporte por versión (incluido lo que caduca en los próximos 12 meses y el soporte extendido de pago).",
    "- Licencias: instaladas frente a contratadas por producto (sobreinstalación y shelfware), contratos vencidos y software sin derecho de uso registrado.",
    "- Ciberseguridad: escritorio remoto activo, cruzado con SO sin soporte y firewall apagado; estado del firewall; parches pendientes; tickets de virus abiertos; riesgos y planes de recuperación sin mitigación o sin probar. Aclara que no es un análisis de vulnerabilidades y que la exposición a internet hay que comprobarla en el firewall perimetral.",
    "- Uso de Proactivanet: técnicos que han entrado frente a técnicos activos, accesos por día y hora (mapa de calor), máximo de usuarios por día y simultáneos (estimado, si no hay cierre de sesión). Excluye la cuenta del conector.",
    "- Actividad de la API: operaciones por cuenta, área, tipo y resultado; llamadas sin usuario identificado; errores internos y su consulta de origen; percentiles de latencia; escrituras del propio conector.",
    "- Correlaciones ITAM ↔ ITSM: servicios críticos sobre activos sin soporte, incidencias repetidas sin problema ni CI, % de P1 sobre servidores fuera de garantía o soporte. Si la cadena se rompe porque los tickets no tienen activo, dilo y explica lo que sí se puede ver.",
    "- Hoja de ruta en tres plazos: Quick wins (0 a 30 días), Mediano plazo (30 a 90 días) y Estratégico (90 días o más). Cada acción con detalle, responsable sugerido e indicador para medirla.",
    "- Brechas de visibilidad: datos que la API no expone o que no están registrados, y qué métrica queda por eso como aproximación.",
    "",
    asDocument
      ? "## 3. Entrega: documento\nRedacta un documento con estas secciones, en este orden: resumen (conclusión en el título, madurez global y por dominio, tres riesgos, KPIs y nota de calidad de datos), matriz de hallazgos en tabla, dónde se concentra el riesgo, obsolescencia, ciberseguridad, uso y licencias, API, correlaciones, hoja de ruta, brechas y método. Pon las tablas como tablas, no como imágenes."
      : [
          "## 3. Entrega: página interactiva",
          "Publica una página web (artefacto) con fondo blanco y la identidad visual de proactivanet.com:",
          "- Azul de marca #00A0DF (#00A0DD en botones), azul noche #0B2540 para títulos y lo crítico, petróleo #146792 para enlaces, azules claros #95D5EB / #C7E7F2 / #E9F5FB para fondos y barras, y amarillo #FFF6A3 solo como resaltado.",
          "- Tipografía Plus Jakarta Sans (Google Fonts) con Helvetica de respaldo; botones y filtros en píldora; tarjetas con radio 12–14 px; sin degradados.",
          "- Cabecera con el logotipo y, en el pie, «No es una publicación oficial de Proactivanet; el nombre y el logotipo pertenecen a su titular».",
          "Secciones, con navegación fija arriba:",
          "1. Resumen: título que ya diga la conclusión (p. ej. «La operación TI está en madurez X de 5: …»), puntuación grande, barras de madurez por dominio (pulsar una filtra la matriz), tres tarjetas de riesgo con enlace a sus hallazgos, fila de KPIs y nota amarilla de calidad de datos.",
          "2. Hallazgos: matriz con buscador, filtros por dominio y por riesgo con recuento, y botón «Ver más».",
          "3. Evidencia: gráficos de barras de dónde se concentra el riesgo.",
          "4. Aplicaciones: KPIs, barras por producto y por versión, y tabla de fin de soporte filtrable por estado.",
          "5. Ciberseguridad: KPIs y barras (escritorio remoto × SO sin soporte × firewall; estado del firewall).",
          "6. Uso y licencias: KPIs, mapa de calor día × hora y una calculadora donde se escriben las licencias nominales y concurrentes contratadas para compararlas con el uso.",
          "7. API: barras cruzadas que se filtran entre sí al pulsarlas (cuenta, área, tipo, resultado), mapa de calor, tabla de operaciones más repetidas y lista «Qué revisar».",
          "8. Correlaciones: pares «origen → consecuencia» con su impacto.",
          "9. Hoja de ruta: tres columnas por plazo con acciones desplegables y botón «Abrir todas».",
          "10. Brechas: lista en dos columnas y párrafo de método con los recuentos leídos y las fuentes externas.",
          "Debe verse bien en móvil (tablas que se apilan) y al imprimir (sin filtros ni botones, colores exactos).",
        ].join("\n"),
    "",
    "Al terminar, resume en el chat la madurez global, los tres riesgos y el enlace al informe.",
  ].join("\n");
}

export function getAuditPrompt(args: Record<string, string | undefined> = {}): GetPromptResult {
  return {
    description: AUDIT_PROMPT.description,
    messages: [{ role: "user", content: { type: "text", text: auditPromptText(args) } }],
  };
}
