// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Pcs · 63 operaciones

import type { ToolDefinition } from "../types.js";

export const PcsTools: ToolDefinition[] = [
  {
    "name": "pcs_delete_related_users_by_id_by_child_id",
    "description": "Elimina un usuario relacionado de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "description": "Obtiene los usuarios relacionados de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "SurName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Username": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanDomains_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadCustomers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "DNI": {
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
        "CorpMobile": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PersMobile": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "CorpTelegramAccount": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PersTelegramAccount": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Inactive": {
          "type": "boolean"
        },
        "PortalAccessDenial": {
          "type": "boolean"
        },
        "PreferredLanguage": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ManualLocation": {
          "type": "boolean"
        },
        "PanLocations_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanOUsAD_id": {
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
    "description": "Añade un usuario relacionado a un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "format": "uuid",
          "description": "Id del usuario relacionado a añadir al pc"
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
    "description": "Obtiene los adaptadores de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "NetworkCard": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "MAC": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "WINS": {
          "type": "boolean"
        },
        "PrimaryWins": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "SecondaryWins": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "WakeOnLAN": {
          "type": "boolean"
        },
        "Speed": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "IPAssignmentDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "IPExpirationDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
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
    "description": "Añade un adaptador de red a un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/Models.NetworkAdapterDTO",
          "description": "Datos del adaptador de red a añadir al PC"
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
              "description": "Tarjeta de red",
              "maxLength": 128,
              "minLength": 0
            },
            "MAC": {
              "type": "string",
              "description": "MAC",
              "maxLength": 128,
              "minLength": 0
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
              "description": "Servidor DHCP",
              "maxLength": 128,
              "minLength": 0
            },
            "WINS": {
              "type": "boolean",
              "description": "WINS Activo"
            },
            "PrimaryWins": {
              "type": "string",
              "description": "WINS primario",
              "maxLength": 128,
              "minLength": 0
            },
            "SecondaryWins": {
              "type": "string",
              "description": "WINS secundario",
              "maxLength": 128,
              "minLength": 0
            }
          },
          "required": [
            "NetworkCard",
            "MAC"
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
    "name": "pcs_get_network_adapters_by_id_by_child_id",
    "description": "Obtiene un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "description": "Modifica el valor de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/Models.NetworkAdapterDTO",
          "description": "Nuevos datos del adaptador de red"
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
              "description": "Tarjeta de red",
              "maxLength": 128,
              "minLength": 0
            },
            "MAC": {
              "type": "string",
              "description": "MAC",
              "maxLength": 128,
              "minLength": 0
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
              "description": "Servidor DHCP",
              "maxLength": 128,
              "minLength": 0
            },
            "WINS": {
              "type": "boolean",
              "description": "WINS Activo"
            },
            "PrimaryWins": {
              "type": "string",
              "description": "WINS primario",
              "maxLength": 128,
              "minLength": 0
            },
            "SecondaryWins": {
              "type": "string",
              "description": "WINS secundario",
              "maxLength": 128,
              "minLength": 0
            }
          },
          "required": [
            "NetworkCard",
            "MAC"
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
    "name": "pcs_patch_network_adapters_by_id_by_child_id",
    "description": "Modifica el valor de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el adaptador de red"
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
    "description": "Elimina un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "description": "Obtiene los comandos de copia desde repositorio pendientes del agente Win32\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "ForceReinstall": {
          "type": "boolean"
        },
        "PanComputers_id": {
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
    "description": "Crea un comando del Agente win32 de copia de ficheros de repositorio\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/Models.PackageCommandPcDTO",
          "description": "datos del comando"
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
    "name": "pcs_distribution",
    "description": "Crea un comando del Agente win32 de distribucion de software\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/Models.PackageCommandPcDTO",
          "description": "datos del comando"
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
    "name": "pcs_get_attachments_by_id",
    "description": "Obtiene los anexos de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PawSvcAuthUsers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "CreationDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "Path": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FileName": {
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
    "description": "Crea un anexo para un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
        "FileData_name": {
          "type": "string",
          "minLength": 1,
          "description": "Nombre del fichero de FileData, con extensión (p. ej. \"informe.pdf\")."
        },
        "FormData": {
          "$ref": "#/$defs/Models.InventoryEntityAttachmentDTO"
        }
      },
      "required": [
        "entity_id",
        "FileData",
        "FileData_name",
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
              "description": "Descripción",
              "maxLength": 512,
              "minLength": 0
            }
          },
          "required": [
            "PawSvcAuthUsers_id"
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
        "name": "FileData",
        "in": "formData",
        "required": true,
        "role": "file"
      },
      {
        "name": "FileData_name",
        "in": "formData",
        "required": true,
        "role": "fileName",
        "apiName": "FileData"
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
    "description": "Obtiene el anexo de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "description": "Borra un anexo de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "description": "Obtiene otros proveedores y contratos de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PadContracts_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
    "description": "Añade un proveedor o contrato a un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/Models.RelatedSupplierElementDTO",
          "description": "Id del proveedor o contrato a añadir al pc"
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
    "name": "pcs_delete_suppliers_elements_by_id",
    "description": "Elimina un proveedor o contrato de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/Models.RelatedSupplierElementDTO",
          "description": "Id del proveedor y contrato a eliminar"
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
    "name": "pcs_distributions",
    "description": "Obtiene los comandos de distribucion de software pendientes del agente Win32\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "ForceReinstall": {
          "type": "boolean"
        },
        "PanComputers_id": {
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
    "description": "Obtiene todos los comandos pendientes del agente Win32\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "description": "Obtiene todos los logins de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "PanUsers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Name": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "SurName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Username": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "DomainName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanComputers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Hostname": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ListIPs": {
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
    "description": "Obtiene el software de tipo aplicación de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Version": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "DisplayVersion": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Publisher": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "SerialNumber": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "SuiteName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
    "description": "Desinstala un software de un pc sin generar eventos de desinstalación\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "description": "Obtiene el software de tipo componente de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Version": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "DisplayVersion": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Publisher": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "InstallationDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "SerialNumber": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
    "description": "Obtiene el software de tipo parche de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "SerialNumber": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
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
    "description": "Obtiene todos los servicios de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "DisplayName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Path": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
    "description": "Obtiene todos los roles de un servidor Windows\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Features": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanComputers_id": {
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
    "description": "Obtiene todos los Windows Updates pendientes de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Title": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "DownloadPriority": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "ClientDateDetected": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "LastDeployChangeTime": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "LastDetectedDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "PanComputers_id": {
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
    "description": "Obtiene los últimos 10 eventos de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ServerDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "UserName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanUsers_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanComputers_id": {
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
    "description": "Obtiene las clasificaciones de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanClasifications_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "Path": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PawSvcAuthGroups_id": {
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
    "description": "Añade una clasificación a un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/Models.RelatedHardwareClassificationDTO",
          "description": "Id de la clasificación a añadir al pc"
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
    "name": "pcs_delete_classifications_by_id_by_child_id",
    "description": "Elimina una clasificación de un pc\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "description": "Obtiene los campos personalizados del elemento\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "name": "pcs_put_custom_fields_by_id",
    "description": "Modifica los valores de una lista de campos personalizados de un elemento\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "name": "pcs_patch_custom_fields_by_id",
    "description": "Realiza una operación concreta a los valores de los campos personalizados indicados de un elemento\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "name": "pcs_get_custom_fields_by_id_by_child_id",
    "description": "Obtiene un campo personalizado de un elemento\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "description": "Modifica el valor del campo personalizado de un elemento\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "name": "pcs_patch_custom_fields_by_id_by_child_id",
    "description": "Realiza una operación concreta al valor de un campo personalizado de un elemento\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "name": "pcs_get",
    "description": "Obtiene todos los PCs\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Pcs",
    "method": "get",
    "path": "/api/Pcs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Code": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Hostname": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Notes": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Label": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ServiceTag": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "TradeMark": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanComputerModels_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "ComputerModelName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanUsers_idResponsible": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "UserNameResponsable": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FullNameResponsable": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanUsers_idHabitual": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "UserNameHabitual": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "FullNameHabitual": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ManualClassification": {
          "type": "boolean"
        },
        "ManualLocation": {
          "type": "boolean"
        },
        "PanLocations_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanLocationsName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "LocationTranslatedPath": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanDomains_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "ComputerDomainName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanHardwareStatus_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "StatusName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanOS_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "PanOSFamily_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "OsName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanOSFamilyName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "PanProcessors_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "ProcessorName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ProcSpeed": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "ProcPhysicalCount": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "ProcCoreCount": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "ProcHTEnabled": {
          "type": "boolean"
        },
        "ProcCount": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "MemoryInstalledMB": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "HdSizeGB": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "PhysicalDiskCount": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "CDCount": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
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
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "IsClusterized": {
          "type": "boolean"
        },
        "ListIPs": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "ListMACs": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "clientLastAuditDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "serverLastAuditDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "LastEventDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
        },
        "AssociatedCI": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "AssociatedCIName": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
        "UBR": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "ManualWarranty": {
          "type": "boolean"
        },
        "WarrantyEndDate": {
          "type": "string",
          "description": "Filtro de fecha: \"2026-06-20\" (todo el día) o \"2026-06-20T11:23:00\"; con operador: \">=,2026-06-01\", \"<,2026-07-01T00:00:00\", \"IN(2026-06-01,2026-06-02)\", \"BETWEEN(2026-06-01,2026-06-30)\", \"!null\"."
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
    "description": "Creación de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
    "tag": "Pcs",
    "method": "post",
    "path": "/api/Pcs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "body": {
          "$ref": "#/$defs/Models.PcDTO",
          "description": "Datos del PC"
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
              "description": "Nombre",
              "maxLength": 128,
              "minLength": 0
            },
            "Notes": {
              "type": "string",
              "description": "Notas",
              "maxLength": 4000,
              "minLength": 0
            },
            "Label": {
              "type": "string",
              "description": "Etiqueta",
              "maxLength": 128,
              "minLength": 0
            },
            "ServiceTag": {
              "type": "string",
              "description": "Nº Serie",
              "maxLength": 128,
              "minLength": 0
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
              "description": "Velocidad del procesador (MHz)",
              "minimum": 0,
              "maximum": 2147483646
            },
            "MemoryInstalledMB": {
              "type": "number",
              "format": "double",
              "description": "Memoria",
              "minimum": 0
            },
            "HdSizeGB": {
              "type": "number",
              "format": "double",
              "description": "Disco duro",
              "minimum": 0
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
              "description": "Expiración de garantía Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            }
          },
          "required": [
            "PanHardwareStatus_id"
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
  },
  {
    "name": "pcs_get_by_id",
    "description": "Obtiene un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "description": "Modifica un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/Models.PcDTO",
          "description": "Nuevos datos del PC"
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
              "description": "Nombre",
              "maxLength": 128,
              "minLength": 0
            },
            "Notes": {
              "type": "string",
              "description": "Notas",
              "maxLength": 4000,
              "minLength": 0
            },
            "Label": {
              "type": "string",
              "description": "Etiqueta",
              "maxLength": 128,
              "minLength": 0
            },
            "ServiceTag": {
              "type": "string",
              "description": "Nº Serie",
              "maxLength": 128,
              "minLength": 0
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
              "description": "Velocidad del procesador (MHz)",
              "minimum": 0,
              "maximum": 2147483646
            },
            "MemoryInstalledMB": {
              "type": "number",
              "format": "double",
              "description": "Memoria",
              "minimum": 0
            },
            "HdSizeGB": {
              "type": "number",
              "format": "double",
              "description": "Disco duro",
              "minimum": 0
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
              "description": "Expiración de garantía Formato yyyy-mm-ddThh:mm:ss (p. ej. 2027-03-31T09:00:00), sin zona horaria."
            }
          },
          "required": [
            "PanHardwareStatus_id"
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
    "name": "pcs_patch_by_id",
    "description": "Modifica un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el PC"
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
    "description": "Elimina un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "description": "Obtiene los datos de las IPs de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Mask": {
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
    "description": "Añade una IP a un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/Models.NetworkAdapterIPDTO",
          "description": "Datos de la IP a añadir al adaptador de red"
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
              "description": "IP",
              "maxLength": 128,
              "minLength": 0
            },
            "Mask": {
              "type": "string",
              "description": "Máscara red / CIDR",
              "maxLength": 128,
              "minLength": 0
            }
          },
          "required": [
            "IP"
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
    "name": "pcs_get_network_adapters_ips_by_id_by_child_id_by_child2_id",
    "description": "Obtiene los datos de una IP de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "description": "Modifica el valor de una IP de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
              "description": "IP",
              "maxLength": 128,
              "minLength": 0
            },
            "Mask": {
              "type": "string",
              "description": "Máscara red / CIDR",
              "maxLength": 128,
              "minLength": 0
            }
          },
          "required": [
            "IP"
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
    "name": "pcs_patch_network_adapters_ips_by_id_by_child_id_by_child2_id",
    "description": "Modifica el valor de una IP de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre la IP"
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
    "description": "Elimina una IP de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "description": "Obtiene los datos de los servidores DNS de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "description": "Añade un servidor DNS a un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/Models.NetworkAdapterDNSDTO",
          "description": "Datos del servidor DNS a añadir al adaptador de red"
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
              "description": "IP",
              "maxLength": 128,
              "minLength": 0
            }
          },
          "required": [
            "IP"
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
    "name": "pcs_get_network_adapters_dnss_by_id_by_child_id_by_child2_id",
    "description": "Obtiene los datos de un servidor DNS de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "description": "Modifica el valor de un servidor DNS de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
              "description": "IP",
              "maxLength": 128,
              "minLength": 0
            }
          },
          "required": [
            "IP"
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
    "name": "pcs_patch_network_adapters_dnss_by_id_by_child_id_by_child2_id",
    "description": "Modifica el valor de un servidor DNS de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el servidor DNS"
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
    "description": "Elimina un servidor DNS de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
    "description": "Obtiene los datos de los gateways de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "SetAsDefault": {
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
    "description": "Añade un gateway a un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/Models.NetworkAdapterGatewayDTO",
          "description": "Datos del gateway a añadir al adaptador de red"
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
              "description": "IP",
              "maxLength": 128,
              "minLength": 0
            },
            "SetAsDefault": {
              "type": "boolean",
              "description": "Por defecto"
            }
          },
          "required": [
            "IP"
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
    "name": "pcs_get_network_adapters_gateways_by_id_by_child_id_by_child2_id",
    "description": "Obtiene los datos de un gateway de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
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
    "description": "Modifica el valor de un gateway de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
              "description": "IP",
              "maxLength": 128,
              "minLength": 0
            },
            "SetAsDefault": {
              "type": "boolean",
              "description": "Por defecto"
            }
          },
          "required": [
            "IP"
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
    "name": "pcs_patch_network_adapters_gateways_by_id_by_child_id_by_child2_id",
    "description": "Modifica el valor de un gateway de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
          "$ref": "#/$defs/PatchDocumentJSON",
          "description": "Conjunto de operaciones a realizar sobre el gateway"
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
    "description": "Elimina un gateway de un adaptador de red de un PC\n\nRecurso Pcs: PCs y servidores inventariados por el agente de Proactivanet: hardware, software instalado, adaptadores de red, usuarios relacionados, proveedores, distribución de software y comandos remotos. Los móviles están en Mobiles y el resto de hardware en Devices.",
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
