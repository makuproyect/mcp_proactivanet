// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: RFCs · 30 operaciones

import type { ToolDefinition } from "../types.js";

export const RFCsTools: ToolDefinition[] = [
  {
    "name": "rfcs_related_elements",
    "description": "Obtiene los elementos relacionados con el RFC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "name": "rfcs_related_manual_elements",
    "description": "Obtiene los elementos relacionados manualmente con el RFC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "name": "rfcs_change_sub_status",
    "description": "Cambia el subestado de un RFC",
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
          "$ref": "#/$defs/Models.ChangeSubStatusRFCDTO"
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
    "name": "rfcs_reject",
    "description": "Rechaza un RFC",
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
          "$ref": "#/$defs/Models.RejectRFCDTO"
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
    "name": "rfcs_escale",
    "description": "Escala un RFC en estado \"nuevo\", \"aceptado\" o \"aceptado urgente\"",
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
          "$ref": "#/$defs/Models.EscaleRFCDTO"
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
    "name": "rfcs_investigate",
    "description": "Pasa al CAB/ECAB un RFC en estado \"aceptado\" o \"aceptado urgente\"",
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
          "$ref": "#/$defs/Models.InvestigateRFCDTO"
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
    "name": "rfcs_authorize",
    "description": "Permite autorizar o rechazar un RFC",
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
          "$ref": "#/$defs/Models.AuthorizeRFCDTO"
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
    "name": "rfcs_plan",
    "description": "Planifica un RFC en estado \"autorizado\"",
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
          "$ref": "#/$defs/Models.PlanRFCDTO"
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
              "description": "Fecha inicio estimada"
            },
            "EstimatedDeployDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha despliegue estimada"
            },
            "EstimatedCloseDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha cierre estimada"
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
    "name": "rfcs_implement",
    "description": "Implementa un RFC en estado \"planificado\"",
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
          "$ref": "#/$defs/Models.ImplementRFCDTO"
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
              "description": "Fecha inicio real"
            },
            "RealDeployDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha despliegue real"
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
    "name": "rfcs_close",
    "description": "Cierra un RFC",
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
          "$ref": "#/$defs/Models.CloseRFCDTO"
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
              "description": "Fecha cierre real"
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
    "name": "rfcs_get_attachments_by_id",
    "description": "Obtiene los anexos de un RFC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "format": "uuid"
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "Description": {
          "type": "string"
        },
        "CreationDate": {
          "type": "string",
          "format": "date-time"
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
    "description": "Crea un anexo para un RFC",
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
        "FormData": {
          "$ref": "#/$defs/Models.RFCAttachmentDTO"
        }
      },
      "required": [
        "entity_id",
        "FileData",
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
              "description": "Descripción"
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
    "name": "rfcs_get_attachments_by_id_by_child_id",
    "description": "Obtiene el anexo de un RFC",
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
    "description": "Borra un anexo para un RFC",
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
    "description": "Obtiene todas las tareas/hitos de un RFC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "name": "rfcs_get_tasks_milestones_by_id_by_child_id",
    "description": "Obtiene una tarea/hito de un RFC",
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
    "description": "Obtiene todas las anotaciones de un RFC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
        "PadRFCsMilestones_id": {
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
        "DedicatedHours": {
          "type": "number",
          "format": "double"
        },
        "OtherExpenses": {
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
    "description": "Crea una anotación para un RFC",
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
          "$ref": "#/$defs/Models.RFCAnnotationDTO"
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
            }
          },
          "required": [
            "Type",
            "Author_id",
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
    "name": "rfcs_get_annotations_by_id_by_child_id",
    "description": "Obtiene una anotación de un RFC",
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
    "description": "Obtiene los campos personalizados del elemento\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "name": "rfcs_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento",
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
    "name": "rfcs_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento",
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
    "name": "rfcs_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento",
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
    "description": "Modifica el valor del campo personalizado de un elemento",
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
    "name": "rfcs_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento",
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
    "name": "rfcs_get_by_id",
    "description": "Obtiene un RFC",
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
    "description": "Modifica un RFC",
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
          "$ref": "#/$defs/Models.UpdateRFCDTO"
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
    "name": "rfcs_patch_by_id",
    "description": "Modifica un RFC",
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
    "name": "rfcs_get",
    "description": "Obtiene todos los RFCs\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "RFCs",
    "method": "get",
    "path": "/api/RFCs",
    "inputSchema": {
      "type": "object",
      "properties": {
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
    "description": "Creación de un RFC",
    "tag": "RFCs",
    "method": "post",
    "path": "/api/RFCs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.RFCDTO"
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
              "description": "Fecha de creación"
            },
            "Title": {
              "type": "string",
              "description": "Título"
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
