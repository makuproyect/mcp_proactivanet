// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: CIs · 23 operaciones

import type { ToolDefinition } from "../types.js";

export const CIsTools: ToolDefinition[] = [
  {
    "name": "cis_get_relations_by_id",
    "description": "Obtiene las relaciones de un CI\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "CIs",
    "method": "get",
    "path": "/api/CIs/{entity_id}/relations",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI"
        },
        "PanCMDBCIs_idStraight": {
          "type": "string",
          "format": "uuid"
        },
        "PanCMDBCIs_idReverse": {
          "type": "string",
          "format": "uuid"
        },
        "RelationType": {
          "type": "string",
          "format": "uuid"
        },
        "Weight": {
          "type": "integer",
          "format": "int32"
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
              "Links",
              "PanCMDBCIs_idReverse",
              "PanCMDBCIs_idStraight",
              "RelationType",
              "Weight"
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
        "name": "PanCMDBCIs_idStraight",
        "in": "query",
        "required": false
      },
      {
        "name": "PanCMDBCIs_idReverse",
        "in": "query",
        "required": false
      },
      {
        "name": "RelationType",
        "in": "query",
        "required": false
      },
      {
        "name": "Weight",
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
    "name": "cis_post_relations_by_id",
    "description": "Crea una relación para un CI",
    "tag": "CIs",
    "method": "post",
    "path": "/api/CIs/{entity_id}/relations",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI"
        },
        "body": {
          "$ref": "#/$defs/Models.CMDBRelationDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CMDBRelationDTO": {
          "type": "object",
          "properties": {
            "PanCMDBCIs_idStraight": {
              "type": "string",
              "format": "uuid",
              "description": "Id relación de CIs directa"
            },
            "PanCMDBCIs_idReverse": {
              "type": "string",
              "format": "uuid",
              "description": "Id relación de CIs inversa"
            },
            "RelationType": {
              "type": "string",
              "format": "uuid",
              "description": "Id tipo de relación"
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id técnico que hace la petición"
            },
            "Weight": {
              "type": "integer",
              "format": "int32",
              "description": "Peso de la relación (0-100)"
            },
            "Comments": {
              "type": "string",
              "description": "Comentario de la relación"
            }
          },
          "required": [
            "PanCMDBCIs_idStraight",
            "PanCMDBCIs_idReverse",
            "RelationType"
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
    "name": "cis_get_relations_by_id_by_child_id",
    "description": "Obtiene una relación de un CI",
    "tag": "CIs",
    "method": "get",
    "path": "/api/CIs/{entity_id}/relations/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la relación"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Comments",
              "Links",
              "PanCMDBCIs_idReverse",
              "PanCMDBCIs_idStraight",
              "RelationType",
              "Weight"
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
    "name": "cis_put_relations_by_id_by_child_id",
    "description": "Modifica una relación de un CI",
    "tag": "CIs",
    "method": "put",
    "path": "/api/CIs/{entity_id}/relations/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la relación del CI a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.CMDBRelationDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CMDBRelationDTO": {
          "type": "object",
          "properties": {
            "PanCMDBCIs_idStraight": {
              "type": "string",
              "format": "uuid",
              "description": "Id relación de CIs directa"
            },
            "PanCMDBCIs_idReverse": {
              "type": "string",
              "format": "uuid",
              "description": "Id relación de CIs inversa"
            },
            "RelationType": {
              "type": "string",
              "format": "uuid",
              "description": "Id tipo de relación"
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id técnico que hace la petición"
            },
            "Weight": {
              "type": "integer",
              "format": "int32",
              "description": "Peso de la relación (0-100)"
            },
            "Comments": {
              "type": "string",
              "description": "Comentario de la relación"
            }
          },
          "required": [
            "PanCMDBCIs_idStraight",
            "PanCMDBCIs_idReverse",
            "RelationType"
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
    "name": "cis_patch_relations_by_id_by_child_id",
    "description": "Modifica una relación de un CI",
    "tag": "CIs",
    "method": "patch",
    "path": "/api/CIs/{entity_id}/relations/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la relación del CI a modificar"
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
    "name": "cis_delete_relations_by_id_by_child_id",
    "description": "Elimina una relación de un CI",
    "tag": "CIs",
    "method": "delete",
    "path": "/api/CIs/{entity_id}/relations/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la relación del CI a eliminar"
        },
        "body": {
          "$ref": "#/$defs/Models.DeleteCMDBRelationDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.DeleteCMDBRelationDTO": {
          "type": "object",
          "properties": {
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id técnico que hace la petición"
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
    "name": "cis_get_attachments_by_id",
    "description": "Obtiene los anexos de un CI\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "CIs",
    "method": "get",
    "path": "/api/CIs/{entity_id}/attachments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI"
        },
        "FederatedCode": {
          "type": "string"
        },
        "PanElements_id": {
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
              "FederatedCode",
              "FileName",
              "Links",
              "PanElements_id",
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
        "name": "FederatedCode",
        "in": "query",
        "required": false
      },
      {
        "name": "PanElements_id",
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
    "name": "cis_post_attachments_by_id",
    "description": "Crea un anexo para un CI",
    "tag": "CIs",
    "method": "post",
    "path": "/api/CIs/{entity_id}/attachments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI"
        },
        "FileData": {
          "type": "string",
          "description": "Upload file (contenido en base64)",
          "contentEncoding": "base64"
        },
        "FormData": {
          "$ref": "#/$defs/Models.CIsAttachmentDTO"
        }
      },
      "required": [
        "entity_id",
        "FileData",
        "FormData"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CIsAttachmentDTO": {
          "type": "object",
          "properties": {
            "FederatedCode": {
              "type": "string",
              "description": "Código federado"
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id técnico"
            },
            "Description": {
              "type": "string",
              "description": "Descripción"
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
    "name": "cis_get_attachments_by_id_by_child_id",
    "description": "Obtiene el anexo de un CI",
    "tag": "CIs",
    "method": "get",
    "path": "/api/CIs/{entity_id}/attachments/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de CI"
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
              "PanElements_id",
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
    "name": "cis_delete_attachments_by_id_by_child_id",
    "description": "Borra un anexo de un CI",
    "tag": "CIs",
    "method": "delete",
    "path": "/api/CIs/{entity_id}/attachments/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI"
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
    "name": "cis_baseline",
    "description": "Establece la línea base de un CI",
    "tag": "CIs",
    "method": "put",
    "path": "/api/CIs/{entity_id}/baseline",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.CIBaselineDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CIBaselineDTO": {
          "type": "object",
          "properties": {
            "Type": {
              "type": "string",
              "description": "Propagar LB",
              "enum": [
                "NotPropagate",
                "IncreaseRelatedCIs",
                "RaiseRelatedCIs"
              ]
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios"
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
    "name": "cis_get_custom_fields_by_id",
    "description": "Obtiene los campos personalizados del elemento\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "CIs",
    "method": "get",
    "path": "/api/CIs/{entity_id}/customFields",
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
    "name": "cis_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento",
    "tag": "CIs",
    "method": "put",
    "path": "/api/CIs/{entity_id}/customFields",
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
    "name": "cis_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento",
    "tag": "CIs",
    "method": "patch",
    "path": "/api/CIs/{entity_id}/customFields",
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
    "name": "cis_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento",
    "tag": "CIs",
    "method": "get",
    "path": "/api/CIs/{entity_id}/customFields/{childId}",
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
    "name": "cis_put_custom_fields_by_id_by_child_id",
    "description": "Modifica el valor del campo personalizado de un elemento",
    "tag": "CIs",
    "method": "put",
    "path": "/api/CIs/{entity_id}/customFields/{childId}",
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
    "name": "cis_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento",
    "tag": "CIs",
    "method": "patch",
    "path": "/api/CIs/{entity_id}/customFields/{childId}",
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
    "name": "cis_get_by_id",
    "description": "Obtiene un CI",
    "tag": "CIs",
    "method": "get",
    "path": "/api/CIs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Approved",
              "CreationDate",
              "Description",
              "Label",
              "LastModifiedDate",
              "Links",
              "MTPD",
              "Name",
              "PadContracts_id",
              "PadSuppliers_id",
              "PanCMDBCITypes_id",
              "PanCMDBStatus_id",
              "PanElements_id",
              "PanUsers_id",
              "PawSvcAuthUsers_idCreator",
              "PawSvcAuthUsers_idLastModified",
              "RPO",
              "RTO",
              "Version"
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
    "name": "cis_put_by_id",
    "description": "Modifica un CI",
    "tag": "CIs",
    "method": "put",
    "path": "/api/CIs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.CIDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CIDTO": {
          "type": "object",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre"
            },
            "Label": {
              "type": "string",
              "description": "Etiqueta"
            },
            "Description": {
              "type": "string",
              "description": "Descripción"
            },
            "PanCMDBCITypes_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id tipo de CI de la CMDB"
            },
            "PanCMDBStatus_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id estado de la CMDB"
            },
            "PanUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id usuario propietario del CI"
            },
            "PawSvcAuthUsers_idCreator": {
              "type": "string",
              "format": "uuid",
              "description": "Id Técnico Creador"
            },
            "PawSvcAuthUsers_idLastModified": {
              "type": "string",
              "format": "uuid",
              "description": "Id Técnico Modificador"
            },
            "MTPD": {
              "type": "integer",
              "format": "int32",
              "description": "Plazo máximo tolerable de interrupción (campo disponible aunque no esté el módulo ITSCM activo)"
            },
            "RTO": {
              "type": "integer",
              "format": "int32",
              "description": "Tiempo máximo de recuperación (campo disponible aunque no esté el módulo ITSCM activo)"
            },
            "RPO": {
              "type": "integer",
              "format": "int32",
              "description": "Tiempo de recuperación objetivo (campo disponible aunque no esté el módulo ITSCM activo)"
            }
          },
          "required": [
            "Name",
            "PanCMDBCITypes_id",
            "PanCMDBStatus_id"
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
    "name": "cis_patch_by_id",
    "description": "Modifica un CI",
    "tag": "CIs",
    "method": "patch",
    "path": "/api/CIs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI"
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
    "name": "cis_delete_by_id",
    "description": "Elimina un CI",
    "tag": "CIs",
    "method": "delete",
    "path": "/api/CIs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del CI"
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
    "name": "cis_get",
    "description": "Obtiene todos los CIs\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "CIs",
    "method": "get",
    "path": "/api/CIs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string"
        },
        "Label": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "PanCMDBCITypes_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanCMDBStatus_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanUsers_id": {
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
        "PanElements_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadSuppliers_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadContracts_id": {
          "type": "string",
          "format": "uuid"
        },
        "CreationDate": {
          "type": "string",
          "format": "date-time"
        },
        "LastModifiedDate": {
          "type": "string",
          "format": "date-time"
        },
        "MTPD": {
          "type": "integer",
          "format": "int32"
        },
        "RTO": {
          "type": "integer",
          "format": "int32"
        },
        "RPO": {
          "type": "integer",
          "format": "int32"
        },
        "Approved": {
          "type": "boolean"
        },
        "Version": {
          "type": "integer",
          "format": "int32"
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
              "Approved",
              "CreationDate",
              "Description",
              "Label",
              "LastModifiedDate",
              "Links",
              "MTPD",
              "Name",
              "PadContracts_id",
              "PadSuppliers_id",
              "PanCMDBCITypes_id",
              "PanCMDBStatus_id",
              "PanElements_id",
              "PanUsers_id",
              "PawSvcAuthUsers_idCreator",
              "PawSvcAuthUsers_idLastModified",
              "RPO",
              "RTO",
              "Version"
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
        "name": "Label",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "PanCMDBCITypes_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanCMDBStatus_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_id",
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
        "name": "PanElements_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadSuppliers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadContracts_id",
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
        "name": "MTPD",
        "in": "query",
        "required": false
      },
      {
        "name": "RTO",
        "in": "query",
        "required": false
      },
      {
        "name": "RPO",
        "in": "query",
        "required": false
      },
      {
        "name": "Approved",
        "in": "query",
        "required": false
      },
      {
        "name": "Version",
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
    "name": "cis_post",
    "description": "Creación de un CI",
    "tag": "CIs",
    "method": "post",
    "path": "/api/CIs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.CIDTO"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CIDTO": {
          "type": "object",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre"
            },
            "Label": {
              "type": "string",
              "description": "Etiqueta"
            },
            "Description": {
              "type": "string",
              "description": "Descripción"
            },
            "PanCMDBCITypes_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id tipo de CI de la CMDB"
            },
            "PanCMDBStatus_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id estado de la CMDB"
            },
            "PanUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id usuario propietario del CI"
            },
            "PawSvcAuthUsers_idCreator": {
              "type": "string",
              "format": "uuid",
              "description": "Id Técnico Creador"
            },
            "PawSvcAuthUsers_idLastModified": {
              "type": "string",
              "format": "uuid",
              "description": "Id Técnico Modificador"
            },
            "MTPD": {
              "type": "integer",
              "format": "int32",
              "description": "Plazo máximo tolerable de interrupción (campo disponible aunque no esté el módulo ITSCM activo)"
            },
            "RTO": {
              "type": "integer",
              "format": "int32",
              "description": "Tiempo máximo de recuperación (campo disponible aunque no esté el módulo ITSCM activo)"
            },
            "RPO": {
              "type": "integer",
              "format": "int32",
              "description": "Tiempo de recuperación objetivo (campo disponible aunque no esté el módulo ITSCM activo)"
            }
          },
          "required": [
            "Name",
            "PanCMDBCITypes_id",
            "PanCMDBStatus_id"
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
