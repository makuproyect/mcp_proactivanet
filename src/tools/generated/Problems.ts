// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Problems · 26 operaciones

import type { ToolDefinition } from "../types.js";

export const ProblemsTools: ToolDefinition[] = [
  {
    "name": "problems_change_sub_status",
    "description": "Cambia el subestado de un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "put",
    "path": "/api/Problems/{entity_id}/changeSubStatus",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
        },
        "body": {
          "$ref": "#/$defs/Models.ChangeSubStatusProblemDTO",
          "description": "Datos del cambio de subestado del problema"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ChangeSubStatusProblemDTO": {
          "type": "object",
          "description": "Parámetros de problemas",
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
    "name": "problems_escale",
    "description": "Escala un problema en estado \"nuevo\" o \"asignado\"\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "put",
    "path": "/api/Problems/{entity_id}/escale",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
        },
        "body": {
          "$ref": "#/$defs/Models.AssignToGroupProblemDTO",
          "description": "Datos del escalado"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.AssignToGroupProblemDTO": {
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
    "name": "problems_reject",
    "description": "Rechaza un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "put",
    "path": "/api/Problems/{entity_id}/reject",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
        },
        "body": {
          "$ref": "#/$defs/Models.RejectProblemDTO",
          "description": "Datos del rechazo"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.RejectProblemDTO": {
          "type": "object",
          "properties": {
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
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
    "name": "problems_set_known_error",
    "description": "Establece un problema como un error conocido\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "put",
    "path": "/api/Problems/{entity_id}/setKnownError",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
        },
        "body": {
          "$ref": "#/$defs/Models.KnownErrorDTO",
          "description": "Datos del error conocido"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.KnownErrorDTO": {
          "type": "object",
          "properties": {
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
            },
            "RootCause": {
              "type": "string",
              "description": "Causa raíz"
            },
            "InvestigationComments": {
              "type": "string",
              "description": "Comentarios de investigación"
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
    "name": "problems_solve",
    "description": "Soluciona un problema en estado \"error conocido\"\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "put",
    "path": "/api/Problems/{entity_id}/solve",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
        },
        "body": {
          "$ref": "#/$defs/Models.AssignToGroupProblemDTO",
          "description": "Datos de la resolución"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.AssignToGroupProblemDTO": {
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
    "name": "problems_close",
    "description": "Cierra un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "put",
    "path": "/api/Problems/{entity_id}/close",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
        },
        "body": {
          "$ref": "#/$defs/Models.CloseProblemDTO",
          "description": "Datos del cierre del problema"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CloseProblemDTO": {
          "type": "object",
          "properties": {
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
            },
            "Resolution": {
              "type": "string",
              "description": "Resolución",
              "enum": [
                "Incorrect",
                "CorrectWithSolution",
                "CorrectWithoutSolution"
              ]
            },
            "ClosingComments": {
              "type": "string",
              "description": "Comentarios de cierre"
            }
          },
          "required": [
            "PawSvcAuthUsers_id",
            "Resolution"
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
    "name": "problems_related_elements",
    "description": "Obtiene los elementos relacionados con el problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Problems",
    "method": "get",
    "path": "/api/Problems/{entity_id}/relatedElements",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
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
    "name": "problems_related_manual_elements",
    "description": "Obtiene los elementos relacionados manualmente con el problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Problems",
    "method": "get",
    "path": "/api/Problems/{entity_id}/relatedManualElements",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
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
    "name": "problems_get_attachments_by_id",
    "description": "Obtiene los anexos de un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Problems",
    "method": "get",
    "path": "/api/Problems/{entity_id}/attachments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
        },
        "PadProblems_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "CreationDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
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
              "FileName",
              "Links",
              "PadProblems_id",
              "Path",
              "PawSvcAuthUsers_id"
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
        "name": "PadProblems_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_id",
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
    "name": "problems_post_attachments_by_id",
    "description": "Crea un anexo para un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "post",
    "path": "/api/Problems/{entity_id}/attachments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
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
          "$ref": "#/$defs/Models.ProblemAttachmentDTO"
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
        "Models.ProblemAttachmentDTO": {
          "type": "object",
          "properties": {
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
    "name": "problems_get_attachments_by_id_by_child_id",
    "description": "Obtiene el anexo de un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "get",
    "path": "/api/Problems/{entity_id}/attachments/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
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
              "FileName",
              "Links",
              "PadProblems_id",
              "Path",
              "PawSvcAuthUsers_id"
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
    "name": "problems_delete_attachments_by_id_by_child_id",
    "description": "Borra un anexo de un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "delete",
    "path": "/api/Problems/{entity_id}/attachments/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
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
    "name": "problems_get_annotations_by_id",
    "description": "Obtiene todas las anotaciones de un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Problems",
    "method": "get",
    "path": "/api/Problems/{entity_id}/annotations",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
        },
        "PadProblems_id": {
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
        "DedicatedHours": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "OtherExpenses": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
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
              "AnnotationDate",
              "DedicatedHours",
              "Links",
              "OtherExpenses",
              "PadProblems_id",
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
        "name": "PadProblems_id",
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
    "name": "problems_post_annotations_by_id",
    "description": "Crea una anotación para un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "post",
    "path": "/api/Problems/{entity_id}/annotations",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
        },
        "body": {
          "$ref": "#/$defs/Models.ProblemAnnotationDTO",
          "description": "Datos de la anotación"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ProblemAnnotationDTO": {
          "type": "object",
          "properties": {
            "Author_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id autor de la anotación"
            },
            "Text": {
              "type": "string",
              "description": "Texto"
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
            }
          },
          "required": [
            "Author_id",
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
    "name": "problems_get_annotations_by_id_by_child_id",
    "description": "Obtiene una anotación de un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "get",
    "path": "/api/Problems/{entity_id}/annotations/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la anotación"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "AnnotationDate",
              "DedicatedHours",
              "Links",
              "OtherExpenses",
              "PadProblems_id",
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
    "name": "problems_get_custom_fields_by_id",
    "description": "Obtiene los campos personalizados del elemento\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Problems",
    "method": "get",
    "path": "/api/Problems/{entity_id}/customFields",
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
    "name": "problems_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "put",
    "path": "/api/Problems/{entity_id}/customFields",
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
    "name": "problems_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "patch",
    "path": "/api/Problems/{entity_id}/customFields",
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
    "name": "problems_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "get",
    "path": "/api/Problems/{entity_id}/customFields/{childId}",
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
    "name": "problems_put_custom_fields_by_id_by_child_id",
    "description": "Modifica el valor del campo personalizado de un elemento\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "put",
    "path": "/api/Problems/{entity_id}/customFields/{childId}",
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
    "name": "problems_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "patch",
    "path": "/api/Problems/{entity_id}/customFields/{childId}",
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
    "name": "problems_get_by_id",
    "description": "Obtiene un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "get",
    "path": "/api/Problems/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Archived",
              "Code",
              "CreationDate",
              "DateLastModified",
              "Description",
              "EstimatedDate",
              "FederatedCode",
              "Global",
              "Links",
              "PadCalendars_id",
              "PadCategories_id",
              "PadCustomers_id",
              "PadImpacts_id",
              "PadPortfolio_id",
              "PadPriorities_id",
              "PadSLAs_id",
              "PadSources_id",
              "PadStatus_id",
              "PadUrgencies_id",
              "PanLocations_id",
              "PanUsers_idSource",
              "PawSvcAuthGroups_id",
              "PawSvcAuthUsers_idCreator",
              "PawSvcAuthUsers_idInvestigator",
              "PawSvcAuthUsers_idLastModified",
              "RootCause",
              "Status",
              "Title"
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
    "name": "problems_put_by_id",
    "description": "Modifica un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "put",
    "path": "/api/Problems/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.UpdateProblemDTO",
          "description": "Nuevos datos del problema"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.UpdateProblemDTO": {
          "type": "object",
          "description": "Parámetros de problemas",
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
    "name": "problems_patch_by_id",
    "description": "Modifica un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "patch",
    "path": "/api/Problems/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del problema a modificar"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el problema"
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
    "name": "problems_get",
    "description": "Obtiene todos los problemas\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Problems",
    "method": "get",
    "path": "/api/Problems",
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
              "KnownError",
              "KnownErrorWithSolution",
              "ClosedAndSolved",
              "ClosedNotSolved"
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
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Archived": {
          "type": "boolean"
        },
        "PadSources_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthUsers_idCreator": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthUsers_idLastModified": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanUsers_idSource": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadStatus_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanLocations_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadCustomers_id": {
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
        "PadImpacts_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadUrgencies_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadPriorities_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Global": {
          "type": "boolean"
        },
        "RootCause": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PadCalendars_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadSLAs_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "EstimatedDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "PawSvcAuthGroups_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthUsers_idInvestigator": {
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
              "Archived",
              "Code",
              "CreationDate",
              "DateLastModified",
              "Description",
              "EstimatedDate",
              "FederatedCode",
              "Global",
              "Links",
              "PadCalendars_id",
              "PadCategories_id",
              "PadCustomers_id",
              "PadImpacts_id",
              "PadPortfolio_id",
              "PadPriorities_id",
              "PadSLAs_id",
              "PadSources_id",
              "PadStatus_id",
              "PadUrgencies_id",
              "PanLocations_id",
              "PanUsers_idSource",
              "PawSvcAuthGroups_id",
              "PawSvcAuthUsers_idCreator",
              "PawSvcAuthUsers_idInvestigator",
              "PawSvcAuthUsers_idLastModified",
              "RootCause",
              "Status",
              "Title"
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
        "name": "Global",
        "in": "query",
        "required": false
      },
      {
        "name": "RootCause",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCalendars_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadSLAs_id",
        "in": "query",
        "required": false
      },
      {
        "name": "EstimatedDate",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthGroups_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_idInvestigator",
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
    "name": "problems_post",
    "description": "Creación de un problema\n\nRecurso Problems: Problemas (causa raíz de incidencias). Ciclo de vida con acciones propias (escalar, error conocido, resolver, cerrar, rechazar) y relación con incidencias, CIs y otros elementos.",
    "tag": "Problems",
    "method": "post",
    "path": "/api/Problems",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.ProblemDTO",
          "description": "Datos del problema"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ProblemDTO": {
          "type": "object",
          "description": "Parámetros de problemas",
          "properties": {
            "Title": {
              "type": "string",
              "description": "Título",
              "maxLength": 256,
              "minLength": 0
            },
            "Description": {
              "type": "string",
              "description": "Descripción"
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
              "description": "Id Localización"
            },
            "PawSvcAuthUsers_idCreator": {
              "type": "string",
              "format": "uuid",
              "description": "Id Técnico creador / registrador"
            },
            "PadSources_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id origen del problema"
            },
            "PadStatus_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Subestado"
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
            "Global": {
              "type": "boolean",
              "description": "Global"
            },
            "RootCause": {
              "type": "string",
              "description": "Causa raíz"
            }
          },
          "required": [
            "Title",
            "PawSvcAuthUsers_idCreator"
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
  }
];
