// AUTO-GENERADO — no editar a mano, ejecutar `npm run generate`
// Fuente: spec/swagger.json · tag: WindowsKBs · 4 operaciones

import type { ToolDefinition } from "../types.js";

export const WindowsKBsTools: ToolDefinition[] = [
  {
    "name": "windows_kbs_patches",
    "description": "Obtiene los parches vinculados a un determinado tópico de seguridad de Windows\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "WindowsKBs",
    "method": "get",
    "path": "/api/WindowsKBs/{entity_id}/patches",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del tópico de seguridad"
        },
        "Code": {
          "type": "string"
        },
        "Name": {
          "type": "string"
        },
        "Publisher": {
          "type": "string"
        },
        "Version": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "ManualType": {
          "type": "boolean"
        },
        "Type": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Patches",
              "Applications",
              "Components",
              "Packages",
              "Suite_Applications"
            ]
          },
          "uniqueItems": true
        },
        "Platform": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Windows",
              "Unix_Linux",
              "MacOS",
              "BlackBerry",
              "Android",
              "iOS",
              "Windows_Phone"
            ]
          },
          "uniqueItems": true
        },
        "SoftSource": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "Package",
              "InferredFromProcess"
            ]
          },
          "uniqueItems": true
        },
        "Identifier": {
          "type": "string"
        },
        "PanVendors_id": {
          "type": "string",
          "format": "uuid"
        },
        "VendorName": {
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
              "Code",
              "Description",
              "Identifier",
              "Links",
              "ManualType",
              "Name",
              "PadContracts_id",
              "PadContractsName",
              "PadSuppliers_id",
              "PadSuppliersName",
              "PanVendors_id",
              "Platform",
              "Publisher",
              "SoftSource",
              "Type",
              "VendorName",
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
        "name": "Publisher",
        "in": "query",
        "required": false
      },
      {
        "name": "Version",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "ManualType",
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
        "name": "Platform",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "SoftSource",
        "in": "query",
        "required": false,
        "collectionFormat": "csv"
      },
      {
        "name": "Identifier",
        "in": "query",
        "required": false
      },
      {
        "name": "PanVendors_id",
        "in": "query",
        "required": false
      },
      {
        "name": "VendorName",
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
    "name": "windows_kbs_pcs",
    "description": "Obtiene los PCs con algún parche pendiente de instalar de un determinado tópico de seguridad de Windows\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "WindowsKBs",
    "method": "get",
    "path": "/api/WindowsKBs/{entity_id}/pcs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del tópico de seguridad"
        },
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
    "name": "windows_kbs_get_by_id",
    "description": "Obtiene un tópico de seguridad de Windows",
    "tag": "WindowsKBs",
    "method": "get",
    "path": "/api/WindowsKBs/{entity_id}",
    "inputSchema": {
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "description": "Id del tópico de seguridad"
        },
        "fields": {
          "type": "array",
          "items": {
            "type": "string",
            "enum": [
              "none",
              "Description",
              "Distribute",
              "Links",
              "Name",
              "NumPCs",
              "Title"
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
    "name": "windows_kbs_get",
    "description": "Obtiene todos los tópicos de seguridad de Windows\n\nListado paginado (limit máx. 1000, offset). La respuesta empieza con una línea [Paginación] con el total de registros: para solo contar, use limit=1.",
    "tag": "WindowsKBs",
    "method": "get",
    "path": "/api/WindowsKBs",
    "inputSchema": {
      "type": "object",
      "properties": {
        "Name": {
          "type": "string"
        },
        "Title": {
          "type": "string"
        },
        "Description": {
          "type": "string"
        },
        "Distribute": {
          "type": "boolean"
        },
        "NumPCs": {
          "type": "integer",
          "format": "int32"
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
              "Distribute",
              "Links",
              "Name",
              "NumPCs",
              "Title"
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
        "name": "Title",
        "in": "query",
        "required": false
      },
      {
        "name": "Description",
        "in": "query",
        "required": false
      },
      {
        "name": "Distribute",
        "in": "query",
        "required": false
      },
      {
        "name": "NumPCs",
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
