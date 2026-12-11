// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Logins · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const LoginsTools: ToolDefinition[] = [
  {
    "name": "logins_get_by_id",
    "description": "Obtiene un login",
    "tag": "Logins",
    "method": "get",
    "path": "/api/Logins/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del login"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "DomainName",
              "Hostname",
              "Links",
              "ListIPs",
              "LoginDate",
              "Name",
              "PanComputers_id",
              "PanUsers_id",
              "SurName",
              "Username"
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
    "name": "logins_get",
    "description": "Obtiene todos los logins\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Logins",
    "method": "get",
    "path": "/api/Logins",
    "inputSchema": {
      "type": "object",
      "properties": {
        "LoginDate": {
          "type": "string",
          "format": "date-time"
        },
        "PanUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "Name": {
          "type": "string"
        },
        "SurName": {
          "type": "string"
        },
        "Username": {
          "type": "string"
        },
        "DomainName": {
          "type": "string"
        },
        "PanComputers_id": {
          "type": "string",
          "format": "uuid"
        },
        "Hostname": {
          "type": "string"
        },
        "ListIPs": {
          "type": "string"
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
              "DomainName",
              "Hostname",
              "Links",
              "ListIPs",
              "LoginDate",
              "Name",
              "PanComputers_id",
              "PanUsers_id",
              "SurName",
              "Username"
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
        "name": "LoginDate",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Name",
        "in": "query",
        "required": false
      },
      {
        "name": "SurName",
        "in": "query",
        "required": false
      },
      {
        "name": "Username",
        "in": "query",
        "required": false
      },
      {
        "name": "DomainName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanComputers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Hostname",
        "in": "query",
        "required": false
      },
      {
        "name": "ListIPs",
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
