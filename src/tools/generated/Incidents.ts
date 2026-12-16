// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Incidents · 47 operaciones

import type { ToolDefinition } from "../types.js";

export const IncidentsTools: ToolDefinition[] = [
  {
    "name": "incidents_get_users_by_id",
    "description": "Obtiene los usuarios notificados de una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "UserName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FullName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
    "description": "Creación de un usuario notificado\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.IncidentsUsersDTO",
          "description": "Datos del usuario notificado"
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
    "name": "incidents_get_comments_by_id",
    "description": "Obtiene los comentarios de la incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanUsers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Text": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "AnnotationDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "ActionTypeId": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "ActionTypeName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "DedicatedHours": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "OtherExpenses": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "HasSentMail": {
          "type": "boolean"
        },
        "FederatedCode": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
    "description": "Crea un comentario para una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.CommentDTO",
          "description": "Datos del comentario"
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
    "name": "incidents_get_comments_by_id_by_child_id",
    "description": "Obtiene un comentario de la incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
    "description": "Crea una anotación para una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.AnnotationDTO",
          "description": "Datos de la anotación"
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
              "description": "Fecha de la anotación Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "Hours": {
              "type": "integer",
              "format": "int32",
              "description": "Horas"
            },
            "Minutes": {
              "type": "integer",
              "format": "int32",
              "description": "Minutos",
              "minimum": 0,
              "maximum": 59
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
    "name": "incidents_get_attachments_by_id",
    "description": "Obtiene los anexos de una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanUsers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "FederatedCode": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "CreationDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "Shared": {
          "type": "boolean"
        },
        "SendFileInMails": {
          "type": "boolean"
        },
        "Path": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FileName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
    "description": "Crea un anexo para una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
        "FileData_name": {
          "type": "string",
          "minLength": 1,
          "description": "Nombre del fichero de FileData, con extensión (p. ej. \"informe.pdf\")."
        },
        "FormData": {
          "$ref": "#/$defs/Models.IncidentAttachmentDTO"
        }
      },
      "required": [
        "entity_id",
        "FileData",
        "FileData_name",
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
              "description": "Descripción",
              "maxLength": 512,
              "minLength": 0
            },
            "FederatedCode": {
              "type": "string",
              "description": "Código federado",
              "maxLength": 128,
              "minLength": 0
            },
            "Shared": {
              "type": "boolean",
              "description": "Anexo compartido"
            },
            "SendFileInMails": {
              "type": "boolean",
              "description": "Enviar anexo por mail"
            }
          },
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
        "name": "FileData",
        "in": "formData",
        "required": true,
        "role": "file"
      },
      {
        "name": "FileData_name",
        "in": "formData",
        "required": true,
        "role": "fileName",
        "apiName": "FileData"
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
    "description": "Obtiene el anexo de una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
    "description": "Borra un anexo para una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
    "description": "Obtiene las autorizaciones de las incidencias\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "SortOrder": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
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
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "ApprovalComments": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanUsers_idAuthorizer": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthUsers_idAuthorizer": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
    "description": "Crea una autorizacion manual\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.IncidentApprovalDTO",
          "description": "Datos de la autorizacion"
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
    "name": "incidents_delete_approvals_by_id_by_child_id",
    "description": "Borra una autorizacion manual\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
    "description": "Cambia el subestado de una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.ChangeSubStatusIncidentDTO",
          "description": "Datos del cambio de subestado de la incidencia"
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
              "description": "Fecha de cambio de estado Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            }
          },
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
    "name": "incidents_close",
    "description": "Cierra una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.CloseIncidentDTO",
          "description": "Datos del cierre de la incidencia"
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
          },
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
    "name": "incidents_reject",
    "description": "Rechaza una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.RejectIncidentDTO",
          "description": "Datos del rechazo"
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
          },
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
    "name": "incidents_escale",
    "description": "Escala una incidencia en estado \"nueva\" o \"asignada\"\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.EscaleIncidentDTO",
          "description": "Datos del escalado"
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
              "description": "Fecha de escalado (solo válida si se cambia de estado) Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            }
          },
          "required": [
            "Signer_id"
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
    "name": "incidents_solve",
    "description": "Soluciona una incidencia en estado \"asignada\"\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.SolveIncidentDTO",
          "description": "Datos del escalado"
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
    "name": "incidents_get_sources_by_id",
    "description": "Obtiene las fuentes de la incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Name": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Comments": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
    "description": "Asocia un elemento a la lista de fuentes de la incidencia / petición\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.IncidentInventorySourceDTO",
          "description": "Datos de la fuente de la incidencia / petición"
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
              "description": "Nombre",
              "maxLength": 1028,
              "minLength": 0
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios",
              "maxLength": 1024,
              "minLength": 0
            }
          },
          "required": [
            "ItemType"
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
    "name": "incidents_delete_sources_by_id_by_child_id",
    "description": "Elimina una fuente de la incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
    "description": "Obtiene los elementos relacionados con la incidencia / petición\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "RelationDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
    "description": "Asocia un elemento a la lista de elementos relacionados de la incidencia / petición\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.RelatedElementSDDTO",
          "description": "Datos del elemento relacionado"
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
              "description": "Comentarios",
              "maxLength": 1024,
              "minLength": 0
            }
          },
          "required": [
            "ElementType"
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
    "name": "incidents_put_related_elements_by_id_by_child_id",
    "description": "Modifica los datos de un elemento relacionado de la incidencia / petición\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.UpdateRelatedElementSDDTO",
          "description": "Datos del elemento relacionado"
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
              "description": "Comentarios",
              "maxLength": 1024,
              "minLength": 0
            }
          },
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
    "name": "incidents_delete_related_elements_by_id_by_child_id",
    "description": "Elimina un elemento relacionado de la incidencia / petición\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
    "description": "Obtiene los elementos relacionados manualmente con la incidencia / petición\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ElementName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ElementURL": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Comments": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "RelationDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
    "description": "Asocia un elemento manual la lista de elementos relacionados de la incidencia / petición\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.ManualRelatedElementSDDTO",
          "description": "Datos del elemento relacionado"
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
              "description": "Tipo de elemento externo",
              "maxLength": 4000,
              "minLength": 0
            },
            "ElementName": {
              "type": "string",
              "description": "Nombre del elemento externo",
              "maxLength": 4000,
              "minLength": 0
            },
            "ElementURL": {
              "type": "string",
              "description": "URL al elemento externo",
              "maxLength": 4000,
              "minLength": 0
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios",
              "maxLength": 1024,
              "minLength": 0
            }
          },
          "required": [
            "ElementName"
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
    "name": "incidents_put_related_manual_elements_by_id_by_child_id",
    "description": "Modifica los datos de un elemento relacionado de la incidencia / petición\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.ManualRelatedElementSDDTO",
          "description": "Datos del elemento relacionado a modificar"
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
              "description": "Tipo de elemento externo",
              "maxLength": 4000,
              "minLength": 0
            },
            "ElementName": {
              "type": "string",
              "description": "Nombre del elemento externo",
              "maxLength": 4000,
              "minLength": 0
            },
            "ElementURL": {
              "type": "string",
              "description": "URL al elemento externo",
              "maxLength": 4000,
              "minLength": 0
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios",
              "maxLength": 1024,
              "minLength": 0
            }
          },
          "required": [
            "ElementName"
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
    "name": "incidents_delete_related_manual_elements_by_id_by_child_id",
    "description": "Elimina un elemento relacionado de la incidencia / petición\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
    "description": "Autoriza o rechaza una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.ApproveIncidentDTO",
          "description": "Datos de la autorizacion"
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
              "description": "Comentarios de la aprobación",
              "maxLength": 1024,
              "minLength": 0
            }
          },
          "required": [
            "Type",
            "Author_id",
            "Approved"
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
    "name": "incidents_get_activities_by_id",
    "description": "Obtiene las actividades de la incidencia / petición\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Name": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Comments": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Date": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "Sort": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "appliesTo": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthGroups_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthUsers_idCloser": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "ClosingDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "Id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "q_sort": {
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
        "name": "q_sort",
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
    "description": "Crea una actividad para una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.ActivityDTO",
          "description": "Datos de la anotación"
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
              "description": "Nombre",
              "maxLength": 128,
              "minLength": 0
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            },
            "Date": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha-hora de la actividad Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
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
    "name": "incidents_get_activities_by_id_by_child_id",
    "description": "Obtiene una actividad de la incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
    "description": "Modifica una actividad\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.ActivityDTO",
          "description": "Conjunto de operaciones a realizar sobre la actividad"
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
              "description": "Nombre",
              "maxLength": 128,
              "minLength": 0
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            },
            "Date": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha-hora de la actividad Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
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
    "name": "incidents_patch_activities_by_id_by_child_id",
    "description": "Modifica una actividad\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre la actividad"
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
    "description": "Borra una actividad de una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
    "description": "Obtiene los campos personalizados del elemento\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "CustomField_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Value": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "View": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
    "description": "Modifica los valores de una lista de campos personalizados de un elemento\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
              "description": "Valor del campo personalizado (para campos de tipo fichero debe ser {\"fileName\":\"nombre del fichero\", \"fileData\":\"contenido del fichero en Base64\"}) Formato según el tipo de campo: texto tal cual; Entero/Real como número (punto decimal); Fecha/Fecha-hora como yyyy-mm-dd o yyyy-mm-ddThh:mm:ss; Lista: código de la opción; Sí/No: true/false; Lista múltiple: códigos separados por ; (\"3;7\"); Lista avanzada/Jerarquía: nombre o path (\"/Hardware/Servidores\")."
            }
          },
          "required": [
            "CustomField_id"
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
    "name": "incidents_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "description": "Un campo personalizado y sus operaciones. Ejemplo: {\"Key\":\"<CustomField_id>\",\"Value\":{\"operations\":[{\"op\":\"replace\",\"path\":\"/Value\",\"value\":\"10\"}]}}.",
          "properties": {
            "Key": {
              "type": "string",
              "format": "uuid",
              "description": "Id del campo personalizado (CustomField_id en GET /{id}/customFields)."
            },
            "Value": {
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
          },
          "required": [
            "Key",
            "Value"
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
    "name": "incidents_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
    "description": "Modifica el valor del campo personalizado de un elemento\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.CustomFieldValueSingleDTO",
          "description": "Nuevo valor del campo personalizado"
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
              "description": "Valor del campo personalizado (para campos de tipo fichero debe ser {\"fileName\":\"nombre del fichero\", \"fileData\":\"contenido del fichero en Base64\"}) Formato según el tipo de campo: texto tal cual; Entero/Real como número (punto decimal); Fecha/Fecha-hora como yyyy-mm-dd o yyyy-mm-ddThh:mm:ss; Lista: código de la opción; Sí/No: true/false; Lista múltiple: códigos separados por ; (\"3;7\"); Lista avanzada/Jerarquía: nombre o path (\"/Hardware/Servidores\")."
            }
          },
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
    "name": "incidents_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Operación a realizar sobre el campo personalizado"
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
    "description": "Obtiene todas las incidencias\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Incidents",
    "method": "get",
    "path": "/api/Incidents",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Code": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FederatedCode": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "CreationDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "DateLastModified": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "LastModificationIncidentData": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Archived": {
          "type": "boolean"
        },
        "PanUsers_idSource": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanUsers_idSourceBehalf": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadSources_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadCustomers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanLocations_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadTypes_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadPortfolio_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadCategories_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadStatus_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadPriorities_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadUrgencies_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadImpacts_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadCalendars_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthGroups_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthUsers_idResponsible": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "EstimatedDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "ResolutionDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "Solution": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PadWorkFlows_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "IncidentAnalysis": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "TotalCost": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "Id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "custom_field_filters": {
          "type": "array",
          "minItems": 1,
          "description": "Filtros por campos personalizados (en la API: cf.<customFieldId>.value / cf.<customFieldId>.view). El id del campo es CustomField_id en el subrecurso GET /{id}/customFields de este recurso. by=value: valor almacenado, con el formato de asignación (número con operadores \">=,10\", fecha, código de lista, texto con %). by=view: texto visible (propiedad View), igualdad o % al principio/final.",
          "items": {
            "type": "object",
            "properties": {
              "customFieldId": {
                "type": "string",
                "format": "uuid",
                "description": "Id del campo personalizado (CustomField_id)."
              },
              "by": {
                "type": "string",
                "enum": [
                  "value",
                  "view"
                ],
                "description": "value: valor almacenado; view: texto visible."
              },
              "filter": {
                "type": "string",
                "description": "Valor del filtro, p. ej. \"10\", \">=,2026-01-01\", \"Urgente\", \"%texto%\"."
              }
            },
            "required": [
              "customFieldId",
              "by",
              "filter"
            ],
            "additionalProperties": false
          }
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
        "name": "custom_field_filters",
        "in": "query",
        "required": false,
        "role": "customFieldFilters"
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
    "description": "Creación de una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
    "tag": "Incidents",
    "method": "post",
    "path": "/api/Incidents",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.IncidentDTO",
          "description": "Datos de la incidencia"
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
              "description": "Título",
              "maxLength": 256,
              "minLength": 0
            },
            "Description": {
              "type": "string",
              "description": "Descripción (texto plano)"
            },
            "FederatedCode": {
              "type": "string",
              "description": "Código federado",
              "maxLength": 128,
              "minLength": 0
            },
            "CreationDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha de creación Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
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
          ],
          "additionalProperties": false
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
    "description": "Obtiene los datos de una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
    "description": "Modifica una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/Models.UpdateIncidentDTO",
          "description": "Nuevos datos de la incidencia"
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
              "description": "Fecha de cambio de estado Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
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
          },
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
    "name": "incidents_patch_by_id",
    "description": "Modifica una incidencia\n\nRecurso Incidents: Incidencias y peticiones del Service Desk. Ciclo de vida con acciones propias (cambio de subestado, cierre, rechazo, aprobaciones), comentarios, anotaciones, adjuntos, usuarios afectados y campos personalizados. Tipos en Types, estados en Status, prioridades en Priorities.",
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
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre la incidencia"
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
