// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: CloudAvailabilityZones · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const CloudAvailabilityZonesTools: ToolDefinition[] = [
  {
    "name": "cloud_availability_zones_get",
    "description": "Obtiene todas las zonas de disponibilidad IaaS",
    "tag": "CloudAvailabilityZones",
    "method": "get",
    "path": "/api/CloudAvailabilityZones",
    "inputSchema": {
      "type": "object",
      "properties": {
        "CloudId": {
          "type": "string"
        },
        "Name": {
          "type": "string"
        },
        "PanCloudRegions_id": {
          "type": "string",
          "format": "uuid"
        },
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
              "CloudId",
              "CloudPlatform",
              "Links",
              "Name",
              "PanCloudRegions_id"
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
        "name": "CloudId",
        "in": "query",
        "required": false
      },
      {
        "name": "Name",
        "in": "query",
        "required": false
      },
      {
        "name": "PanCloudRegions_id",
        "in": "query",
        "required": false
      },
      {
        "name": "CloudPlatform",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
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
  },
  {
    "name": "cloud_availability_zones_get_by_id",
    "description": "Obtiene una zona de disponibilidad IaaS",
    "tag": "CloudAvailabilityZones",
    "method": "get",
    "path": "/api/CloudAvailabilityZones/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la zona de disponibilidad IaaS"
        },
        "$fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "CloudId",
              "CloudPlatform",
              "Links",
              "Name",
              "PanCloudRegions_id"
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
  }
];
