// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: OSFamilies · 5 operaciones

import type { ToolDefinition } from "../types.js";

export const OSFamiliesTools: ToolDefinition[] = [
  {
    "name": "osfamilies_get_by_id",
    "description": "Obtiene una familia de sistemas operativos\n\nRecurso OSFamilies: Familias de sistemas operativos (Windows, Linux, macOS...).",
    "tag": "OSFamilies",
    "method": "get",
    "path": "/api/OSFamilies/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la familia de sistemas operativos"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Description",
              "Links",
              "Name",
              "PadContracts_id",
              "PadContractsName",
              "PadSuppliers_id",
              "PadSuppliersName",
              "Server",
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
    "name": "osfamilies_put_by_id",
    "description": "Modifica una familia de sistemas operativos\n\nRecurso OSFamilies: Familias de sistemas operativos (Windows, Linux, macOS...).",
    "tag": "OSFamilies",
    "method": "put",
    "path": "/api/OSFamilies/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la familia de sistemas operativos"
        },
        "body": {
          "$ref": "#/$defs/Models.OSFamilyUpdateDTO",
          "description": "Nuevos datos de la familia de sistemas operativos"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.OSFamilyUpdateDTO": {
          "type": "object",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre del cliente",
              "maxLength": 128,
              "minLength": 0
            },
            "Description": {
              "type": "string",
              "description": "Denominación comercial",
              "maxLength": 512,
              "minLength": 0
            },
            "Server": {
              "type": "boolean",
              "description": "Servidor"
            },
            "Type": {
              "type": "string",
              "description": "Tipo",
              "enum": [
                "Windows",
                "Unix_Linux",
                "MacOs",
                "Others",
                "BlackBerry_OS",
                "Android",
                "iOS",
                "Windows_Phone",
                "Chrome_OS"
              ]
            },
            "PadSuppliers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Proveedor"
            },
            "PadContracts_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Contrato"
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
    "name": "osfamilies_patch_by_id",
    "description": "Modifica un modelo de familia de sistema operativo\n\nRecurso OSFamilies: Familias de sistemas operativos (Windows, Linux, macOS...).",
    "tag": "OSFamilies",
    "method": "patch",
    "path": "/api/OSFamilies/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la familia de sistemas operativos"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el modelo de familia de sistema operativo"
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
    "name": "osfamilies_get",
    "description": "Obtiene todas las familias de sistemas operativos\n\nRecurso OSFamilies: Familias de sistemas operativos (Windows, Linux, macOS...).\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "OSFamilies",
    "method": "get",
    "path": "/api/OSFamilies",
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
        "Server": {
          "type": "boolean"
        },
        "Type": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Windows",
              "Unix_Linux",
              "MacOs",
              "Others",
              "BlackBerry_OS",
              "Android",
              "iOS",
              "Windows_Phone",
              "Chrome_OS"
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
        "PadContracts_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadContractsName": {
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
              "Description",
              "Links",
              "Name",
              "PadContracts_id",
              "PadContractsName",
              "PadSuppliers_id",
              "PadSuppliersName",
              "Server",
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
        "name": "Server",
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
        "name": "PadContracts_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadContractsName",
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
    "name": "osfamilies_post",
    "description": "Creación de una familia de sistemas operativos\n\nRecurso OSFamilies: Familias de sistemas operativos (Windows, Linux, macOS...).",
    "tag": "OSFamilies",
    "method": "post",
    "path": "/api/OSFamilies",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.OSFamilyDTO",
          "description": "Datos de la familia de sistemas operativos"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.OSFamilyDTO": {
          "type": "object",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre del cliente",
              "maxLength": 128,
              "minLength": 0
            },
            "Description": {
              "type": "string",
              "description": "Denominación comercial",
              "maxLength": 512,
              "minLength": 0
            },
            "Server": {
              "type": "boolean",
              "description": "Servidor"
            },
            "Type": {
              "type": "string",
              "description": "Tipo",
              "enum": [
                "Windows",
                "Unix_Linux",
                "MacOs",
                "Others",
                "BlackBerry_OS",
                "Android",
                "iOS",
                "Windows_Phone",
                "Chrome_OS"
              ]
            },
            "PadSuppliers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Proveedor"
            },
            "PadContracts_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Contrato"
            }
          },
          "required": [
            "Name",
            "Type"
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
