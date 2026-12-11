// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Problems · 26 operaciones

import type { ToolDefinition } from "../types.js";

export const ProblemsTools: ToolDefinition[] = [
  {
    "name": "problems_change_sub_status",
    "description": "Cambia el subestado de un problema",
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
          "$ref": "#/$defs/Models.ChangeSubStatusProblemDTO"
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
    "name": "problems_escale",
    "description": "Escala un problema en estado \"nuevo\" o \"asignado\"",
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
          "$ref": "#/$defs/Models.AssignToGroupProblemDTO"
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
    "name": "problems_reject",
    "description": "Rechaza un problema",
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
          "$ref": "#/$defs/Models.RejectProblemDTO"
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
    "name": "problems_set_known_error",
    "description": "Establece un problema como un error conocido",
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
          "$ref": "#/$defs/Models.KnownErrorDTO"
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
    "name": "problems_solve",
    "description": "Soluciona un problema en estado \"error conocido\"",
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
          "$ref": "#/$defs/Models.AssignToGroupProblemDTO"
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
    "name": "problems_close",
    "description": "Cierra un problema",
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
          "$ref": "#/$defs/Models.CloseProblemDTO"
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
    "name": "problems_related_elements",
    "description": "Obtiene los elementos relacionados con el problema\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "name": "problems_related_manual_elements",
    "description": "Obtiene los elementos relacionados manualmente con el problema\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "name": "problems_get_attachments_by_id",
    "description": "Obtiene los anexos de un problema\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "description": "Crea un anexo para un problema",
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
        "FormData": {
          "$ref": "#/$defs/Models.ProblemAttachmentDTO"
        }
      },
      "required": [
        "entity_id",
        "FileData",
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
    "name": "problems_get_attachments_by_id_by_child_id",
    "description": "Obtiene el anexo de un problema",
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
    "description": "Borra un anexo de un problema",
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
    "description": "Obtiene todas las anotaciones de un problema\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "description": "Crea una anotación para un problema",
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
          "$ref": "#/$defs/Models.ProblemAnnotationDTO"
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
    "name": "problems_get_annotations_by_id_by_child_id",
    "description": "Obtiene una anotación de un problema",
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
    "description": "Obtiene los campos personalizados del elemento\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "name": "problems_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento",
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
    "name": "problems_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento",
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
    "name": "problems_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento",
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
    "description": "Modifica el valor del campo personalizado de un elemento",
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
    "name": "problems_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento",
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
    "name": "problems_get_by_id",
    "description": "Obtiene un problema",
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
    "description": "Modifica un problema",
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
          "$ref": "#/$defs/Models.UpdateProblemDTO"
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
    "name": "problems_patch_by_id",
    "description": "Modifica un problema",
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
    "name": "problems_get",
    "description": "Obtiene todos los problemas\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Problems",
    "method": "get",
    "path": "/api/Problems",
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
              "KnownError",
              "KnownErrorWithSolution",
              "ClosedAndSolved",
              "ClosedNotSolved"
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
        "PanLocations_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadCustomers_id": {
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
        "Global": {
          "type": "boolean"
        },
        "RootCause": {
          "type": "string"
        },
        "PadCalendars_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadSLAs_id": {
          "type": "string",
          "format": "uuid"
        },
        "EstimatedDate": {
          "type": "string",
          "format": "date-time"
        },
        "PawSvcAuthGroups_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthUsers_idInvestigator": {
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
    "description": "Creación de un problema",
    "tag": "Problems",
    "method": "post",
    "path": "/api/Problems",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.ProblemDTO"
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
              "description": "Título"
            },
            "Description": {
              "type": "string",
              "description": "Descripción"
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
