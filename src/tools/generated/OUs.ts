// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: OUs · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const OUsTools: ToolDefinition[] = [
  {
    "name": "ous_get_by_id",
    "description": "Obtiene una OU",
    "tag": "OUs",
    "method": "get",
    "path": "/api/OUs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la OU"
        },
        "$fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Deleted",
              "Description",
              "Links",
              "Name",
              "PanDomains_id",
              "PanOUsAD_id",
              "PanUsers_idResponsible",
              "Path"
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
    "name": "ous_get",
    "description": "Obtiene todas las OUs",
    "tag": "OUs",
    "method": "get",
    "path": "/api/OUs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string"
        },
        "Path": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "PanOUsAD_id": {
          "type": "string",
          "format": "uuid"
        },
        "Deleted": {
          "type": "boolean"
        },
        "PanDomains_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanUsers_idResponsible": {
          "type": "string",
          "format": "uuid"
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
              "Deleted",
              "Description",
              "Links",
              "Name",
              "PanDomains_id",
              "PanOUsAD_id",
              "PanUsers_idResponsible",
              "Path"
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
        "name": "Path",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "PanOUsAD_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Deleted",
        "in": "query",
        "required": false
      },
      {
        "name": "PanDomains_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_idResponsible",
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
