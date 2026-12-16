// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: RFCs · 30 operaciones

import type { ToolDefinition } from "../types.js";

export const RFCsTools: ToolDefinition[] = [
  {
    "name": "rfcs_related_elements",
    "description": "Obtiene los elementos relacionados con el RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs/{entity_id}/relatedElements",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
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
    "name": "rfcs_related_manual_elements",
    "description": "Obtiene los elementos relacionados manualmente con el RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs/{entity_id}/relatedManualElements",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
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
    "name": "rfcs_change_sub_status",
    "description": "Cambia el subestado de un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "put",
    "path": "/api/RFCs/{entity_id}/changeSubStatus",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
        },
        "body": {
          "$ref": "#/$defs/Models.ChangeSubStatusRFCDTO",
          "description": "Datos del cambio de subestado del RFC"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ChangeSubStatusRFCDTO": {
          "type": "object",
          "description": "Parámetros de rfcs",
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
    "name": "rfcs_reject",
    "description": "Rechaza un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "put",
    "path": "/api/RFCs/{entity_id}/reject",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
        },
        "body": {
          "$ref": "#/$defs/Models.RejectRFCDTO",
          "description": "Datos del rechazo"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.RejectRFCDTO": {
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
    "name": "rfcs_escale",
    "description": "Escala un RFC en estado \"nuevo\", \"aceptado\" o \"aceptado urgente\"\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "put",
    "path": "/api/RFCs/{entity_id}/escale",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
        },
        "body": {
          "$ref": "#/$defs/Models.EscaleRFCDTO",
          "description": "Datos del escalado"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.EscaleRFCDTO": {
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
    "name": "rfcs_investigate",
    "description": "Pasa al CAB/ECAB un RFC en estado \"aceptado\" o \"aceptado urgente\"\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "put",
    "path": "/api/RFCs/{entity_id}/investigate",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
        },
        "body": {
          "$ref": "#/$defs/Models.InvestigateRFCDTO",
          "description": "Datos de la investigación"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.InvestigateRFCDTO": {
          "type": "object",
          "properties": {
            "InvestigationComments": {
              "type": "string",
              "description": "Comentarios"
            },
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
    "name": "rfcs_authorize",
    "description": "Permite autorizar o rechazar un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "put",
    "path": "/api/RFCs/{entity_id}/authorize",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
        },
        "body": {
          "$ref": "#/$defs/Models.AuthorizeRFCDTO",
          "description": "Datos de la autorizacion"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.AuthorizeRFCDTO": {
          "type": "object",
          "properties": {
            "User_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del usuario que realizará la firma"
            },
            "Sign_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico que realizará la firma"
            },
            "Authorize": {
              "type": "boolean",
              "description": "Aprobación o rechazo"
            },
            "Type": {
              "type": "string",
              "description": "Tipo de la autorización.",
              "enum": [
                "Coordinator",
                "CABMember"
              ]
            }
          },
          "required": [
            "Authorize",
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
    "name": "rfcs_plan",
    "description": "Planifica un RFC en estado \"autorizado\"\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "put",
    "path": "/api/RFCs/{entity_id}/plan",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
        },
        "body": {
          "$ref": "#/$defs/Models.PlanRFCDTO",
          "description": "Datos de la planificación"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.PlanRFCDTO": {
          "type": "object",
          "properties": {
            "EstimatedStartDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha inicio estimada Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "EstimatedDeployDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha despliegue estimada Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "EstimatedCloseDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha cierre estimada Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
            },
            "PlanningComments": {
              "type": "string",
              "description": "Comentarios"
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
    "name": "rfcs_implement",
    "description": "Implementa un RFC en estado \"planificado\"\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "put",
    "path": "/api/RFCs/{entity_id}/implement",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
        },
        "body": {
          "$ref": "#/$defs/Models.ImplementRFCDTO",
          "description": "Datos de la implementación"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ImplementRFCDTO": {
          "type": "object",
          "properties": {
            "RealStartDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha inicio real Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "RealDeployDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha despliegue real Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
            },
            "SignMilestonesAndReleases": {
              "type": "boolean",
              "description": "Firmar tareas / hitos y entregas no firmadas"
            },
            "ImplementationComments": {
              "type": "string",
              "description": "Comentarios"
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
    "name": "rfcs_close",
    "description": "Cierra un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "put",
    "path": "/api/RFCs/{entity_id}/close",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
        },
        "body": {
          "$ref": "#/$defs/Models.CloseRFCDTO",
          "description": "Datos del cierre del RFC"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CloseRFCDTO": {
          "type": "object",
          "properties": {
            "RealCloseDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha cierre real Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "Resolution": {
              "type": "boolean",
              "description": "Resolución"
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
            },
            "PIRNotes": {
              "type": "string",
              "description": "Revisión post-implementación (PIR)"
            },
            "ValidationNotes": {
              "type": "string",
              "description": "Resultados validación y pruebas"
            },
            "EvaluationNotes": {
              "type": "string",
              "description": "Resultados evaluación inicial y final"
            },
            "ClosingComments": {
              "type": "string",
              "description": "Otros comentarios de cierre"
            }
          },
          "required": [
            "Resolution",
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
    "name": "rfcs_get_attachments_by_id",
    "description": "Obtiene los anexos de un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs/{entity_id}/attachments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "appIdDelRFC"
        },
        "PadRFCs_id": {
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
              "PadRFCs_id",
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
        "name": "PadRFCs_id",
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
    "name": "rfcs_post_attachments_by_id",
    "description": "Crea un anexo para un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "post",
    "path": "/api/RFCs/{entity_id}/attachments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "appIdDelRFC"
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
          "$ref": "#/$defs/Models.RFCAttachmentDTO"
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
        "Models.RFCAttachmentDTO": {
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
    "name": "rfcs_get_attachments_by_id_by_child_id",
    "description": "Obtiene el anexo de un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs/{entity_id}/attachments/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "appIdDelRFC"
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
              "PadRFCs_id",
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
    "name": "rfcs_delete_attachments_by_id_by_child_id",
    "description": "Borra un anexo para un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "delete",
    "path": "/api/RFCs/{entity_id}/attachments/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "appIdDelRFC"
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
    "name": "rfcs_get_tasks_milestones_by_id",
    "description": "Obtiene todas las tareas/hitos de un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs/{entity_id}/tasksMilestones",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "appIdDelRFC"
        },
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Sort": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthGroups_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "EstimatedHours": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "RealHours": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "StartDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "EndDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "Comments": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PadRFCsMilestonesStatus_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthUsers_idSigner": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "SignatureDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "PadRFCs_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
    "name": "rfcs_get_tasks_milestones_by_id_by_child_id",
    "description": "Obtiene una tarea/hito de un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs/{entity_id}/tasksMilestones/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "appIdDelRFC"
        },
        "childId": {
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
    "name": "rfcs_get_annotations_by_id",
    "description": "Obtiene todas las anotaciones de un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs/{entity_id}/annotations",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
        },
        "PadRFCs_id": {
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
        "PadRFCsMilestones_id": {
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
              "PadRFCs_id",
              "PadRFCsMilestones_id",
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
        "name": "PadRFCs_id",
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
        "name": "PadRFCsMilestones_id",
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
    "name": "rfcs_post_annotations_by_id",
    "description": "Crea una anotación para un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "post",
    "path": "/api/RFCs/{entity_id}/annotations",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
        },
        "body": {
          "$ref": "#/$defs/Models.RFCAnnotationDTO",
          "description": "Datos de la anotación"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.RFCAnnotationDTO": {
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
            "PadRFCsMilestones_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de tarea/hito"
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
            "Type",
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
    "name": "rfcs_get_annotations_by_id_by_child_id",
    "description": "Obtiene una anotación de un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs/{entity_id}/annotations/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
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
              "PadRFCs_id",
              "PadRFCsMilestones_id",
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
    "name": "rfcs_get_custom_fields_by_id",
    "description": "Obtiene los campos personalizados del elemento\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs/{entity_id}/customFields",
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
    "name": "rfcs_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "put",
    "path": "/api/RFCs/{entity_id}/customFields",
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
    "name": "rfcs_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "patch",
    "path": "/api/RFCs/{entity_id}/customFields",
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
    "name": "rfcs_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs/{entity_id}/customFields/{childId}",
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
    "name": "rfcs_put_custom_fields_by_id_by_child_id",
    "description": "Modifica el valor del campo personalizado de un elemento\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "put",
    "path": "/api/RFCs/{entity_id}/customFields/{childId}",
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
    "name": "rfcs_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "patch",
    "path": "/api/RFCs/{entity_id}/customFields/{childId}",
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
    "name": "rfcs_get_by_id",
    "description": "Obtiene un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC"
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
    "name": "rfcs_put_by_id",
    "description": "Modifica un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "put",
    "path": "/api/RFCs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.UpdateRFCDTO",
          "description": "Nuevos datos del RFC"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.UpdateRFCDTO": {
          "type": "object",
          "description": "Parámetros de rfcs",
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
    "name": "rfcs_patch_by_id",
    "description": "Modifica un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "patch",
    "path": "/api/RFCs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del RFC a modificar"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el RFC"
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
    "name": "rfcs_get",
    "description": "Obtiene todos los RFCs\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Code": {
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
        "Investigated": {
          "type": "boolean"
        },
        "PanLocations_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadCustomers_id": {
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
        "PawSvcAuthGroups_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthUsers_idResponsible": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "PadRFCs_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadCABs_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "EstimatedStartDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "EstimatedDeployDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "EstimatedCloseDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "RealStartDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "RealDeployDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "RealCloseDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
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
              "ApprovalDate",
              "ApprovalStatus",
              "ApprovalType",
              "Archived",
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
    "name": "rfcs_post",
    "description": "Creación de un RFC\n\nRecurso RFCs: Cambios (RFC). Ciclo de vida con acciones propias (investigar, autorizar, planificar, escalar, rechazar...), CAB en RFCsCABs, orígenes en RFCsSources y relación con CIs y otros elementos.",
    "tag": "RFCs",
    "method": "post",
    "path": "/api/RFCs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.RFCDTO",
          "description": "Datos del RFC"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.RFCDTO": {
          "type": "object",
          "properties": {
            "PadSources_id": {
              "type": "string",
              "format": "uuid",
              "description": "Origen"
            },
            "PawSvcAuthUsers_idCreator": {
              "type": "string",
              "format": "uuid",
              "description": "Id Técnico creador / registrador"
            },
            "CreationDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha de creación Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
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
            "PadCustomers_id": {
              "type": "string",
              "format": "uuid",
              "description": "ID cliente"
            },
            "PadTypes_id": {
              "type": "string",
              "format": "uuid",
              "description": "Tipo"
            },
            "PadCategories_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Categoría"
            },
            "PadPortfolio_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del servicio"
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
            "PanLocations_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Localización"
            }
          },
          "required": [
            "PadSources_id",
            "PawSvcAuthUsers_idCreator",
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
  }
];
