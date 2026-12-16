// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Portfolio · 29 operaciones

import type { ToolDefinition } from "../types.js";

export const PortfolioTools: ToolDefinition[] = [
  {
    "name": "portfolio_pipeline",
    "description": "Pasa un servicio de estado nuevo a evaluación\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/Models.ChangePortfolioStatusDTO",
          "description": "Datos de evaluación"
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
    "name": "portfolio_construction",
    "description": "Pasa un servicio de estado evaluación o producción a construcción\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/Models.ChangePortfolioStatusConstructionDTO",
          "description": "Datos de construcción"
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
    "name": "portfolio_production",
    "description": "Pasa un servicio de estado en construcción o retirado a producción\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/Models.ChangePortfolioStatusSimpleDTO",
          "description": "Datos de producción"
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
    "name": "portfolio_rejected",
    "description": "Rechaza un servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/Models.ChangePortfolioStatusSimpleDTO",
          "description": "Datos de rechazo"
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
    "name": "portfolio_retired",
    "description": "Retira un servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/Models.ChangePortfolioStatusSimpleDTO",
          "description": "Datos de retirada"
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
    "name": "portfolio_get_related_categories_by_id",
    "description": "Obtiene las categorías relacionadas del servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadCategories_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "SetAsDefault": {
          "type": "boolean"
        },
        "PadCategoriesPath": {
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
    "description": "Crea una categoría relacionada con el servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/Models.PortfolioRelatedCategoryDTO",
          "description": "Datos de la categoria"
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
    "name": "portfolio_get_related_categories_by_id_by_child_id",
    "description": "Obtiene una categoría relacionada del servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
    "description": "Modifica el valor de una categoría relacionada con el servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/Models.UpdatePortfolioRelatedCategoryDTO",
          "description": "Nuevo valor de la categoría relacionada"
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
    "name": "portfolio_get_related_portfolios_by_id",
    "description": "Obtiene los servicios relacionados con el servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
    "description": "Crea un servicio relacionado con el servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/Models.PortfolioRelatedPortfolioDTO",
          "description": "Datos del servicio relacionado"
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
              "description": "Comentarios",
              "maxLength": 512,
              "minLength": 0
            }
          },
          "required": [
            "PadPortfolio_id",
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
    "name": "portfolio_get_related_portfolios_by_id_by_child_id",
    "description": "Obtiene un servicio relacionado con el servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
    "description": "Modifica el valor de un servicio relacionado con el servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/Models.UpdatePortfolioRelatedPortfolioDTO",
          "description": "Nuevo valor del servicio relacionado"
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
              "description": "Comentarios",
              "maxLength": 512,
              "minLength": 0
            }
          },
          "required": [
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
    "name": "portfolio_patch_related_portfolios_by_id_by_child_id",
    "description": "Modifica el valor de un servicio relacionado con el servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el servicio relacionado"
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
    "description": "Elimina un servicio relacionado con el servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
    "description": "Obtiene las clasificaciones secundarias relacionadas al servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadClasifications_id": {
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
    "description": "Crea una clasificación secundaria relacionada con el servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/Models.PortfolioRelatedClasificationsDTO",
          "description": "Datos de la clasificación secundaria"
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
    "name": "portfolio_delete_related_clasifications_by_id_by_child_id",
    "description": "Elimina una clasificación secundaria relacionada con el servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
    "description": "Obtiene los campos personalizados del elemento\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "name": "portfolio_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
    "name": "portfolio_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
    "name": "portfolio_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
    "description": "Modifica el valor del campo personalizado de un elemento\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
    "name": "portfolio_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
    "name": "portfolio_get_by_id",
    "description": "Obtiene un servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
    "description": "Modifica un servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/Models.PortfolioDTO",
          "description": "Nuevos datos del servicio"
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
              "description": "Nombre",
              "maxLength": 4000,
              "minLength": 0
            },
            "FederatedCode": {
              "type": "string",
              "description": "Código federado",
              "maxLength": 128,
              "minLength": 0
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
    "name": "portfolio_patch_by_id",
    "description": "Modifica un servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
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
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el servicio"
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
    "description": "Obtiene todos los servicios\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Portfolio",
    "method": "get",
    "path": "/api/Portfolio",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Code": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FederatedCode": {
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "AssociatedCI": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "CreationDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "DateLastModified": {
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
    "description": "Creación de un servicio\n\nRecurso Portfolio: Servicios del catálogo / portafolio, por fase (pipeline, construcción, producción, rechazados, retirados), con categorías, servicios relacionados y clasificaciones. Cambio de fase en orden, sin saltar etapas: Nuevo → pipeline (evaluación) → construction → production; retired / rejected para retirar o rechazar.",
    "tag": "Portfolio",
    "method": "post",
    "path": "/api/Portfolio",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.PortfolioDTO",
          "description": "Datos del servicio"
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
              "description": "Nombre",
              "maxLength": 4000,
              "minLength": 0
            },
            "FederatedCode": {
              "type": "string",
              "description": "Código federado",
              "maxLength": 128,
              "minLength": 0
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
          },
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
