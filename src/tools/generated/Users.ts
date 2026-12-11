// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Users · 19 operaciones

import type { ToolDefinition } from "../types.js";

export const UsersTools: ToolDefinition[] = [
  {
    "name": "users_assets",
    "description": "Obtiene los activos de un usuario\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Users",
    "method": "get",
    "path": "/api/Users/{entity_id}/assets",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
        },
        "RelationType": {
          "type": "string"
        },
        "SourceElementCode": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "PC",
              "Device"
            ]
          },
          "uniqueItems": true
        },
        "AssetId": {
          "type": "string",
          "format": "uuid"
        },
        "AssetName": {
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
              "AssetId",
              "AssetName",
              "Links",
              "RelationType",
              "SourceElementCode"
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
        "name": "RelationType",
        "in": "query",
        "required": false
      },
      {
        "name": "SourceElementCode",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "AssetId",
        "in": "query",
        "required": false
      },
      {
        "name": "AssetName",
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
    "name": "users_incidents",
    "description": "Obtiene los tickets relacionados del usuario\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Users",
    "method": "get",
    "path": "/api/Users/{entity_id}/incidents",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
        },
        "UserRelation": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Notified",
              "NotifiedBehalfOf",
              "Informed",
              "Supervised",
              "PendingAuthorization",
              "Authorized",
              "NotAuthorized"
            ]
          },
          "uniqueItems": true
        },
        "Code": {
          "type": "string"
        },
        "FederatedCode": {
          "type": "string"
        },
        "Status": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "New",
              "Rejected",
              "Assigned",
              "Solved",
              "Closed"
            ]
          },
          "uniqueItems": true
        },
        "Title": {
          "type": "string"
        },
        "CreationDate": {
          "type": "string",
          "format": "date-time"
        },
        "DateLastModified": {
          "type": "string",
          "format": "date-time"
        },
        "LastModificationIncidentData": {
          "type": "string",
          "format": "date-time"
        },
        "Description": {
          "type": "string"
        },
        "Archived": {
          "type": "boolean"
        },
        "PanUsers_idSource": {
          "type": "string",
          "format": "uuid"
        },
        "PanUsers_idSourceBehalf": {
          "type": "string",
          "format": "uuid"
        },
        "RequestedUserComments": {
          "type": "boolean"
        },
        "RequestedUserCommentsType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Text",
              "YesNo"
            ]
          },
          "uniqueItems": true
        },
        "PawSvcAuthUsers_idCreator": {
          "type": "string",
          "format": "uuid"
        },
        "PadSources_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadCustomers_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanLocations_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadTypes_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadPortfolio_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadCategories_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadStatus_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadPriorities_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadUrgencies_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadImpacts_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadCalendars_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthGroups_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthUsers_idResponsible": {
          "type": "string",
          "format": "uuid"
        },
        "EstimatedDate": {
          "type": "string",
          "format": "date-time"
        },
        "ResolutionDate": {
          "type": "string",
          "format": "date-time"
        },
        "Solution": {
          "type": "string"
        },
        "PadWorkFlows_id": {
          "type": "string",
          "format": "uuid"
        },
        "IncidentAnalysis": {
          "type": "string"
        },
        "SendUserNotification": {
          "type": "boolean"
        },
        "ApprovalStatus": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Not_Necessary",
              "Pending_Hierarchical",
              "Pending_Functional",
              "Authorized",
              "Not_Authorized"
            ]
          },
          "uniqueItems": true
        },
        "ManualAuthorization": {
          "type": "boolean"
        },
        "DedicatedHoursTotal": {
          "type": "number",
          "format": "double"
        },
        "TotalCost": {
          "type": "number",
          "format": "double"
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
              "ApprovalStatus",
              "Archived",
              "Code",
              "CreationDate",
              "DateLastModified",
              "DedicatedHoursTotal",
              "Description",
              "EstimatedDate",
              "FederatedCode",
              "IncidentAnalysis",
              "LastModificationIncidentData",
              "Links",
              "ManualAuthorization",
              "PadCalendars_id",
              "PadCategories_id",
              "PadCustomers_id",
              "PadImpacts_id",
              "PadPortfolio_id",
              "PadPriorities_id",
              "PadSources_id",
              "PadStatus_id",
              "PadTypes_id",
              "PadUrgencies_id",
              "PadWorkFlows_id",
              "PanLocations_id",
              "PanUsers_idSource",
              "PanUsers_idSourceBehalf",
              "PawSvcAuthGroups_id",
              "PawSvcAuthUsers_idCreator",
              "PawSvcAuthUsers_idResponsible",
              "RequestedUserComments",
              "RequestedUserCommentsType",
              "ResolutionDate",
              "SendUserNotification",
              "Solution",
              "Status",
              "Title",
              "TotalCost",
              "UserRelation"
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
        "name": "UserRelation",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "Code",
        "in": "query",
        "required": false
      },
      {
        "name": "FederatedCode",
        "in": "query",
        "required": false
      },
      {
        "name": "Status",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "Title",
        "in": "query",
        "required": false
      },
      {
        "name": "CreationDate",
        "in": "query",
        "required": false
      },
      {
        "name": "DateLastModified",
        "in": "query",
        "required": false
      },
      {
        "name": "LastModificationIncidentData",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "Archived",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_idSource",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_idSourceBehalf",
        "in": "query",
        "required": false
      },
      {
        "name": "RequestedUserComments",
        "in": "query",
        "required": false
      },
      {
        "name": "RequestedUserCommentsType",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "PawSvcAuthUsers_idCreator",
        "in": "query",
        "required": false
      },
      {
        "name": "PadSources_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCustomers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanLocations_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadTypes_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadPortfolio_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCategories_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadStatus_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadPriorities_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadUrgencies_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadImpacts_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCalendars_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthGroups_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_idResponsible",
        "in": "query",
        "required": false
      },
      {
        "name": "EstimatedDate",
        "in": "query",
        "required": false
      },
      {
        "name": "ResolutionDate",
        "in": "query",
        "required": false
      },
      {
        "name": "Solution",
        "in": "query",
        "required": false
      },
      {
        "name": "PadWorkFlows_id",
        "in": "query",
        "required": false
      },
      {
        "name": "IncidentAnalysis",
        "in": "query",
        "required": false
      },
      {
        "name": "SendUserNotification",
        "in": "query",
        "required": false
      },
      {
        "name": "ApprovalStatus",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "ManualAuthorization",
        "in": "query",
        "required": false
      },
      {
        "name": "DedicatedHoursTotal",
        "in": "query",
        "required": false
      },
      {
        "name": "TotalCost",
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
    "name": "users_quickissues",
    "description": "Obtiene las plantillas de creación de incidencias disponibles para el usuario\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Users",
    "method": "get",
    "path": "/api/Users/{entity_id}/quickissues",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
        },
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
    "name": "users_kbs",
    "description": "Obtiene los tópicos de la KB visibles para el usuario\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Users",
    "method": "get",
    "path": "/api/Users/{entity_id}/kbs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
        },
        "Title": {
          "type": "string"
        },
        "Code": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "Solution": {
          "type": "string"
        },
        "Status": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "NewOrDraft",
              "AuthPending",
              "Production"
            ]
          },
          "uniqueItems": true
        },
        "Published": {
          "type": "boolean"
        },
        "Keywords": {
          "type": "string"
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadCategories_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadCategoriesPath": {
          "type": "string"
        },
        "CreationDate": {
          "type": "string",
          "format": "date-time"
        },
        "LastModifiedDate": {
          "type": "string",
          "format": "date-time"
        },
        "AccessDate": {
          "type": "string",
          "format": "date-time"
        },
        "favorite": {
          "type": "boolean"
        },
        "useful": {
          "type": "boolean"
        },
        "rating": {
          "type": "integer",
          "format": "int32"
        },
        "comments": {
          "type": "string"
        },
        "lastRatingDate": {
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
              "AccessDate",
              "Code",
              "comments",
              "CreationDate",
              "Description",
              "favorite",
              "Keywords",
              "LastModifiedDate",
              "lastRatingDate",
              "Links",
              "PadCategories_id",
              "PadCategoriesPath",
              "PawSvcAuthUsers_id",
              "Published",
              "rating",
              "Solution",
              "Status",
              "Title",
              "useful"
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
        "name": "Title",
        "in": "query",
        "required": false
      },
      {
        "name": "Code",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "Solution",
        "in": "query",
        "required": false
      },
      {
        "name": "Status",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "Published",
        "in": "query",
        "required": false
      },
      {
        "name": "Keywords",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCategories_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCategoriesPath",
        "in": "query",
        "required": false
      },
      {
        "name": "CreationDate",
        "in": "query",
        "required": false
      },
      {
        "name": "LastModifiedDate",
        "in": "query",
        "required": false
      },
      {
        "name": "AccessDate",
        "in": "query",
        "required": false
      },
      {
        "name": "favorite",
        "in": "query",
        "required": false
      },
      {
        "name": "useful",
        "in": "query",
        "required": false
      },
      {
        "name": "rating",
        "in": "query",
        "required": false
      },
      {
        "name": "comments",
        "in": "query",
        "required": false
      },
      {
        "name": "lastRatingDate",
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
    "name": "users_types",
    "description": "Obtiene los tipos de incidencias/peticiones visibles para el usuario\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Users",
    "method": "get",
    "path": "/api/Users/{entity_id}/types",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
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
        "ShowInPortal": {
          "type": "boolean"
        },
        "AppliesToIncidents": {
          "type": "boolean"
        },
        "AppliesToRequests": {
          "type": "boolean"
        },
        "AppliesToProblems": {
          "type": "boolean"
        },
        "AppliesToRFCs": {
          "type": "boolean"
        },
        "AppliesToKB": {
          "type": "boolean"
        },
        "CodePrefix": {
          "type": "string"
        },
        "Inactive": {
          "type": "boolean"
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
              "AppliesToIncidents",
              "AppliesToKB",
              "AppliesToProblems",
              "AppliesToRequests",
              "AppliesToRFCs",
              "CodePrefix",
              "Description",
              "Inactive",
              "Links",
              "Name",
              "ShowInPortal",
              "Sort"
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
        "name": "ShowInPortal",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToIncidents",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToRequests",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToProblems",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToRFCs",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToKB",
        "in": "query",
        "required": false
      },
      {
        "name": "CodePrefix",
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
    "name": "users_rfcs",
    "description": "Obtiene los RFCs relacionados del usuario\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Users",
    "method": "get",
    "path": "/api/Users/{entity_id}/rfcs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
        },
        "UserRelation": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "CAB_Member",
              "Stakeholder",
              "Notifier"
            ]
          },
          "uniqueItems": true
        },
        "AuthorizationPending": {
          "type": "boolean"
        },
        "Code": {
          "type": "string"
        },
        "Status": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "New",
              "Rejected",
              "Accepted",
              "AcceptedUrgent",
              "Authorized",
              "Planned",
              "ClosurePending",
              "Closed"
            ]
          },
          "uniqueItems": true
        },
        "Title": {
          "type": "string"
        },
        "CreationDate": {
          "type": "string",
          "format": "date-time"
        },
        "DateLastModified": {
          "type": "string",
          "format": "date-time"
        },
        "Description": {
          "type": "string"
        },
        "Archived": {
          "type": "boolean"
        },
        "PadSources_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthUsers_idCreator": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthUsers_idLastModified": {
          "type": "string",
          "format": "uuid"
        },
        "PanUsers_idSource": {
          "type": "string",
          "format": "uuid"
        },
        "PadStatus_id": {
          "type": "string",
          "format": "uuid"
        },
        "Investigated": {
          "type": "boolean"
        },
        "PanLocations_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadCustomers_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadTypes_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadPortfolio_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadCategories_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadImpacts_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadUrgencies_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadPriorities_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthGroups_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthUsers_idResponsible": {
          "type": "string",
          "format": "uuid"
        },
        "ApprovalStatus": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "AuthorizationPending",
              "NotAuthorized",
              "Authorized",
              "NotAuthorized_Admin",
              "Authorized_Admin"
            ]
          },
          "uniqueItems": true
        },
        "ApprovalType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "AuthorizationRequired",
              "Preauthorized",
              "Urgent"
            ]
          },
          "uniqueItems": true
        },
        "ApprovalDate": {
          "type": "string",
          "format": "date-time"
        },
        "PadRFCs_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadCABs_id": {
          "type": "string",
          "format": "uuid"
        },
        "EstimatedStartDate": {
          "type": "string",
          "format": "date-time"
        },
        "EstimatedDeployDate": {
          "type": "string",
          "format": "date-time"
        },
        "EstimatedCloseDate": {
          "type": "string",
          "format": "date-time"
        },
        "RealStartDate": {
          "type": "string",
          "format": "date-time"
        },
        "RealDeployDate": {
          "type": "string",
          "format": "date-time"
        },
        "RealCloseDate": {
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
              "ApprovalDate",
              "ApprovalStatus",
              "ApprovalType",
              "Archived",
              "AuthorizationPending",
              "Code",
              "CreationDate",
              "DateLastModified",
              "Description",
              "EstimatedCloseDate",
              "EstimatedDeployDate",
              "EstimatedStartDate",
              "Investigated",
              "Links",
              "PadCABs_id",
              "PadCategories_id",
              "PadCustomers_id",
              "PadImpacts_id",
              "PadPortfolio_id",
              "PadPriorities_id",
              "PadRFCs_id",
              "PadSources_id",
              "PadStatus_id",
              "PadTypes_id",
              "PadUrgencies_id",
              "PanLocations_id",
              "PanUsers_idSource",
              "PawSvcAuthGroups_id",
              "PawSvcAuthUsers_idCreator",
              "PawSvcAuthUsers_idLastModified",
              "PawSvcAuthUsers_idResponsible",
              "RealCloseDate",
              "RealDeployDate",
              "RealStartDate",
              "Status",
              "Title",
              "UserRelation"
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
        "name": "UserRelation",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "AuthorizationPending",
        "in": "query",
        "required": false
      },
      {
        "name": "Code",
        "in": "query",
        "required": false
      },
      {
        "name": "Status",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "Title",
        "in": "query",
        "required": false
      },
      {
        "name": "CreationDate",
        "in": "query",
        "required": false
      },
      {
        "name": "DateLastModified",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "Archived",
        "in": "query",
        "required": false
      },
      {
        "name": "PadSources_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_idCreator",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_idLastModified",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_idSource",
        "in": "query",
        "required": false
      },
      {
        "name": "PadStatus_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Investigated",
        "in": "query",
        "required": false
      },
      {
        "name": "PanLocations_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCustomers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadTypes_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadPortfolio_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCategories_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadImpacts_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadUrgencies_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadPriorities_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthGroups_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_idResponsible",
        "in": "query",
        "required": false
      },
      {
        "name": "ApprovalStatus",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "ApprovalType",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "ApprovalDate",
        "in": "query",
        "required": false
      },
      {
        "name": "PadRFCs_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCABs_id",
        "in": "query",
        "required": false
      },
      {
        "name": "EstimatedStartDate",
        "in": "query",
        "required": false
      },
      {
        "name": "EstimatedDeployDate",
        "in": "query",
        "required": false
      },
      {
        "name": "EstimatedCloseDate",
        "in": "query",
        "required": false
      },
      {
        "name": "RealStartDate",
        "in": "query",
        "required": false
      },
      {
        "name": "RealDeployDate",
        "in": "query",
        "required": false
      },
      {
        "name": "RealCloseDate",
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
    "name": "users_profile_picture",
    "description": "Obtiene la imagen de cabecera de un usuario",
    "tag": "Users",
    "method": "get",
    "path": "/api/Users/{entity_id}/profilePicture",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Content",
              "Links",
              "Name"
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
  },
  {
    "name": "users_authorize",
    "description": "Autoriza un usuario como técnico",
    "tag": "Users",
    "method": "post",
    "path": "/api/Users/{entity_id}/authorize",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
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
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "users_get_custom_fields_by_id",
    "description": "Obtiene los campos personalizados del elemento\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Users",
    "method": "get",
    "path": "/api/Users/{entity_id}/customFields",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del elemento"
        },
        "Elements_id": {
          "type": "string",
          "format": "uuid"
        },
        "CustomField_id": {
          "type": "string",
          "format": "uuid"
        },
        "Value": {
          "type": "string"
        },
        "View": {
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
              "CustomField_id",
              "Elements_id",
              "Links",
              "Value",
              "View"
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
        "name": "Elements_id",
        "in": "query",
        "required": false
      },
      {
        "name": "CustomField_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Value",
        "in": "query",
        "required": false
      },
      {
        "name": "View",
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
    "name": "users_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento",
    "tag": "Users",
    "method": "put",
    "path": "/api/Users/{entity_id}/customFields",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del elemento"
        },
        "body": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/Models.CustomFieldValueMultiDTO"
          }
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CustomFieldValueMultiDTO": {
          "type": "object",
          "properties": {
            "CustomField_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del campo personalizado"
            },
            "Value": {
              "type": "object",
              "description": "Valor del campo personalizado (para campos de tipo fichero debe ser {\"fileName\":\"nombre del fichero\", \"fileData\":\"contenido del fichero en Base64\"})"
            }
          },
          "required": [
            "CustomField_id"
          ]
        }
      }
    },
    "parameters": [
      {
        "name": "entity_id",
        "in": "path",
        "required": true
      },
      {
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "users_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento",
    "tag": "Users",
    "method": "patch",
    "path": "/api/Users/{entity_id}/customFields",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del elemento"
        },
        "body": {
          "type": "array",
          "items": {
            "$ref": "#/$defs/KeyValuePair_Guid_PatchDocumentJSON_"
          }
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "KeyValuePair_Guid_PatchDocumentJSON_": {
          "type": "object",
          "properties": {}
        }
      }
    },
    "parameters": [
      {
        "name": "entity_id",
        "in": "path",
        "required": true
      },
      {
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "users_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento",
    "tag": "Users",
    "method": "get",
    "path": "/api/Users/{entity_id}/customFields/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del elemento"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del campo personalizado a obtener"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "CustomField_id",
              "Elements_id",
              "Links",
              "Value",
              "View"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "entity_id",
        "childId"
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
        "name": "childId",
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
  },
  {
    "name": "users_put_custom_fields_by_id_by_child_id",
    "description": "Modifica el valor del campo personalizado de un elemento",
    "tag": "Users",
    "method": "put",
    "path": "/api/Users/{entity_id}/customFields/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del elemento"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del campo personalizado a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.CustomFieldValueSingleDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CustomFieldValueSingleDTO": {
          "type": "object",
          "properties": {
            "Value": {
              "type": "object",
              "description": "Valor del campo personalizado (para campos de tipo fichero debe ser {\"fileName\":\"nombre del fichero\", \"fileData\":\"contenido del fichero en Base64\"})"
            }
          }
        }
      }
    },
    "parameters": [
      {
        "name": "entity_id",
        "in": "path",
        "required": true
      },
      {
        "name": "childId",
        "in": "path",
        "required": true
      },
      {
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "users_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento",
    "tag": "Users",
    "method": "patch",
    "path": "/api/Users/{entity_id}/customFields/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del elemento"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del campo personalizado"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "PatchDocumentJSON": {
          "type": "object",
          "description": "Operaciones a aplicar (estilo JSON Patch). Ejemplo: {\"operations\":[{\"op\":\"replace\",\"path\":\"/EndDate\",\"value\":\"2027-12-31T00:00:00\"},{\"op\":\"replace\",\"path\":\"/Description\",\"value\":\"Texto nuevo\"}]}. Los nombres de propiedad son los del modelo que devuelve el GET del mismo recurso.",
          "properties": {
            "operations": {
              "type": "array",
              "minItems": 1,
              "items": {
                "type": "object",
                "properties": {
                  "op": {
                    "type": "string",
                    "enum": [
                      "add",
                      "remove",
                      "replace"
                    ],
                    "description": "replace: cambia el valor; add: añade; remove: borra (sin value)."
                  },
                  "path": {
                    "type": "string",
                    "description": "Propiedad a modificar, con barra inicial: \"/EndDate\", \"/Title\", \"/Status_id\"."
                  },
                  "value": {
                    "description": "Nuevo valor: texto, número, booleano, fecha ISO 8601 o id (uuid). Se omite con remove."
                  }
                },
                "required": [
                  "op",
                  "path"
                ],
                "additionalProperties": false
              }
            }
          },
          "required": [
            "operations"
          ],
          "additionalProperties": false
        }
      }
    },
    "parameters": [
      {
        "name": "entity_id",
        "in": "path",
        "required": true
      },
      {
        "name": "childId",
        "in": "path",
        "required": true
      },
      {
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "users_get_by_id",
    "description": "Obtiene un usuario",
    "tag": "Users",
    "method": "get",
    "path": "/api/Users/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "CorpMobile",
              "CorpTelegramAccount",
              "DNI",
              "Email",
              "Inactive",
              "Links",
              "ManualLocation",
              "Name",
              "PadCustomers_id",
              "PanDomains_id",
              "PanLocations_id",
              "PanOUsAD_id",
              "PersMobile",
              "PersTelegramAccount",
              "PortalAccessDenial",
              "PreferredLanguage",
              "SurName",
              "Telephone",
              "Username"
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
  },
  {
    "name": "users_put_by_id",
    "description": "Modifica un usuario",
    "tag": "Users",
    "method": "put",
    "path": "/api/Users/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.UpdateUserDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.UpdateUserDTO": {
          "type": "object",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre"
            },
            "SurName": {
              "type": "string",
              "description": "Apellido"
            },
            "Username": {
              "type": "string",
              "description": "Nombre de usuario"
            },
            "PanDomains_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id dominio"
            },
            "PadCustomers_id": {
              "type": "string",
              "format": "uuid",
              "description": "ID cliente"
            },
            "DNI": {
              "type": "string",
              "description": "DNI / Identificador"
            },
            "Email": {
              "type": "string",
              "description": "Email"
            },
            "Telephone": {
              "type": "string",
              "description": "Teléfono"
            },
            "CorpMobile": {
              "type": "string",
              "description": "Móvil corporativo"
            },
            "PersMobile": {
              "type": "string",
              "description": "Móvil personal"
            },
            "CorpTelegramAccount": {
              "type": "string",
              "description": "Id Telegram corporativo"
            },
            "PersTelegramAccount": {
              "type": "string",
              "description": "Id Telegram personal"
            },
            "Inactive": {
              "type": "boolean",
              "description": "Inactivo"
            },
            "PreferredLanguage": {
              "type": "string",
              "description": "Lenguaje preferido"
            },
            "ManualLocation": {
              "type": "boolean",
              "description": "Localización manual"
            },
            "PanLocations_id": {
              "type": "string",
              "format": "uuid",
              "description": "Localización"
            }
          },
          "required": [
            "Username"
          ]
        }
      }
    },
    "parameters": [
      {
        "name": "entity_id",
        "in": "path",
        "required": true
      },
      {
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "users_patch_by_id",
    "description": "Modifica un usuario",
    "tag": "Users",
    "method": "patch",
    "path": "/api/Users/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "PatchDocumentJSON": {
          "type": "object",
          "description": "Operaciones a aplicar (estilo JSON Patch). Ejemplo: {\"operations\":[{\"op\":\"replace\",\"path\":\"/EndDate\",\"value\":\"2027-12-31T00:00:00\"},{\"op\":\"replace\",\"path\":\"/Description\",\"value\":\"Texto nuevo\"}]}. Los nombres de propiedad son los del modelo que devuelve el GET del mismo recurso.",
          "properties": {
            "operations": {
              "type": "array",
              "minItems": 1,
              "items": {
                "type": "object",
                "properties": {
                  "op": {
                    "type": "string",
                    "enum": [
                      "add",
                      "remove",
                      "replace"
                    ],
                    "description": "replace: cambia el valor; add: añade; remove: borra (sin value)."
                  },
                  "path": {
                    "type": "string",
                    "description": "Propiedad a modificar, con barra inicial: \"/EndDate\", \"/Title\", \"/Status_id\"."
                  },
                  "value": {
                    "description": "Nuevo valor: texto, número, booleano, fecha ISO 8601 o id (uuid). Se omite con remove."
                  }
                },
                "required": [
                  "op",
                  "path"
                ],
                "additionalProperties": false
              }
            }
          },
          "required": [
            "operations"
          ],
          "additionalProperties": false
        }
      }
    },
    "parameters": [
      {
        "name": "entity_id",
        "in": "path",
        "required": true
      },
      {
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "users_get",
    "description": "Obtiene todos los usuarios\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Users",
    "method": "get",
    "path": "/api/Users",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string"
        },
        "SurName": {
          "type": "string"
        },
        "Username": {
          "type": "string"
        },
        "PanDomains_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadCustomers_id": {
          "type": "string",
          "format": "uuid"
        },
        "DNI": {
          "type": "string"
        },
        "Email": {
          "type": "string"
        },
        "Telephone": {
          "type": "string"
        },
        "CorpMobile": {
          "type": "string"
        },
        "PersMobile": {
          "type": "string"
        },
        "CorpTelegramAccount": {
          "type": "string"
        },
        "PersTelegramAccount": {
          "type": "string"
        },
        "Inactive": {
          "type": "boolean"
        },
        "PortalAccessDenial": {
          "type": "boolean"
        },
        "PreferredLanguage": {
          "type": "string"
        },
        "ManualLocation": {
          "type": "boolean"
        },
        "PanLocations_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanOUsAD_id": {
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
              "CorpMobile",
              "CorpTelegramAccount",
              "DNI",
              "Email",
              "Inactive",
              "Links",
              "ManualLocation",
              "Name",
              "PadCustomers_id",
              "PanDomains_id",
              "PanLocations_id",
              "PanOUsAD_id",
              "PersMobile",
              "PersTelegramAccount",
              "PortalAccessDenial",
              "PreferredLanguage",
              "SurName",
              "Telephone",
              "Username"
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
        "name": "SurName",
        "in": "query",
        "required": false
      },
      {
        "name": "Username",
        "in": "query",
        "required": false
      },
      {
        "name": "PanDomains_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCustomers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "DNI",
        "in": "query",
        "required": false
      },
      {
        "name": "Email",
        "in": "query",
        "required": false
      },
      {
        "name": "Telephone",
        "in": "query",
        "required": false
      },
      {
        "name": "CorpMobile",
        "in": "query",
        "required": false
      },
      {
        "name": "PersMobile",
        "in": "query",
        "required": false
      },
      {
        "name": "CorpTelegramAccount",
        "in": "query",
        "required": false
      },
      {
        "name": "PersTelegramAccount",
        "in": "query",
        "required": false
      },
      {
        "name": "Inactive",
        "in": "query",
        "required": false
      },
      {
        "name": "PortalAccessDenial",
        "in": "query",
        "required": false
      },
      {
        "name": "PreferredLanguage",
        "in": "query",
        "required": false
      },
      {
        "name": "ManualLocation",
        "in": "query",
        "required": false
      },
      {
        "name": "PanLocations_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanOUsAD_id",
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
    "name": "users_post",
    "description": "Creación de un usuario",
    "tag": "Users",
    "method": "post",
    "path": "/api/Users",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.UserDTO"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.UserDTO": {
          "type": "object",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre"
            },
            "SurName": {
              "type": "string",
              "description": "Apellidos"
            },
            "Username": {
              "type": "string",
              "description": "Nombre de usuario"
            },
            "PanDomains_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id dominio"
            },
            "PadCustomers_id": {
              "type": "string",
              "format": "uuid",
              "description": "ID cliente"
            },
            "DNI": {
              "type": "string",
              "description": "DNI / Identificador"
            },
            "Email": {
              "type": "string",
              "description": "Email"
            },
            "Telephone": {
              "type": "string",
              "description": "Teléfono"
            },
            "CorpMobile": {
              "type": "string",
              "description": "Móvil corporativo"
            },
            "PersMobile": {
              "type": "string",
              "description": "Móvil personal"
            },
            "CorpTelegramAccount": {
              "type": "string",
              "description": "Id Telegram corporativo"
            },
            "PersTelegramAccount": {
              "type": "string",
              "description": "Id Telegram personal"
            },
            "Inactive": {
              "type": "boolean",
              "description": "Inactivo"
            },
            "PreferredLanguage": {
              "type": "string",
              "description": "Lenguaje preferido"
            },
            "ManualLocation": {
              "type": "boolean",
              "description": "Localización manual"
            },
            "PanLocations_id": {
              "type": "string",
              "format": "uuid",
              "description": "Localización"
            }
          },
          "required": [
            "Username"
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
  }
];
