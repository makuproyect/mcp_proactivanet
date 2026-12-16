// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: LocationRules · 6 operaciones

import type { ToolDefinition } from "../types.js";

export const LocationRulesTools: ToolDefinition[] = [
  {
    "name": "location_rules_get_by_id",
    "description": "Obtiene los datos de una regla de localización automática\n\nRecurso LocationRules: Reglas de localización automática: asignan la localización de los equipos inventariados según criterios.",
    "tag": "LocationRules",
    "method": "get",
    "path": "/api/LocationRules/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la regla"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "ActiveDevs",
              "ActivePCs",
              "Final_Ip",
              "Initial_Ip",
              "Links",
              "Net_Ip",
              "Net_Mask",
              "PanLocations_id",
              "PanOUsAD_id",
              "Pattern",
              "PatternMode",
              "Position",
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
    "name": "location_rules_put_by_id",
    "description": "Modifica una regla de localización automática\n\nRecurso LocationRules: Reglas de localización automática: asignan la localización de los equipos inventariados según criterios.",
    "tag": "LocationRules",
    "method": "put",
    "path": "/api/LocationRules/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la regla de localización automática"
        },
        "body": {
          "$ref": "#/$defs/Models.LocationRuleDTO",
          "description": "Nuevos datos de la regla de localización"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.LocationRuleDTO": {
          "type": "object",
          "properties": {
            "Type": {
              "type": "string",
              "description": "Criterio de búsqueda",
              "enum": [
                "IP",
                "NAME",
                "DOMAIN",
                "EXTRA",
                "IP_RANGE",
                "IP_NET",
                "OU"
              ]
            },
            "PatternMode": {
              "type": "string",
              "description": "Modo de búsqueda",
              "enum": [
                "BEGINS_WITH",
                "ENDS_WITH",
                "INCLUDES",
                "IS_BLANK",
                "IS_EQUAL",
                "NOT_BEGINS_WITH",
                "NOT_ENDS_WITH",
                "NOT_INCLUDES",
                "NOT_IS_BLANK",
                "NOT_IS_EQUAL",
                "GREATER_THAN",
                "GREATER_OR_EQUAL_THAN",
                "LESS_THAN",
                "LESS_OR_EQUAL_THAN",
                "REG_EXP"
              ]
            },
            "PanLocations_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Localización"
            },
            "Pattern": {
              "type": "string",
              "description": "Patrón (criterios IP, DOMAIN, EXTRA, NAME)",
              "maxLength": 128,
              "minLength": 0
            },
            "Initial_Ip": {
              "type": "string",
              "description": "IP incial (criterio IP_RANGE)"
            },
            "Final_Ip": {
              "type": "string",
              "description": "IP Final (criterio IP_RANGE)"
            },
            "Net_Ip": {
              "type": "string",
              "description": "IP Red (criterio IP_NET)"
            },
            "Net_Mask": {
              "type": "string",
              "description": "Máscara de Red (criterio IP_NET)"
            },
            "PanOUsAD_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id OU (criterio OU)"
            },
            "Position": {
              "type": "integer",
              "format": "int32",
              "description": "Orden"
            },
            "ActivePCs": {
              "type": "boolean",
              "description": "Aplica a PCs"
            },
            "ActiveDevs": {
              "type": "boolean",
              "description": "Aplica a dispositivos (Excluido para criterios de búsqueda OU y DOMAIN)"
            }
          },
          "required": [
            "Type",
            "PanLocations_id",
            "Position",
            "ActivePCs",
            "ActiveDevs"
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
    "name": "location_rules_patch_by_id",
    "description": "Modifica una regla de localización automática\n\nRecurso LocationRules: Reglas de localización automática: asignan la localización de los equipos inventariados según criterios.",
    "tag": "LocationRules",
    "method": "patch",
    "path": "/api/LocationRules/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la regla de localización automática"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre la regla"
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
    "name": "location_rules_delete_by_id",
    "description": "Elimina una regla de localización automática\n\nRecurso LocationRules: Reglas de localización automática: asignan la localización de los equipos inventariados según criterios.",
    "tag": "LocationRules",
    "method": "delete",
    "path": "/api/LocationRules/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la regla de localización automática"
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
    "name": "location_rules_get",
    "description": "Obtiene los datos de todas las reglas de localización automática\n\nRecurso LocationRules: Reglas de localización automática: asignan la localización de los equipos inventariados según criterios.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "LocationRules",
    "method": "get",
    "path": "/api/LocationRules",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Type": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "IP",
              "NAME",
              "DOMAIN",
              "EXTRA",
              "IP_RANGE",
              "IP_NET",
              "OU"
            ]
          },
          "uniqueItems": true
        },
        "PatternMode": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "BEGINS_WITH",
              "ENDS_WITH",
              "INCLUDES",
              "IS_BLANK",
              "IS_EQUAL",
              "NOT_BEGINS_WITH",
              "NOT_ENDS_WITH",
              "NOT_INCLUDES",
              "NOT_IS_BLANK",
              "NOT_IS_EQUAL",
              "GREATER_THAN",
              "GREATER_OR_EQUAL_THAN",
              "LESS_THAN",
              "LESS_OR_EQUAL_THAN",
              "REG_EXP"
            ]
          },
          "uniqueItems": true
        },
        "Pattern": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Initial_Ip": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Final_Ip": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Net_Ip": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Net_Mask": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Position": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "PanLocations_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanOUsAD_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "ActivePCs": {
          "type": "boolean"
        },
        "ActiveDevs": {
          "type": "boolean"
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
              "ActiveDevs",
              "ActivePCs",
              "Final_Ip",
              "Initial_Ip",
              "Links",
              "Net_Ip",
              "Net_Mask",
              "PanLocations_id",
              "PanOUsAD_id",
              "Pattern",
              "PatternMode",
              "Position",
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
        "name": "Type",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "PatternMode",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "Pattern",
        "in": "query",
        "required": false
      },
      {
        "name": "Initial_Ip",
        "in": "query",
        "required": false
      },
      {
        "name": "Final_Ip",
        "in": "query",
        "required": false
      },
      {
        "name": "Net_Ip",
        "in": "query",
        "required": false
      },
      {
        "name": "Net_Mask",
        "in": "query",
        "required": false
      },
      {
        "name": "Position",
        "in": "query",
        "required": false
      },
      {
        "name": "PanLocations_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanOUsAD_id",
        "in": "query",
        "required": false
      },
      {
        "name": "ActivePCs",
        "in": "query",
        "required": false
      },
      {
        "name": "ActiveDevs",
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
    "name": "location_rules_post",
    "description": "Creación de una regla de localización automática\n\nRecurso LocationRules: Reglas de localización automática: asignan la localización de los equipos inventariados según criterios.",
    "tag": "LocationRules",
    "method": "post",
    "path": "/api/LocationRules",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.LocationRuleDTO",
          "description": "Datos de la regla de localización automática"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.LocationRuleDTO": {
          "type": "object",
          "properties": {
            "Type": {
              "type": "string",
              "description": "Criterio de búsqueda",
              "enum": [
                "IP",
                "NAME",
                "DOMAIN",
                "EXTRA",
                "IP_RANGE",
                "IP_NET",
                "OU"
              ]
            },
            "PatternMode": {
              "type": "string",
              "description": "Modo de búsqueda",
              "enum": [
                "BEGINS_WITH",
                "ENDS_WITH",
                "INCLUDES",
                "IS_BLANK",
                "IS_EQUAL",
                "NOT_BEGINS_WITH",
                "NOT_ENDS_WITH",
                "NOT_INCLUDES",
                "NOT_IS_BLANK",
                "NOT_IS_EQUAL",
                "GREATER_THAN",
                "GREATER_OR_EQUAL_THAN",
                "LESS_THAN",
                "LESS_OR_EQUAL_THAN",
                "REG_EXP"
              ]
            },
            "PanLocations_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Localización"
            },
            "Pattern": {
              "type": "string",
              "description": "Patrón (criterios IP, DOMAIN, EXTRA, NAME)",
              "maxLength": 128,
              "minLength": 0
            },
            "Initial_Ip": {
              "type": "string",
              "description": "IP incial (criterio IP_RANGE)"
            },
            "Final_Ip": {
              "type": "string",
              "description": "IP Final (criterio IP_RANGE)"
            },
            "Net_Ip": {
              "type": "string",
              "description": "IP Red (criterio IP_NET)"
            },
            "Net_Mask": {
              "type": "string",
              "description": "Máscara de Red (criterio IP_NET)"
            },
            "PanOUsAD_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id OU (criterio OU)"
            },
            "Position": {
              "type": "integer",
              "format": "int32",
              "description": "Orden"
            },
            "ActivePCs": {
              "type": "boolean",
              "description": "Aplica a PCs"
            },
            "ActiveDevs": {
              "type": "boolean",
              "description": "Aplica a dispositivos (Excluido para criterios de búsqueda OU y DOMAIN)"
            }
          },
          "required": [
            "Type",
            "PanLocations_id",
            "Position",
            "ActivePCs",
            "ActiveDevs"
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
