// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Technicians · 8 operaciones

import type { ToolDefinition } from "../types.js";

export const TechniciansTools: ToolDefinition[] = [
  {
    "name": "technicians_get_groups_by_id",
    "description": "Obtiene los grupos a los que pertenece el técnico\n\nRecurso Technicians: Técnicos (usuarios del Service Desk que atienden tickets) y sus grupos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Technicians",
    "method": "get",
    "path": "/api/Technicians/{entity_id}/groups",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del técnico"
        },
        "Name": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Email": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "External": {
          "type": "boolean"
        },
        "Inactive": {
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
              "Description",
              "Email",
              "External",
              "Inactive",
              "Links",
              "Name"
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
        "name": "Email",
        "in": "query",
        "required": false
      },
      {
        "name": "External",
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
    "name": "technicians_post_groups_by_id",
    "description": "Asigna un grupo a un técnico\n\nRecurso Technicians: Técnicos (usuarios del Service Desk que atienden tickets) y sus grupos.",
    "tag": "Technicians",
    "method": "post",
    "path": "/api/Technicians/{entity_id}/groups",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del técnico"
        },
        "body": {
          "$ref": "#/$defs/Models.TechnicianGroupDTO",
          "description": "Id del grupo a asignar"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.TechnicianGroupDTO": {
          "type": "object",
          "properties": {
            "PawSvcAuthGroups_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del grupo"
            }
          },
          "required": [
            "PawSvcAuthGroups_id"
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
    "name": "technicians_delete_groups_by_id_by_child_id",
    "description": "Elimina un grupo de un técnico\n\nRecurso Technicians: Técnicos (usuarios del Service Desk que atienden tickets) y sus grupos.",
    "tag": "Technicians",
    "method": "delete",
    "path": "/api/Technicians/{entity_id}/groups/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del técnico"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del grupo a eliminar"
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
    "name": "technicians_get_by_id",
    "description": "Obtiene un técnico\n\nRecurso Technicians: Técnicos (usuarios del Service Desk que atienden tickets) y sus grupos.",
    "tag": "Technicians",
    "method": "get",
    "path": "/api/Technicians/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del técnico"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Description",
              "DisplayName",
              "Email",
              "External",
              "FirstName",
              "Inactive",
              "LastName",
              "Links",
              "Telephone",
              "Username"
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
    "name": "technicians_put_by_id",
    "description": "Modifica un técnico\n\nRecurso Technicians: Técnicos (usuarios del Service Desk que atienden tickets) y sus grupos.",
    "tag": "Technicians",
    "method": "put",
    "path": "/api/Technicians/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del técnico a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.TechnicianUpdateDTO",
          "description": "Nuevos datos del técnico"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.TechnicianUpdateDTO": {
          "type": "object",
          "properties": {
            "Username": {
              "type": "string",
              "description": "Nombre de usuario",
              "maxLength": 256,
              "minLength": 0
            },
            "FirstName": {
              "type": "string",
              "description": "Nombre",
              "maxLength": 256,
              "minLength": 0
            },
            "LastName": {
              "type": "string",
              "description": "Apellido",
              "maxLength": 256,
              "minLength": 0
            },
            "DisplayName": {
              "type": "string",
              "description": "Nombre completo",
              "maxLength": 256,
              "minLength": 0
            },
            "Description": {
              "type": "string",
              "description": "Descripción"
            },
            "Email": {
              "type": "string",
              "description": "Email",
              "maxLength": 256,
              "minLength": 0,
              "pattern": "^\\S+@\\S+$"
            },
            "Telephone": {
              "type": "string",
              "description": "Teléfono",
              "maxLength": 256,
              "minLength": 0
            },
            "External": {
              "type": "boolean",
              "description": "Externo"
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
        "name": "body",
        "in": "body",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "technicians_patch_by_id",
    "description": "Modifica un técnico\n\nRecurso Technicians: Técnicos (usuarios del Service Desk que atienden tickets) y sus grupos.",
    "tag": "Technicians",
    "method": "patch",
    "path": "/api/Technicians/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del técnico a modificar"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el técnico"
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
    "name": "technicians_get",
    "description": "Obtiene todos los técnicos\n\nRecurso Technicians: Técnicos (usuarios del Service Desk que atienden tickets) y sus grupos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Technicians",
    "method": "get",
    "path": "/api/Technicians",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Username": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FirstName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "LastName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "DisplayName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Email": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Telephone": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "External": {
          "type": "boolean"
        },
        "Inactive": {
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
              "Description",
              "DisplayName",
              "Email",
              "External",
              "FirstName",
              "Inactive",
              "LastName",
              "Links",
              "Telephone",
              "Username"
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
        "name": "Username",
        "in": "query",
        "required": false
      },
      {
        "name": "FirstName",
        "in": "query",
        "required": false
      },
      {
        "name": "LastName",
        "in": "query",
        "required": false
      },
      {
        "name": "DisplayName",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "Email",
        "in": "query",
        "required": false
      },
      {
        "name": "Telephone",
        "in": "query",
        "required": false
      },
      {
        "name": "External",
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
    "name": "technicians_post",
    "description": "Creación de un técnico\n\nRecurso Technicians: Técnicos (usuarios del Service Desk que atienden tickets) y sus grupos.",
    "tag": "Technicians",
    "method": "post",
    "path": "/api/Technicians",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.TechnicianDTO",
          "description": "Datos del técnico"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.TechnicianDTO": {
          "type": "object",
          "properties": {
            "Username": {
              "type": "string",
              "description": "Nombre de usuario",
              "maxLength": 256,
              "minLength": 0
            },
            "FirstName": {
              "type": "string",
              "description": "Nombre",
              "maxLength": 256,
              "minLength": 0
            },
            "LastName": {
              "type": "string",
              "description": "Apellido",
              "maxLength": 256,
              "minLength": 0
            },
            "DisplayName": {
              "type": "string",
              "description": "Nombre completo",
              "maxLength": 256,
              "minLength": 0
            },
            "Description": {
              "type": "string",
              "description": "Descripción"
            },
            "Email": {
              "type": "string",
              "description": "Email",
              "maxLength": 256,
              "minLength": 0,
              "pattern": "^\\S+@\\S+$"
            },
            "Telephone": {
              "type": "string",
              "description": "Teléfono",
              "maxLength": 256,
              "minLength": 0
            },
            "External": {
              "type": "boolean",
              "description": "Externo"
            },
            "Inactive": {
              "type": "boolean",
              "description": "Inactivo"
            }
          },
          "required": [
            "Username",
            "FirstName",
            "LastName"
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
