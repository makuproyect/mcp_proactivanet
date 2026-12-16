// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: SDPackages · 6 operaciones

import type { ToolDefinition } from "../types.js";

export const SDPackagesTools: ToolDefinition[] = [
  {
    "name": "sdpackages_distributions",
    "description": "Obtiene los comandos de distribucion de software pendientes\n\nRecurso SDPackages: Unidades de lanzamiento (paquetes de distribución de software) y sus distribuciones a equipos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "SDPackages",
    "method": "get",
    "path": "/api/SDPackages/{entity_id}/distributions",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id del paquete de distribucion de software"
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
    "name": "sdpackages_get_copyfiles_by_id",
    "description": "Obtiene los comandos de copia de fichero desde repositorio pendientes\n\nRecurso SDPackages: Unidades de lanzamiento (paquetes de distribución de software) y sus distribuciones a equipos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "SDPackages",
    "method": "get",
    "path": "/api/SDPackages/{entity_id}/copyfiles",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id del paquete de distribucion de software"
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
    "name": "sdpackages_post_copyfiles_by_id",
    "description": "Crea un comando del Agente win32 de copia de ficheros de repositorio\n\nRecurso SDPackages: Unidades de lanzamiento (paquetes de distribución de software) y sus distribuciones a equipos.",
    "tag": "SDPackages",
    "method": "post",
    "path": "/api/SDPackages/{entity_id}/copyfiles",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id del paquete de distribucion de software"
        },
        "body": {
          "$ref": "#/$defs/Models.PackageCommandSdDTO",
          "description": "datos del comando"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.PackageCommandSdDTO": {
          "type": "object",
          "properties": {
            "PanComputers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id PC"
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
    "name": "sdpackages_distribution",
    "description": "Crea un comando del Agente win32 de distribucion de software\n\nRecurso SDPackages: Unidades de lanzamiento (paquetes de distribución de software) y sus distribuciones a equipos.",
    "tag": "SDPackages",
    "method": "post",
    "path": "/api/SDPackages/{entity_id}/distribution",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "id del paquete de distribucion de software"
        },
        "body": {
          "$ref": "#/$defs/Models.PackageCommandSdDTO",
          "description": "datos del comando"
        }
      },
      "required": [
        "entity_id",
        "body"
      ],
      "additionalProperties": false,
      "$defs": {
        "Models.PackageCommandSdDTO": {
          "type": "object",
          "properties": {
            "PanComputers_id": {
              "type": "string",
              "format": "uuid",
              "description": "Id PC"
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
    "name": "sdpackages_get",
    "description": "Obtiene todas las unidades de lanzamiento\n\nRecurso SDPackages: Unidades de lanzamiento (paquetes de distribución de software) y sus distribuciones a equipos.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "SDPackages",
    "method": "get",
    "path": "/api/SDPackages",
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
        "Version": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Type": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Install",
              "Copy"
            ]
          },
          "uniqueItems": true
        },
        "PanVendors_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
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
              "Inactive",
              "Links",
              "Name",
              "PanVendors_id",
              "Type",
              "Version"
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
        "name": "Version",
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
        "name": "PanVendors_id",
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
    "name": "sdpackages_get_by_id",
    "description": "Obiene una unidad de lanzamiento\n\nRecurso SDPackages: Unidades de lanzamiento (paquetes de distribución de software) y sus distribuciones a equipos.",
    "tag": "SDPackages",
    "method": "get",
    "path": "/api/SDPackages/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id de la unidad de lanzamiento"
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
              "PanVendors_id",
              "Type",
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
