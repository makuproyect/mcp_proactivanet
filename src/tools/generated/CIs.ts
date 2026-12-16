// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: CIs · 23 operaciones

import type { ToolDefinition } from "../types.js";

export const CIsTools: ToolDefinition[] = [
  {
    "name": "cis_get_relations_by_id",
    "description": "Obtiene las relaciones de un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanCMDBCIs_idReverse": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "RelationType": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Weight": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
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
    "description": "Crea una relación para un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
              "description": "Peso de la relación (0-100)",
              "minimum": 0,
              "maximum": 100
            },
            "Comments": {
              "type": "string",
              "description": "Comentario de la relación",
              "maxLength": 1024,
              "minLength": 0
            }
          },
          "required": [
            "PanCMDBCIs_idStraight",
            "PanCMDBCIs_idReverse",
            "RelationType"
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
    "name": "cis_get_relations_by_id_by_child_id",
    "description": "Obtiene una relación de un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
    "description": "Modifica una relación de un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
          "$ref": "#/$defs/Models.CMDBRelationDTO",
          "description": "Nuevos datos de la relación del CI"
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
              "description": "Peso de la relación (0-100)",
              "minimum": 0,
              "maximum": 100
            },
            "Comments": {
              "type": "string",
              "description": "Comentario de la relación",
              "maxLength": 1024,
              "minLength": 0
            }
          },
          "required": [
            "PanCMDBCIs_idStraight",
            "PanCMDBCIs_idReverse",
            "RelationType"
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
    "name": "cis_patch_relations_by_id_by_child_id",
    "description": "Modifica una relación de un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre la relación del CI"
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
    "description": "Elimina una relación de un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
    "name": "cis_get_attachments_by_id",
    "description": "Obtiene los anexos de un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanElements_id": {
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
    "description": "Crea un anexo para un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
        "FileData_name": {
          "type": "string",
          "minLength": 1,
          "description": "Nombre del fichero de FileData, con extensión (p. ej. \"informe.pdf\")."
        },
        "FormData": {
          "$ref": "#/$defs/Models.CIsAttachmentDTO"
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
        "Models.CIsAttachmentDTO": {
          "type": "object",
          "properties": {
            "FederatedCode": {
              "type": "string",
              "description": "Código federado",
              "maxLength": 128,
              "minLength": 0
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
    "name": "cis_get_attachments_by_id_by_child_id",
    "description": "Obtiene el anexo de un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
    "description": "Borra un anexo de un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
    "description": "Establece la línea base de un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
          "$ref": "#/$defs/Models.CIBaselineDTO",
          "description": "Nuevos datos del CI"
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
    "name": "cis_get_custom_fields_by_id",
    "description": "Obtiene los campos personalizados del elemento\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "name": "cis_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
    "name": "cis_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
    "name": "cis_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
    "description": "Modifica el valor del campo personalizado de un elemento\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
    "name": "cis_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
    "name": "cis_get_by_id",
    "description": "Obtiene un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
    "description": "Modifica un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
          "$ref": "#/$defs/Models.CIDTO",
          "description": "Nuevos datos del CI"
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
              "description": "Nombre",
              "maxLength": 1024,
              "minLength": 0
            },
            "Label": {
              "type": "string",
              "description": "Etiqueta",
              "maxLength": 512,
              "minLength": 0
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
    "name": "cis_patch_by_id",
    "description": "Modifica un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el CI"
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
    "description": "Elimina un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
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
    "description": "Obtiene todos los CIs\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "CIs",
    "method": "get",
    "path": "/api/CIs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Label": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanCMDBCITypes_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanCMDBStatus_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanUsers_id": {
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
        "PanElements_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadSuppliers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadContracts_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "CreationDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "LastModifiedDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "MTPD": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "RTO": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "RPO": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "Approved": {
          "type": "boolean"
        },
        "Version": {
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
    "name": "cis_post",
    "description": "Creación de un CI\n\nRecurso CIs: Elementos de configuración (CI) de la CMDB: relaciones entre CIs, línea base, adjuntos y campos personalizados. Tipos en CITypes, estados en CMDBStatus, tipos de relación en CMDBRelationTypes.",
    "tag": "CIs",
    "method": "post",
    "path": "/api/CIs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.CIDTO",
          "description": "Datos del CI"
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
              "description": "Nombre",
              "maxLength": 1024,
              "minLength": 0
            },
            "Label": {
              "type": "string",
              "description": "Etiqueta",
              "maxLength": 512,
              "minLength": 0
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
