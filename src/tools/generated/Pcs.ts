// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Pcs · 63 operaciones

import type { ToolDefinition } from "../types.js";

export const PcsTools: ToolDefinition[] = [
  {
    "name": "pcs_delete_related_users_by_id_by_child_id",
    "description": "Elimina un usuario relacionado de un pc",
    "tag": "Pcs",
    "method": "delete",
    "path": "/api/Pcs/{entity_id}/relatedUsers/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del usuario relacionado a eliminar del pc"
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
    "name": "pcs_get_related_users_by_id",
    "description": "Obtiene los usuarios relacionados de un pc\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/relatedUsers",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "Name": {
          "type": "string"
        },
        "SurName": {
          "type": "string"
        },
        "Username": {
          "type": "string"
        },
        "PanDomains_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadCustomers_id": {
          "type": "string",
          "format": "uuid"
        },
        "DNI": {
          "type": "string"
        },
        "Email": {
          "type": "string"
        },
        "Telephone": {
          "type": "string"
        },
        "CorpMobile": {
          "type": "string"
        },
        "PersMobile": {
          "type": "string"
        },
        "CorpTelegramAccount": {
          "type": "string"
        },
        "PersTelegramAccount": {
          "type": "string"
        },
        "Inactive": {
          "type": "boolean"
        },
        "PortalAccessDenial": {
          "type": "boolean"
        },
        "PreferredLanguage": {
          "type": "string"
        },
        "ManualLocation": {
          "type": "boolean"
        },
        "PanLocations_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanOUsAD_id": {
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
              "CorpMobile",
              "CorpTelegramAccount",
              "DNI",
              "Email",
              "Inactive",
              "Links",
              "ManualLocation",
              "Name",
              "PadCustomers_id",
              "PanDomains_id",
              "PanLocations_id",
              "PanOUsAD_id",
              "PersMobile",
              "PersTelegramAccount",
              "PortalAccessDenial",
              "PreferredLanguage",
              "SurName",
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
        "name": "Name",
        "in": "query",
        "required": false
      },
      {
        "name": "SurName",
        "in": "query",
        "required": false
      },
      {
        "name": "Username",
        "in": "query",
        "required": false
      },
      {
        "name": "PanDomains_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadCustomers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "DNI",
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
        "name": "CorpMobile",
        "in": "query",
        "required": false
      },
      {
        "name": "PersMobile",
        "in": "query",
        "required": false
      },
      {
        "name": "CorpTelegramAccount",
        "in": "query",
        "required": false
      },
      {
        "name": "PersTelegramAccount",
        "in": "query",
        "required": false
      },
      {
        "name": "Inactive",
        "in": "query",
        "required": false
      },
      {
        "name": "PortalAccessDenial",
        "in": "query",
        "required": false
      },
      {
        "name": "PreferredLanguage",
        "in": "query",
        "required": false
      },
      {
        "name": "ManualLocation",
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
    "name": "pcs_post_related_users_by_id",
    "description": "Añade un usuario relacionado a un pc",
    "tag": "Pcs",
    "method": "post",
    "path": "/api/Pcs/{entity_id}/relatedUsers",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "body": {
          "type": "string",
          "format": "uuid"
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
    "name": "pcs_get_network_adapters_by_id",
    "description": "Obtiene los adaptadores de red de un PC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/networkAdapters",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "Name": {
          "type": "string"
        },
        "NetworkCard": {
          "type": "string"
        },
        "MAC": {
          "type": "string"
        },
        "Type": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Ethernet",
              "TokenRing",
              "FDDI",
              "PPP",
              "LoopBack",
              "Slip",
              "WIFI"
            ]
          },
          "uniqueItems": true
        },
        "DHCP": {
          "type": "boolean"
        },
        "DHCPServer": {
          "type": "string"
        },
        "WINS": {
          "type": "boolean"
        },
        "PrimaryWins": {
          "type": "string"
        },
        "SecondaryWins": {
          "type": "string"
        },
        "WakeOnLAN": {
          "type": "boolean"
        },
        "Speed": {
          "type": "integer",
          "format": "int32"
        },
        "IPAssignmentDate": {
          "type": "string",
          "format": "date-time"
        },
        "IPExpirationDate": {
          "type": "string",
          "format": "date-time"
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
              "DHCP",
              "DHCPServer",
              "IPAssignmentDate",
              "IPExpirationDate",
              "Links",
              "MAC",
              "Name",
              "NetworkCard",
              "PrimaryWins",
              "SecondaryWins",
              "Speed",
              "Type",
              "WakeOnLAN",
              "WINS"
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
        "name": "NetworkCard",
        "in": "query",
        "required": false
      },
      {
        "name": "MAC",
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
        "name": "DHCP",
        "in": "query",
        "required": false
      },
      {
        "name": "DHCPServer",
        "in": "query",
        "required": false
      },
      {
        "name": "WINS",
        "in": "query",
        "required": false
      },
      {
        "name": "PrimaryWins",
        "in": "query",
        "required": false
      },
      {
        "name": "SecondaryWins",
        "in": "query",
        "required": false
      },
      {
        "name": "WakeOnLAN",
        "in": "query",
        "required": false
      },
      {
        "name": "Speed",
        "in": "query",
        "required": false
      },
      {
        "name": "IPAssignmentDate",
        "in": "query",
        "required": false
      },
      {
        "name": "IPExpirationDate",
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
    "name": "pcs_post_network_adapters_by_id",
    "description": "Añade un adaptador de red a un PC",
    "tag": "Pcs",
    "method": "post",
    "path": "/api/Pcs/{entity_id}/networkAdapters",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "body": {
          "$ref": "#/$defs/Models.NetworkAdapterDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.NetworkAdapterDTO": {
          "type": "object",
          "properties": {
            "NetworkCard": {
              "type": "string",
              "description": "Tarjeta de red"
            },
            "MAC": {
              "type": "string",
              "description": "MAC"
            },
            "Type": {
              "type": "string",
              "description": "Tipo",
              "enum": [
                "Ethernet",
                "TokenRing",
                "FDDI",
                "PPP",
                "LoopBack",
                "Slip",
                "WIFI"
              ]
            },
            "DHCP": {
              "type": "boolean",
              "description": "DHCP Activo"
            },
            "DHCPServer": {
              "type": "string",
              "description": "Servidor DHCP"
            },
            "WINS": {
              "type": "boolean",
              "description": "WINS Activo"
            },
            "PrimaryWins": {
              "type": "string",
              "description": "WINS primario"
            },
            "SecondaryWins": {
              "type": "string",
              "description": "WINS secundario"
            }
          },
          "required": [
            "NetworkCard",
            "MAC"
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
    "name": "pcs_get_network_adapters_by_id_by_child_id",
    "description": "Obtiene un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "DHCP",
              "DHCPServer",
              "IPAssignmentDate",
              "IPExpirationDate",
              "Links",
              "MAC",
              "Name",
              "NetworkCard",
              "PrimaryWins",
              "SecondaryWins",
              "Speed",
              "Type",
              "WakeOnLAN",
              "WINS"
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
    "name": "pcs_put_network_adapters_by_id_by_child_id",
    "description": "Modifica el valor de un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "put",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.NetworkAdapterDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.NetworkAdapterDTO": {
          "type": "object",
          "properties": {
            "NetworkCard": {
              "type": "string",
              "description": "Tarjeta de red"
            },
            "MAC": {
              "type": "string",
              "description": "MAC"
            },
            "Type": {
              "type": "string",
              "description": "Tipo",
              "enum": [
                "Ethernet",
                "TokenRing",
                "FDDI",
                "PPP",
                "LoopBack",
                "Slip",
                "WIFI"
              ]
            },
            "DHCP": {
              "type": "boolean",
              "description": "DHCP Activo"
            },
            "DHCPServer": {
              "type": "string",
              "description": "Servidor DHCP"
            },
            "WINS": {
              "type": "boolean",
              "description": "WINS Activo"
            },
            "PrimaryWins": {
              "type": "string",
              "description": "WINS primario"
            },
            "SecondaryWins": {
              "type": "string",
              "description": "WINS secundario"
            }
          },
          "required": [
            "NetworkCard",
            "MAC"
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
    "name": "pcs_patch_network_adapters_by_id_by_child_id",
    "description": "Modifica el valor de un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "patch",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red a modificar"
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
    "name": "pcs_delete_network_adapters_by_id_by_child_id",
    "description": "Elimina un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "delete",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red a eliminar del PC"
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
    "name": "pcs_get_copyfiles_by_id",
    "description": "Obtiene los comandos de copia desde repositorio pendientes del agente Win32\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/copyfiles",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "Package_id": {
          "type": "string",
          "format": "uuid"
        },
        "ForceReinstall": {
          "type": "boolean"
        },
        "PanComputers_id": {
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
              "ForceReinstall",
              "Links",
              "Package_id",
              "PanComputers_id"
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
        "name": "Package_id",
        "in": "query",
        "required": false
      },
      {
        "name": "ForceReinstall",
        "in": "query",
        "required": false
      },
      {
        "name": "PanComputers_id",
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
    "name": "pcs_post_copyfiles_by_id",
    "description": "Crea un comando del Agente win32 de copia de ficheros de repositorio",
    "tag": "Pcs",
    "method": "post",
    "path": "/api/Pcs/{entity_id}/copyfiles",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "body": {
          "$ref": "#/$defs/Models.PackageCommandPcDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.PackageCommandPcDTO": {
          "type": "object",
          "properties": {
            "PanSDPackages_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id unidad de lanzamiento"
            },
            "ForceReinstall": {
              "type": "boolean",
              "description": "Forzar reinstalación / Sobrescribir"
            },
            "Username": {
              "type": "string",
              "description": "Usuario"
            },
            "Password": {
              "type": "string",
              "description": "Contraseña"
            }
          },
          "required": [
            "ForceReinstall"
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
    "name": "pcs_distribution",
    "description": "Crea un comando del Agente win32 de distribucion de software",
    "tag": "Pcs",
    "method": "post",
    "path": "/api/Pcs/{entity_id}/distribution",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "body": {
          "$ref": "#/$defs/Models.PackageCommandPcDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.PackageCommandPcDTO": {
          "type": "object",
          "properties": {
            "PanSDPackages_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id unidad de lanzamiento"
            },
            "ForceReinstall": {
              "type": "boolean",
              "description": "Forzar reinstalación / Sobrescribir"
            },
            "Username": {
              "type": "string",
              "description": "Usuario"
            },
            "Password": {
              "type": "string",
              "description": "Contraseña"
            }
          },
          "required": [
            "ForceReinstall"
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
    "name": "pcs_get_attachments_by_id",
    "description": "Obtiene los anexos de un PC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/attachments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "PanElements_id": {
          "type": "string",
          "format": "uuid"
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "Description": {
          "type": "string"
        },
        "CreationDate": {
          "type": "string",
          "format": "date-time"
        },
        "Path": {
          "type": "string"
        },
        "FileName": {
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
              "CreationDate",
              "Description",
              "FileName",
              "Links",
              "PanElements_id",
              "Path",
              "PawSvcAuthUsers_id"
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
        "name": "PanElements_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthUsers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "CreationDate",
        "in": "query",
        "required": false
      },
      {
        "name": "Path",
        "in": "query",
        "required": false
      },
      {
        "name": "FileName",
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
    "name": "pcs_post_attachments_by_id",
    "description": "Crea un anexo para un PC",
    "tag": "Pcs",
    "method": "post",
    "path": "/api/Pcs/{entity_id}/attachments",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "FileData": {
          "type": "string",
          "description": "Upload file (contenido en base64)",
          "contentEncoding": "base64"
        },
        "FormData": {
          "$ref": "#/$defs/Models.InventoryEntityAttachmentDTO"
        }
      },
      "required": [
        "entity_id",
        "FileData",
        "FormData"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.InventoryEntityAttachmentDTO": {
          "type": "object",
          "properties": {
            "PawSvcAuthUsers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id técnico"
            },
            "Description": {
              "type": "string",
              "description": "Descripción"
            }
          },
          "required": [
            "PawSvcAuthUsers_id"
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
        "name": "FileData",
        "in": "formData",
        "required": true
      },
      {
        "name": "FormData",
        "in": "formData",
        "required": true
      }
    ],
    "contentType": "multipart/form-data"
  },
  {
    "name": "pcs_get_attachments_by_id_by_child_id",
    "description": "Obtiene el anexo de un PC",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/attachments/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del anexo"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "CreationDate",
              "Description",
              "FileName",
              "Links",
              "PanElements_id",
              "Path",
              "PawSvcAuthUsers_id"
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
    "name": "pcs_delete_attachments_by_id_by_child_id",
    "description": "Borra un anexo de un PC",
    "tag": "Pcs",
    "method": "delete",
    "path": "/api/Pcs/{entity_id}/attachments/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del anexo"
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
    "name": "pcs_get_suppliers_elements_by_id",
    "description": "Obtiene otros proveedores y contratos de un pc\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/suppliersElements",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "PadSuppliers_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadContracts_id": {
          "type": "string",
          "format": "uuid"
        },
        "ItemType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "PC",
              "Device",
              "Mobile",
              "Software",
              "OSFamily",
              "CI"
            ]
          },
          "uniqueItems": true
        },
        "PanElements_id": {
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
              "ItemType",
              "Links",
              "PadContracts_id",
              "PadSuppliers_id",
              "PanElements_id"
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
        "name": "PadSuppliers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PadContracts_id",
        "in": "query",
        "required": false
      },
      {
        "name": "ItemType",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "PanElements_id",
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
    "name": "pcs_post_suppliers_elements_by_id",
    "description": "Añade un proveedor o contrato a un pc",
    "tag": "Pcs",
    "method": "post",
    "path": "/api/Pcs/{entity_id}/suppliersElements",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "body": {
          "$ref": "#/$defs/Models.RelatedSupplierElementDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.RelatedSupplierElementDTO": {
          "type": "object",
          "properties": {
            "PadSuppliers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del proveedor"
            },
            "PadContracts_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del contrato"
            }
          },
          "required": [
            "PadSuppliers_id"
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
    "name": "pcs_delete_suppliers_elements_by_id",
    "description": "Elimina un proveedor o contrato de un pc",
    "tag": "Pcs",
    "method": "delete",
    "path": "/api/Pcs/{entity_id}/suppliersElements",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "body": {
          "$ref": "#/$defs/Models.RelatedSupplierElementDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.RelatedSupplierElementDTO": {
          "type": "object",
          "properties": {
            "PadSuppliers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del proveedor"
            },
            "PadContracts_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del contrato"
            }
          },
          "required": [
            "PadSuppliers_id"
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
    "name": "pcs_distributions",
    "description": "Obtiene los comandos de distribucion de software pendientes del agente Win32\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/distributions",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "Package_id": {
          "type": "string",
          "format": "uuid"
        },
        "ForceReinstall": {
          "type": "boolean"
        },
        "PanComputers_id": {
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
              "ForceReinstall",
              "Links",
              "Package_id",
              "PanComputers_id"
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
        "name": "Package_id",
        "in": "query",
        "required": false
      },
      {
        "name": "ForceReinstall",
        "in": "query",
        "required": false
      },
      {
        "name": "PanComputers_id",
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
    "name": "pcs_commands",
    "description": "Obtiene todos los comandos pendientes del agente Win32\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/commands",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "PanComputers_id": {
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
              "PanComputers_id"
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
        "name": "PanComputers_id",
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
    "name": "pcs_logins",
    "description": "Obtiene todos los logins de un pc\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/logins",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "LoginDate": {
          "type": "string",
          "format": "date-time"
        },
        "PanUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "Name": {
          "type": "string"
        },
        "SurName": {
          "type": "string"
        },
        "Username": {
          "type": "string"
        },
        "DomainName": {
          "type": "string"
        },
        "PanComputers_id": {
          "type": "string",
          "format": "uuid"
        },
        "Hostname": {
          "type": "string"
        },
        "ListIPs": {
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
              "DomainName",
              "Hostname",
              "Links",
              "ListIPs",
              "LoginDate",
              "Name",
              "PanComputers_id",
              "PanUsers_id",
              "SurName",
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
        "name": "LoginDate",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Name",
        "in": "query",
        "required": false
      },
      {
        "name": "SurName",
        "in": "query",
        "required": false
      },
      {
        "name": "Username",
        "in": "query",
        "required": false
      },
      {
        "name": "DomainName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanComputers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Hostname",
        "in": "query",
        "required": false
      },
      {
        "name": "ListIPs",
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
    "name": "pcs_get_software_by_id",
    "description": "Obtiene el software de tipo aplicación de un pc\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/software",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "Name": {
          "type": "string"
        },
        "Version": {
          "type": "string"
        },
        "DisplayVersion": {
          "type": "string"
        },
        "Publisher": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "FrequencyCode": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Unknown",
              "Rarely",
              "Occasionally",
              "Frequently"
            ]
          },
          "uniqueItems": true
        },
        "LastUseDate": {
          "type": "string",
          "format": "date-time"
        },
        "SerialNumber": {
          "type": "string"
        },
        "SuiteName": {
          "type": "string"
        },
        "Bitness": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Unknown",
              "x32",
              "x64"
            ]
          },
          "uniqueItems": true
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
              "Bitness",
              "Description",
              "DisplayVersion",
              "FrequencyCode",
              "LastUseDate",
              "Links",
              "Name",
              "Publisher",
              "SerialNumber",
              "SuiteName",
              "Version"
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
        "name": "Version",
        "in": "query",
        "required": false
      },
      {
        "name": "DisplayVersion",
        "in": "query",
        "required": false
      },
      {
        "name": "Publisher",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "FrequencyCode",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "LastUseDate",
        "in": "query",
        "required": false
      },
      {
        "name": "SerialNumber",
        "in": "query",
        "required": false
      },
      {
        "name": "SuiteName",
        "in": "query",
        "required": false
      },
      {
        "name": "Bitness",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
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
    "name": "pcs_delete_software_by_id_by_child_id",
    "description": "Desinstala un software de un pc sin generar eventos de desinstalación",
    "tag": "Pcs",
    "method": "delete",
    "path": "/api/Pcs/{entity_id}/software/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del software"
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
    "name": "pcs_components",
    "description": "Obtiene el software de tipo componente de un pc\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/components",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "Name": {
          "type": "string"
        },
        "Version": {
          "type": "string"
        },
        "DisplayVersion": {
          "type": "string"
        },
        "Publisher": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "InstallationDate": {
          "type": "string",
          "format": "date-time"
        },
        "SerialNumber": {
          "type": "string"
        },
        "Bitness": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Unknown",
              "x32",
              "x64"
            ]
          },
          "uniqueItems": true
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
              "Bitness",
              "Description",
              "DisplayVersion",
              "InstallationDate",
              "Links",
              "Name",
              "Publisher",
              "SerialNumber",
              "Version"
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
        "name": "Version",
        "in": "query",
        "required": false
      },
      {
        "name": "DisplayVersion",
        "in": "query",
        "required": false
      },
      {
        "name": "Publisher",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "InstallationDate",
        "in": "query",
        "required": false
      },
      {
        "name": "SerialNumber",
        "in": "query",
        "required": false
      },
      {
        "name": "Bitness",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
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
    "name": "pcs_patches",
    "description": "Obtiene el software de tipo parche de un pc\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/patches",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "Name": {
          "type": "string"
        },
        "SerialNumber": {
          "type": "string"
        },
        "Bitness": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Unknown",
              "x32",
              "x64"
            ]
          },
          "uniqueItems": true
        },
        "InstallationDate": {
          "type": "string",
          "format": "date-time"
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
              "Bitness",
              "InstallationDate",
              "Links",
              "Name",
              "SerialNumber"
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
        "name": "SerialNumber",
        "in": "query",
        "required": false
      },
      {
        "name": "Bitness",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "InstallationDate",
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
    "name": "pcs_services",
    "description": "Obtiene todos los servicios de un pc\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/services",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "Name": {
          "type": "string"
        },
        "DisplayName": {
          "type": "string"
        },
        "Path": {
          "type": "string"
        },
        "Started": {
          "type": "boolean"
        },
        "StartMode": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Boot",
              "System",
              "Automatic",
              "Manual",
              "Disabled"
            ]
          },
          "uniqueItems": true
        },
        "StartName": {
          "type": "string"
        },
        "State": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Stopped",
              "StartPending",
              "StopPending",
              "Running",
              "ContinuePending",
              "PausePending",
              "Paused",
              "Unknown"
            ]
          },
          "uniqueItems": true
        },
        "PanComputers_id": {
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
              "DisplayName",
              "Links",
              "Name",
              "PanComputers_id",
              "Path",
              "Started",
              "StartMode",
              "StartName",
              "State"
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
        "name": "DisplayName",
        "in": "query",
        "required": false
      },
      {
        "name": "Path",
        "in": "query",
        "required": false
      },
      {
        "name": "Started",
        "in": "query",
        "required": false
      },
      {
        "name": "StartMode",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "StartName",
        "in": "query",
        "required": false
      },
      {
        "name": "State",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "PanComputers_id",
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
    "name": "pcs_server_roles",
    "description": "Obtiene todos los roles de un servidor Windows\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/serverRoles",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "Name": {
          "type": "string"
        },
        "Features": {
          "type": "string"
        },
        "PanComputers_id": {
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
              "Features",
              "Links",
              "Name",
              "PanComputers_id"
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
        "name": "Features",
        "in": "query",
        "required": false
      },
      {
        "name": "PanComputers_id",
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
    "name": "pcs_windows_updates_pending",
    "description": "Obtiene todos los Windows Updates pendientes de un pc\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/windowsUpdatesPending",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "KBArticles": {
          "type": "string"
        },
        "Title": {
          "type": "string"
        },
        "Type": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Update",
              "Driver"
            ]
          },
          "uniqueItems": true
        },
        "Description": {
          "type": "string"
        },
        "DownloadPriority": {
          "type": "integer",
          "format": "int32"
        },
        "ClientDateDetected": {
          "type": "string",
          "format": "date-time"
        },
        "DownloadStatus": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "DownloadPending",
              "NotAvailable",
              "IncompatibleFormat",
              "Ready",
              "SpaceProblems"
            ]
          },
          "uniqueItems": true
        },
        "IsMandatory": {
          "type": "boolean"
        },
        "IsHidden": {
          "type": "boolean"
        },
        "MsrcSeverity": {
          "type": "string"
        },
        "LastDeployChangeTime": {
          "type": "string",
          "format": "date-time"
        },
        "LastDetectedDate": {
          "type": "string",
          "format": "date-time"
        },
        "PanComputers_id": {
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
              "ClientDateDetected",
              "Description",
              "DownloadPriority",
              "DownloadStatus",
              "IsHidden",
              "IsMandatory",
              "KBArticles",
              "LastDeployChangeTime",
              "LastDetectedDate",
              "Links",
              "MsrcSeverity",
              "PanComputers_id",
              "Title",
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
        "name": "KBArticles",
        "in": "query",
        "required": false
      },
      {
        "name": "Title",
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
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "DownloadPriority",
        "in": "query",
        "required": false
      },
      {
        "name": "ClientDateDetected",
        "in": "query",
        "required": false
      },
      {
        "name": "DownloadStatus",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "IsMandatory",
        "in": "query",
        "required": false
      },
      {
        "name": "IsHidden",
        "in": "query",
        "required": false
      },
      {
        "name": "MsrcSeverity",
        "in": "query",
        "required": false
      },
      {
        "name": "LastDeployChangeTime",
        "in": "query",
        "required": false
      },
      {
        "name": "LastDetectedDate",
        "in": "query",
        "required": false
      },
      {
        "name": "PanComputers_id",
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
    "name": "pcs_events",
    "description": "Obtiene los últimos 10 eventos de un pc\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/events",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "EventType": {
          "type": "string"
        },
        "Source": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Automatic",
              "Manual"
            ]
          },
          "uniqueItems": true
        },
        "Description": {
          "type": "string"
        },
        "ServerDate": {
          "type": "string",
          "format": "date-time"
        },
        "UserName": {
          "type": "string"
        },
        "PanUsers_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanComputers_id": {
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
              "Description",
              "EventType",
              "Links",
              "PanComputers_id",
              "PanUsers_id",
              "ServerDate",
              "Source",
              "UserName"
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
        "name": "EventType",
        "in": "query",
        "required": false
      },
      {
        "name": "Source",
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
        "name": "ServerDate",
        "in": "query",
        "required": false
      },
      {
        "name": "UserName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanComputers_id",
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
    "name": "pcs_get_classifications_by_id",
    "description": "Obtiene las clasificaciones de un pc\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/classifications",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "Name": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "PanClasifications_id": {
          "type": "string",
          "format": "uuid"
        },
        "Path": {
          "type": "string"
        },
        "PawSvcAuthGroups_id": {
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
              "Description",
              "Links",
              "Name",
              "PanClasifications_id",
              "Path",
              "PawSvcAuthGroups_id"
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
        "name": "PanClasifications_id",
        "in": "query",
        "required": false
      },
      {
        "name": "Path",
        "in": "query",
        "required": false
      },
      {
        "name": "PawSvcAuthGroups_id",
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
    "name": "pcs_post_classifications_by_id",
    "description": "Añade una clasificación a un pc",
    "tag": "Pcs",
    "method": "post",
    "path": "/api/Pcs/{entity_id}/classifications",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "body": {
          "$ref": "#/$defs/Models.RelatedHardwareClassificationDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.RelatedHardwareClassificationDTO": {
          "type": "object",
          "properties": {
            "PanClasifications_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id de la clasificación"
            }
          },
          "required": [
            "PanClasifications_id"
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
    "name": "pcs_delete_classifications_by_id_by_child_id",
    "description": "Elimina una clasificación de un pc",
    "tag": "Pcs",
    "method": "delete",
    "path": "/api/Pcs/{entity_id}/classifications/{childId}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la clasificación a eliminar del pc"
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
    "name": "pcs_get_custom_fields_by_id",
    "description": "Obtiene los campos personalizados del elemento\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/customFields",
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
    "name": "pcs_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento",
    "tag": "Pcs",
    "method": "put",
    "path": "/api/Pcs/{entity_id}/customFields",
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
    "name": "pcs_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento",
    "tag": "Pcs",
    "method": "patch",
    "path": "/api/Pcs/{entity_id}/customFields",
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
    "name": "pcs_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/customFields/{childId}",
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
    "name": "pcs_put_custom_fields_by_id_by_child_id",
    "description": "Modifica el valor del campo personalizado de un elemento",
    "tag": "Pcs",
    "method": "put",
    "path": "/api/Pcs/{entity_id}/customFields/{childId}",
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
    "name": "pcs_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento",
    "tag": "Pcs",
    "method": "patch",
    "path": "/api/Pcs/{entity_id}/customFields/{childId}",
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
    "name": "pcs_get",
    "description": "Obtiene todos los PCs\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Code": {
          "type": "string"
        },
        "Hostname": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "Notes": {
          "type": "string"
        },
        "Label": {
          "type": "string"
        },
        "ServiceTag": {
          "type": "string"
        },
        "FromAgent": {
          "type": "boolean"
        },
        "AgentType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Win32",
              "MacOS",
              "VMware",
              "GSUITE",
              "UNIX_LINUX"
            ]
          },
          "uniqueItems": true
        },
        "AgentVersion": {
          "type": "string"
        },
        "TradeMark": {
          "type": "string"
        },
        "PanComputerModels_id": {
          "type": "string",
          "format": "uuid"
        },
        "ComputerModelName": {
          "type": "string"
        },
        "PanUsers_idResponsible": {
          "type": "string",
          "format": "uuid"
        },
        "UserNameResponsable": {
          "type": "string"
        },
        "FullNameResponsable": {
          "type": "string"
        },
        "PanUsers_idHabitual": {
          "type": "string",
          "format": "uuid"
        },
        "UserNameHabitual": {
          "type": "string"
        },
        "FullNameHabitual": {
          "type": "string"
        },
        "ManualClassification": {
          "type": "boolean"
        },
        "ManualLocation": {
          "type": "boolean"
        },
        "PanLocations_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanLocationsName": {
          "type": "string"
        },
        "LocationTranslatedPath": {
          "type": "string"
        },
        "PanDomains_id": {
          "type": "string",
          "format": "uuid"
        },
        "ComputerDomainName": {
          "type": "string"
        },
        "PanHardwareStatus_id": {
          "type": "string",
          "format": "uuid"
        },
        "StatusName": {
          "type": "string"
        },
        "PanOS_id": {
          "type": "string",
          "format": "uuid"
        },
        "PanOSFamily_id": {
          "type": "string",
          "format": "uuid"
        },
        "OsName": {
          "type": "string"
        },
        "PanOSFamilyName": {
          "type": "string"
        },
        "PanProcessors_id": {
          "type": "string",
          "format": "uuid"
        },
        "ProcessorName": {
          "type": "string"
        },
        "ProcSpeed": {
          "type": "integer",
          "format": "int32"
        },
        "ProcPhysicalCount": {
          "type": "integer",
          "format": "int32"
        },
        "ProcCoreCount": {
          "type": "integer",
          "format": "int32"
        },
        "ProcHTEnabled": {
          "type": "boolean"
        },
        "ProcCount": {
          "type": "integer",
          "format": "int32"
        },
        "MemoryInstalledMB": {
          "type": "number",
          "format": "double"
        },
        "HdSizeGB": {
          "type": "number",
          "format": "double"
        },
        "PhysicalDiskCount": {
          "type": "integer",
          "format": "int32"
        },
        "CDCount": {
          "type": "integer",
          "format": "int32"
        },
        "IsServer": {
          "type": "boolean"
        },
        "ChassisType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Others",
              "Desktop",
              "Laptop",
              "Virtual",
              "IaaS"
            ]
          },
          "uniqueItems": true
        },
        "RDSEnabled": {
          "type": "boolean"
        },
        "RDSPort": {
          "type": "integer",
          "format": "int32"
        },
        "FirewallStatus": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Off",
              "On",
              "Snoozed",
              "Expired"
            ]
          },
          "uniqueItems": true
        },
        "FirewallProvider": {
          "type": "string"
        },
        "FirewallIsSystem": {
          "type": "boolean"
        },
        "FirewallEnabled": {
          "type": "boolean",
          "description": "Obsolete"
        },
        "IsVM": {
          "type": "boolean"
        },
        "IsVirtualizer": {
          "type": "boolean"
        },
        "VMPlatform": {
          "type": "string"
        },
        "IsClusterized": {
          "type": "boolean"
        },
        "ListIPs": {
          "type": "string"
        },
        "ListMACs": {
          "type": "string"
        },
        "clientLastAuditDate": {
          "type": "string",
          "format": "date-time"
        },
        "serverLastAuditDate": {
          "type": "string",
          "format": "date-time"
        },
        "LastEventDate": {
          "type": "string",
          "format": "date-time"
        },
        "AssociatedCI": {
          "type": "string",
          "format": "uuid"
        },
        "AssociatedCIName": {
          "type": "string"
        },
        "PadSuppliers_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadSuppliersName": {
          "type": "string"
        },
        "PadContracts_id": {
          "type": "string",
          "format": "uuid"
        },
        "PadContractsName": {
          "type": "string"
        },
        "UBR": {
          "type": "integer",
          "format": "int32"
        },
        "ManualWarranty": {
          "type": "boolean"
        },
        "WarrantyEndDate": {
          "type": "string",
          "format": "date-time"
        },
        "Intune": {
          "type": "boolean"
        },
        "CloudPlatform": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "AWS",
              "Azure",
              "Google",
              "OCI"
            ]
          },
          "uniqueItems": true
        },
        "CloudInstanceId": {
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
              "AgentType",
              "AgentVersion",
              "AssociatedCI",
              "AssociatedCIName",
              "CDCount",
              "ChassisType",
              "clientLastAuditDate",
              "CloudInstanceId",
              "CloudPlatform",
              "Code",
              "ComputerDomainName",
              "ComputerModelName",
              "Description",
              "FirewallEnabled",
              "FirewallIsSystem",
              "FirewallProvider",
              "FirewallStatus",
              "FromAgent",
              "FullNameHabitual",
              "FullNameResponsable",
              "HdSizeGB",
              "Hostname",
              "Intune",
              "IsClusterized",
              "IsServer",
              "IsVirtualizer",
              "IsVM",
              "Label",
              "LastEventDate",
              "Links",
              "ListIPs",
              "ListMACs",
              "LocationTranslatedPath",
              "ManualClassification",
              "ManualLocation",
              "ManualWarranty",
              "MemoryInstalledMB",
              "Notes",
              "OsName",
              "PadContracts_id",
              "PadContractsName",
              "PadSuppliers_id",
              "PadSuppliersName",
              "PanComputerModels_id",
              "PanDomains_id",
              "PanHardwareStatus_id",
              "PanLocations_id",
              "PanLocationsName",
              "PanOS_id",
              "PanOSFamily_id",
              "PanOSFamilyName",
              "PanProcessors_id",
              "PanUsers_idHabitual",
              "PanUsers_idResponsible",
              "PhysicalDiskCount",
              "ProcCoreCount",
              "ProcCount",
              "ProcessorName",
              "ProcHTEnabled",
              "ProcPhysicalCount",
              "ProcSpeed",
              "RDSEnabled",
              "RDSPort",
              "serverLastAuditDate",
              "ServiceTag",
              "StatusName",
              "TradeMark",
              "UBR",
              "UserNameHabitual",
              "UserNameResponsable",
              "VMPlatform",
              "WarrantyEndDate"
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
        "name": "Hostname",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "Notes",
        "in": "query",
        "required": false
      },
      {
        "name": "Label",
        "in": "query",
        "required": false
      },
      {
        "name": "ServiceTag",
        "in": "query",
        "required": false
      },
      {
        "name": "FromAgent",
        "in": "query",
        "required": false
      },
      {
        "name": "AgentType",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "AgentVersion",
        "in": "query",
        "required": false
      },
      {
        "name": "TradeMark",
        "in": "query",
        "required": false
      },
      {
        "name": "PanComputerModels_id",
        "in": "query",
        "required": false
      },
      {
        "name": "ComputerModelName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_idResponsible",
        "in": "query",
        "required": false
      },
      {
        "name": "UserNameResponsable",
        "in": "query",
        "required": false
      },
      {
        "name": "FullNameResponsable",
        "in": "query",
        "required": false
      },
      {
        "name": "PanUsers_idHabitual",
        "in": "query",
        "required": false
      },
      {
        "name": "UserNameHabitual",
        "in": "query",
        "required": false
      },
      {
        "name": "FullNameHabitual",
        "in": "query",
        "required": false
      },
      {
        "name": "ManualClassification",
        "in": "query",
        "required": false
      },
      {
        "name": "ManualLocation",
        "in": "query",
        "required": false
      },
      {
        "name": "PanLocations_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanLocationsName",
        "in": "query",
        "required": false
      },
      {
        "name": "LocationTranslatedPath",
        "in": "query",
        "required": false
      },
      {
        "name": "PanDomains_id",
        "in": "query",
        "required": false
      },
      {
        "name": "ComputerDomainName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanHardwareStatus_id",
        "in": "query",
        "required": false
      },
      {
        "name": "StatusName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanOS_id",
        "in": "query",
        "required": false
      },
      {
        "name": "PanOSFamily_id",
        "in": "query",
        "required": false
      },
      {
        "name": "OsName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanOSFamilyName",
        "in": "query",
        "required": false
      },
      {
        "name": "PanProcessors_id",
        "in": "query",
        "required": false
      },
      {
        "name": "ProcessorName",
        "in": "query",
        "required": false
      },
      {
        "name": "ProcSpeed",
        "in": "query",
        "required": false
      },
      {
        "name": "ProcPhysicalCount",
        "in": "query",
        "required": false
      },
      {
        "name": "ProcCoreCount",
        "in": "query",
        "required": false
      },
      {
        "name": "ProcHTEnabled",
        "in": "query",
        "required": false
      },
      {
        "name": "ProcCount",
        "in": "query",
        "required": false
      },
      {
        "name": "MemoryInstalledMB",
        "in": "query",
        "required": false
      },
      {
        "name": "HdSizeGB",
        "in": "query",
        "required": false
      },
      {
        "name": "PhysicalDiskCount",
        "in": "query",
        "required": false
      },
      {
        "name": "CDCount",
        "in": "query",
        "required": false
      },
      {
        "name": "IsServer",
        "in": "query",
        "required": false
      },
      {
        "name": "ChassisType",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "RDSEnabled",
        "in": "query",
        "required": false
      },
      {
        "name": "RDSPort",
        "in": "query",
        "required": false
      },
      {
        "name": "FirewallStatus",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "FirewallProvider",
        "in": "query",
        "required": false
      },
      {
        "name": "FirewallIsSystem",
        "in": "query",
        "required": false
      },
      {
        "name": "FirewallEnabled",
        "in": "query",
        "required": false
      },
      {
        "name": "IsVM",
        "in": "query",
        "required": false
      },
      {
        "name": "IsVirtualizer",
        "in": "query",
        "required": false
      },
      {
        "name": "VMPlatform",
        "in": "query",
        "required": false
      },
      {
        "name": "IsClusterized",
        "in": "query",
        "required": false
      },
      {
        "name": "ListIPs",
        "in": "query",
        "required": false
      },
      {
        "name": "ListMACs",
        "in": "query",
        "required": false
      },
      {
        "name": "clientLastAuditDate",
        "in": "query",
        "required": false
      },
      {
        "name": "serverLastAuditDate",
        "in": "query",
        "required": false
      },
      {
        "name": "LastEventDate",
        "in": "query",
        "required": false
      },
      {
        "name": "AssociatedCI",
        "in": "query",
        "required": false
      },
      {
        "name": "AssociatedCIName",
        "in": "query",
        "required": false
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
        "name": "UBR",
        "in": "query",
        "required": false
      },
      {
        "name": "ManualWarranty",
        "in": "query",
        "required": false
      },
      {
        "name": "WarrantyEndDate",
        "in": "query",
        "required": false
      },
      {
        "name": "Intune",
        "in": "query",
        "required": false
      },
      {
        "name": "CloudPlatform",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "CloudInstanceId",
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
    "name": "pcs_post",
    "description": "Creación de un PC",
    "tag": "Pcs",
    "method": "post",
    "path": "/api/Pcs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.PcDTO"
        }
      },
      "required": [
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.PcDTO": {
          "type": "object",
          "properties": {
            "Hostname": {
              "type": "string",
              "description": "Nombre"
            },
            "Notes": {
              "type": "string",
              "description": "Notas"
            },
            "Label": {
              "type": "string",
              "description": "Etiqueta"
            },
            "ServiceTag": {
              "type": "string",
              "description": "Nº Serie"
            },
            "PanComputerModels_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del modelo"
            },
            "PanUsers_idResponsible": {
              "type": "string",
              "format": "uuid",
              "description": "Usuario responsable"
            },
            "ManualClassification": {
              "type": "boolean",
              "description": "Clasificación manual"
            },
            "ManualLocation": {
              "type": "boolean",
              "description": "Localización manual"
            },
            "PanLocations_id": {
              "type": "string",
              "format": "uuid",
              "description": "Localización"
            },
            "PanHardwareStatus_id": {
              "type": "string",
              "format": "uuid",
              "description": "Estado del hardware"
            },
            "PanOS_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Sistema Operativo"
            },
            "PanProcessors_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Procesador"
            },
            "ProcSpeed": {
              "type": "integer",
              "format": "int32",
              "description": "Velocidad del procesador (MHz)"
            },
            "MemoryInstalledMB": {
              "type": "number",
              "format": "double",
              "description": "Memoria"
            },
            "HdSizeGB": {
              "type": "number",
              "format": "double",
              "description": "Disco duro"
            },
            "PhysicalDiskCount": {
              "type": "integer",
              "format": "int32",
              "description": "Num unidades físicas"
            },
            "CDCount": {
              "type": "integer",
              "format": "int32",
              "description": "Num CDs/DVDs"
            },
            "ChassisType": {
              "type": "string",
              "description": "Tipo de equipo",
              "enum": [
                "Others",
                "Desktop",
                "Laptop",
                "Virtual",
                "IaaS"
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
            },
            "manualWarranty": {
              "type": "boolean",
              "description": "Garantia Manual"
            },
            "warrantyEndDate": {
              "type": "string",
              "format": "date-time",
              "description": "Expiración de garantía"
            }
          },
          "required": [
            "PanHardwareStatus_id"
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
  },
  {
    "name": "pcs_get_by_id",
    "description": "Obtiene un PC",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "AgentType",
              "AgentVersion",
              "AssociatedCI",
              "AssociatedCIName",
              "CDCount",
              "ChassisType",
              "clientLastAuditDate",
              "CloudInstanceId",
              "CloudPlatform",
              "Code",
              "ComputerDomainName",
              "ComputerModelName",
              "Description",
              "FirewallEnabled",
              "FirewallIsSystem",
              "FirewallProvider",
              "FirewallStatus",
              "FromAgent",
              "FullNameHabitual",
              "FullNameResponsable",
              "HdSizeGB",
              "Hostname",
              "Intune",
              "IsClusterized",
              "IsServer",
              "IsVirtualizer",
              "IsVM",
              "Label",
              "LastEventDate",
              "Links",
              "ListIPs",
              "ListMACs",
              "LocationTranslatedPath",
              "ManualClassification",
              "ManualLocation",
              "ManualWarranty",
              "MemoryInstalledMB",
              "Notes",
              "OsName",
              "PadContracts_id",
              "PadContractsName",
              "PadSuppliers_id",
              "PadSuppliersName",
              "PanComputerModels_id",
              "PanDomains_id",
              "PanHardwareStatus_id",
              "PanLocations_id",
              "PanLocationsName",
              "PanOS_id",
              "PanOSFamily_id",
              "PanOSFamilyName",
              "PanProcessors_id",
              "PanUsers_idHabitual",
              "PanUsers_idResponsible",
              "PhysicalDiskCount",
              "ProcCoreCount",
              "ProcCount",
              "ProcessorName",
              "ProcHTEnabled",
              "ProcPhysicalCount",
              "ProcSpeed",
              "RDSEnabled",
              "RDSPort",
              "serverLastAuditDate",
              "ServiceTag",
              "StatusName",
              "TradeMark",
              "UBR",
              "UserNameHabitual",
              "UserNameResponsable",
              "VMPlatform",
              "WarrantyEndDate"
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
    "name": "pcs_put_by_id",
    "description": "Modifica un PC",
    "tag": "Pcs",
    "method": "put",
    "path": "/api/Pcs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC a modificar"
        },
        "body": {
          "$ref": "#/$defs/Models.PcDTO"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.PcDTO": {
          "type": "object",
          "properties": {
            "Hostname": {
              "type": "string",
              "description": "Nombre"
            },
            "Notes": {
              "type": "string",
              "description": "Notas"
            },
            "Label": {
              "type": "string",
              "description": "Etiqueta"
            },
            "ServiceTag": {
              "type": "string",
              "description": "Nº Serie"
            },
            "PanComputerModels_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id del modelo"
            },
            "PanUsers_idResponsible": {
              "type": "string",
              "format": "uuid",
              "description": "Usuario responsable"
            },
            "ManualClassification": {
              "type": "boolean",
              "description": "Clasificación manual"
            },
            "ManualLocation": {
              "type": "boolean",
              "description": "Localización manual"
            },
            "PanLocations_id": {
              "type": "string",
              "format": "uuid",
              "description": "Localización"
            },
            "PanHardwareStatus_id": {
              "type": "string",
              "format": "uuid",
              "description": "Estado del hardware"
            },
            "PanOS_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Sistema Operativo"
            },
            "PanProcessors_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id Procesador"
            },
            "ProcSpeed": {
              "type": "integer",
              "format": "int32",
              "description": "Velocidad del procesador (MHz)"
            },
            "MemoryInstalledMB": {
              "type": "number",
              "format": "double",
              "description": "Memoria"
            },
            "HdSizeGB": {
              "type": "number",
              "format": "double",
              "description": "Disco duro"
            },
            "PhysicalDiskCount": {
              "type": "integer",
              "format": "int32",
              "description": "Num unidades físicas"
            },
            "CDCount": {
              "type": "integer",
              "format": "int32",
              "description": "Num CDs/DVDs"
            },
            "ChassisType": {
              "type": "string",
              "description": "Tipo de equipo",
              "enum": [
                "Others",
                "Desktop",
                "Laptop",
                "Virtual",
                "IaaS"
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
            },
            "manualWarranty": {
              "type": "boolean",
              "description": "Garantia Manual"
            },
            "warrantyEndDate": {
              "type": "string",
              "format": "date-time",
              "description": "Expiración de garantía"
            }
          },
          "required": [
            "PanHardwareStatus_id"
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
    "name": "pcs_patch_by_id",
    "description": "Modifica un PC",
    "tag": "Pcs",
    "method": "patch",
    "path": "/api/Pcs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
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
    "name": "pcs_delete_by_id",
    "description": "Elimina un PC",
    "tag": "Pcs",
    "method": "delete",
    "path": "/api/Pcs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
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
    "name": "pcs_get_network_adapters_ips_by_id_by_child_id",
    "description": "Obtiene los datos de las IPs de un adaptador de red de un PC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/ips",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "IP": {
          "type": "string"
        },
        "Mask": {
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
              "IP",
              "Links",
              "Mask"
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
        "name": "IP",
        "in": "query",
        "required": false
      },
      {
        "name": "Mask",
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
    "name": "pcs_post_network_adapters_ips_by_id_by_child_id",
    "description": "Añade una IP a un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "post",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/ips",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "body": {
          "$ref": "#/$defs/Models.NetworkAdapterIPDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.NetworkAdapterIPDTO": {
          "type": "object",
          "properties": {
            "IP": {
              "type": "string",
              "description": "IP"
            },
            "Mask": {
              "type": "string",
              "description": "Máscara red / CIDR"
            }
          },
          "required": [
            "IP"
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
    "name": "pcs_get_network_adapters_ips_by_id_by_child_id_by_child2_id",
    "description": "Obtiene los datos de una IP de un adaptador de red de un PC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/ips/{child2Id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "child2Id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la IP"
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
              "IP",
              "Links",
              "Mask"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "child2Id"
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
        "name": "child2Id",
        "in": "path",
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
    "name": "pcs_put_network_adapters_ips_by_id_by_child_id_by_child2_id",
    "description": "Modifica el valor de una IP de un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "put",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/ips/{child2Id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "child2Id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la IP"
        },
        "body": {
          "$ref": "#/$defs/Models.NetworkAdapterIPDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "child2Id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.NetworkAdapterIPDTO": {
          "type": "object",
          "properties": {
            "IP": {
              "type": "string",
              "description": "IP"
            },
            "Mask": {
              "type": "string",
              "description": "Máscara red / CIDR"
            }
          },
          "required": [
            "IP"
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
        "name": "child2Id",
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
    "name": "pcs_patch_network_adapters_ips_by_id_by_child_id_by_child2_id",
    "description": "Modifica el valor de una IP de un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "patch",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/ips/{child2Id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "child2Id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la IP a modificar"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "child2Id",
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
        "name": "child2Id",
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
    "name": "pcs_delete_network_adapters_ips",
    "description": "Elimina una IP de un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "delete",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/ips/{child2Id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "child2Id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la IP a eliminar"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "child2Id"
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
        "name": "child2Id",
        "in": "path",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "pcs_get_network_adapters_dnss_by_id_by_child_id",
    "description": "Obtiene los datos de los servidores DNS de un adaptador de red de un PC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/dnss",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "IP": {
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
              "IP",
              "Links"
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
        "name": "IP",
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
    "name": "pcs_post_network_adapters_dnss_by_id_by_child_id",
    "description": "Añade un servidor DNS a un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "post",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/dnss",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "body": {
          "$ref": "#/$defs/Models.NetworkAdapterDNSDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.NetworkAdapterDNSDTO": {
          "type": "object",
          "properties": {
            "IP": {
              "type": "string",
              "description": "IP"
            }
          },
          "required": [
            "IP"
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
    "name": "pcs_get_network_adapters_dnss_by_id_by_child_id_by_child2_id",
    "description": "Obtiene los datos de un servidor DNS de un adaptador de red de un PC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/dnss/{child2Id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "child2Id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servidor DNS"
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
              "IP",
              "Links"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "child2Id"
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
        "name": "child2Id",
        "in": "path",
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
    "name": "pcs_put_network_adapters_dnss_by_id_by_child_id_by_child2_id",
    "description": "Modifica el valor de un servidor DNS de un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "put",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/dnss/{child2Id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "child2Id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servidor DNS"
        },
        "body": {
          "$ref": "#/$defs/Models.NetworkAdapterDNSDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "child2Id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.NetworkAdapterDNSDTO": {
          "type": "object",
          "properties": {
            "IP": {
              "type": "string",
              "description": "IP"
            }
          },
          "required": [
            "IP"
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
        "name": "child2Id",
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
    "name": "pcs_patch_network_adapters_dnss_by_id_by_child_id_by_child2_id",
    "description": "Modifica el valor de un servidor DNS de un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "patch",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/dnss/{child2Id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "child2Id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servidor DNS a modificar"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "child2Id",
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
        "name": "child2Id",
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
    "name": "pcs_delete_network_adapters_dnss",
    "description": "Elimina un servidor DNS de un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "delete",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/dnss/{child2Id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "child2Id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del servidor DNS a eliminar"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "child2Id"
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
        "name": "child2Id",
        "in": "path",
        "required": true
      }
    ],
    "contentType": "application/json"
  },
  {
    "name": "pcs_get_network_adapters_gateways_by_id_by_child_id",
    "description": "Obtiene los datos de los gateways de un adaptador de red de un PC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/gateways",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "IP": {
          "type": "string"
        },
        "SetAsDefault": {
          "type": "boolean"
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
              "IP",
              "Links",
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
        "name": "IP",
        "in": "query",
        "required": false
      },
      {
        "name": "SetAsDefault",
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
    "name": "pcs_post_network_adapters_gateways_by_id_by_child_id",
    "description": "Añade un gateway a un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "post",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/gateways",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "body": {
          "$ref": "#/$defs/Models.NetworkAdapterGatewayDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.NetworkAdapterGatewayDTO": {
          "type": "object",
          "properties": {
            "IP": {
              "type": "string",
              "description": "IP"
            },
            "SetAsDefault": {
              "type": "boolean",
              "description": "Por defecto"
            }
          },
          "required": [
            "IP"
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
    "name": "pcs_get_network_adapters_gateways_by_id_by_child_id_by_child2_id",
    "description": "Obtiene los datos de un gateway de un adaptador de red de un PC\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/gateways/{child2Id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "child2Id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del gateway"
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
              "IP",
              "Links",
              "SetAsDefault"
            ]
          },
          "uniqueItems": true,
          "description": "Selección de campos (En la API: \"$fields\")"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "child2Id"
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
        "name": "child2Id",
        "in": "path",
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
    "name": "pcs_put_network_adapters_gateways_by_id_by_child_id_by_child2_id",
    "description": "Modifica el valor de un gateway de un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "put",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/gateways/{child2Id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "child2Id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del gateway"
        },
        "body": {
          "$ref": "#/$defs/Models.NetworkAdapterGatewayDTO"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "child2Id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.NetworkAdapterGatewayDTO": {
          "type": "object",
          "properties": {
            "IP": {
              "type": "string",
              "description": "IP"
            },
            "SetAsDefault": {
              "type": "boolean",
              "description": "Por defecto"
            }
          },
          "required": [
            "IP"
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
        "name": "child2Id",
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
    "name": "pcs_patch_network_adapters_gateways_by_id_by_child_id_by_child2_id",
    "description": "Modifica el valor de un gateway de un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "patch",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/gateways/{child2Id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "child2Id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del gateway a modificar"
        },
        "body": {
          "$ref": "#/$defs/PatchDocumentJSON"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "child2Id",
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
        "name": "child2Id",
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
    "name": "pcs_delete_network_adapters_gateways",
    "description": "Elimina un gateway de un adaptador de red de un PC",
    "tag": "Pcs",
    "method": "delete",
    "path": "/api/Pcs/{entity_id}/networkAdapters/{childId}/gateways/{child2Id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del PC"
        },
        "childId": {
          "type": "string",
          "format": "uuid",
          "description": "Id del adaptador de red"
        },
        "child2Id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del gateway a eliminar"
        }
      },
      "required": [
        "entity_id",
        "childId",
        "child2Id"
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
        "name": "child2Id",
        "in": "path",
        "required": true
      }
    ],
    "contentType": "application/json"
  }
];
