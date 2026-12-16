// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Status · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const StatusTools: ToolDefinition[] = [
  {
    "name": "status_get_by_id",
    "description": "Obtiene un estado/subestado de Incidencias/Peticiones/Problemas/Cambios/Catálogo\n\nRecurso Status: Estados y subestados de incidencias, peticiones, problemas, cambios y catálogo. Catálogo de configuración (cambia poco): úselo para traducir ids a nombres o elegir valores válidos al crear o filtrar.",
    "tag": "Status",
    "method": "get",
    "path": "/api/Status/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del estado/subestado"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Code",
              "Description",
              "Inactive",
              "IncreaseOLAUC",
              "IncreaseSLA",
              "Links",
              "Name",
              "PadStatus_id",
              "SourceElementCode",
              "Static"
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
    "name": "status_get",
    "description": "Obtiene todos los estados/subestados de Incidencias/Peticiones/Problemas/Cambios/Catálogo\n\nRecurso Status: Estados y subestados de incidencias, peticiones, problemas, cambios y catálogo. Catálogo de configuración (cambia poco): úselo para traducir ids a nombres o elegir valores válidos al crear o filtrar.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Status",
    "method": "get",
    "path": "/api/Status",
    "inputSchema": {
      "type": "object",
      "properties": {
        "PadStatus_id": {
          "type": "string",
          "description": "Filtro por id (uuid): valor exacto, \"<>,id\" o \"!null\". Para \"igual a alguno de estos ids\" use una lista separada por comas SIN el operador IN(): \"id1,id2\" (la API no admite IN(...)/BETWEEN(...) sobre campos de id, aunque sí sobre número, fecha y texto)."
        },
        "SourceElementCode": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Incidents",
              "Problems",
              "RFCs",
              "Portfolio"
            ]
          },
          "uniqueItems": true
        },
        "Code": {
          "type": "string",
          "description": "Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "Name": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "IncreaseOLAUC": {
          "type": "boolean"
        },
        "IncreaseSLA": {
          "type": "boolean"
        },
        "Inactive": {
          "type": "boolean"
        },
        "Static": {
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
              "Code",
              "Description",
              "Inactive",
              "IncreaseOLAUC",
              "IncreaseSLA",
              "Links",
              "Name",
              "PadStatus_id",
              "SourceElementCode",
              "Static"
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
        "name": "PadStatus_id",
        "in": "query",
        "required": false
      },
      {
        "name": "SourceElementCode",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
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
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "IncreaseOLAUC",
        "in": "query",
        "required": false
      },
      {
        "name": "IncreaseSLA",
        "in": "query",
        "required": false
      },
      {
        "name": "Inactive",
        "in": "query",
        "required": false
      },
      {
        "name": "Static",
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
  }
];
