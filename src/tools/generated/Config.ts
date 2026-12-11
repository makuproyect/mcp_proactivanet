// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Config · 10 operaciones

import type { ToolDefinition } from "../types.js";

export const ConfigTools: ToolDefinition[] = [
  {
    "name": "config_get_portal_incidents",
    "description": "Obtiene la configuración del módulo de incidencias del portal de usuarios\n\nRecurso Config: Configuración del portal de usuarios (incidencias, KB, cambios, alertas) y módulos activos. Solo lectura.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Config",
    "method": "get",
    "path": "/api/config/portal/incidents",
    "inputSchema": {
      "type": "object",
      "properties": {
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
              "AllowInformedUsersToEdit",
              "AllowNotifiersOnBehalfToEdit",
              "AllowSupervisorsToEdit",
              "AllowToApprovalComments",
              "AllowToComment",
              "AllowToCommentClosed",
              "AllowToConfirmSolution",
              "AllowToCreateFromQuickIssues",
              "AllowToCreateIncidents",
              "AllowToCreateRequests",
              "AllowToDetectRepeatedIncs",
              "AllowToInformOtherUsers",
              "AllowToInformOtherUsersUsers",
              "AllowToNotifyOnBehalfOf",
              "AllowToNotifyOnBehalfOfUsers",
              "AllowToRelateUserAssets",
              "ApprovalsCommentRequired",
              "ApprovalsEnabled",
              "CanViewModule",
              "Category",
              "CreationCustomText",
              "Customer",
              "Description",
              "LimitCreationConfirmPending",
              "LimitCreationNumber",
              "LimitCreationReplyPending",
              "Location",
              "Portfolio",
              "Priority",
              "ShowApprovals",
              "TimeFrame",
              "Title",
              "Type",
              "ViewActivities",
              "ViewArchived",
              "ViewResolutionDates",
              "ViewSubstatus",
              "ViewTechData"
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
    "name": "config_get_portal_incidents_by_user_id",
    "description": "Obtiene la configuración específica para un usuario del módulo de incidencias del portal de usuarios\n\nRecurso Config: Configuración del portal de usuarios (incidencias, KB, cambios, alertas) y módulos activos. Solo lectura.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Config",
    "method": "get",
    "path": "/api/config/portal/incidents/{user_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "user_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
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
              "AllowInformedUsersToEdit",
              "AllowNotifiersOnBehalfToEdit",
              "AllowSupervisorsToEdit",
              "AllowToApprovalComments",
              "AllowToComment",
              "AllowToCommentClosed",
              "AllowToConfirmSolution",
              "AllowToCreateFromQuickIssues",
              "AllowToCreateIncidents",
              "AllowToCreateRequests",
              "AllowToDetectRepeatedIncs",
              "AllowToInformOtherUsers",
              "AllowToInformOtherUsersUsers",
              "AllowToNotifyOnBehalfOf",
              "AllowToNotifyOnBehalfOfUsers",
              "AllowToRelateUserAssets",
              "ApprovalsCommentRequired",
              "ApprovalsEnabled",
              "CanViewModule",
              "Category",
              "CreationCustomText",
              "Customer",
              "Description",
              "LimitCreationConfirmPending",
              "LimitCreationNumber",
              "LimitCreationReplyPending",
              "Location",
              "Portfolio",
              "Priority",
              "ShowApprovals",
              "TimeFrame",
              "Title",
              "Type",
              "ViewActivities",
              "ViewArchived",
              "ViewResolutionDates",
              "ViewSubstatus",
              "ViewTechData"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "user_id"
      ],
      "additionalProperties": false
    },
    "parameters": [
      {
        "name": "user_id",
        "in": "path",
        "required": true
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
    "name": "config_get_portal_kbs",
    "description": "Obtiene la configuración del módulo de KB del portal de usuarios\n\nRecurso Config: Configuración del portal de usuarios (incidencias, KB, cambios, alertas) y módulos activos. Solo lectura.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Config",
    "method": "get",
    "path": "/api/config/portal/kbs",
    "inputSchema": {
      "type": "object",
      "properties": {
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
              "CanViewModule",
              "ShowFullDetails",
              "ShowUnclassified"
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
    "name": "config_get_portal_kbs_by_user_id",
    "description": "Obtiene la configuración específica para un usuario del módulo de KB del portal de usuarios\n\nRecurso Config: Configuración del portal de usuarios (incidencias, KB, cambios, alertas) y módulos activos. Solo lectura.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Config",
    "method": "get",
    "path": "/api/config/portal/kbs/{user_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "user_id": {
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
              "CanViewModule",
              "ShowFullDetails",
              "ShowUnclassified"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "user_id"
      ],
      "additionalProperties": false
    },
    "parameters": [
      {
        "name": "user_id",
        "in": "path",
        "required": true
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
    "name": "config_get_portal_rfcs",
    "description": "Obtiene la configuración del módulo de RFCs del portal de usuarios\n\nRecurso Config: Configuración del portal de usuarios (incidencias, KB, cambios, alertas) y módulos activos. Solo lectura.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Config",
    "method": "get",
    "path": "/api/config/portal/rfcs",
    "inputSchema": {
      "type": "object",
      "properties": {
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
              "AllowToComment",
              "AllowToCommentCAB",
              "AllowToSeeAllRFCsCAB",
              "AllowToSeeRFCsStakeholder",
              "CanViewModule"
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
    "name": "config_get_portal_rfcs_by_user_id",
    "description": "Obtiene la configuración específica para un usuario del módulo de RFCs del portal de usuarios\n\nRecurso Config: Configuración del portal de usuarios (incidencias, KB, cambios, alertas) y módulos activos. Solo lectura.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Config",
    "method": "get",
    "path": "/api/config/portal/rfcs/{user_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "user_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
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
              "AllowToComment",
              "AllowToCommentCAB",
              "AllowToSeeAllRFCsCAB",
              "AllowToSeeRFCsStakeholder",
              "CanViewModule"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "user_id"
      ],
      "additionalProperties": false
    },
    "parameters": [
      {
        "name": "user_id",
        "in": "path",
        "required": true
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
    "name": "config_get_portal_alerts",
    "description": "Obtiene la configuración del módulo de alertas del portal de usuarios\n\nRecurso Config: Configuración del portal de usuarios (incidencias, KB, cambios, alertas) y módulos activos. Solo lectura.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Config",
    "method": "get",
    "path": "/api/config/portal/alerts",
    "inputSchema": {
      "type": "object",
      "properties": {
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
              "Alerts",
              "CanViewModule"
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
    "name": "config_get_portal_alerts_by_user_id",
    "description": "Obtiene la configuración específica para un usuario del módulo de alertas del portal de usuarios\n\nRecurso Config: Configuración del portal de usuarios (incidencias, KB, cambios, alertas) y módulos activos. Solo lectura.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Config",
    "method": "get",
    "path": "/api/config/portal/alerts/{user_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "user_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario"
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
              "Alerts",
              "CanViewModule"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "user_id"
      ],
      "additionalProperties": false
    },
    "parameters": [
      {
        "name": "user_id",
        "in": "path",
        "required": true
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
    "name": "config_get_modules",
    "description": "Obtener todos los módulos licenciables disponibles en la aplicación,instalados o no\n\nRecurso Config: Configuración del portal de usuarios (incidencias, KB, cambios, alertas) y módulos activos. Solo lectura.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Config",
    "method": "get",
    "path": "/api/config/modules",
    "inputSchema": {
      "type": "object",
      "properties": {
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
              "Expiration",
              "Licensed",
              "Name"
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
    "name": "config_get_modules_by_module_code",
    "description": "Obtener un módulo licenciable en base a su código único\n\nRecurso Config: Configuración del portal de usuarios (incidencias, KB, cambios, alertas) y módulos activos. Solo lectura.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Config",
    "method": "get",
    "path": "/api/config/modules/{module_code}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "module_code": {
          "type": "string",
          "description": "Código único del módulo"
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
              "Expiration",
              "Licensed",
              "Name"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "module_code"
      ],
      "additionalProperties": false
    },
    "parameters": [
      {
        "name": "module_code",
        "in": "path",
        "required": true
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
