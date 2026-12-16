// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Types · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const TypesTools: ToolDefinition[] = [
  {
    "name": "types_get_by_id",
    "description": "Obtiene un tipo de Incidencias/Peticiones/Cambios\n\nRecurso Types: Tipos de incidencias, peticiones y cambios. Catálogo de configuración (cambia poco): úselo para traducir ids a nombres o elegir valores válidos al crear o filtrar.",
    "tag": "Types",
    "method": "get",
    "path": "/api/Types/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del tipo"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "AppliesToIncidents",
              "AppliesToKB",
              "AppliesToProblems",
              "AppliesToRequests",
              "AppliesToRFCs",
              "CodePrefix",
              "Description",
              "Inactive",
              "Links",
              "Name",
              "ShowInPortal",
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
    "name": "types_get",
    "description": "Obtiene todos los tipos de Incidencias/Peticiones/Cambios\n\nRecurso Types: Tipos de incidencias, peticiones y cambios. Catálogo de configuración (cambia poco): úselo para traducir ids a nombres o elegir valores válidos al crear o filtrar.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Types",
    "method": "get",
    "path": "/api/Types",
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
        "Sort": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "ShowInPortal": {
          "type": "boolean"
        },
        "AppliesToIncidents": {
          "type": "boolean"
        },
        "AppliesToRequests": {
          "type": "boolean"
        },
        "AppliesToProblems": {
          "type": "boolean"
        },
        "AppliesToRFCs": {
          "type": "boolean"
        },
        "AppliesToKB": {
          "type": "boolean"
        },
        "CodePrefix": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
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
              "AppliesToIncidents",
              "AppliesToKB",
              "AppliesToProblems",
              "AppliesToRequests",
              "AppliesToRFCs",
              "CodePrefix",
              "Description",
              "Inactive",
              "Links",
              "Name",
              "ShowInPortal",
              "Sort"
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
        "name": "Sort",
        "in": "query",
        "required": false
      },
      {
        "name": "ShowInPortal",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToIncidents",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToRequests",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToProblems",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToRFCs",
        "in": "query",
        "required": false
      },
      {
        "name": "AppliesToKB",
        "in": "query",
        "required": false
      },
      {
        "name": "CodePrefix",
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
  }
];
