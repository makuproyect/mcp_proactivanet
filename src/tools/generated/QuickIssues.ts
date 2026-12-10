// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: QuickIssues · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const QuickIssuesTools: ToolDefinition[] = [
  {
    "name": "quick_issues_get_by_id",
    "description": "Obtiene una plantilla para la creación de incidencias",
    "tag": "QuickIssues",
    "method": "get",
    "path": "/api/QuickIssues/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del impacto"
        },
        "$fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Code",
              "Description",
              "HelpHeaderText",
              "Icon",
              "Inactive",
              "Links",
              "Name",
              "PublicInPortal",
              "Sort"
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
    "name": "quick_issues_get",
    "description": "Obtiene todas las plantillas para la creación de incidencias",
    "tag": "QuickIssues",
    "method": "get",
    "path": "/api/QuickIssues",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Code": {
          "type": "string"
        },
        "Name": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "Sort": {
          "type": "integer",
          "format": "int32"
        },
        "PublicInPortal": {
          "type": "boolean"
        },
        "Inactive": {
          "type": "boolean"
        },
        "HelpHeaderText": {
          "type": "string"
        },
        "Icon": {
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
              "Code",
              "Description",
              "HelpHeaderText",
              "Icon",
              "Inactive",
              "Links",
              "Name",
              "PublicInPortal",
              "Sort"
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
        "name": "Code",
        "in": "query",
        "required": false
      },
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
        "name": "Sort",
        "in": "query",
        "required": false
      },
      {
        "name": "PublicInPortal",
        "in": "query",
        "required": false
      },
      {
        "name": "Inactive",
        "in": "query",
        "required": false
      },
      {
        "name": "HelpHeaderText",
        "in": "query",
        "required": false
      },
      {
        "name": "Icon",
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
