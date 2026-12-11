// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: TasksMilestones · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const TasksMilestonesTools: ToolDefinition[] = [
  {
    "name": "tasks_milestones_get",
    "description": "Obtiene todas las tareas/hitos\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "TasksMilestones",
    "method": "get",
    "path": "/api/TasksMilestones",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Type": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Task",
              "Milestone"
            ]
          },
          "uniqueItems": true
        },
        "Public": {
          "type": "boolean"
        },
        "Name": {
          "type": "string"
        },
        "Sort": {
          "type": "integer",
          "format": "int32"
        },
        "AppliesTo": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Technician",
              "Group"
            ]
          },
          "uniqueItems": true
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthGroups_id": {
          "type": "string",
          "format": "uuid"
        },
        "EstimatedHours": {
          "type": "number",
          "format": "double"
        },
        "RealHours": {
          "type": "number",
          "format": "double"
        },
        "StartDate": {
          "type": "string",
          "format": "date-time"
        },
        "EndDate": {
          "type": "string",
          "format": "date-time"
        },
        "Comments": {
          "type": "string"
        },
        "PadRFCsMilestonesStatus_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthUsers_idSigner": {
          "type": "string",
          "format": "uuid"
        },
        "SignatureDate": {
          "type": "string",
          "format": "date-time"
        },
        "PadRFCs_id": {
          "type": "string",
          "format": "uuid"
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
              "AppliesTo",
              "Comments",
              "EndDate",
              "EstimatedHours",
              "Links",
              "Name",
              "PadRFCs_id",
              "PadRFCsMilestonesStatus_id",
              "PawSvcAuthGroups_id",
              "PawSvcAuthUsers_id",
              "PawSvcAuthUsers_idSigner",
              "Public",
              "RealHours",
              "SignatureDate",
              "Sort",
              "StartDate",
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
        "name": "Type",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "Public",
        "in": "query",
        "required": false
      },
      {
        "name": "Name",
        "in": "query",
        "required": false
      },
      {
        "name": "Sort",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesTo",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "PawSvcAuthUsers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthGroups_id",
        "in": "query",
        "required": false
      },
      {
        "name": "EstimatedHours",
        "in": "query",
        "required": false
      },
      {
        "name": "RealHours",
        "in": "query",
        "required": false
      },
      {
        "name": "StartDate",
        "in": "query",
        "required": false
      },
      {
        "name": "EndDate",
        "in": "query",
        "required": false
      },
      {
        "name": "Comments",
        "in": "query",
        "required": false
      },
      {
        "name": "PadRFCsMilestonesStatus_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_idSigner",
        "in": "query",
        "required": false
      },
      {
        "name": "SignatureDate",
        "in": "query",
        "required": false
      },
      {
        "name": "PadRFCs_id",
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
    "name": "tasks_milestones_get_by_id",
    "description": "Obtiene una tarea/hito",
    "tag": "TasksMilestones",
    "method": "get",
    "path": "/api/TasksMilestones/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de tarea/hito"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "AppliesTo",
              "Comments",
              "EndDate",
              "EstimatedHours",
              "Links",
              "Name",
              "PadRFCs_id",
              "PadRFCsMilestonesStatus_id",
              "PawSvcAuthGroups_id",
              "PawSvcAuthUsers_id",
              "PawSvcAuthUsers_idSigner",
              "Public",
              "RealHours",
              "SignatureDate",
              "Sort",
              "StartDate",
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
