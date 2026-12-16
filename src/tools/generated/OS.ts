// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: OS · 5 operaciones

import type { ToolDefinition } from "../types.js";

export const OSTools: ToolDefinition[] = [
  {
    "name": "os_get_by_id",
    "description": "Obtiene un sistema operativo\n\nRecurso OS: Sistemas operativos del inventario (versión y edición).",
    "tag": "OS",
    "method": "get",
    "path": "/api/OS/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del sistema operativo"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Automatico",
              "Build",
              "BuildR2",
              "Code",
              "CSID",
              "Description",
              "DisplayVersion",
              "Family",
              "Family_id",
              "FamilyType",
              "Links",
              "MajorVersion",
              "MinorVersion",
              "Name",
              "Platform",
              "ProductInfo",
              "ProductSuite",
              "ProductType",
              "Release",
              "X64"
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
    "name": "os_put_by_id",
    "description": "Modifica un OS\n\nRecurso OS: Sistemas operativos del inventario (versión y edición).",
    "tag": "OS",
    "method": "put",
    "path": "/api/OS/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del OS"
        },
        "body": {
          "$ref": "#/$defs/Models.OSDTO",
          "description": "Nuevos datos del OS"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.OSDTO": {
          "type": "object",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre del sistema operativo",
              "maxLength": 128,
              "minLength": 0
            },
            "Family_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de la familia del sistema operativo"
            },
            "Description": {
              "type": "string",
              "description": "Descripción",
              "maxLength": 512,
              "minLength": 0
            },
            "X64": {
              "type": "boolean",
              "description": "64 bits"
            },
            "MajorVersion": {
              "type": "integer",
              "format": "int32",
              "description": "Major Version"
            },
            "MinorVersion": {
              "type": "integer",
              "format": "int32",
              "description": "Minor Version"
            },
            "Build": {
              "type": "integer",
              "format": "int32",
              "description": "Build"
            },
            "Release": {
              "type": "integer",
              "format": "int32",
              "description": "Release"
            },
            "BuildR2": {
              "type": "integer",
              "format": "int32",
              "description": "Build R2"
            }
          },
          "required": [
            "Name",
            "Family_id",
            "X64"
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
    "name": "os_patch_by_id",
    "description": "Modifica un OS\n\nRecurso OS: Sistemas operativos del inventario (versión y edición).",
    "tag": "OS",
    "method": "patch",
    "path": "/api/OS/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del OS"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el OS"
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
    "name": "os_get",
    "description": "Obtiene todos los sistemas operativos\n\nRecurso OS: Sistemas operativos del inventario (versión y edición).\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "OS",
    "method": "get",
    "path": "/api/OS",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Code": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Name": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Family_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Family": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FamilyType": {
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
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "X64": {
          "type": "boolean"
        },
        "Automatico": {
          "type": "boolean"
        },
        "Platform": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "W9x",
              "NT",
              "MacOs",
              "BlackBerry_OS",
              "Android"
            ]
          },
          "uniqueItems": true
        },
        "MajorVersion": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "MinorVersion": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "Build": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "Release": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "CSID": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ProductSuite": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "ProductType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Workstation",
              "DomainController",
              "Server"
            ]
          },
          "uniqueItems": true
        },
        "ProductInfo": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "BuildR2": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "DisplayVersion": {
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
              "Automatico",
              "Build",
              "BuildR2",
              "Code",
              "CSID",
              "Description",
              "DisplayVersion",
              "Family",
              "Family_id",
              "FamilyType",
              "Links",
              "MajorVersion",
              "MinorVersion",
              "Name",
              "Platform",
              "ProductInfo",
              "ProductSuite",
              "ProductType",
              "Release",
              "X64"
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
        "name": "Name",
        "in": "query",
        "required": false
      },
      {
        "name": "Family_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Family",
        "in": "query",
        "required": false
      },
      {
        "name": "FamilyType",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "X64",
        "in": "query",
        "required": false
      },
      {
        "name": "Automatico",
        "in": "query",
        "required": false
      },
      {
        "name": "Platform",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "MajorVersion",
        "in": "query",
        "required": false
      },
      {
        "name": "MinorVersion",
        "in": "query",
        "required": false
      },
      {
        "name": "Build",
        "in": "query",
        "required": false
      },
      {
        "name": "Release",
        "in": "query",
        "required": false
      },
      {
        "name": "CSID",
        "in": "query",
        "required": false
      },
      {
        "name": "ProductSuite",
        "in": "query",
        "required": false
      },
      {
        "name": "ProductType",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "ProductInfo",
        "in": "query",
        "required": false
      },
      {
        "name": "BuildR2",
        "in": "query",
        "required": false
      },
      {
        "name": "DisplayVersion",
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
    "name": "os_post",
    "description": "Creación de un OS\n\nRecurso OS: Sistemas operativos del inventario (versión y edición).",
    "tag": "OS",
    "method": "post",
    "path": "/api/OS",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.OSDTO",
          "description": "Datos del OS"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.OSDTO": {
          "type": "object",
          "properties": {
            "Name": {
              "type": "string",
              "description": "Nombre del sistema operativo",
              "maxLength": 128,
              "minLength": 0
            },
            "Family_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de la familia del sistema operativo"
            },
            "Description": {
              "type": "string",
              "description": "Descripción",
              "maxLength": 512,
              "minLength": 0
            },
            "X64": {
              "type": "boolean",
              "description": "64 bits"
            },
            "MajorVersion": {
              "type": "integer",
              "format": "int32",
              "description": "Major Version"
            },
            "MinorVersion": {
              "type": "integer",
              "format": "int32",
              "description": "Minor Version"
            },
            "Build": {
              "type": "integer",
              "format": "int32",
              "description": "Build"
            },
            "Release": {
              "type": "integer",
              "format": "int32",
              "description": "Release"
            },
            "BuildR2": {
              "type": "integer",
              "format": "int32",
              "description": "Build R2"
            }
          },
          "required": [
            "Name",
            "Family_id",
            "X64"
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
