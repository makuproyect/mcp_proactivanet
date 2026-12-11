// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Networks · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const NetworksTools: ToolDefinition[] = [
  {
    "name": "networks_get_by_id",
    "description": "GET /api/Networks/{entity_id}",
    "tag": "Networks",
    "method": "get",
    "path": "/api/Networks/{entity_id}",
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
              "Active",
              "CorporateNetwork",
              "CreationDate",
              "Links",
              "ListIPsGateways",
              "ListMACsGateways",
              "Name",
              "NetIp",
              "NetMask",
              "NumGateways",
              "NumPCs",
              "WatchFlow",
              "WatchNewElements"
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
    "name": "networks_get",
    "description": "Obtiene todas las redes detectadas\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Networks",
    "method": "get",
    "path": "/api/Networks",
    "inputSchema": {
      "type": "object",
      "properties": {
        "NetIp": {
          "type": "string"
        },
        "NetMask": {
          "type": "string"
        },
        "Name": {
          "type": "string"
        },
        "CorporateNetwork": {
          "type": "boolean"
        },
        "Active": {
          "type": "boolean"
        },
        "WatchNewElements": {
          "type": "boolean"
        },
        "WatchFlow": {
          "type": "boolean"
        },
        "NumPCs": {
          "type": "integer",
          "format": "int32"
        },
        "NumGateways": {
          "type": "integer",
          "format": "int32"
        },
        "ListIPsGateways": {
          "type": "string"
        },
        "ListMACsGateways": {
          "type": "string"
        },
        "CreationDate": {
          "type": "string",
          "format": "date-time"
        },
        "Id": {
          "type": "string",
          "format": "uuid"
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
              "Active",
              "CorporateNetwork",
              "CreationDate",
              "Links",
              "ListIPsGateways",
              "ListMACsGateways",
              "Name",
              "NetIp",
              "NetMask",
              "NumGateways",
              "NumPCs",
              "WatchFlow",
              "WatchNewElements"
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
        "name": "Name",
        "in": "query",
        "required": false
      },
      {
        "name": "CorporateNetwork",
        "in": "query",
        "required": false
      },
      {
        "name": "Active",
        "in": "query",
        "required": false
      },
      {
        "name": "WatchNewElements",
        "in": "query",
        "required": false
      },
      {
        "name": "WatchFlow",
        "in": "query",
        "required": false
      },
      {
        "name": "NumPCs",
        "in": "query",
        "required": false
      },
      {
        "name": "NumGateways",
        "in": "query",
        "required": false
      },
      {
        "name": "ListIPsGateways",
        "in": "query",
        "required": false
      },
      {
        "name": "ListMACsGateways",
        "in": "query",
        "required": false
      },
      {
        "name": "CreationDate",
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
