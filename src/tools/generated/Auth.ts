// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Auth · 3 operaciones

import type { ToolDefinition } from "../types.js";

export const AuthTools: ToolDefinition[] = [
  {
    "name": "auth_info",
    "description": "Obtiene los datos del usuario en sesión",
    "tag": "Auth",
    "method": "get",
    "path": "/api/auth/info",
    "inputSchema": {
      "type": "object",
      "properties": {},
      "required": [],
      "additionalProperties": false
    },
    "parameters": [],
    "contentType": "application/json"
  },
  {
    "name": "auth_login",
    "description": "Realiza el login en la API mediante usuario y constraseña",
    "tag": "Auth",
    "method": "post",
    "path": "/api/auth/login",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/AuthenticationCredentials"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "AuthenticationCredentials": {
          "type": "object",
          "properties": {
            "username": {
              "type": "string"
            },
            "password": {
              "type": "string"
            }
          }
        }
      }
    },
    "parameters": [
      {
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "auth_tokens",
    "description": "Lista todos los tokens en uso de la API\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Auth",
    "method": "get",
    "path": "/api/auth/tokens",
    "inputSchema": {
      "type": "object",
      "properties": {
        "CreationDate": {
          "type": "string",
          "format": "date-time"
        },
        "ExpirationDate": {
          "type": "string",
          "format": "date-time"
        },
        "CreatorTechnicianUsername": {
          "type": "string"
        },
        "CreatorTechnician_Id": {
          "type": "string",
          "format": "uuid"
        },
        "AssignedTechnicianUsername": {
          "type": "string"
        },
        "AssignedTechnician_Id": {
          "type": "string",
          "format": "uuid"
        },
        "Token": {
          "type": "string"
        },
        "Description": {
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
              "AssignedTechnician_Id",
              "AssignedTechnicianUsername",
              "CreationDate",
              "CreatorTechnician_Id",
              "CreatorTechnicianUsername",
              "Description",
              "ExpirationDate",
              "Links",
              "Token"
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
        "name": "CreationDate",
        "in": "query",
        "required": false
      },
      {
        "name": "ExpirationDate",
        "in": "query",
        "required": false
      },
      {
        "name": "CreatorTechnicianUsername",
        "in": "query",
        "required": false
      },
      {
        "name": "CreatorTechnician_Id",
        "in": "query",
        "required": false
      },
      {
        "name": "AssignedTechnicianUsername",
        "in": "query",
        "required": false
      },
      {
        "name": "AssignedTechnician_Id",
        "in": "query",
        "required": false
      },
      {
        "name": "Token",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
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
