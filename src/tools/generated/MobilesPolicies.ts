// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: MobilesPolicies · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const MobilesPoliciesTools: ToolDefinition[] = [
  {
    "name": "mobiles_policies_get_by_id",
    "description": "Obtiene una política de dispositivos móviles",
    "tag": "MobilesPolicies",
    "method": "get",
    "path": "/api/MobilesPolicies/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la política"
        },
        "$fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Links",
              "Name",
              "Version"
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
    "name": "mobiles_policies_get",
    "description": "Obtiene todas las políticas de dispositivos móviles",
    "tag": "MobilesPolicies",
    "method": "get",
    "path": "/api/MobilesPolicies",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string"
        },
        "Version": {
          "type": "string"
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
              "Links",
              "Name",
              "Version"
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
        "name": "Version",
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
