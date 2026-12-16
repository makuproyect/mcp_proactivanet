// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Categories · 6 operaciones

import type { ToolDefinition } from "../types.js";

export const CategoriesTools: ToolDefinition[] = [
  {
    "name": "categories_search",
    "description": "Busca categorías por criterios complejos.\n\nRecurso Categories: Categorías del catálogo de servicios y su visibilidad por cliente; incluye búsqueda por criterios (categories_search).\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Categories",
    "method": "post",
    "path": "/api/Categories/search",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.CategorySearchModel",
          "description": "Criterios de búsqueda y visibilidad"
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
              "AppliesToIncidents",
              "AppliesToKB",
              "AppliesToProblems",
              "AppliesToRFCs",
              "DateCreated",
              "DateModify",
              "Description",
              "Inactive",
              "Links",
              "Name",
              "PadCategories_id",
              "Path",
              "Sort"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CategorySearchModel": {
          "type": "object",
          "properties": {
            "Visibility": {
              "$ref": "#/$defs/Models.CategoryVisibilityModel",
              "description": "Criterios de visibilidad"
            },
            "Filters": {
              "type": "array",
              "description": "Filtros de búsqueda",
              "items": {
                "$ref": "#/$defs/Models.SearchCondition"
              }
            }
          },
          "additionalProperties": false
        },
        "Models.CategoryVisibilityModel": {
          "type": "object",
          "properties": {
            "Type": {
              "$ref": "#/$defs/Models.VisibilityCriteria",
              "description": "Tipo"
            },
            "Customer": {
              "$ref": "#/$defs/Models.VisibilityCriteria",
              "description": "Cliente"
            },
            "Portfolio": {
              "$ref": "#/$defs/Models.VisibilityCriteria",
              "description": "Servicio"
            },
            "UserADData": {
              "$ref": "#/$defs/Models.VisibilityCriteria",
              "description": "Usuario"
            },
            "Enabled": {
              "type": "boolean",
              "description": "Calcular visibilidad"
            }
          },
          "additionalProperties": false
        },
        "Models.VisibilityCriteria": {
          "type": "object",
          "properties": {
            "Use": {
              "type": "boolean",
              "description": "Usar criterio de visibilidad"
            },
            "Value": {
              "type": "string",
              "format": "uuid",
              "description": "Valor"
            }
          },
          "additionalProperties": false
        },
        "Models.SearchCondition": {
          "type": "object",
          "properties": {
            "Conditions": {
              "type": "array",
              "description": "Condiciones de búsqueda",
              "items": {
                "$ref": "#/$defs/Models.SearchCriteria"
              }
            }
          },
          "additionalProperties": false
        },
        "Models.SearchCriteria": {
          "type": "object",
          "properties": {
            "Field": {
              "type": "string",
              "description": "Campo"
            },
            "Operator": {
              "type": "string",
              "description": "Operador",
              "enum": [
                "Blank",
                "NotBlank",
                "Equals",
                "NotEquals",
                "Contains",
                "StartsWith",
                "EndsWith",
                "GreaterThan",
                "GreaterOrEqualThan",
                "LessThan",
                "LessOrEqualThan"
              ]
            },
            "Value": {
              "description": "Valor"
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
    "name": "categories_post_customer_visibility_by_id",
    "description": "Restringe visibilidad de una categoría a un cliente.\n\nRecurso Categories: Categorías del catálogo de servicios y su visibilidad por cliente; incluye búsqueda por criterios (categories_search).",
    "tag": "Categories",
    "method": "post",
    "path": "/api/Categories/{entity_id}/customerVisibility",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la categoría"
        },
        "body": {
          "type": "string",
          "format": "uuid",
          "description": "Id del cliente"
        }
      },
      "required": [
        "entity_id",
        "body"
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
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "categories_delete_customer_visibility_by_id",
    "description": "Elimina restricción de visibilidad de una categoría a un cliente.\n\nRecurso Categories: Categorías del catálogo de servicios y su visibilidad por cliente; incluye búsqueda por criterios (categories_search).",
    "tag": "Categories",
    "method": "delete",
    "path": "/api/Categories/{entity_id}/customerVisibility",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de categoría"
        },
        "body": {
          "type": "string",
          "format": "uuid",
          "description": "Id de cliente"
        }
      },
      "required": [
        "entity_id",
        "body"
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
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "categories_get_by_id",
    "description": "Obtiene una categoría\n\nRecurso Categories: Categorías del catálogo de servicios y su visibilidad por cliente; incluye búsqueda por criterios (categories_search).",
    "tag": "Categories",
    "method": "get",
    "path": "/api/Categories/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la categoría"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "AppliesToIncidents",
              "AppliesToKB",
              "AppliesToProblems",
              "AppliesToRFCs",
              "DateCreated",
              "DateModify",
              "Description",
              "Inactive",
              "Links",
              "Name",
              "PadCategories_id",
              "Path",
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
    "name": "categories_get",
    "description": "Obtiene todas las categorías\n\nRecurso Categories: Categorías del catálogo de servicios y su visibilidad por cliente; incluye búsqueda por criterios (categories_search).\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Categories",
    "method": "get",
    "path": "/api/Categories",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Sort": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "PadCategories_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Path": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "AppliesToIncidents": {
          "type": "boolean"
        },
        "AppliesToProblems": {
          "type": "boolean"
        },
        "AppliesToRFCs": {
          "type": "boolean"
        },
        "AppliesToKB": {
          "type": "boolean"
        },
        "Inactive": {
          "type": "boolean"
        },
        "DateCreated": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "DateModify": {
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
              "AppliesToIncidents",
              "AppliesToKB",
              "AppliesToProblems",
              "AppliesToRFCs",
              "DateCreated",
              "DateModify",
              "Description",
              "Inactive",
              "Links",
              "Name",
              "PadCategories_id",
              "Path",
              "Sort"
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
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "Sort",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCategories_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Path",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToIncidents",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToProblems",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToRFCs",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToKB",
        "in": "query",
        "required": false
      },
      {
        "name": "Inactive",
        "in": "query",
        "required": false
      },
      {
        "name": "DateCreated",
        "in": "query",
        "required": false
      },
      {
        "name": "DateModify",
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
    "name": "categories_post",
    "description": "Creación de una categoria\n\nRecurso Categories: Categorías del catálogo de servicios y su visibilidad por cliente; incluye búsqueda por criterios (categories_search).",
    "tag": "Categories",
    "method": "post",
    "path": "/api/Categories",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.CategoryDTO",
          "description": "Datos de la categoria"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CategoryDTO": {
          "type": "object",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre",
              "maxLength": 4000,
              "minLength": 0
            },
            "Description": {
              "type": "string",
              "description": "Descripción"
            },
            "Sort": {
              "type": "integer",
              "format": "int32",
              "description": "Orden"
            },
            "PadCategories_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id categoría padre"
            },
            "AppliesToIncidents": {
              "type": "boolean",
              "description": "Aplica a incidencias"
            },
            "AppliesToProblems": {
              "type": "boolean",
              "description": "Aplica a problemas"
            },
            "AppliesToRFCs": {
              "type": "boolean",
              "description": "Aplica a RFCs"
            },
            "AppliesToKB": {
              "type": "boolean",
              "description": "Aplica a KnowledgeBase"
            },
            "Inactive": {
              "type": "boolean",
              "description": "Categoría inactiva"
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
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  }
];
