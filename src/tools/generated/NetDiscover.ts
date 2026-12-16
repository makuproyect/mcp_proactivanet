// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: NetDiscover · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const NetDiscoverTools: ToolDefinition[] = [
  {
    "name": "net_discover_get_by_id",
    "description": "GET /api/NetDiscover/{entity_id}\n\nRecurso NetDiscover: Activos detectados por el descubrimiento de red (aún sin inventariar con agente). Solo lectura.",
    "tag": "NetDiscover",
    "method": "get",
    "path": "/api/NetDiscover/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "BootDate",
              "ClientLastAuditDate",
              "FromNetWatch",
              "Hostname",
              "Ignored",
              "Ip",
              "Links",
              "Mac",
              "NetIp",
              "NetMask",
              "NicVendor",
              "OsName",
              "PanNetworks_id",
              "PanNetworksName"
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
    "name": "net_discover_get",
    "description": "Obtiene todos los activos detectados en la red\n\nRecurso NetDiscover: Activos detectados por el descubrimiento de red (aún sin inventariar con agente). Solo lectura.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "NetDiscover",
    "method": "get",
    "path": "/api/NetDiscover",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Ip": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Mac": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "NicVendor": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Hostname": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "OsName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ClientLastAuditDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "BootDate": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "NetIp": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "NetMask": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanNetworksName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanNetworks_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "FromNetWatch": {
          "type": "boolean"
        },
        "Ignored": {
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
              "BootDate",
              "ClientLastAuditDate",
              "FromNetWatch",
              "Hostname",
              "Ignored",
              "Ip",
              "Links",
              "Mac",
              "NetIp",
              "NetMask",
              "NicVendor",
              "OsName",
              "PanNetworks_id",
              "PanNetworksName"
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
        "name": "Ip",
        "in": "query",
        "required": false
      },
      {
        "name": "Mac",
        "in": "query",
        "required": false
      },
      {
        "name": "NicVendor",
        "in": "query",
        "required": false
      },
      {
        "name": "Hostname",
        "in": "query",
        "required": false
      },
      {
        "name": "OsName",
        "in": "query",
        "required": false
      },
      {
        "name": "ClientLastAuditDate",
        "in": "query",
        "required": false
      },
      {
        "name": "BootDate",
        "in": "query",
        "required": false
      },
      {
        "name": "NetIp",
        "in": "query",
        "required": false
      },
      {
        "name": "NetMask",
        "in": "query",
        "required": false
      },
      {
        "name": "PanNetworksName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanNetworks_id",
        "in": "query",
        "required": false
      },
      {
        "name": "FromNetWatch",
        "in": "query",
        "required": false
      },
      {
        "name": "Ignored",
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
