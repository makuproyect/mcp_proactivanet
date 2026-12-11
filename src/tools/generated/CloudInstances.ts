// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: CloudInstances · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const CloudInstancesTools: ToolDefinition[] = [
  {
    "name": "cloud_instances_get",
    "description": "Obtiene todas las instancias IaaS\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "CloudInstances",
    "method": "get",
    "path": "/api/CloudInstances",
    "inputSchema": {
      "type": "object",
      "properties": {
        "CloudId": {
          "type": "string"
        },
        "Name": {
          "type": "string"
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
        "PanCloudRegions_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanCloudAvailabilityZones_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanCloudVPCs_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanComputers_id": {
          "type": "string",
          "format": "uuid"
        },
        "AssociatedCI": {
          "type": "string",
          "format": "uuid"
        },
        "AssociatedCIName": {
          "type": "string"
        },
        "State": {
          "type": "string"
        },
        "LaunchDate": {
          "type": "string",
          "format": "date-time"
        },
        "StopDate": {
          "type": "string",
          "format": "date-time"
        },
        "Type": {
          "type": "string"
        },
        "Architecture": {
          "type": "string"
        },
        "CpuCoreCount": {
          "type": "integer",
          "format": "int32"
        },
        "CpuThreadsPerCore": {
          "type": "integer",
          "format": "int32"
        },
        "MemoryMB": {
          "type": "integer",
          "format": "int32"
        },
        "OsPlatform": {
          "type": "string"
        },
        "OsName": {
          "type": "string"
        },
        "OsVersion": {
          "type": "string"
        },
        "ServerDateDetected": {
          "type": "string",
          "format": "date-time"
        },
        "ServerLastAuditDate": {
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
              "Architecture",
              "AssociatedCI",
              "AssociatedCIName",
              "CloudId",
              "CloudPlatform",
              "CpuCoreCount",
              "CpuThreadsPerCore",
              "LaunchDate",
              "Links",
              "MemoryMB",
              "Name",
              "OsName",
              "OsPlatform",
              "OsVersion",
              "PanCloudAvailabilityZones_id",
              "PanCloudRegions_id",
              "PanCloudVPCs_id",
              "PanComputers_id",
              "ServerDateDetected",
              "ServerLastAuditDate",
              "State",
              "StopDate",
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
        "name": "CloudPlatform",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "PanCloudRegions_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanCloudAvailabilityZones_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanCloudVPCs_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanComputers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "AssociatedCI",
        "in": "query",
        "required": false
      },
      {
        "name": "AssociatedCIName",
        "in": "query",
        "required": false
      },
      {
        "name": "State",
        "in": "query",
        "required": false
      },
      {
        "name": "LaunchDate",
        "in": "query",
        "required": false
      },
      {
        "name": "StopDate",
        "in": "query",
        "required": false
      },
      {
        "name": "Type",
        "in": "query",
        "required": false
      },
      {
        "name": "Architecture",
        "in": "query",
        "required": false
      },
      {
        "name": "CpuCoreCount",
        "in": "query",
        "required": false
      },
      {
        "name": "CpuThreadsPerCore",
        "in": "query",
        "required": false
      },
      {
        "name": "MemoryMB",
        "in": "query",
        "required": false
      },
      {
        "name": "OsPlatform",
        "in": "query",
        "required": false
      },
      {
        "name": "OsName",
        "in": "query",
        "required": false
      },
      {
        "name": "OsVersion",
        "in": "query",
        "required": false
      },
      {
        "name": "ServerDateDetected",
        "in": "query",
        "required": false
      },
      {
        "name": "ServerLastAuditDate",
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
    "name": "cloud_instances_get_by_id",
    "description": "Obtiene una instancia IaaS",
    "tag": "CloudInstances",
    "method": "get",
    "path": "/api/CloudInstances/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la instancia IaaS"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Architecture",
              "AssociatedCI",
              "AssociatedCIName",
              "CloudId",
              "CloudPlatform",
              "CpuCoreCount",
              "CpuThreadsPerCore",
              "LaunchDate",
              "Links",
              "MemoryMB",
              "Name",
              "OsName",
              "OsPlatform",
              "OsVersion",
              "PanCloudAvailabilityZones_id",
              "PanCloudRegions_id",
              "PanCloudVPCs_id",
              "PanComputers_id",
              "ServerDateDetected",
              "ServerLastAuditDate",
              "State",
              "StopDate",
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
