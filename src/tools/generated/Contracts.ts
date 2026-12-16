// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Contracts · 16 operaciones

import type { ToolDefinition } from "../types.js";

export const ContractsTools: ToolDefinition[] = [
  {
    "name": "contracts_approve",
    "description": "Aprueba un contrato\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "put",
    "path": "/api/Contracts/{entity_id}/approve",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del contrato"
        },
        "body": {
          "$ref": "#/$defs/Models.ApproveContractDTO",
          "description": "Datos de la aprobación del contrato"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ApproveContractDTO": {
          "type": "object",
          "properties": {
            "pawSvcAuthGroups_idAuthorizer": {
              "type": "string",
              "format": "uuid",
              "description": "Id del grupo"
            },
            "pawSvcAuthUsers_idAuthorizer": {
              "type": "string",
              "format": "uuid",
              "description": "Id del técnico"
            },
            "pawSvcAuthUsers_idAuthSign": {
              "type": "string",
              "format": "uuid",
              "description": "Id de técnico que firma"
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            }
          },
          "required": [
            "pawSvcAuthGroups_idAuthorizer",
            "pawSvcAuthUsers_idAuthSign"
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
    "name": "contracts_reject",
    "description": "Rechaza un contrato\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "put",
    "path": "/api/Contracts/{entity_id}/reject",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del contrato"
        },
        "body": {
          "$ref": "#/$defs/Models.RejectContractDTO",
          "description": "Datos del rechazo del contrato"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.RejectContractDTO": {
          "type": "object",
          "properties": {
            "pawSvcAuthUsers_idAuthSign": {
              "type": "string",
              "format": "uuid",
              "description": "Id de técnico que firma"
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            }
          },
          "required": [
            "pawSvcAuthUsers_idAuthSign"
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
    "name": "contracts_finish",
    "description": "Finaliza un contrato\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "put",
    "path": "/api/Contracts/{entity_id}/finish",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del contrato"
        },
        "body": {
          "$ref": "#/$defs/Models.FinishContractDTO",
          "description": "Datos de la finalización del contrato"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.FinishContractDTO": {
          "type": "object",
          "properties": {
            "pawSvcAuthUsers_idRetireSign": {
              "type": "string",
              "format": "uuid",
              "description": "Id de técnico que firma"
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            }
          },
          "required": [
            "pawSvcAuthUsers_idRetireSign"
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
    "name": "contracts_post_related_contracts_by_id",
    "description": "Relaciona dos contratos\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "post",
    "path": "/api/Contracts/{entity_id}/relatedContracts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del contrato"
        },
        "body": {
          "$ref": "#/$defs/Models.RelateContractDTO",
          "description": "Datos de la relación de contratos"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.RelateContractDTO": {
          "type": "object",
          "properties": {
            "PadContracts_idRelated": {
              "type": "string",
              "format": "uuid",
              "description": "Id del contrato relacionado"
            },
            "Comments": {
              "type": "string",
              "description": "Comentarios relación",
              "maxLength": 1024,
              "minLength": 0
            }
          },
          "required": [
            "PadContracts_idRelated"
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
    "name": "contracts_delete_related_contracts_by_id_by_child_id",
    "description": "Elimina la relación entre dos contratos\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "delete",
    "path": "/api/Contracts/{entity_id}/relatedContracts/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del contrato"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del contrato relacionado"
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
    "name": "contracts_get_custom_fields_by_id",
    "description": "Obtiene los campos personalizados del elemento\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Contracts",
    "method": "get",
    "path": "/api/Contracts/{entity_id}/customFields",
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
    "name": "contracts_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "put",
    "path": "/api/Contracts/{entity_id}/customFields",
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
    "name": "contracts_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "patch",
    "path": "/api/Contracts/{entity_id}/customFields",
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
    "name": "contracts_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "get",
    "path": "/api/Contracts/{entity_id}/customFields/{childId}",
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
    "name": "contracts_put_custom_fields_by_id_by_child_id",
    "description": "Modifica el valor del campo personalizado de un elemento\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "put",
    "path": "/api/Contracts/{entity_id}/customFields/{childId}",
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
    "name": "contracts_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "patch",
    "path": "/api/Contracts/{entity_id}/customFields/{childId}",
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
    "name": "contracts_get_by_id",
    "description": "Obtiene un contrato\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "get",
    "path": "/api/Contracts/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del contrato"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Amount",
              "Code",
              "Conditions",
              "Description",
              "EndDate",
              "EndPayment",
              "EndPaymentDate",
              "Identifier",
              "InitialPayment",
              "InitialPaymentDate",
              "Links",
              "Name",
              "NextReviewDate",
              "PadContractsCurrencies_id",
              "PadContractsCurrenciesName",
              "PadContractsPayModes_id",
              "PadContractsPayModesName",
              "PadContractsPayPeriods_id",
              "PadContractsPayPeriodsName",
              "PadContractsTypes_id",
              "PadContractsTypesName",
              "PadSuppliers_id",
              "PadSuppliersCriticalities_id",
              "PadSuppliersCriticalitiesName",
              "PadSuppliersName",
              "StartDate",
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
    "name": "contracts_put_by_id",
    "description": "Modifica un contrato\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "put",
    "path": "/api/Contracts/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del contrato a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.ContractDTO",
          "description": "Nuevos datos del contrato"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ContractDTO": {
          "type": "object",
          "properties": {
            "Identifier": {
              "type": "string",
              "description": "Identificador",
              "maxLength": 128,
              "minLength": 0
            },
            "Name": {
              "type": "string",
              "description": "Nombre",
              "maxLength": 256,
              "minLength": 0
            },
            "Description": {
              "type": "string",
              "description": "Descripción (texto plano)"
            },
            "PadSuppliers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Proveedor"
            },
            "PadContractsTypes_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Tipo"
            },
            "PadSuppliersCriticalities_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Criticidad"
            },
            "StartDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha inicio Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "EndDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha fin Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "Conditions": {
              "type": "string",
              "description": "Términos y condiciones"
            },
            "PadContractsPayPeriods_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id periodicidad de pago"
            },
            "PadContractsPayModes_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id modo de pago"
            },
            "Amount": {
              "type": "number",
              "format": "double",
              "description": "Importe"
            },
            "PadContractsCurrencies_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id divisa"
            },
            "InitialPayment": {
              "type": "number",
              "format": "double",
              "description": "Pago inicial"
            },
            "InitialPaymentDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha pago inicial Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "EndPayment": {
              "type": "number",
              "format": "double",
              "description": "Pago final"
            },
            "EndPaymentDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha pago final Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "NextReviewDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha próxima revisión Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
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
    "name": "contracts_patch_by_id",
    "description": "Modifica un contrato\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "patch",
    "path": "/api/Contracts/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del contrato"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el contrato"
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
    "name": "contracts_get",
    "description": "Obtiene todos los contratos\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Contracts",
    "method": "get",
    "path": "/api/Contracts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Code": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Identifier": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Name": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Description": {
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
              "Active",
              "Retired"
            ]
          },
          "uniqueItems": true
        },
        "PadSuppliers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadSuppliersName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PadContractsTypes_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadContractsTypesName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PadSuppliersCriticalities_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadSuppliersCriticalitiesName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "StartDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "EndDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "PadContractsPayModes_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadContractsPayModesName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PadContractsCurrencies_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadContractsCurrenciesName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Amount": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "PadContractsPayPeriods_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadContractsPayPeriodsName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Conditions": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "InitialPayment": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "InitialPaymentDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "EndPayment": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "EndPaymentDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "NextReviewDate": {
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
              "Amount",
              "Code",
              "Conditions",
              "Description",
              "EndDate",
              "EndPayment",
              "EndPaymentDate",
              "Identifier",
              "InitialPayment",
              "InitialPaymentDate",
              "Links",
              "Name",
              "NextReviewDate",
              "PadContractsCurrencies_id",
              "PadContractsCurrenciesName",
              "PadContractsPayModes_id",
              "PadContractsPayModesName",
              "PadContractsPayPeriods_id",
              "PadContractsPayPeriodsName",
              "PadContractsTypes_id",
              "PadContractsTypesName",
              "PadSuppliers_id",
              "PadSuppliersCriticalities_id",
              "PadSuppliersCriticalitiesName",
              "PadSuppliersName",
              "StartDate",
              "Status"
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
        "name": "Identifier",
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
        "name": "Status",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "PadSuppliers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadSuppliersName",
        "in": "query",
        "required": false
      },
      {
        "name": "PadContractsTypes_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadContractsTypesName",
        "in": "query",
        "required": false
      },
      {
        "name": "PadSuppliersCriticalities_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadSuppliersCriticalitiesName",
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
        "name": "PadContractsPayModes_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadContractsPayModesName",
        "in": "query",
        "required": false
      },
      {
        "name": "PadContractsCurrencies_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadContractsCurrenciesName",
        "in": "query",
        "required": false
      },
      {
        "name": "Amount",
        "in": "query",
        "required": false
      },
      {
        "name": "PadContractsPayPeriods_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadContractsPayPeriodsName",
        "in": "query",
        "required": false
      },
      {
        "name": "Conditions",
        "in": "query",
        "required": false
      },
      {
        "name": "InitialPayment",
        "in": "query",
        "required": false
      },
      {
        "name": "InitialPaymentDate",
        "in": "query",
        "required": false
      },
      {
        "name": "EndPayment",
        "in": "query",
        "required": false
      },
      {
        "name": "EndPaymentDate",
        "in": "query",
        "required": false
      },
      {
        "name": "NextReviewDate",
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
    "name": "contracts_post",
    "description": "Crea un contrato\n\nRecurso Contracts: Contratos (mantenimiento, licencias, soporte...): aprobar, rechazar, finalizar, contratos relacionados y campos personalizados. Fechas de inicio, fin y revisión.",
    "tag": "Contracts",
    "method": "post",
    "path": "/api/Contracts",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.CreateContractDTO"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CreateContractDTO": {
          "type": "object",
          "properties": {
            "Identifier": {
              "type": "string",
              "description": "Identificador",
              "maxLength": 128,
              "minLength": 0
            },
            "Name": {
              "type": "string",
              "description": "Nombre",
              "maxLength": 256,
              "minLength": 0
            },
            "Description": {
              "type": "string",
              "description": "Descripción"
            },
            "PadSuppliers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Proveedor"
            },
            "PadContractsTypes_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Tipo"
            },
            "PadSuppliersCriticalities_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Criticidad"
            },
            "StartDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha inicio Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "EndDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha fin Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "Conditions": {
              "type": "string",
              "description": "Términos y condiciones"
            },
            "PadContractsPayPeriods_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id periodicidad de pago"
            },
            "PadContractsPayModes_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id modo de pago"
            },
            "Amount": {
              "type": "number",
              "format": "double",
              "description": "Importe"
            },
            "PadContractsCurrencies_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id moneda"
            },
            "InitialPayment": {
              "type": "number",
              "format": "double",
              "description": "Pago inicial"
            },
            "InitialPaymentDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha pago inicial Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "EndPayment": {
              "type": "number",
              "format": "double",
              "description": "Pago final"
            },
            "EndPaymentDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha pago final Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            },
            "NextReviewDate": {
              "type": "string",
              "format": "date-time",
              "description": "Fecha próxima revisión Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            }
          },
          "required": [
            "Identifier",
            "Name",
            "PadSuppliers_id",
            "PadContractsTypes_id",
            "PadSuppliersCriticalities_id",
            "StartDate",
            "PadContractsPayPeriods_id",
            "PadContractsPayModes_id",
            "Amount",
            "PadContractsCurrencies_id"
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
