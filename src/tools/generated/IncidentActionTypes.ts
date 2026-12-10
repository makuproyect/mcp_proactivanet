// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: IncidentActionTypes · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const IncidentActionTypesTools: ToolDefinition[] = [
  {
    "name": "incident_action_types_get_by_id",
    "description": "Obtiene un tipo de acción de incidencias / peticiones",
    "tag": "IncidentActionTypes",
    "method": "get",
    "path": "/api/IncidentActionTypes/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del tipo de acción de incidencias / peticiones"
        },
        "$fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Description",
              "Inactive",
              "Links",
              "Name",
              "Sort",
              "Type"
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
    "name": "incident_action_types_get",
    "description": "Obtiene todos los tipos de acción de incidencias / peticiones",
    "tag": "IncidentActionTypes",
    "method": "get",
    "path": "/api/IncidentActionTypes",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "Type": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Annotation",
              "UserTextQuestion",
              "UserTextResponse",
              "TechTextResponse",
              "AutomaticResponse",
              "PublishedAction",
              "UserComments",
              "FirstResponseToUser",
              "UserYesNoQuestion",
              "UserNoResponse",
              "UserYesResponse",
              "TechNoResponse",
              "TechYesResponse",
              "TechIncorrectSolution",
              "UserIncorrectSolution"
            ]
          },
          "uniqueItems": true
        },
        "Sort": {
          "type": "integer",
          "format": "int32"
        },
        "Inactive": {
          "type": "boolean"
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
              "Description",
              "Inactive",
              "Links",
              "Name",
              "Sort",
              "Type"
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
        "name": "Type",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "Sort",
        "in": "query",
        "required": false
      },
      {
        "name": "Inactive",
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
