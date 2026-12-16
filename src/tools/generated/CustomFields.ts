// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: CustomFields · 8 operaciones

import type { ToolDefinition } from "../types.js";

export const CustomFieldsTools: ToolDefinition[] = [
  {
    "name": "custom_fields_get_values_by_id",
    "description": "Obtiene todos los valores de un campo personalizado de tipo lista avanzada\n\nRecurso CustomFields: Definición de los campos personalizados (tipo, valores de lista). Los VALORES de cada elemento se leen y escriben en el subrecurso customFields de ese elemento.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "CustomFields",
    "method": "get",
    "path": "/api/CustomFields/{entity_id}/values",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del campo personalizado"
        },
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
        "Inactive": {
          "type": "boolean"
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
              "Description",
              "Inactive",
              "Links",
              "Name",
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
        "name": "Inactive",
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
    "name": "custom_fields_post_values_by_id",
    "description": "Crea un valor concreto de un campo personalizado de tipo lista avanzada\n\nRecurso CustomFields: Definición de los campos personalizados (tipo, valores de lista). Los VALORES de cada elemento se leen y escriben en el subrecurso customFields de ese elemento.",
    "tag": "CustomFields",
    "method": "post",
    "path": "/api/CustomFields/{entity_id}/values",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del campo personalizado"
        },
        "body": {
          "$ref": "#/$defs/Models.CustomFieldValueConfigDTO",
          "description": "Datos del valor del campo personalizado"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CustomFieldValueConfigDTO": {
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
            "Inactive": {
              "type": "boolean",
              "description": "Inactivo"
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
    "name": "custom_fields_get_values_by_id_by_child_id",
    "description": "Obtiene un valor concreto de un campo personalizado de tipo lista avanzada\n\nRecurso CustomFields: Definición de los campos personalizados (tipo, valores de lista). Los VALORES de cada elemento se leen y escriben en el subrecurso customFields de ese elemento.",
    "tag": "CustomFields",
    "method": "get",
    "path": "/api/CustomFields/{entity_id}/values/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del campo personalizado"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del valor del campo personalizado"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Description",
              "Inactive",
              "Links",
              "Name",
              "Sort"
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
    "name": "custom_fields_put_values_by_id_by_child_id",
    "description": "Modifica un valor concreto de un campo personalizado de tipo lista avanzada\n\nRecurso CustomFields: Definición de los campos personalizados (tipo, valores de lista). Los VALORES de cada elemento se leen y escriben en el subrecurso customFields de ese elemento.",
    "tag": "CustomFields",
    "method": "put",
    "path": "/api/CustomFields/{entity_id}/values/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del campo personalizado"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del valor del campo personalizado"
        },
        "body": {
          "$ref": "#/$defs/Models.CustomFieldValueConfigUpdateDTO",
          "description": "Datos del valor del campo personalizado"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.CustomFieldValueConfigUpdateDTO": {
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
            "Inactive": {
              "type": "boolean",
              "description": "Inactivo"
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
    "name": "custom_fields_patch_values_by_id_by_child_id",
    "description": "Modifica un valor concreto de un campo personalizado de tipo lista avanzada\n\nRecurso CustomFields: Definición de los campos personalizados (tipo, valores de lista). Los VALORES de cada elemento se leen y escriben en el subrecurso customFields de ese elemento.",
    "tag": "CustomFields",
    "method": "patch",
    "path": "/api/CustomFields/{entity_id}/values/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del campo personalizado"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del valor del campo personalizado"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el valor del campo personalizado"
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
    "name": "custom_fields_delete_values_by_id_by_child_id",
    "description": "Elimina un valor concreto de un campo personalizado de tipo lista avanzada\n\nRecurso CustomFields: Definición de los campos personalizados (tipo, valores de lista). Los VALORES de cada elemento se leen y escriben en el subrecurso customFields de ese elemento.",
    "tag": "CustomFields",
    "method": "delete",
    "path": "/api/CustomFields/{entity_id}/values/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del campo personalizado"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del valor del campo personalizado"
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
    "name": "custom_fields_get_by_id",
    "description": "Obtiene un campo personalizado\n\nRecurso CustomFields: Definición de los campos personalizados (tipo, valores de lista). Los VALORES de cada elemento se leen y escriben en el subrecurso customFields de ese elemento.",
    "tag": "CustomFields",
    "method": "get",
    "path": "/api/CustomFields/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del campo personalizado"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "CanSelectOnlyLeafNodes",
              "Description",
              "Inactive",
              "Links",
              "ListValues",
              "ListViews",
              "Name",
              "Required",
              "Sort",
              "SourceElementCode",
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
    "name": "custom_fields_get",
    "description": "Obtiene todos los campos personalizados\n\nRecurso CustomFields: Definición de los campos personalizados (tipo, valores de lista). Los VALORES de cada elemento se leen y escriben en el subrecurso customFields de ese elemento.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "CustomFields",
    "method": "get",
    "path": "/api/CustomFields",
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
        "Type": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Text",
              "Integer",
              "Date",
              "List",
              "Link",
              "TextMulti",
              "Float",
              "Radio",
              "LogBook",
              "DateTime",
              "ListMulti",
              "ListAdvanced",
              "Hierarchy",
              "Attachment"
            ]
          },
          "uniqueItems": true
        },
        "ListValues": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ListViews": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "SourceElementCode": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Incidents",
              "Problems",
              "KB",
              "Customers",
              "RFCs",
              "Portfolio",
              "Locations",
              "DRPs",
              "Risks",
              "Threats",
              "MTAs",
              "Computers",
              "Devices",
              "ComputerModels",
              "Vendors",
              "SoftwareCategories",
              "HardwareCategories",
              "CIs",
              "Users",
              "DBMS",
              "Suppliers",
              "Contracts"
            ]
          },
          "uniqueItems": true
        },
        "Sort": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "Required": {
          "type": "boolean"
        },
        "Inactive": {
          "type": "boolean"
        },
        "CanSelectOnlyLeafNodes": {
          "type": "boolean"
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
              "CanSelectOnlyLeafNodes",
              "Description",
              "Inactive",
              "Links",
              "ListValues",
              "ListViews",
              "Name",
              "Required",
              "Sort",
              "SourceElementCode",
              "Type"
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
        "name": "Type",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "ListValues",
        "in": "query",
        "required": false
      },
      {
        "name": "ListViews",
        "in": "query",
        "required": false
      },
      {
        "name": "SourceElementCode",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "Sort",
        "in": "query",
        "required": false
      },
      {
        "name": "Required",
        "in": "query",
        "required": false
      },
      {
        "name": "Inactive",
        "in": "query",
        "required": false
      },
      {
        "name": "CanSelectOnlyLeafNodes",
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
  }
];
