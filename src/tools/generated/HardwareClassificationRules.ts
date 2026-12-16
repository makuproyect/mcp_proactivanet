// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: HardwareClassificationRules · 4 operaciones

import type { ToolDefinition } from "../types.js";

export const HardwareClassificationRulesTools: ToolDefinition[] = [
  {
    "name": "hardware_classification_rules_get_by_id",
    "description": "Obtiene los datos de una regla de clasificación automática\n\nRecurso HardwareClassificationRules: Reglas de clasificación automática de hardware.",
    "tag": "HardwareClassificationRules",
    "method": "get",
    "path": "/api/HardwareClassificationRules/{entity_id}",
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
              "ComputerType",
              "Final_Ip",
              "Initial_Ip",
              "Links",
              "Net_Ip",
              "Net_Mask",
              "PanClasifications_id",
              "PanComputerModels_id",
              "PanDeviceModels_id",
              "PanDeviceTypes_id",
              "PanLocations_id",
              "PanOsFamily_id",
              "PanSoftCategories_id",
              "Pattern",
              "PatternMode",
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
    "name": "hardware_classification_rules_delete_by_id",
    "description": "Elimina una regla de clasificación automática\n\nRecurso HardwareClassificationRules: Reglas de clasificación automática de hardware.",
    "tag": "HardwareClassificationRules",
    "method": "delete",
    "path": "/api/HardwareClassificationRules/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la regla de clasificación automática"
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
    "name": "hardware_classification_rules_get",
    "description": "Obtiene los datos de todas las reglas de clasificación automática\n\nRecurso HardwareClassificationRules: Reglas de clasificación automática de hardware.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "HardwareClassificationRules",
    "method": "get",
    "path": "/api/HardwareClassificationRules",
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
              "LOCATION",
              "OS_FAMILY",
              "PC_MODEL",
              "SOFT_CATEGORIES",
              "PC_TYPE",
              "DEVICE_TYPE",
              "DEVICE_MODEL"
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
        "PanClasifications_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
        "PanLocations_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanOsFamily_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanComputerModels_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanSoftCategories_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanDeviceModels_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "ComputerType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "CLIENT",
              "SERVER"
            ]
          },
          "uniqueItems": true
        },
        "PanDeviceTypes_id": {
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
              "ComputerType",
              "Final_Ip",
              "Initial_Ip",
              "Links",
              "Net_Ip",
              "Net_Mask",
              "PanClasifications_id",
              "PanComputerModels_id",
              "PanDeviceModels_id",
              "PanDeviceTypes_id",
              "PanLocations_id",
              "PanOsFamily_id",
              "PanSoftCategories_id",
              "Pattern",
              "PatternMode",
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
        "name": "PanClasifications_id",
        "in": "query",
        "required": false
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
        "name": "PanLocations_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanOsFamily_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanComputerModels_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanSoftCategories_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanDeviceModels_id",
        "in": "query",
        "required": false
      },
      {
        "name": "ComputerType",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "PanDeviceTypes_id",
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
    "name": "hardware_classification_rules_post",
    "description": "Creación de una regla de clasificación automática\n\nRecurso HardwareClassificationRules: Reglas de clasificación automática de hardware.",
    "tag": "HardwareClassificationRules",
    "method": "post",
    "path": "/api/HardwareClassificationRules",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.HardwareClassificationRuleDTO",
          "description": "Datos de la regla de clasificación automática"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.HardwareClassificationRuleDTO": {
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
                "LOCATION",
                "OS_FAMILY",
                "PC_MODEL",
                "SOFT_CATEGORIES",
                "PC_TYPE",
                "DEVICE_TYPE",
                "DEVICE_MODEL"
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
            "PanClasifications_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de la clasificación"
            },
            "Pattern": {
              "type": "string",
              "description": "Patrón (criterios IP, DOMAIN, EXTRA, NAME)",
              "maxLength": 128,
              "minLength": 0
            },
            "Initial_Ip": {
              "type": "string",
              "description": "IP incial (criterio IP_RANGE)",
              "maxLength": 128,
              "minLength": 0
            },
            "Final_Ip": {
              "type": "string",
              "description": "IP Final (criterio IP_RANGE)",
              "maxLength": 128,
              "minLength": 0
            },
            "Net_Ip": {
              "type": "string",
              "description": "IP Red (criterio IP_NET)",
              "maxLength": 128,
              "minLength": 0
            },
            "Net_Mask": {
              "type": "string",
              "description": "Máscara de Red (criterio IP_NET)",
              "maxLength": 128,
              "minLength": 0
            },
            "PanLocations_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de la localización"
            },
            "PanOsFamily_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de la familia de sistemas operativos"
            },
            "PanComputerModels_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del modelo de pc"
            },
            "PanSoftCategories_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de la clasificación de software"
            },
            "PanDeviceModels_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del modelo de dispositivo"
            },
            "ComputerType": {
              "type": "string",
              "description": "Tipo de equipo",
              "enum": [
                "CLIENT",
                "SERVER"
              ]
            },
            "PanDeviceTypes_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del tipo de dispositivo"
            },
            "ActivePCs": {
              "type": "boolean",
              "description": "Aplica a PCs"
            },
            "ActiveDevs": {
              "type": "boolean",
              "description": "Aplica a dispositivos"
            }
          },
          "required": [
            "Type",
            "PanClasifications_id"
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
