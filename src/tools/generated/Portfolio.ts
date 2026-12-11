// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Portfolio · 29 operaciones

import type { ToolDefinition } from "../types.js";

export const PortfolioTools: ToolDefinition[] = [
  {
    "name": "portfolio_pipeline",
    "description": "Pasa un servicio de estado nuevo a evaluación",
    "tag": "Portfolio",
    "method": "put",
    "path": "/api/Portfolio/{entity_id}/pipeline",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "body": {
          "$ref": "#/$defs/Models.ChangePortfolioStatusDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ChangePortfolioStatusDTO": {
          "type": "object",
          "properties": {
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            },
            "PawSvcAuthGroups_id": {
              "type": "string",
              "format": "uuid",
              "description": "Grupo gestor"
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Técnico gestor"
            },
            "PawSvcAuthUsers_idSign": {
              "type": "string",
              "format": "uuid",
              "description": "Técnico firma transiciones automáticas"
            }
          },
          "required": [
            "PawSvcAuthGroups_id",
            "PawSvcAuthUsers_idSign"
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
    "name": "portfolio_construction",
    "description": "Pasa un servicio de estado evaluación o producción a construcción",
    "tag": "Portfolio",
    "method": "put",
    "path": "/api/Portfolio/{entity_id}/construction",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "body": {
          "$ref": "#/$defs/Models.ChangePortfolioStatusConstructionDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ChangePortfolioStatusConstructionDTO": {
          "type": "object",
          "properties": {
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            },
            "PawSvcAuthGroups_id": {
              "type": "string",
              "format": "uuid",
              "description": "Grupo gestor"
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Técnico gestor"
            },
            "PawSvcAuthUsers_idSign": {
              "type": "string",
              "format": "uuid",
              "description": "Técnico firma transiciones automáticas"
            }
          },
          "required": [
            "PawSvcAuthUsers_idSign"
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
    "name": "portfolio_production",
    "description": "Pasa un servicio de estado en construcción o retirado a producción",
    "tag": "Portfolio",
    "method": "put",
    "path": "/api/Portfolio/{entity_id}/production",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "body": {
          "$ref": "#/$defs/Models.ChangePortfolioStatusSimpleDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ChangePortfolioStatusSimpleDTO": {
          "type": "object",
          "properties": {
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            },
            "PawSvcAuthUsers_idSign": {
              "type": "string",
              "format": "uuid",
              "description": "Técnico firma transiciones automáticas"
            }
          },
          "required": [
            "PawSvcAuthUsers_idSign"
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
    "name": "portfolio_rejected",
    "description": "Rechaza un servicio",
    "tag": "Portfolio",
    "method": "put",
    "path": "/api/Portfolio/{entity_id}/rejected",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "body": {
          "$ref": "#/$defs/Models.ChangePortfolioStatusSimpleDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ChangePortfolioStatusSimpleDTO": {
          "type": "object",
          "properties": {
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            },
            "PawSvcAuthUsers_idSign": {
              "type": "string",
              "format": "uuid",
              "description": "Técnico firma transiciones automáticas"
            }
          },
          "required": [
            "PawSvcAuthUsers_idSign"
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
    "name": "portfolio_retired",
    "description": "Retira un servicio",
    "tag": "Portfolio",
    "method": "put",
    "path": "/api/Portfolio/{entity_id}/retired",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "body": {
          "$ref": "#/$defs/Models.ChangePortfolioStatusSimpleDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ChangePortfolioStatusSimpleDTO": {
          "type": "object",
          "properties": {
            "Comments": {
              "type": "string",
              "description": "Comentarios"
            },
            "PawSvcAuthUsers_idSign": {
              "type": "string",
              "format": "uuid",
              "description": "Técnico firma transiciones automáticas"
            }
          },
          "required": [
            "PawSvcAuthUsers_idSign"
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
    "name": "portfolio_get_related_categories_by_id",
    "description": "Obtiene las categorías relacionadas del servicio\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Portfolio",
    "method": "get",
    "path": "/api/Portfolio/{entity_id}/relatedCategories",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "PadPortfolio_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadCategories_id": {
          "type": "string",
          "format": "uuid"
        },
        "SetAsDefault": {
          "type": "boolean"
        },
        "PadCategoriesPath": {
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
              "Links",
              "PadCategories_id",
              "PadCategoriesPath",
              "PadPortfolio_id",
              "SetAsDefault"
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
        "name": "SetAsDefault",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCategoriesPath",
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
    "name": "portfolio_post_related_categories_by_id",
    "description": "Crea una categoría relacionada con el servicio",
    "tag": "Portfolio",
    "method": "post",
    "path": "/api/Portfolio/{entity_id}/relatedCategories",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "body": {
          "$ref": "#/$defs/Models.PortfolioRelatedCategoryDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.PortfolioRelatedCategoryDTO": {
          "type": "object",
          "properties": {
            "PadCategories_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de la categoría"
            },
            "SetAsDefault": {
              "type": "boolean",
              "description": "Por defecto"
            }
          },
          "required": [
            "PadCategories_id"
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
    "name": "portfolio_get_related_categories_by_id_by_child_id",
    "description": "Obtiene una categoría relacionada del servicio",
    "tag": "Portfolio",
    "method": "get",
    "path": "/api/Portfolio/{entity_id}/relatedCategories/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la categoría relacionada con el servicio"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Links",
              "PadCategories_id",
              "PadCategoriesPath",
              "PadPortfolio_id",
              "SetAsDefault"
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
    "name": "portfolio_put_related_categories_by_id_by_child_id",
    "description": "Modifica el valor de una categoría relacionada con el servicio",
    "tag": "Portfolio",
    "method": "put",
    "path": "/api/Portfolio/{entity_id}/relatedCategories/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la categoría a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.UpdatePortfolioRelatedCategoryDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.UpdatePortfolioRelatedCategoryDTO": {
          "type": "object",
          "properties": {
            "SetAsDefault": {
              "type": "boolean",
              "description": "Por defecto"
            }
          },
          "required": [
            "SetAsDefault"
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
    "name": "portfolio_get_related_portfolios_by_id",
    "description": "Obtiene los servicios relacionados con el servicio\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Portfolio",
    "method": "get",
    "path": "/api/Portfolio/{entity_id}/relatedPortfolios",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "PadPortfolio_idRelated": {
          "type": "string",
          "format": "uuid"
        },
        "RelationType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "SupportService",
              "RelatedService"
            ]
          },
          "uniqueItems": true
        },
        "RelationComments": {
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
              "Links",
              "PadPortfolio_idRelated",
              "RelationComments",
              "RelationType"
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
        "name": "PadPortfolio_idRelated",
        "in": "query",
        "required": false
      },
      {
        "name": "RelationType",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "RelationComments",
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
    "name": "portfolio_post_related_portfolios_by_id",
    "description": "Crea un servicio relacionado con el servicio",
    "tag": "Portfolio",
    "method": "post",
    "path": "/api/Portfolio/{entity_id}/relatedPortfolios",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "body": {
          "$ref": "#/$defs/Models.PortfolioRelatedPortfolioDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.PortfolioRelatedPortfolioDTO": {
          "type": "object",
          "properties": {
            "PadPortfolio_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del servicio relacionado"
            },
            "RelationType": {
              "type": "string",
              "description": "Tipo de relación",
              "enum": [
                "SupportService",
                "RelatedService"
              ]
            },
            "RelationComments": {
              "type": "string",
              "description": "Comentarios"
            }
          },
          "required": [
            "PadPortfolio_id",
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
    "name": "portfolio_get_related_portfolios_by_id_by_child_id",
    "description": "Obtiene un servicio relacionado con el servicio",
    "tag": "Portfolio",
    "method": "get",
    "path": "/api/Portfolio/{entity_id}/relatedPortfolios/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio relacionado"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Links",
              "PadPortfolio_idRelated",
              "RelationComments",
              "RelationType"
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
    "name": "portfolio_put_related_portfolios_by_id_by_child_id",
    "description": "Modifica el valor de un servicio relacionado con el servicio",
    "tag": "Portfolio",
    "method": "put",
    "path": "/api/Portfolio/{entity_id}/relatedPortfolios/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio relacionado a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.UpdatePortfolioRelatedPortfolioDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.UpdatePortfolioRelatedPortfolioDTO": {
          "type": "object",
          "properties": {
            "RelationType": {
              "type": "string",
              "description": "Tipo de relación",
              "enum": [
                "SupportService",
                "RelatedService"
              ]
            },
            "RelationComments": {
              "type": "string",
              "description": "Comentarios"
            }
          },
          "required": [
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
    "name": "portfolio_patch_related_portfolios_by_id_by_child_id",
    "description": "Modifica el valor de un servicio relacionado con el servicio",
    "tag": "Portfolio",
    "method": "patch",
    "path": "/api/Portfolio/{entity_id}/relatedPortfolios/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio relacionado a modificar"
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
    "name": "portfolio_delete_related_portfolios_by_id_by_child_id",
    "description": "Elimina un servicio relacionado con el servicio",
    "tag": "Portfolio",
    "method": "delete",
    "path": "/api/Portfolio/{entity_id}/relatedPortfolios/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio relacionado a eliminar"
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
    "name": "portfolio_get_related_clasifications_by_id",
    "description": "Obtiene las clasificaciones secundarias relacionadas al servicio\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Portfolio",
    "method": "get",
    "path": "/api/Portfolio/{entity_id}/relatedClasifications",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "PadPortfolio_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadClasifications_id": {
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
              "Links",
              "PadClasifications_id",
              "PadPortfolio_id"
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
        "name": "PadPortfolio_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadClasifications_id",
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
    "name": "portfolio_post_related_clasifications_by_id",
    "description": "Crea una clasificación secundaria relacionada con el servicio",
    "tag": "Portfolio",
    "method": "post",
    "path": "/api/Portfolio/{entity_id}/relatedClasifications",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "body": {
          "$ref": "#/$defs/Models.PortfolioRelatedClasificationsDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.PortfolioRelatedClasificationsDTO": {
          "type": "object",
          "properties": {
            "PadClasifications_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de la clasificacon"
            }
          },
          "required": [
            "PadClasifications_id"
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
    "name": "portfolio_delete_related_clasifications_by_id_by_child_id",
    "description": "Elimina una clasificación secundaria relacionada con el servicio",
    "tag": "Portfolio",
    "method": "delete",
    "path": "/api/Portfolio/{entity_id}/relatedClasifications/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la clasificación relacionada a eliminar"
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
    "name": "portfolio_get_custom_fields_by_id",
    "description": "Obtiene los campos personalizados del elemento\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Portfolio",
    "method": "get",
    "path": "/api/Portfolio/{entity_id}/customFields",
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
    "name": "portfolio_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento",
    "tag": "Portfolio",
    "method": "put",
    "path": "/api/Portfolio/{entity_id}/customFields",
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
    "name": "portfolio_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento",
    "tag": "Portfolio",
    "method": "patch",
    "path": "/api/Portfolio/{entity_id}/customFields",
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
    "name": "portfolio_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento",
    "tag": "Portfolio",
    "method": "get",
    "path": "/api/Portfolio/{entity_id}/customFields/{childId}",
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
    "name": "portfolio_put_custom_fields_by_id_by_child_id",
    "description": "Modifica el valor del campo personalizado de un elemento",
    "tag": "Portfolio",
    "method": "put",
    "path": "/api/Portfolio/{entity_id}/customFields/{childId}",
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
    "name": "portfolio_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento",
    "tag": "Portfolio",
    "method": "patch",
    "path": "/api/Portfolio/{entity_id}/customFields/{childId}",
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
    "name": "portfolio_get_by_id",
    "description": "Obtiene un servicio",
    "tag": "Portfolio",
    "method": "get",
    "path": "/api/Portfolio/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "AssociatedCI",
              "BusinessService",
              "Code",
              "CreationDate",
              "DateLastModified",
              "Description",
              "ExternalProvider",
              "FederatedCode",
              "Links",
              "MTPD",
              "Name",
              "PadClasifications_id",
              "PadStatus_id",
              "RPO",
              "RTO",
              "Status",
              "TechnicalService"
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
    "name": "portfolio_put_by_id",
    "description": "Modifica un servicio",
    "tag": "Portfolio",
    "method": "put",
    "path": "/api/Portfolio/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.PortfolioDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.PortfolioDTO": {
          "type": "object",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre"
            },
            "FederatedCode": {
              "type": "string",
              "description": "Código federado"
            },
            "Description": {
              "type": "string",
              "description": "Descripción (texto plano)"
            },
            "PadStatus_id": {
              "type": "string",
              "format": "uuid",
              "description": "Subestado"
            },
            "BusinessService": {
              "type": "boolean",
              "description": "Tipo de servicio - Negocio"
            },
            "TechnicalService": {
              "type": "boolean",
              "description": "Tipo de servicio - Técnico"
            },
            "ExternalProvider": {
              "type": "boolean",
              "description": "Proveedor externo"
            },
            "PadClasifications_id": {
              "type": "string",
              "format": "uuid",
              "description": "Clasificación principal"
            },
            "AssociatedCI": {
              "type": "string",
              "format": "uuid",
              "description": "CI Asociado"
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Técnico que realiza la acción"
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
    "name": "portfolio_patch_by_id",
    "description": "Modifica un servicio",
    "tag": "Portfolio",
    "method": "patch",
    "path": "/api/Portfolio/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servicio"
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
    "name": "portfolio_get",
    "description": "Obtiene todos los servicios\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Portfolio",
    "method": "get",
    "path": "/api/Portfolio",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string"
        },
        "Code": {
          "type": "string"
        },
        "FederatedCode": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "Status": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "New",
              "Rejected",
              "Pipeline",
              "Construction",
              "Production",
              "Retired"
            ]
          },
          "uniqueItems": true
        },
        "PadStatus_id": {
          "type": "string",
          "format": "uuid"
        },
        "BusinessService": {
          "type": "boolean"
        },
        "TechnicalService": {
          "type": "boolean"
        },
        "ExternalProvider": {
          "type": "boolean"
        },
        "PadClasifications_id": {
          "type": "string",
          "format": "uuid"
        },
        "AssociatedCI": {
          "type": "string",
          "format": "uuid"
        },
        "CreationDate": {
          "type": "string",
          "format": "date-time"
        },
        "DateLastModified": {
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
              "AssociatedCI",
              "BusinessService",
              "Code",
              "CreationDate",
              "DateLastModified",
              "Description",
              "ExternalProvider",
              "FederatedCode",
              "Links",
              "MTPD",
              "Name",
              "PadClasifications_id",
              "PadStatus_id",
              "RPO",
              "RTO",
              "Status",
              "TechnicalService"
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
        "name": "PadStatus_id",
        "in": "query",
        "required": false
      },
      {
        "name": "BusinessService",
        "in": "query",
        "required": false
      },
      {
        "name": "TechnicalService",
        "in": "query",
        "required": false
      },
      {
        "name": "ExternalProvider",
        "in": "query",
        "required": false
      },
      {
        "name": "PadClasifications_id",
        "in": "query",
        "required": false
      },
      {
        "name": "AssociatedCI",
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
    "name": "portfolio_post",
    "description": "Creación de un servicio",
    "tag": "Portfolio",
    "method": "post",
    "path": "/api/Portfolio",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.PortfolioDTO"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.PortfolioDTO": {
          "type": "object",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre"
            },
            "FederatedCode": {
              "type": "string",
              "description": "Código federado"
            },
            "Description": {
              "type": "string",
              "description": "Descripción (texto plano)"
            },
            "PadStatus_id": {
              "type": "string",
              "format": "uuid",
              "description": "Subestado"
            },
            "BusinessService": {
              "type": "boolean",
              "description": "Tipo de servicio - Negocio"
            },
            "TechnicalService": {
              "type": "boolean",
              "description": "Tipo de servicio - Técnico"
            },
            "ExternalProvider": {
              "type": "boolean",
              "description": "Proveedor externo"
            },
            "PadClasifications_id": {
              "type": "string",
              "format": "uuid",
              "description": "Clasificación principal"
            },
            "AssociatedCI": {
              "type": "string",
              "format": "uuid",
              "description": "CI Asociado"
            },
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Técnico que realiza la acción"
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
          }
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
