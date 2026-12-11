/**
 * Descripción de cada recurso (tag del swagger), que el generador añade a todas sus tools.
 *
 * El swagger no describe los recursos y los summaries son genéricos ("Modifica un dispositivo"):
 * esto le dice al LLM qué es cada recurso, con qué se relaciona y qué particularidades tiene.
 * Breves a propósito: se repiten en cada tool del recurso y el cliente las carga todas.
 * El generador avisa si aparece un tag nuevo sin descripción.
 */

const CATALOG = "Catálogo de configuración (cambia poco): úselo para traducir ids a nombres o elegir valores válidos al crear o filtrar.";

export const TAG_DESCRIPTIONS: Readonly<Record<string, string>> = {
  // --- Gestión de servicios (tickets)
  Incidents:
    "Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), " +
    "comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
  Problems:
    "Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) " +
    "y relación con incidencias, CIs y otros elementos.",
  RFCs:
    "Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, " +
    "orígenes en RFCsSources y relación con CIs y otros elementos.",
  QuickIssues: "Plantillas para crear incidencias rápidamente (valores predefinidos para incidents_post).",
  TasksMilestones: "Tareas e hitos de incidencias, problemas y cambios. Estados en TasksMilestonesStatus.",
  Kbs: "Base de conocimiento (KB): artículos con categorías, artículos relacionados, valoraciones, adjuntos y campos personalizados. La descripción puede tener texto enriquecido.",
  Status: `Estados y subestados de incidencias, peticiones, problemas, cambios y catálogo. ${CATALOG}`,
  Types: `Tipos de incidencias, peticiones y cambios. ${CATALOG}`,
  Priorities: `Prioridades de los tickets. ${CATALOG}`,
  Urgencies: `Urgencias de los tickets. ${CATALOG}`,
  Impacts: `Impactos de los tickets. ${CATALOG}`,
  Sources: `Orígenes de las incidencias (teléfono, correo, portal...). ${CATALOG}`,
  ProblemsSources: `Orígenes de los problemas. ${CATALOG}`,
  RFCsSources: `Orígenes de los cambios (RFC). ${CATALOG}`,
  RFCsCABs: `Comités de cambios (CAB / ECAB) de los RFC. ${CATALOG}`,
  IncidentActionTypes: `Tipos de acción de incidencias y peticiones. ${CATALOG}`,
  TasksMilestonesStatus: `Estados de tareas e hitos. ${CATALOG}`,
  Categories: "Categorías del catálogo de servicios y su visibilidad por cliente; incluye búsqueda por criterios (categories_search).",
  SLAs: `Acuerdos de nivel de servicio. ${CATALOG}`,
  Calendars: `Calendarios laborables y festivos (usados por los SLA). ${CATALOG}`,
  Workflows: `Flujos de trabajo de los tickets. ${CATALOG}`,
  RuleSets: `Reglas de negocio configuradas. ${CATALOG}`,
  Rotations: `Rotaciones (turnos de guardia de técnicos). ${CATALOG}`,
  Config: "Configuración del portal de usuarios (incidencias, KB, cambios, alertas) y módulos activos. Solo lectura.",

  // --- Personas y organización
  Users: "Usuarios finales (no técnicos): sus activos, incidencias, cambios, KB y plantillas visibles para ellos, foto de perfil.",
  Technicians: "Técnicos (usuarios del Service Desk que atienden tickets) y sus grupos.",
  Groups: "Grupos de técnicos (colas de soporte): sus técnicos y roles.",
  Roles: `Roles de permisos de los técnicos. ${CATALOG}`,
  Customers: "Clientes (organizaciones atendidas): adjuntos, reglas de cálculo y campos personalizados.",
  Locations: "Localizaciones (sedes, edificios, plantas): jerarquía usada por PCs, dispositivos, usuarios y tickets.",
  LocationRules: "Reglas de localización automática: asignan la localización de los equipos inventariados según criterios.",
  Domains: `Dominios de red / Active Directory. ${CATALOG}`,
  OUs: `Unidades organizativas (OU) de Active Directory. ${CATALOG}`,
  Logins: "Inicios de sesión de usuarios en los equipos inventariados (quién usó qué equipo y cuándo). Solo lectura.",
  Auth: "Sesión de la API: datos del usuario autenticado, login y tokens. No es necesario para usar las demás tools (el MCP ya se autentica).",

  // --- Inventario de hardware y software
  Pcs:
    "PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, " +
    "proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
  Devices:
    "Dispositivos de hardware que no son PCs (impresoras, switches, monitores, SAIs...): clasificaciones, conexiones, eventos, adjuntos y campos personalizados. " +
    "La API no permite modificar aquí los móviles (use Mobiles) ni los dispositivos apilados (stack).",
  Mobiles: "Dispositivos móviles (teléfonos, tabletas): clasificaciones, eventos, SIMs, adjuntos y campos personalizados. Se modifican aquí, no en Devices.",
  MobilesPolicies: `Políticas de gestión de dispositivos móviles. ${CATALOG}`,
  DeviceTypes: `Tipos de dispositivo (PanDeviceTypes_id) y los estados de hardware que admite cada uno. ${CATALOG}`,
  DeviceModels: "Modelos de dispositivos (fabricante, tipo, si es apilable).",
  ComputerModels: "Modelos de PC (fabricante y modelo) con campos personalizados.",
  Vendors: "Fabricantes de hardware y software (PanVendors_id).",
  HardwareStatus: `Estados de hardware (en uso, en almacén, de baja...) por tipo de dispositivo. ${CATALOG}`,
  HardwareClassifications: "Clasificaciones de hardware: agrupan PCs y dispositivos (consulta de sus miembros) y tienen campos personalizados.",
  HardwareClassificationRules: "Reglas de clasificación automática de hardware.",
  Processors: "Modelos de procesador del inventario.",
  OS: "Sistemas operativos del inventario (versión y edición).",
  OSFamilies: "Familias de sistemas operativos (Windows, Linux, macOS...).",
  Software: "Software detectado en el inventario: versiones, clasificaciones y en qué PCs y dispositivos está instalado.",
  SoftwareCategories: "Clasificaciones de software: agrupan software y los PCs y dispositivos que lo tienen.",
  SDPackages: "Unidades de lanzamiento (paquetes de distribución de software) y sus distribuciones a equipos.",
  WindowsKBs: "Tópicos de seguridad de Windows (KB de Microsoft) y en qué PCs están instalados.",
  WindowsUpdates: "Actualizaciones de Windows pendientes y los PCs que las tienen pendientes.",
  InventoryEvents: "Eventos del inventario (cambios detectados en los equipos: hardware, software...). Solo lectura.",
  InventoryEventsTypes: `Tipos de eventos del inventario. ${CATALOG}`,
  NetDiscover: "Activos detectados por el descubrimiento de red (aún sin inventariar con agente). Solo lectura.",
  Networks: "Redes (subredes) detectadas. Solo lectura.",
  Clusters: "Clústeres de servidores y sus nodos. Solo lectura.",
  DBMS: "Sistemas gestores de bases de datos (SGBD) inventariados y sus bases de datos.",
  CloudInstances: "Instancias de nube IaaS (máquinas virtuales en la nube). Solo lectura.",
  CloudRegions: "Regiones de nube IaaS. Solo lectura.",
  CloudAvailabilityZones: "Zonas de disponibilidad de nube IaaS. Solo lectura.",
  CloudVPCs: "Redes virtuales (VPC) de nube IaaS. Solo lectura.",

  // --- CMDB
  CIs: "Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
  CITypes: `Tipos de CI de la CMDB (PanCMDBCITypes_id). ${CATALOG}`,
  CMDBStatus: `Estados de los CI de la CMDB (PanCMDBStatus_id). ${CATALOG}`,
  CMDBRelationTypes: `Tipos de relación entre CIs y entre qué tipos de CI se permiten (CIRestriction). ${CATALOG}`,
  CustomFields: "Definición de los campos personalizados (tipo, valores de lista). Los VALORES de cada elemento se leen y escriben en el subrecurso customFields de ese elemento.",
  Table: "Datos de una tabla o listado específico de la aplicación (consulta genérica). Solo lectura.",

  // --- Disponibilidad y capacidad
  AvailabilityViews: "Vistas de disponibilidad (monitorización de servicios): dependencias entre vistas, disparadores e histórico de incidencias.",
  CapacityViews: "Vistas de capacidad (monitorización de uso de recursos): dependencias entre vistas, disparadores e histórico.",
  Metrics: "Métricas de monitorización y sus datos. Solo lectura.",

  // --- Catálogo de servicios, contratos y proveedores
  Portfolio: "Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
  Classifications: "Clasificaciones de servicios del portafolio.",
  Contracts: "Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
  ContractTypes: `Tipos de contrato. ${CATALOG}`,
  ContractsCriticalities: `Criticidades de contratos. ${CATALOG}`,
  ContractsCurrencies: `Monedas de los contratos. ${CATALOG}`,
  ContractsPayModes: `Modos de pago de los contratos. ${CATALOG}`,
  ContractsPayPeriods: `Periodicidades de pago de los contratos. ${CATALOG}`,
  Suppliers: "Proveedores: alta, aceptación, rechazo y retirada, y campos personalizados. Se relacionan con PCs y otros elementos.",
  SuppliersTypes: `Tipos de proveedor. ${CATALOG}`,
  SuppliersCriticalities: `Criticidades de proveedores. ${CATALOG}`,

  // --- Continuidad y riesgos
  DRPs: "Planes de recuperación ante desastres (DRP): servicios y CIs cubiertos, actividades y equipos de trabajo.",
  Risks: "Riesgos (gestión de riesgos): servicios, cambios y CIs afectados, y acciones mitigadoras (MTAs).",
  Threats: "Amenazas (gestión de riesgos): riesgos relacionados y acciones mitigadoras.",
  MTAs: "Acciones mitigadoras de riesgos y amenazas.",
};
