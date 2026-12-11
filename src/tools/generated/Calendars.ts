// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Calendars · 4 operaciones

import type { ToolDefinition } from "../types.js";

export const CalendarsTools: ToolDefinition[] = [
  {
    "name": "calendars_get_holidays_by_id",
    "description": "Obtiene los festivos de un calendario\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Calendars",
    "method": "get",
    "path": "/api/Calendars/{entity_id}/holidays",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del calendario"
        },
        "Description": {
          "type": "string"
        },
        "Date": {
          "type": "string",
          "format": "date-time"
        },
        "PadCalendars_id": {
          "type": "string",
          "format": "uuid"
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
              "Date",
              "Description",
              "Links",
              "PadCalendars_id"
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
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "Date",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCalendars_id",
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
    "name": "calendars_get_holidays_by_id_by_child_id",
    "description": "Obtiene un festivo para un determinado calendario",
    "tag": "Calendars",
    "method": "get",
    "path": "/api/Calendars/{entity_id}/holidays/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del calendario"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del festivo"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Date",
              "Description",
              "Links",
              "PadCalendars_id"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "entity_id",
        "childId"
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
        "name": "childId",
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
    "name": "calendars_get_by_id",
    "description": "Obtiene un calendario",
    "tag": "Calendars",
    "method": "get",
    "path": "/api/Calendars/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del calendario"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Description",
              "Inactive",
              "Links",
              "Name",
              "SetAsDefault"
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
    "name": "calendars_get",
    "description": "Obtiene todos los calendarios\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Calendars",
    "method": "get",
    "path": "/api/Calendars",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "Inactive": {
          "type": "boolean"
        },
        "SetAsDefault": {
          "type": "boolean"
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
              "Description",
              "Inactive",
              "Links",
              "Name",
              "SetAsDefault"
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
        "name": "Name",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "Inactive",
        "in": "query",
        "required": false
      },
      {
        "name": "SetAsDefault",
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
