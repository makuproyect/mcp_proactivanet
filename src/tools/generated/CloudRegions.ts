// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: CloudRegions · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const CloudRegionsTools: ToolDefinition[] = [
  {
    "name": "cloud_regions_get",
    "description": "Obtiene todas las regiones IaaS",
    "tag": "CloudRegions",
    "method": "get",
    "path": "/api/CloudRegions",
    "inputSchema": {
      "type": "object",
      "properties": {
        "CloudPlatform": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "AWS",
              "Azure",
              "Google",
              "OCI"
            ]
          },
          "uniqueItems": true
        },
        "DisplayName": {
          "type": "string"
        },
        "SystemName": {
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
          "description": "Rango de datos - Desplazamiento (En la API: \"$offset\")"
        },
        "limit": {
          "type": "integer",
          "description": "Rango de datos - Límite (En la API: \"$limit\")"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "CloudPlatform",
              "DisplayName",
              "Links",
              "SystemName"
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
        "name": "CloudPlatform",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "DisplayName",
        "in": "query",
        "required": false
      },
      {
        "name": "SystemName",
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
    "name": "cloud_regions_get_by_id",
    "description": "Obtiene una región IaaS",
    "tag": "CloudRegions",
    "method": "get",
    "path": "/api/CloudRegions/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la región IaaS"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "CloudPlatform",
              "DisplayName",
              "Links",
              "SystemName"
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
