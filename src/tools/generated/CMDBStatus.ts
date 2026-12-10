// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: CMDBStatus · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const CMDBStatusTools: ToolDefinition[] = [
  {
    "name": "cmdbstatus_get_by_id",
    "description": "Obtiene un estado de la CMDB",
    "tag": "CMDBStatus",
    "method": "get",
    "path": "/api/CMDBStatus/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del estado de la CMDB"
        },
        "$fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Code",
              "Description",
              "Links",
              "Name"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos"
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
        "name": "$fields",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "cmdbstatus_get",
    "description": "Obtiene todos los estados de la CMDB",
    "tag": "CMDBStatus",
    "method": "get",
    "path": "/api/CMDBStatus",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "Code": {
          "type": "integer",
          "format": "int32"
        },
        "Id": {
          "type": "string",
          "format": "uuid"
        },
        "$sort": {
          "type": "string",
          "description": "Ordenar campos"
        },
        "$offset": {
          "type": "integer",
          "description": "Rango de datos - Desplazamiento"
        },
        "$limit": {
          "type": "integer",
          "description": "Rango de datos - Límite"
        },
        "$fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Code",
              "Description",
              "Links",
              "Name"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos"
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
        "name": "Code",
        "in": "query",
        "required": false
      },
      {
        "name": "Id",
        "in": "query",
        "required": false
      },
      {
        "name": "$sort",
        "in": "query",
        "required": false
      },
      {
        "name": "$offset",
        "in": "query",
        "required": false
      },
      {
        "name": "$limit",
        "in": "query",
        "required": false
      },
      {
        "name": "$fields",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      }
    ],
    "contentType": "application/json"
  }
];
