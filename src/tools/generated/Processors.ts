// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Processors · 5 operaciones

import type { ToolDefinition } from "../types.js";

export const ProcessorsTools: ToolDefinition[] = [
  {
    "name": "processors_get_by_id",
    "description": "Obtiene un procesador",
    "tag": "Processors",
    "method": "get",
    "path": "/api/Processors/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del procesador"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "BrandId",
              "BrandString",
              "Description",
              "ExtFamily",
              "ExtModel",
              "Family",
              "FromAgent",
              "Links",
              "Model",
              "Name",
              "PanProcessorsFamily_id",
              "PanProcessorsFamilyName",
              "SteppingID",
              "Vendor"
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
    "name": "processors_put_by_id",
    "description": "Modifica un procesador",
    "tag": "Processors",
    "method": "put",
    "path": "/api/Processors/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del procesador"
        },
        "body": {
          "$ref": "#/$defs/Models.ProcessorUpdateDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ProcessorUpdateDTO": {
          "type": "object",
          "properties": {
            "PanProcessorsFamily_id": {
              "type": "string",
              "format": "uuid",
              "description": "Familia del procesador"
            },
            "Name": {
              "type": "string",
              "description": "Nombre del procesador"
            },
            "Description": {
              "type": "string",
              "description": "Descripción del procesador"
            },
            "Model": {
              "type": "integer",
              "format": "int32",
              "description": "Modelo del procesador"
            },
            "Family": {
              "type": "integer",
              "format": "int32",
              "description": "Familia del procesador"
            },
            "SteppingID": {
              "type": "integer",
              "format": "int32",
              "description": "SteppingID del procesador"
            },
            "ExtendedModel": {
              "type": "integer",
              "format": "int32",
              "description": "Modelo extendido del procesador"
            },
            "ExtendedFamily": {
              "type": "integer",
              "format": "int32",
              "description": "Familia extendida del procesador"
            },
            "BrandId": {
              "type": "integer",
              "format": "int32",
              "description": "Brand ID del procesador"
            },
            "BrandString": {
              "type": "string",
              "description": "Descripción de la marca del procesador"
            },
            "Vendor": {
              "type": "string",
              "description": "Fabricante"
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
    "name": "processors_patch_by_id",
    "description": "Modifica un procesador",
    "tag": "Processors",
    "method": "patch",
    "path": "/api/Processors/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del procesador"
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
    "name": "processors_get",
    "description": "Obtiene todos los procesadores\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Processors",
    "method": "get",
    "path": "/api/Processors",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string"
        },
        "PanProcessorsFamily_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanProcessorsFamilyName": {
          "type": "string"
        },
        "FromAgent": {
          "type": "boolean"
        },
        "Description": {
          "type": "string"
        },
        "Vendor": {
          "type": "string"
        },
        "Family": {
          "type": "integer",
          "format": "int32"
        },
        "Model": {
          "type": "integer",
          "format": "int32"
        },
        "SteppingID": {
          "type": "integer",
          "format": "int32"
        },
        "ExtFamily": {
          "type": "integer",
          "format": "int32"
        },
        "ExtModel": {
          "type": "integer",
          "format": "int32"
        },
        "BrandId": {
          "type": "integer",
          "format": "int32"
        },
        "BrandString": {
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
              "BrandId",
              "BrandString",
              "Description",
              "ExtFamily",
              "ExtModel",
              "Family",
              "FromAgent",
              "Links",
              "Model",
              "Name",
              "PanProcessorsFamily_id",
              "PanProcessorsFamilyName",
              "SteppingID",
              "Vendor"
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
        "name": "PanProcessorsFamily_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanProcessorsFamilyName",
        "in": "query",
        "required": false
      },
      {
        "name": "FromAgent",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "Vendor",
        "in": "query",
        "required": false
      },
      {
        "name": "Family",
        "in": "query",
        "required": false
      },
      {
        "name": "Model",
        "in": "query",
        "required": false
      },
      {
        "name": "SteppingID",
        "in": "query",
        "required": false
      },
      {
        "name": "ExtFamily",
        "in": "query",
        "required": false
      },
      {
        "name": "ExtModel",
        "in": "query",
        "required": false
      },
      {
        "name": "BrandId",
        "in": "query",
        "required": false
      },
      {
        "name": "BrandString",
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
    "name": "processors_post",
    "description": "Creación de un procesador",
    "tag": "Processors",
    "method": "post",
    "path": "/api/Processors",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.ProcessorDTO"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.ProcessorDTO": {
          "type": "object",
          "properties": {
            "PanProcessorsFamily_id": {
              "type": "string",
              "format": "uuid",
              "description": "Familia del procesador"
            },
            "Name": {
              "type": "string",
              "description": "Nombre del procesador"
            },
            "Description": {
              "type": "string",
              "description": "Descripción del procesador"
            },
            "Model": {
              "type": "integer",
              "format": "int32",
              "description": "Modelo del procesador"
            },
            "Family": {
              "type": "integer",
              "format": "int32",
              "description": "Familia del procesador"
            },
            "SteppingID": {
              "type": "integer",
              "format": "int32",
              "description": "SteppingID del procesador"
            },
            "ExtendedModel": {
              "type": "integer",
              "format": "int32",
              "description": "Modelo extendido del procesador"
            },
            "ExtendedFamily": {
              "type": "integer",
              "format": "int32",
              "description": "Familia extendida del procesador"
            },
            "BrandId": {
              "type": "integer",
              "format": "int32",
              "description": "Brand ID del procesador"
            },
            "BrandString": {
              "type": "string",
              "description": "Descripción de la marca del procesador"
            },
            "Vendor": {
              "type": "string",
              "description": "Fabricante"
            }
          },
          "required": [
            "PanProcessorsFamily_id",
            "Name"
          ]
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
