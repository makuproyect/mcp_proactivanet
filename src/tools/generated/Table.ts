// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Table · 1 operaciones

import type { ToolDefinition } from "../types.js";

export const TableTools: ToolDefinition[] = [
  {
    "name": "table_data",
    "description": "Obtiene los datos de una tabla/listado especifico de la aplicacion\n\nRecurso Table: Datos de una tabla o listado específico de la aplicación (consulta genérica). Solo lectura.\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "Table",
    "method": "get",
    "path": "/api/table/data",
    "inputSchema": {
      "type": "object",
      "properties": {
        "url": {
          "type": "string"
        },
        "numPag": {
          "type": "string",
          "description": "Obsoleto Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "numRegs": {
          "type": "string",
          "description": "Obsoleto Filtro: valor exacto, o con operador: \">=,10\", \"<,5\", \"<>,3\", \"IN(1,2,3)\", \"BETWEEN(1,10)\", \"!null\" (no vacío)."
        },
        "labelAsName": {
          "type": "boolean"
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
        }
      },
      "required": [
        "url"
      ],
      "additionalProperties": false
    },
    "parameters": [
      {
        "name": "url",
        "in": "query",
        "required": true
      },
      {
        "name": "numPag",
        "in": "query",
        "required": false
      },
      {
        "name": "numRegs",
        "in": "query",
        "required": false
      },
      {
        "name": "labelAsName",
        "in": "query",
        "required": false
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
      }
    ],
    "contentType": "application/json"
  }
];
