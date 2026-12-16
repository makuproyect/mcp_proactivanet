// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: WindowsUpdates · 3 operaciones

import type { ToolDefinition } from "../types.js";

export const WindowsUpdatesTools: ToolDefinition[] = [
  {
    "name": "windows_updates_pcs",
    "description": "Obtiene los PCs con un determinado Windows Update pendiente de instalar\n\nRecurso WindowsUpdates: Actualizaciones de Windows pendientes y los PCs que las tienen pendientes.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "WindowsUpdates",
    "method": "get",
    "path": "/api/WindowsUpdates/{entity_id}/pcs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del Windows Update pendiente"
        },
        "Code": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Hostname": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Notes": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Label": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ServiceTag": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FromAgent": {
          "type": "boolean"
        },
        "AgentType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Win32",
              "MacOS",
              "VMware",
              "GSUITE",
              "UNIX_LINUX"
            ]
          },
          "uniqueItems": true
        },
        "AgentVersion": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "TradeMark": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanComputerModels_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "ComputerModelName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanUsers_idResponsible": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "UserNameResponsable": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FullNameResponsable": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanUsers_idHabitual": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "UserNameHabitual": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FullNameHabitual": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ManualClassification": {
          "type": "boolean"
        },
        "ManualLocation": {
          "type": "boolean"
        },
        "PanLocations_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanLocationsName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "LocationTranslatedPath": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanDomains_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "ComputerDomainName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanHardwareStatus_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "StatusName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanOS_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanOSFamily_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "OsName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanOSFamilyName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanProcessors_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "ProcessorName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ProcSpeed": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "ProcPhysicalCount": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "ProcCoreCount": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "ProcHTEnabled": {
          "type": "boolean"
        },
        "ProcCount": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "MemoryInstalledMB": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "HdSizeGB": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "PhysicalDiskCount": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "CDCount": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "IsServer": {
          "type": "boolean"
        },
        "ChassisType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Others",
              "Desktop",
              "Laptop",
              "Virtual",
              "IaaS"
            ]
          },
          "uniqueItems": true
        },
        "RDSEnabled": {
          "type": "boolean"
        },
        "RDSPort": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "FirewallStatus": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Off",
              "On",
              "Snoozed",
              "Expired"
            ]
          },
          "uniqueItems": true
        },
        "FirewallProvider": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FirewallIsSystem": {
          "type": "boolean"
        },
        "FirewallEnabled": {
          "type": "boolean",
          "description": "Obsolete"
        },
        "IsVM": {
          "type": "boolean"
        },
        "IsVirtualizer": {
          "type": "boolean"
        },
        "VMPlatform": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "IsClusterized": {
          "type": "boolean"
        },
        "ListIPs": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ListMACs": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "clientLastAuditDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "serverLastAuditDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "LastEventDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "AssociatedCI": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "AssociatedCIName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PadSuppliers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadSuppliersName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PadContracts_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadContractsName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "UBR": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "ManualWarranty": {
          "type": "boolean"
        },
        "WarrantyEndDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "Intune": {
          "type": "boolean"
        },
        "CloudPlatform": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "AWS",
              "Azure",
              "Google",
              "OCI"
            ]
          },
          "uniqueItems": true
        },
        "CloudInstanceId": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "sort": {
          "type": "string",
          "description": "Ordenar campos (En la API: \"$sort\")"
        },
        "offset": {
          "type": "integer",
          "description": "Rango de datos - Desplazamiento (En la API: \"$offset\")",
          "minimum": 0
        },
        "limit": {
          "type": "integer",
          "description": "Rango de datos - Límite (En la API: \"$limit\")",
          "minimum": 1,
          "maximum": 1000
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "AgentType",
              "AgentVersion",
              "AssociatedCI",
              "AssociatedCIName",
              "CDCount",
              "ChassisType",
              "clientLastAuditDate",
              "CloudInstanceId",
              "CloudPlatform",
              "Code",
              "ComputerDomainName",
              "ComputerModelName",
              "Description",
              "FirewallEnabled",
              "FirewallIsSystem",
              "FirewallProvider",
              "FirewallStatus",
              "FromAgent",
              "FullNameHabitual",
              "FullNameResponsable",
              "HdSizeGB",
              "Hostname",
              "Intune",
              "IsClusterized",
              "IsServer",
              "IsVirtualizer",
              "IsVM",
              "Label",
              "LastEventDate",
              "Links",
              "ListIPs",
              "ListMACs",
              "LocationTranslatedPath",
              "ManualClassification",
              "ManualLocation",
              "ManualWarranty",
              "MemoryInstalledMB",
              "Notes",
              "OsName",
              "PadContracts_id",
              "PadContractsName",
              "PadSuppliers_id",
              "PadSuppliersName",
              "PanComputerModels_id",
              "PanDomains_id",
              "PanHardwareStatus_id",
              "PanLocations_id",
              "PanLocationsName",
              "PanOS_id",
              "PanOSFamily_id",
              "PanOSFamilyName",
              "PanProcessors_id",
              "PanUsers_idHabitual",
              "PanUsers_idResponsible",
              "PhysicalDiskCount",
              "ProcCoreCount",
              "ProcCount",
              "ProcessorName",
              "ProcHTEnabled",
              "ProcPhysicalCount",
              "ProcSpeed",
              "RDSEnabled",
              "RDSPort",
              "serverLastAuditDate",
              "ServiceTag",
              "StatusName",
              "TradeMark",
              "UBR",
              "UserNameHabitual",
              "UserNameResponsable",
              "VMPlatform",
              "WarrantyEndDate"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "entity_id"
      ],
      "additionalProperties": false
    },
    "parameters": [
      {
        "name": "entity_id",
        "in": "path",
        "required": true
      },
      {
        "name": "Code",
        "in": "query",
        "required": false
      },
      {
        "name": "Hostname",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "Notes",
        "in": "query",
        "required": false
      },
      {
        "name": "Label",
        "in": "query",
        "required": false
      },
      {
        "name": "ServiceTag",
        "in": "query",
        "required": false
      },
      {
        "name": "FromAgent",
        "in": "query",
        "required": false
      },
      {
        "name": "AgentType",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "AgentVersion",
        "in": "query",
        "required": false
      },
      {
        "name": "TradeMark",
        "in": "query",
        "required": false
      },
      {
        "name": "PanComputerModels_id",
        "in": "query",
        "required": false
      },
      {
        "name": "ComputerModelName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_idResponsible",
        "in": "query",
        "required": false
      },
      {
        "name": "UserNameResponsable",
        "in": "query",
        "required": false
      },
      {
        "name": "FullNameResponsable",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_idHabitual",
        "in": "query",
        "required": false
      },
      {
        "name": "UserNameHabitual",
        "in": "query",
        "required": false
      },
      {
        "name": "FullNameHabitual",
        "in": "query",
        "required": false
      },
      {
        "name": "ManualClassification",
        "in": "query",
        "required": false
      },
      {
        "name": "ManualLocation",
        "in": "query",
        "required": false
      },
      {
        "name": "PanLocations_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanLocationsName",
        "in": "query",
        "required": false
      },
      {
        "name": "LocationTranslatedPath",
        "in": "query",
        "required": false
      },
      {
        "name": "PanDomains_id",
        "in": "query",
        "required": false
      },
      {
        "name": "ComputerDomainName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanHardwareStatus_id",
        "in": "query",
        "required": false
      },
      {
        "name": "StatusName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanOS_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanOSFamily_id",
        "in": "query",
        "required": false
      },
      {
        "name": "OsName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanOSFamilyName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanProcessors_id",
        "in": "query",
        "required": false
      },
      {
        "name": "ProcessorName",
        "in": "query",
        "required": false
      },
      {
        "name": "ProcSpeed",
        "in": "query",
        "required": false
      },
      {
        "name": "ProcPhysicalCount",
        "in": "query",
        "required": false
      },
      {
        "name": "ProcCoreCount",
        "in": "query",
        "required": false
      },
      {
        "name": "ProcHTEnabled",
        "in": "query",
        "required": false
      },
      {
        "name": "ProcCount",
        "in": "query",
        "required": false
      },
      {
        "name": "MemoryInstalledMB",
        "in": "query",
        "required": false
      },
      {
        "name": "HdSizeGB",
        "in": "query",
        "required": false
      },
      {
        "name": "PhysicalDiskCount",
        "in": "query",
        "required": false
      },
      {
        "name": "CDCount",
        "in": "query",
        "required": false
      },
      {
        "name": "IsServer",
        "in": "query",
        "required": false
      },
      {
        "name": "ChassisType",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "RDSEnabled",
        "in": "query",
        "required": false
      },
      {
        "name": "RDSPort",
        "in": "query",
        "required": false
      },
      {
        "name": "FirewallStatus",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "FirewallProvider",
        "in": "query",
        "required": false
      },
      {
        "name": "FirewallIsSystem",
        "in": "query",
        "required": false
      },
      {
        "name": "FirewallEnabled",
        "in": "query",
        "required": false
      },
      {
        "name": "IsVM",
        "in": "query",
        "required": false
      },
      {
        "name": "IsVirtualizer",
        "in": "query",
        "required": false
      },
      {
        "name": "VMPlatform",
        "in": "query",
        "required": false
      },
      {
        "name": "IsClusterized",
        "in": "query",
        "required": false
      },
      {
        "name": "ListIPs",
        "in": "query",
        "required": false
      },
      {
        "name": "ListMACs",
        "in": "query",
        "required": false
      },
      {
        "name": "clientLastAuditDate",
        "in": "query",
        "required": false
      },
      {
        "name": "serverLastAuditDate",
        "in": "query",
        "required": false
      },
      {
        "name": "LastEventDate",
        "in": "query",
        "required": false
      },
      {
        "name": "AssociatedCI",
        "in": "query",
        "required": false
      },
      {
        "name": "AssociatedCIName",
        "in": "query",
        "required": false
      },
      {
        "name": "PadSuppliers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadSuppliersName",
        "in": "query",
        "required": false
      },
      {
        "name": "PadContracts_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadContractsName",
        "in": "query",
        "required": false
      },
      {
        "name": "UBR",
        "in": "query",
        "required": false
      },
      {
        "name": "ManualWarranty",
        "in": "query",
        "required": false
      },
      {
        "name": "WarrantyEndDate",
        "in": "query",
        "required": false
      },
      {
        "name": "Intune",
        "in": "query",
        "required": false
      },
      {
        "name": "CloudPlatform",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "CloudInstanceId",
        "in": "query",
        "required": false
      },
      {
        "name": "Id",
        "in": "query",
        "required": false
      },
      {
        "name": "sort",
        "in": "query",
        "required": false,
        "apiName": "$sort"
      },
      {
        "name": "offset",
        "in": "query",
        "required": false,
        "apiName": "$offset"
      },
      {
        "name": "limit",
        "in": "query",
        "required": false,
        "apiName": "$limit"
      },
      {
        "name": "fields",
        "in": "query",
        "required": false,
        "apiName": "$fields",
        "collectionFormat": "csv"
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "windows_updates_get_by_id",
    "description": "Obtiene un Windows Update pendiente\n\nRecurso WindowsUpdates: Actualizaciones de Windows pendientes y los PCs que las tienen pendientes.",
    "tag": "WindowsUpdates",
    "method": "get",
    "path": "/api/WindowsUpdates/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del Windows Update pendiente"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "AutomaticUpdate",
              "Description",
              "DownloadPriority",
              "DownloadStatus",
              "InstallerName",
              "IsMandatory",
              "KBArticles",
              "LastDeployChangeTime",
              "LastDetectedDate",
              "Links",
              "ManualInstaller",
              "MsrcSeverity",
              "NumPCs",
              "PanSoftPatchesKB_id",
              "Title",
              "Type"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "entity_id"
      ],
      "additionalProperties": false
    },
    "parameters": [
      {
        "name": "entity_id",
        "in": "path",
        "required": true
      },
      {
        "name": "fields",
        "in": "query",
        "required": false,
        "apiName": "$fields",
        "collectionFormat": "csv"
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "windows_updates_get",
    "description": "Obtiene todos los Windows Updates pendientes\n\nRecurso WindowsUpdates: Actualizaciones de Windows pendientes y los PCs que las tienen pendientes.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "WindowsUpdates",
    "method": "get",
    "path": "/api/WindowsUpdates",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Title": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Type": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Update",
              "Driver"
            ]
          },
          "uniqueItems": true
        },
        "LastDeployChangeTime": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "LastDetectedDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "IsMandatory": {
          "type": "boolean"
        },
        "MsrcSeverity": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanSoftPatchesKB_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "KBArticles": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "DownloadPriority": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "DownloadStatus": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "DownloadPending",
              "NotAvailable",
              "IncompatibleFormat",
              "Ready",
              "SpaceProblems"
            ]
          },
          "uniqueItems": true
        },
        "NumPCs": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "AutomaticUpdate": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "NoAutomaticUpdate",
              "TopicUpdate",
              "GroupUpdate"
            ]
          },
          "uniqueItems": true
        },
        "InstallerName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ManualInstaller": {
          "type": "boolean"
        },
        "Id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "sort": {
          "type": "string",
          "description": "Ordenar campos (En la API: \"$sort\")"
        },
        "offset": {
          "type": "integer",
          "description": "Rango de datos - Desplazamiento (En la API: \"$offset\")",
          "minimum": 0
        },
        "limit": {
          "type": "integer",
          "description": "Rango de datos - Límite (En la API: \"$limit\")",
          "minimum": 1,
          "maximum": 1000
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "AutomaticUpdate",
              "Description",
              "DownloadPriority",
              "DownloadStatus",
              "InstallerName",
              "IsMandatory",
              "KBArticles",
              "LastDeployChangeTime",
              "LastDetectedDate",
              "Links",
              "ManualInstaller",
              "MsrcSeverity",
              "NumPCs",
              "PanSoftPatchesKB_id",
              "Title",
              "Type"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [],
      "additionalProperties": false
    },
    "parameters": [
      {
        "name": "Title",
        "in": "query",
        "required": false
      },
      {
        "name": "Type",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "LastDeployChangeTime",
        "in": "query",
        "required": false
      },
      {
        "name": "LastDetectedDate",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "IsMandatory",
        "in": "query",
        "required": false
      },
      {
        "name": "MsrcSeverity",
        "in": "query",
        "required": false
      },
      {
        "name": "PanSoftPatchesKB_id",
        "in": "query",
        "required": false
      },
      {
        "name": "KBArticles",
        "in": "query",
        "required": false
      },
      {
        "name": "DownloadPriority",
        "in": "query",
        "required": false
      },
      {
        "name": "DownloadStatus",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "NumPCs",
        "in": "query",
        "required": false
      },
      {
        "name": "AutomaticUpdate",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "InstallerName",
        "in": "query",
        "required": false
      },
      {
        "name": "ManualInstaller",
        "in": "query",
        "required": false
      },
      {
        "name": "Id",
        "in": "query",
        "required": false
      },
      {
        "name": "sort",
        "in": "query",
        "required": false,
        "apiName": "$sort"
      },
      {
        "name": "offset",
        "in": "query",
        "required": false,
        "apiName": "$offset"
      },
      {
        "name": "limit",
        "in": "query",
        "required": false,
        "apiName": "$limit"
      },
      {
        "name": "fields",
        "in": "query",
        "required": false,
        "apiName": "$fields",
        "collectionFormat": "csv"
      }
    ],
    "contentType": "application/json"
  }
];
