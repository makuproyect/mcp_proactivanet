// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Incidents · 47 operaciones

import type { ToolDefinition } from "../types.js";

export const IncidentsTools: ToolDefinition[] = [
  {
    "name": "incidents_get_users_by_id",
    "description": "Obtiene los usuarios notificados de una incidencia\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/users",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "PanUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "UserName": {
          "type": "string"
        },
        "FullName": {
          "type": "string"
        },
        "SendMailCreate": {
          "type": "boolean"
        },
        "SendMailUserActions": {
          "type": "boolean"
        },
        "SendMailResolve": {
          "type": "boolean"
        },
        "SendMailClose": {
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
              "FullName",
              "Links",
              "PanUsers_id",
              "SendMailClose",
              "SendMailCreate",
              "SendMailResolve",
              "SendMailUserActions",
              "UserName"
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
        "name": "PanUsers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "UserName",
        "in": "query",
        "required": false
      },
      {
        "name": "FullName",
        "in": "query",
        "required": false
      },
      {
        "name": "SendMailCreate",
        "in": "query",
        "required": false
      },
      {
        "name": "SendMailUserActions",
        "in": "query",
        "required": false
      },
      {
        "name": "SendMailResolve",
        "in": "query",
        "required": false
      },
      {
        "name": "SendMailClose",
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
    "name": "incidents_post_users_by_id",
    "description": "Creación de un usuario notificado",
    "tag": "Incidents",
    "method": "post",
    "path": "/api/Incidents/{entity_id}/users",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid"
        },
        "body": {
          "$ref": "#/$defs/Models.IncidentsUsersDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.IncidentsUsersDTO": {
          "type": "object",
          "properties": {
            "PanUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id usuario notificado"
            },
            "SendMailCreate": {
              "type": "boolean",
              "description": "Notificar creación / registro"
            },
            "SendMailUserActions": {
              "type": "boolean",
              "description": "Notificar acciones"
            },
            "SendMailResolve": {
              "type": "boolean",
              "description": "Notificar resolución"
            },
            "SendMailClose": {
              "type": "boolean",
              "description": "Notificar cierre / rechazo"
            }
          },
          "required": [
            "PanUsers_id",
            "SendMailCreate",
            "SendMailUserActions",
            "SendMailResolve",
            "SendMailClose"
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
    "name": "incidents_get_comments_by_id",
    "description": "Obtiene los comentarios de la incidencia\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/comments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "PadIncidents_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "Text": {
          "type": "string"
        },
        "AnnotationDate": {
          "type": "string",
          "format": "date-time"
        },
        "ActionTypeId": {
          "type": "string",
          "format": "uuid"
        },
        "ActionTypeName": {
          "type": "string"
        },
        "DedicatedHours": {
          "type": "number",
          "format": "double"
        },
        "OtherExpenses": {
          "type": "number",
          "format": "double"
        },
        "HasSentMail": {
          "type": "boolean"
        },
        "FederatedCode": {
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
              "ActionTypeId",
              "ActionTypeName",
              "AnnotationDate",
              "DedicatedHours",
              "FederatedCode",
              "HasSentMail",
              "Links",
              "OtherExpenses",
              "PadIncidents_id",
              "PanUsers_id",
              "PawSvcAuthUsers_id",
              "Text"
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
        "name": "PadIncidents_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Text",
        "in": "query",
        "required": false
      },
      {
        "name": "AnnotationDate",
        "in": "query",
        "required": false
      },
      {
        "name": "ActionTypeId",
        "in": "query",
        "required": false
      },
      {
        "name": "ActionTypeName",
        "in": "query",
        "required": false
      },
      {
        "name": "DedicatedHours",
        "in": "query",
        "required": false
      },
      {
        "name": "OtherExpenses",
        "in": "query",
        "required": false
      },
      {
        "name": "HasSentMail",
        "in": "query",
        "required": false
      },
      {
        "name": "FederatedCode",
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
    "name": "incidents_post_comments_by_id",
    "description": "Crea un comentario para una incidencia",
    "tag": "Incidents",
    "method": "post",
    "path": "/api/Incidents/{entity_id}/comments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.CommentDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CommentDTO": {
          "type": "object",
          "properties": {
            "Type": {
              "type": "string",
              "description": "Origen de la anotación",
              "enum": [
                "User",
                "Technician"
              ]
            },
            "Author_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id autor de la anotación"
            },
            "Text": {
              "type": "string",
              "description": "Texto"
            },
            "FederatedCode": {
              "type": "string",
              "description": "Código federado"
            }
          },
          "required": [
            "Type",
            "Text"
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
    "name": "incidents_get_comments_by_id_by_child_id",
    "description": "Obtiene un comentario de la incidencia",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/comments/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del comentario a obtener"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "ActionTypeId",
              "ActionTypeName",
              "AnnotationDate",
              "DedicatedHours",
              "FederatedCode",
              "HasSentMail",
              "Links",
              "OtherExpenses",
              "PadIncidents_id",
              "PanUsers_id",
              "PawSvcAuthUsers_id",
              "Text"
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
    "name": "incidents_annotations",
    "description": "Crea una anotación para una incidencia",
    "tag": "Incidents",
    "method": "post",
    "path": "/api/Incidents/{entity_id}/annotations",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.AnnotationDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.AnnotationDTO": {
          "type": "object",
          "properties": {
            "Type": {
              "type": "string",
              "description": "Origen de la anotación",
              "enum": [
                "User",
                "Technician"
              ]
            },
            "Author_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id autor de la anotación"
            },
            "Text": {
              "type": "string",
              "description": "Texto"
            },
            "ActionTypeId": {
              "type": "string",
              "format": "uuid",
              "description": "Id del tipo de anotación"
            },
            "AnnotationDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha de la anotación"
            },
            "Hours": {
              "type": "integer",
              "format": "int32",
              "description": "Horas"
            },
            "Minutes": {
              "type": "integer",
              "format": "int32",
              "description": "Minutos"
            },
            "Expenses": {
              "type": "number",
              "format": "double",
              "description": "Fecha de la anotación"
            },
            "FederatedCode": {
              "type": "string",
              "description": "Código federado"
            }
          },
          "required": [
            "Type"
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
    "name": "incidents_get_attachments_by_id",
    "description": "Obtiene los anexos de una incidencia\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/attachments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "PadIncidents_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "FederatedCode": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "CreationDate": {
          "type": "string",
          "format": "date-time"
        },
        "Shared": {
          "type": "boolean"
        },
        "SendFileInMails": {
          "type": "boolean"
        },
        "Path": {
          "type": "string"
        },
        "FileName": {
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
              "CreationDate",
              "Description",
              "FederatedCode",
              "FileName",
              "Links",
              "PadIncidents_id",
              "PanUsers_id",
              "Path",
              "PawSvcAuthUsers_id",
              "SendFileInMails",
              "Shared"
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
        "name": "PadIncidents_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "FederatedCode",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "CreationDate",
        "in": "query",
        "required": false
      },
      {
        "name": "Shared",
        "in": "query",
        "required": false
      },
      {
        "name": "SendFileInMails",
        "in": "query",
        "required": false
      },
      {
        "name": "Path",
        "in": "query",
        "required": false
      },
      {
        "name": "FileName",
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
    "name": "incidents_post_attachments_by_id",
    "description": "Crea un anexo para una incidencia",
    "tag": "Incidents",
    "method": "post",
    "path": "/api/Incidents/{entity_id}/attachments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "FileData": {
          "type": "string",
          "description": "Upload file (contenido en base64)",
          "contentEncoding": "base64"
        },
        "FormData": {
          "$ref": "#/$defs/Models.IncidentAttachmentDTO"
        }
      },
      "required": [
        "entity_id",
        "FileData",
        "FormData"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.IncidentAttachmentDTO": {
          "type": "object",
          "properties": {
            "PanUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id usuario"
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id técnico"
            },
            "Description": {
              "type": "string",
              "description": "Descripción"
            },
            "FederatedCode": {
              "type": "string",
              "description": "Código federado"
            },
            "Shared": {
              "type": "boolean",
              "description": "Anexo compartido"
            },
            "SendFileInMails": {
              "type": "boolean",
              "description": "Enviar anexo por mail"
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
        "name": "FileData",
        "in": "formData",
        "required": true
      },
      {
        "name": "FormData",
        "in": "formData",
        "required": true
      }
    ],
    "contentType": "multipart/form-data"
  },
  {
    "name": "incidents_get_attachments_by_id_by_child_id",
    "description": "Obtiene el anexo de una incidencia",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/attachments/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del anexo"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "CreationDate",
              "Description",
              "FederatedCode",
              "FileName",
              "Links",
              "PadIncidents_id",
              "PanUsers_id",
              "Path",
              "PawSvcAuthUsers_id",
              "SendFileInMails",
              "Shared"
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
    "name": "incidents_delete_attachments_by_id_by_child_id",
    "description": "Borra un anexo para una incidencia",
    "tag": "Incidents",
    "method": "delete",
    "path": "/api/Incidents/{entity_id}/attachments/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del anexo"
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
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "incidents_get_approvals_by_id",
    "description": "Obtiene las autorizaciones de las incidencias\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/approvals",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "PanUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "SortOrder": {
          "type": "integer",
          "format": "int32"
        },
        "Status": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "PENDING",
              "ONGOING",
              "AUTHORIZED",
              "AUTHORIZED_ADMIN",
              "NOT_AUTHORIZED",
              "NOT_AUTHORIZED_ADMIN",
              "CANCELLED"
            ]
          },
          "uniqueItems": true
        },
        "ApprovalType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "HIERARCHICAL",
              "FUNCTIONAL",
              "FUNCTIONAL_MANUAL"
            ]
          },
          "uniqueItems": true
        },
        "ApprovalDate": {
          "type": "string",
          "format": "date-time"
        },
        "ApprovalComments": {
          "type": "string"
        },
        "PanUsers_idAuthorizer": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthUsers_idAuthorizer": {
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
              "ApprovalComments",
              "ApprovalDate",
              "ApprovalType",
              "Links",
              "PanUsers_id",
              "PanUsers_idAuthorizer",
              "PawSvcAuthUsers_idAuthorizer",
              "SortOrder",
              "Status"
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
        "name": "PanUsers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "SortOrder",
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
        "name": "ApprovalComments",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_idAuthorizer",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_idAuthorizer",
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
    "name": "incidents_post_approvals_by_id",
    "description": "Crea una autorizacion manual",
    "tag": "Incidents",
    "method": "post",
    "path": "/api/Incidents/{entity_id}/approvals",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.IncidentApprovalDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.IncidentApprovalDTO": {
          "type": "object",
          "description": "appParametrosDeAutorizacion",
          "properties": {
            "PanUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Usuario asignado"
            },
            "SortOrder": {
              "type": "integer",
              "format": "int32",
              "description": "Orden"
            }
          },
          "required": [
            "PanUsers_id",
            "SortOrder"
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
    "name": "incidents_delete_approvals_by_id_by_child_id",
    "description": "Borra una autorizacion manual",
    "tag": "Incidents",
    "method": "delete",
    "path": "/api/Incidents/{entity_id}/approvals/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la autorizacion"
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
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "incidents_change_sub_status",
    "description": "Cambia el subestado de una incidencia",
    "tag": "Incidents",
    "method": "put",
    "path": "/api/Incidents/{entity_id}/changeSubStatus",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.ChangeSubStatusIncidentDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ChangeSubStatusIncidentDTO": {
          "type": "object",
          "properties": {
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
            },
            "PadStatus_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Subestado"
            },
            "DateToChangeStatus": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha de cambio de estado"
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
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "incidents_close",
    "description": "Cierra una incidencia",
    "tag": "Incidents",
    "method": "put",
    "path": "/api/Incidents/{entity_id}/close",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.CloseIncidentDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CloseIncidentDTO": {
          "type": "object",
          "properties": {
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
            },
            "Resolution": {
              "type": "boolean",
              "description": "Resolución"
            },
            "ClosingComments": {
              "type": "string",
              "description": "Comentarios de cierre"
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
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "incidents_reject",
    "description": "Rechaza una incidencia",
    "tag": "Incidents",
    "method": "put",
    "path": "/api/Incidents/{entity_id}/reject",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.RejectIncidentDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.RejectIncidentDTO": {
          "type": "object",
          "properties": {
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
            },
            "SendUserNotification": {
              "type": "boolean",
              "description": "Envio de notificación al usuario"
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios de rechazo"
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
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "incidents_escale",
    "description": "Escala una incidencia en estado \"nueva\" o \"asignada\"",
    "tag": "Incidents",
    "method": "put",
    "path": "/api/Incidents/{entity_id}/escale",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.EscaleIncidentDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.EscaleIncidentDTO": {
          "type": "object",
          "properties": {
            "PawSvcAuthGroups_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del grupo del técnico"
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
            },
            "Signer_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de técnico que firma"
            },
            "EscalationDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha de escalado (solo válida si se cambia de estado)"
            }
          },
          "required": [
            "Signer_id"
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
    "name": "incidents_solve",
    "description": "Soluciona una incidencia en estado \"asignada\"",
    "tag": "Incidents",
    "method": "put",
    "path": "/api/Incidents/{entity_id}/solve",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.SolveIncidentDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.SolveIncidentDTO": {
          "type": "object",
          "properties": {
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
            },
            "Solution": {
              "type": "string",
              "description": "Solución (texto plano)"
            },
            "IncidentAnalysis": {
              "type": "string",
              "description": "Comentarios de la investigación"
            },
            "SendUserNotification": {
              "type": "boolean",
              "description": "Envio de notificación al usuario"
            }
          },
          "required": [
            "PawSvcAuthUsers_id"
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
    "name": "incidents_get_sources_by_id",
    "description": "Obtiene las fuentes de la incidencia\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/sources",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "SourceElementCode": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Incident",
              "Problem"
            ]
          },
          "uniqueItems": true
        },
        "PadElements_id": {
          "type": "string",
          "format": "uuid"
        },
        "ItemSource": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Inventory",
              "CMDB",
              "Manual"
            ]
          },
          "uniqueItems": true
        },
        "ItemType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Manual",
              "Computer",
              "Device",
              "Printer",
              "Software",
              "OS_Family",
              "CMDB",
              "Supply"
            ]
          },
          "uniqueItems": true
        },
        "PanItems_id": {
          "type": "string",
          "format": "uuid"
        },
        "Name": {
          "type": "string"
        },
        "Comments": {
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
              "Comments",
              "ItemSource",
              "ItemType",
              "Links",
              "Name",
              "PadElements_id",
              "PanItems_id",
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
        "name": "SourceElementCode",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "PadElements_id",
        "in": "query",
        "required": false
      },
      {
        "name": "ItemSource",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "ItemType",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "PanItems_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Name",
        "in": "query",
        "required": false
      },
      {
        "name": "Comments",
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
    "name": "incidents_post_sources_by_id",
    "description": "Asocia un elemento a la lista de fuentes de la incidencia / petición",
    "tag": "Incidents",
    "method": "post",
    "path": "/api/Incidents/{entity_id}/sources",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.IncidentInventorySourceDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.IncidentInventorySourceDTO": {
          "type": "object",
          "properties": {
            "ItemType": {
              "type": "string",
              "description": "Tipo de elemento",
              "enum": [
                "Manual",
                "Computer",
                "Device",
                "Printer",
                "Software",
                "OS_Family",
                "CMDB",
                "Supply"
              ]
            },
            "Item_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del CI origen"
            },
            "Name": {
              "type": "string",
              "description": "Nombre"
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            }
          },
          "required": [
            "ItemType"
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
    "name": "incidents_delete_sources_by_id_by_child_id",
    "description": "Elimina una fuente de la incidencia",
    "tag": "Incidents",
    "method": "delete",
    "path": "/api/Incidents/{entity_id}/sources/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid"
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
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "incidents_get_related_elements_by_id",
    "description": "Obtiene los elementos relacionados con la incidencia / petición\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/relatedElements",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "Element_id": {
          "type": "string",
          "format": "uuid"
        },
        "Type": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "DELIVERIES",
              "PORTFOLIO",
              "RFCS",
              "KB",
              "PROBLEMS",
              "INCIDENTS",
              "RISKS",
              "SLRS",
              "SIPS",
              "SQPS",
              "CIS",
              "OTHER"
            ]
          },
          "uniqueItems": true
        },
        "Comments": {
          "type": "string"
        },
        "RelationDate": {
          "type": "string",
          "format": "date-time"
        },
        "PawSvcAuthUsers_id": {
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
              "Comments",
              "Element_id",
              "Links",
              "PawSvcAuthUsers_id",
              "RelationDate",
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
        "name": "Element_id",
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
        "name": "Comments",
        "in": "query",
        "required": false
      },
      {
        "name": "RelationDate",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_id",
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
    "name": "incidents_post_related_elements_by_id",
    "description": "Asocia un elemento a la lista de elementos relacionados de la incidencia / petición",
    "tag": "Incidents",
    "method": "post",
    "path": "/api/Incidents/{entity_id}/relatedElements",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.RelatedElementSDDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.RelatedElementSDDTO": {
          "type": "object",
          "properties": {
            "ElementType": {
              "type": "string",
              "description": "Tipo de elemento relacionado del service desk",
              "enum": [
                "Incident",
                "Portfolio"
              ]
            },
            "RelationType": {
              "type": "string",
              "description": "Tipo de relación",
              "enum": [
                "MakeIndependent",
                "AddSon",
                "AddFather",
                "Free"
              ]
            },
            "Element_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del elemento relacionado"
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            }
          },
          "required": [
            "ElementType"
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
    "name": "incidents_put_related_elements_by_id_by_child_id",
    "description": "Modifica los datos de un elemento relacionado de la incidencia / petición",
    "tag": "Incidents",
    "method": "put",
    "path": "/api/Incidents/{entity_id}/relatedElements/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del elemento relacionado de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.UpdateRelatedElementSDDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.UpdateRelatedElementSDDTO": {
          "type": "object",
          "properties": {
            "Comments": {
              "type": "string",
              "description": "Comentarios"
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
    "name": "incidents_delete_related_elements_by_id_by_child_id",
    "description": "Elimina un elemento relacionado de la incidencia / petición",
    "tag": "Incidents",
    "method": "delete",
    "path": "/api/Incidents/{entity_id}/relatedElements/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del elemento relacionado de la incidencia"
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
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "incidents_get_related_manual_elements_by_id",
    "description": "Obtiene los elementos relacionados manualmente con la incidencia / petición\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/relatedManualElements",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "Type": {
          "type": "string"
        },
        "ElementName": {
          "type": "string"
        },
        "ElementURL": {
          "type": "string"
        },
        "Comments": {
          "type": "string"
        },
        "RelationDate": {
          "type": "string",
          "format": "date-time"
        },
        "PawSvcAuthUsers_id": {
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
              "Comments",
              "ElementName",
              "ElementURL",
              "Links",
              "PawSvcAuthUsers_id",
              "RelationDate",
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
        "name": "Type",
        "in": "query",
        "required": false
      },
      {
        "name": "ElementName",
        "in": "query",
        "required": false
      },
      {
        "name": "ElementURL",
        "in": "query",
        "required": false
      },
      {
        "name": "Comments",
        "in": "query",
        "required": false
      },
      {
        "name": "RelationDate",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_id",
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
    "name": "incidents_post_related_manual_elements_by_id",
    "description": "Asocia un elemento manual la lista de elementos relacionados de la incidencia / petición",
    "tag": "Incidents",
    "method": "post",
    "path": "/api/Incidents/{entity_id}/relatedManualElements",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.ManualRelatedElementSDDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ManualRelatedElementSDDTO": {
          "type": "object",
          "properties": {
            "Type": {
              "type": "string",
              "description": "Tipo de elemento externo"
            },
            "ElementName": {
              "type": "string",
              "description": "Nombre del elemento externo"
            },
            "ElementURL": {
              "type": "string",
              "description": "URL al elemento externo"
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            }
          },
          "required": [
            "ElementName"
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
    "name": "incidents_put_related_manual_elements_by_id_by_child_id",
    "description": "Modifica los datos de un elemento relacionado de la incidencia / petición",
    "tag": "Incidents",
    "method": "put",
    "path": "/api/Incidents/{entity_id}/relatedManualElements/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la relación"
        },
        "body": {
          "$ref": "#/$defs/Models.ManualRelatedElementSDDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ManualRelatedElementSDDTO": {
          "type": "object",
          "properties": {
            "Type": {
              "type": "string",
              "description": "Tipo de elemento externo"
            },
            "ElementName": {
              "type": "string",
              "description": "Nombre del elemento externo"
            },
            "ElementURL": {
              "type": "string",
              "description": "URL al elemento externo"
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            }
          },
          "required": [
            "ElementName"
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
    "name": "incidents_delete_related_manual_elements_by_id_by_child_id",
    "description": "Elimina un elemento relacionado de la incidencia / petición",
    "tag": "Incidents",
    "method": "delete",
    "path": "/api/Incidents/{entity_id}/relatedManualElements/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del elemento relacionado de la incidencia"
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
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "incidents_approve",
    "description": "Autoriza o rechaza una incidencia",
    "tag": "Incidents",
    "method": "put",
    "path": "/api/Incidents/{entity_id}/approve",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.ApproveIncidentDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ApproveIncidentDTO": {
          "type": "object",
          "properties": {
            "Type": {
              "type": "string",
              "description": "Origen de la aprobación",
              "enum": [
                "User",
                "Technician"
              ]
            },
            "Author_id": {
              "type": "string",
              "format": "uuid",
              "description": "Autor de la aprobación"
            },
            "Approved": {
              "type": "boolean",
              "description": "Aprobar o rechazar"
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios de la aprobación"
            }
          },
          "required": [
            "Type",
            "Author_id",
            "Approved"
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
    "name": "incidents_get_activities_by_id",
    "description": "Obtiene las actividades de la incidencia / petición\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/activities",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "Code": {
          "type": "string"
        },
        "Name": {
          "type": "string"
        },
        "Comments": {
          "type": "string"
        },
        "Date": {
          "type": "string",
          "format": "date-time"
        },
        "Sort": {
          "type": "integer",
          "format": "int32"
        },
        "appliesTo": {
          "type": "integer",
          "format": "int32"
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthGroups_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthUsers_idCloser": {
          "type": "string",
          "format": "uuid"
        },
        "ClosingDate": {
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
              "appliesTo",
              "ClosingDate",
              "Code",
              "Comments",
              "Date",
              "Links",
              "Name",
              "PawSvcAuthGroups_id",
              "PawSvcAuthUsers_id",
              "PawSvcAuthUsers_idCloser",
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
        "name": "Comments",
        "in": "query",
        "required": false
      },
      {
        "name": "Date",
        "in": "query",
        "required": false
      },
      {
        "name": "Sort",
        "in": "query",
        "required": false
      },
      {
        "name": "appliesTo",
        "in": "query",
        "required": false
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
        "name": "PawSvcAuthUsers_idCloser",
        "in": "query",
        "required": false
      },
      {
        "name": "ClosingDate",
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
    "name": "incidents_post_activities_by_id",
    "description": "Crea una actividad para una incidencia",
    "tag": "Incidents",
    "method": "post",
    "path": "/api/Incidents/{entity_id}/activities",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "body": {
          "$ref": "#/$defs/Models.ActivityDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ActivityDTO": {
          "type": "object",
          "description": "appParametrosDeActividad",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre"
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            },
            "Date": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha-hora de la actividad"
            },
            "Sort": {
              "type": "integer",
              "format": "int32",
              "description": "Orden de la actividad"
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id técnico responsable de la actividad"
            },
            "PawSvcAuthGroups_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id grupos responsable de la actividad"
            },
            "PawSvcAuthUsers_idCloser": {
              "type": "string",
              "format": "uuid",
              "description": "Id técnico que ha firmado la actividad"
            }
          },
          "required": [
            "Name"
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
    "name": "incidents_get_activities_by_id_by_child_id",
    "description": "Obtiene una actividad de la incidencia",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/activities/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la actividad a obtener"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "appliesTo",
              "ClosingDate",
              "Code",
              "Comments",
              "Date",
              "Links",
              "Name",
              "PawSvcAuthGroups_id",
              "PawSvcAuthUsers_id",
              "PawSvcAuthUsers_idCloser",
              "Sort"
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
    "name": "incidents_put_activities_by_id_by_child_id",
    "description": "Modifica una actividad",
    "tag": "Incidents",
    "method": "put",
    "path": "/api/Incidents/{entity_id}/activities/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la actividad"
        },
        "body": {
          "$ref": "#/$defs/Models.ActivityDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ActivityDTO": {
          "type": "object",
          "description": "appParametrosDeActividad",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre"
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            },
            "Date": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha-hora de la actividad"
            },
            "Sort": {
              "type": "integer",
              "format": "int32",
              "description": "Orden de la actividad"
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id técnico responsable de la actividad"
            },
            "PawSvcAuthGroups_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id grupos responsable de la actividad"
            },
            "PawSvcAuthUsers_idCloser": {
              "type": "string",
              "format": "uuid",
              "description": "Id técnico que ha firmado la actividad"
            }
          },
          "required": [
            "Name"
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
    "name": "incidents_patch_activities_by_id_by_child_id",
    "description": "Modifica una actividad",
    "tag": "Incidents",
    "method": "patch",
    "path": "/api/Incidents/{entity_id}/activities/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la actividad"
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
    "name": "incidents_delete_activities_by_id_by_child_id",
    "description": "Borra una actividad de una incidencia",
    "tag": "Incidents",
    "method": "delete",
    "path": "/api/Incidents/{entity_id}/activities/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la actividad"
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
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "incidents_get_custom_fields_by_id",
    "description": "Obtiene los campos personalizados del elemento\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/customFields",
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
    "name": "incidents_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento",
    "tag": "Incidents",
    "method": "put",
    "path": "/api/Incidents/{entity_id}/customFields",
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
    "name": "incidents_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento",
    "tag": "Incidents",
    "method": "patch",
    "path": "/api/Incidents/{entity_id}/customFields",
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
    "name": "incidents_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}/customFields/{childId}",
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
    "name": "incidents_put_custom_fields_by_id_by_child_id",
    "description": "Modifica el valor del campo personalizado de un elemento",
    "tag": "Incidents",
    "method": "put",
    "path": "/api/Incidents/{entity_id}/customFields/{childId}",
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
    "name": "incidents_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento",
    "tag": "Incidents",
    "method": "patch",
    "path": "/api/Incidents/{entity_id}/customFields/{childId}",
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
    "name": "incidents_get",
    "description": "Obtiene todas las incidencias\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents",
    "inputSchema": {
      "type": "object",
      "properties": {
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
        "cf._customFieldId_.value": {
          "type": "string",
          "description": "Filtro por campo personalizado, por valor almacenado. Sustituya {customFieldId} por el id del campo (propiedad CustomField_id en el subrecurso GET /{id}/customFields de este recurso) y use el mismo formato que al asignar el valor por la API: texto con %, número o fecha con sus operadores, código de la opción en listas, 0/1 en Sí/No. Vea «Filtrado por campos personalizados» en las notas generales. (En la API: \"cf.{customFieldId}.value\")"
        },
        "cf._customFieldId_.view": {
          "type": "string",
          "description": "Filtro por campo personalizado, por texto visible. Sustituya {customFieldId} por el id del campo (propiedad CustomField_id en el subrecurso GET /{id}/customFields de este recurso) y escriba el texto tal como aparece en la propiedad View de ese subrecurso: igualdad, o % al principio y/o al final. Vea «Filtrado por campos personalizados» en las notas generales. (En la API: \"cf.{customFieldId}.view\")"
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
              "TotalCost"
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
        "name": "cf._customFieldId_.value",
        "in": "query",
        "required": false,
        "apiName": "cf.{customFieldId}.value"
      },
      {
        "name": "cf._customFieldId_.view",
        "in": "query",
        "required": false,
        "apiName": "cf.{customFieldId}.view"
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
    "name": "incidents_post",
    "description": "Creación de una incidencia",
    "tag": "Incidents",
    "method": "post",
    "path": "/api/Incidents",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.IncidentDTO"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.IncidentDTO": {
          "type": "object",
          "description": "Parámetros de incidencias",
          "properties": {
            "Title": {
              "type": "string",
              "description": "Título"
            },
            "Description": {
              "type": "string",
              "description": "Descripción (texto plano)"
            },
            "FederatedCode": {
              "type": "string",
              "description": "Código federado"
            },
            "CreationDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha de creación"
            },
            "PanUsers_idSource": {
              "type": "string",
              "format": "uuid",
              "description": "Id usuario notificador"
            },
            "PanLocations_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de la localización de la incidencia"
            },
            "PadCustomers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del cliente"
            },
            "PawSvcAuthUsers_idCreator": {
              "type": "string",
              "format": "uuid",
              "description": "Id Técnico creador / registrador"
            },
            "PadSources_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id origen de la incidencia"
            },
            "PadStatus_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Subestado"
            },
            "PadTypes_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Tipo"
            },
            "PadPortfolio_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Portfolio"
            },
            "PadCategories_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Categoría"
            },
            "PadPriorities_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Prioridad"
            },
            "PadUrgencies_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Urgencia"
            },
            "PadImpacts_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Impacto"
            },
            "SendUserNotification": {
              "type": "boolean",
              "description": "Envio de notificación al usuario"
            },
            "PadWorkFlows_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del flujo de trabajo de la incidencia"
            }
          },
          "required": [
            "Title"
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
    "name": "incidents_get_by_id",
    "description": "Obtiene los datos de una incidencia",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id de la incidencia"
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
              "TotalCost"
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
    "name": "incidents_put_by_id",
    "description": "Modifica una incidencia",
    "tag": "Incidents",
    "method": "put",
    "path": "/api/Incidents/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la incidencia a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.UpdateIncidentDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.UpdateIncidentDTO": {
          "type": "object",
          "description": "Parámetros de modificación de incidencias",
          "properties": {
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
            },
            "PadStatus_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Subestado"
            },
            "DateToChangeStatus": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha de cambio de estado"
            },
            "IncidentAnalysis": {
              "type": "string",
              "description": "Comentarios de la investigación"
            },
            "PanUsers_idSource": {
              "type": "string",
              "format": "uuid",
              "description": "Id usuario notificador"
            },
            "PanLocations_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de la localización de la incidencia"
            },
            "PadCustomers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del cliente"
            },
            "PadTypes_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Tipo"
            },
            "PadPortfolio_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Portfolio"
            },
            "PadCategories_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Categoría"
            },
            "PadImpacts_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Impacto"
            },
            "PadUrgencies_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Urgencia"
            },
            "PadPriorities_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Prioridad"
            },
            "PadWorkFlows_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del flujo de trabajo de la incidencia"
            },
            "PadSLAs_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id SLA"
            },
            "PadCalendars_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id calendario"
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
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "incidents_patch_by_id",
    "description": "Modifica una incidencia",
    "tag": "Incidents",
    "method": "patch",
    "path": "/api/Incidents/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la incidencia a modificar"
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
  }
];
