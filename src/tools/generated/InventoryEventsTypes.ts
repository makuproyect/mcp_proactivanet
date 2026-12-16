// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: InventoryEventsTypes · 2 operaciones

import type { ToolDefinition } from "../types.js";

export const InventoryEventsTypesTools: ToolDefinition[] = [
  {
    "name": "inventory_events_types_get_by_id",
    "description": "Obtiene un tipo de evento del inventario\n\nRecurso InventoryEventsTypes: Tipos de eventos del inventario. Catálogo de configuración (cambia poco): úselo para traducir ids a nombres o elegir valores válidos al crear o filtrar.",
    "tag": "InventoryEventsTypes",
    "method": "get",
    "path": "/api/InventoryEventsTypes/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del tipo de evento"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Description",
              "ElementType",
              "Enabled",
              "EnabledPanel",
              "EventType",
              "GenerateIncidents",
              "InternalName",
              "Links",
              "Source"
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
    "name": "inventory_events_types_get",
    "description": "Obtiene todos los tipos de eventos del inventario\n\nRecurso InventoryEventsTypes: Tipos de eventos del inventario. Catálogo de configuración (cambia poco): úselo para traducir ids a nombres o elegir valores válidos al crear o filtrar.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "InventoryEventsTypes",
    "method": "get",
    "path": "/api/InventoryEventsTypes",
    "inputSchema": {
      "type": "object",
      "properties": {
        "EventType": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "InternalName": {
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
        "ElementType": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "PC",
              "Device"
            ]
          },
          "uniqueItems": true
        },
        "Description": {
          "type": "string",
          "description": "Filtro de texto: coincidencia EXACTA. Use % como comodín: \"%texto%\" (contiene), \"texto%\" (empieza por). Sin resultados con un valor exacto no prueba que no exista: repita con %texto% antes de crear nada."
        },
        "Enabled": {
          "type": "boolean"
        },
        "EnabledPanel": {
          "type": "boolean"
        },
        "GenerateIncidents": {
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
              "ElementType",
              "Enabled",
              "EnabledPanel",
              "EventType",
              "GenerateIncidents",
              "InternalName",
              "Links",
              "Source"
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
        "name": "EventType",
        "in": "query",
        "required": false
      },
      {
        "name": "InternalName",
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
        "name": "ElementType",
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
        "name": "Enabled",
        "in": "query",
        "required": false
      },
      {
        "name": "EnabledPanel",
        "in": "query",
        "required": false
      },
      {
        "name": "GenerateIncidents",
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
