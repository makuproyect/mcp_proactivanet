// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Domains · 3 operaciones

import type { ToolDefinition } from "../types.js";

export const DomainsTools: ToolDefinition[] = [
  {
    "name": "domains_get",
    "description": "Obtiene todos los dominios\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Domains",
    "method": "get",
    "path": "/api/Domains",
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
              "Global",
              "Workgroup",
              "Local"
            ]
          },
          "uniqueItems": true
        },
        "ClientLastCompleteAuditDate": {
          "type": "string",
          "format": "date-time"
        },
        "ClientLastIncrementalAuditDate": {
          "type": "string",
          "format": "date-time"
        },
        "ServerLastCompleteAuditDate": {
          "type": "string",
          "format": "date-time"
        },
        "ServerLastIncrementalAuditDate": {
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
              "ClientLastCompleteAuditDate",
              "ClientLastIncrementalAuditDate",
              "Description",
              "Links",
              "Name",
              "ServerLastCompleteAuditDate",
              "ServerLastIncrementalAuditDate",
              "Type"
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
        "name": "Type",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "ClientLastCompleteAuditDate",
        "in": "query",
        "required": false
      },
      {
        "name": "ClientLastIncrementalAuditDate",
        "in": "query",
        "required": false
      },
      {
        "name": "ServerLastCompleteAuditDate",
        "in": "query",
        "required": false
      },
      {
        "name": "ServerLastIncrementalAuditDate",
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
    "name": "domains_post",
    "description": "Creación de un dominio",
    "tag": "Domains",
    "method": "post",
    "path": "/api/Domains",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.DomainDTO"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.DomainDTO": {
          "type": "object",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre"
            },
            "Description": {
              "type": "string",
              "description": "Descripción"
            },
            "Type": {
              "type": "string",
              "description": "Tipo",
              "enum": [
                "Global",
                "Workgroup",
                "Local"
              ]
            }
          },
          "required": [
            "Name",
            "Type"
          ]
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
    "name": "domains_get_by_id",
    "description": "Obtiene los datos de un dominio",
    "tag": "Domains",
    "method": "get",
    "path": "/api/Domains/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id del dominio"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "ClientLastCompleteAuditDate",
              "ClientLastIncrementalAuditDate",
              "Description",
              "Links",
              "Name",
              "ServerLastCompleteAuditDate",
              "ServerLastIncrementalAuditDate",
              "Type"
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
  }
];
