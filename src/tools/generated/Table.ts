// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: Table · 1 operaciones

import type { ToolDefinition } from "../types.js";

export const TableTools: ToolDefinition[] = [
  {
    "name": "table_data",
    "description": "Obtiene los datos de una tabla/listado especifico de la aplicacion",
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
          "type": "integer",
          "format": "int32",
          "description": "Obsoleto"
        },
        "numRegs": {
          "type": "integer",
          "format": "int32",
          "description": "Obsoleto"
        },
        "labelAsName": {
          "type": "boolean"
        },
        "offset": {
          "type": "integer",
          "description": "Rango de datos - Desplazamiento (En la API: \"$offset\")"
        },
        "limit": {
          "type": "integer",
          "description": "Rango de datos - Límite (En la API: \"$limit\")"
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
