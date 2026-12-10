# Despliegue en IIS (Windows Server)

Esta carpeta es una alternativa a Docker para entornos Windows Server con IIS. Ambas opciones
conviven en el repositorio: esta no toca el `Dockerfile` ni el `docker-compose.yml` de la raíz.

## Arquitectura

```
Cliente MCP --HTTPS--> IIS (443) --ARR + URL Rewrite--> http://127.0.0.1:3000/mcp --> node dist/server.js
                                                                                     (servicio Windows "ProactivanetMCP")
```

- **Node.js** corre como servicio de Windows independiente (NSSM), con reinicio automático si el proceso cae.
- **IIS** solo actúa de reverse proxy. Reenvía `/mcp` y `/health` al proceso Node y responde 404 al resto.
- Node escucha solo en `127.0.0.1:3000`, así que no es alcanzable directamente desde la red.

### Por qué reverse proxy y no iisnode

Se eligió la opción B (reverse proxy), por estos motivos:

- **iisnode está sin mantenimiento** desde hace años y no soporta bien Node modernos (20/22/24). Su
  mecanismo de named pipes e interceptación de peticiones complica el diagnóstico.
- **Streaming de MCP**: el transporte Streamable HTTP puede responder con `text/event-stream`. iisnode
  almacena las respuestas en búfer y no está diseñado para SSE; el reverse proxy de ARR con
  `responseBufferLimit="0"` reenvía los eventos en cuanto Node los emite.
- **ESM**: el proyecto es `"type": "module"`. Con reverse proxy Node arranca directamente
  `dist/server.js`, sin capa intermedia que dependa del tipo de módulo.
- **Reinicio y logs**: NSSM supervisa el proceso y escribe stdout/stderr en ficheros con rotación. Con
  iisnode, el ciclo de vida depende del app pool.

Alternativas descartadas:

- **iisnode (opción A)**: descartada por lo anterior. Se mantiene como referencia por si el equipo tiene
  un requisito de "todo dentro de IIS" y acepta sus limitaciones de streaming.
- **node-windows como servicio**: exigiría añadirlo a `package.json`, y el proyecto debe mantenerse sin
  cambios de dependencias para este despliegue. NSSM es un binario externo y no toca el repositorio.
- **Ejecutar con un script PowerShell de arranque que cargue un `.env`**: se evita. Node 20.6+ (y 22 LTS)
  carga el fichero de entorno con `--env-file`, sin dependencias ni wrapper.

## Requisitos

- Windows Server 2019, 2022 o 2025 con permisos de administrador.
- **Node.js 22 LTS** (o 20.6 o superior). Node 20 llegó a su fin de vida en abril de 2026 según el calendario
  de Node.js; por eso se recomienda 22 LTS. Se necesita 20.6+ porque el servicio usa `--env-file`.
- **git** (opcional, para clonar y actualizar; también vale copiar el repositorio).
- **IIS** con los módulos **URL Rewrite** y **Application Request Routing (ARR)**.
- **NSSM 2.24** (Non-Sucking Service Manager), binario `nssm.exe` de https://nssm.cc/download.
- Un nombre DNS (p. ej. `mcp.midominio.local`) y un certificado TLS para ese nombre, si el servicio se
  expone fuera del servidor. Se recomienda HTTPS siempre.

Comandos de PowerShell: abra **PowerShell como administrador**.

## Pasos de instalación (en orden)

### Paso 1. Instalar Node.js 22 LTS

Descargue el instalador MSI de https://nodejs.org (versión 22 LTS, 64 bits) o use winget:

```powershell
winget install --id OpenJS.NodeJS.LTS -e
```

Compruebe la versión en una **nueva** ventana de PowerShell:

```powershell
node -v    # debe mostrar v22.x (o v20.6 o superior)
npm -v
```

Ruta por defecto del binario: `C:\Program Files\nodejs\node.exe`. Los pasos siguientes la usan.

### Paso 2. Obtener el código y compilar

```powershell
git clone <URL-del-repositorio> C:\mcp-proactivanet
cd C:\mcp-proactivanet
npm ci
npm run build
```

Compruebe que existe `C:\mcp-proactivanet\dist\server.js`. `dist/` no está en git, por eso se compila aquí.
Use una ruta sin espacios, porque los comandos de NSSM de los pasos siguientes la asumen así.

### Paso 3. Crear el fichero de configuración con el token (fuera del repositorio)

El token de Proactivanet va en un fichero **fuera del repositorio**, con permisos restringidos. No se
guarda en el registro de Windows ni en `web.config`.

```powershell
New-Item -ItemType Directory -Force -Path "C:\ProgramData\ProactivanetMCP\logs" | Out-Null
Copy-Item "C:\mcp-proactivanet\deploy\iis\.env.example" "C:\ProgramData\ProactivanetMCP\proactivanet.env"
notepad "C:\ProgramData\ProactivanetMCP\proactivanet.env"
```

En el editor, sustituya como mínimo `PROACTIVANET_TOKEN` por el token real y revise `PROACTIVANET_HOST` y
`PROACTIVANET_BASE_PATH`. Deje `MCP_TRANSPORT=http`, `PORT=3000` y `MCP_HOST=127.0.0.1`: IIS espera ese
puerto.

Restrinja la lectura del fichero a SYSTEM (cuenta del servicio) y a Administradores. Se usan SIDs para que
funcione en Windows en cualquier idioma:

```powershell
icacls "C:\ProgramData\ProactivanetMCP\proactivanet.env" /inheritance:r /grant:r "*S-1-5-18:(R)" "*S-1-5-32-544:(R)"
```

Compruebe el resultado con `icacls "C:\ProgramData\ProactivanetMCP\proactivanet.env"`: solo deben aparecer
esas dos entradas.

### Paso 4. Probar el proceso Node a mano (antes de crear el servicio)

```powershell
cd C:\mcp-proactivanet
node --env-file=C:\ProgramData\ProactivanetMCP\proactivanet.env dist\server.js
```

Debe mostrar `escuchando por HTTP en http://127.0.0.1:3000/mcp`. En **otra** ventana:

```powershell
curl.exe -i http://127.0.0.1:3000/health
```

Respuesta esperada: `HTTP/1.1 200 OK` con el cuerpo `{"status":"ok"}`. Cierre el proceso con `Ctrl+C` antes de
seguir.

Si aparece `Falta PROACTIVANET_TOKEN`, el fichero no se leyó: revise la ruta y que la línea sea
`PROACTIVANET_TOKEN=...` sin espacios.

### Paso 5. Instalar NSSM y registrar el servicio

Descargue NSSM 2.24, extraiga el zip y copie `win64\nssm.exe` a una ruta estable, por ejemplo:

```powershell
New-Item -ItemType Directory -Force -Path "C:\Tools\nssm" | Out-Null
# Copie win64\nssm.exe del zip descargado a C:\Tools\nssm\nssm.exe
```

Registre el servicio. Todo el comando se hace con la ruta completa a `nssm.exe`, así no depende del `PATH`:

```powershell
$nssm = "C:\Tools\nssm\nssm.exe"
$svc  = "ProactivanetMCP"

& $nssm install $svc "C:\Program Files\nodejs\node.exe"
& $nssm set $svc AppDirectory "C:\mcp-proactivanet"
& $nssm set $svc AppParameters "--env-file=C:\ProgramData\ProactivanetMCP\proactivanet.env dist\server.js"
& $nssm set $svc DisplayName "Proactivanet MCP"
& $nssm set $svc Description "Servidor MCP de Proactivanet (HTTP, detrás de IIS)"
& $nssm set $svc Start SERVICE_AUTO_START
& $nssm set $svc AppStdout "C:\ProgramData\ProactivanetMCP\logs\stdout.log"
& $nssm set $svc AppStderr "C:\ProgramData\ProactivanetMCP\logs\stderr.log"
& $nssm set $svc AppRotateFiles 1
& $nssm set $svc AppRotateOnline 1
& $nssm set $svc AppRotateBytes 10485760
& $nssm set $svc AppExit Default Restart
& $nssm set $svc AppRestartDelay 5000
```

Qué hace cada opción:

- `AppParameters`: `--env-file` carga el token y la configuración antes de ejecutar `dist\server.js`.
- `AppExit Default Restart` y `AppRestartDelay`: si el proceso termina, NSSM lo relanza a los 5 s.
- `AppRotateBytes 10485760`: rota los logs cada 10 MB.

Inicie el servicio y compruébelo:

```powershell
& $nssm start ProactivanetMCP
Get-Service ProactivanetMCP
curl.exe -i http://127.0.0.1:3000/health
Get-Content "C:\ProgramData\ProactivanetMCP\logs\stderr.log" -Tail 20
```

El servicio debe estar `Running`. En `stderr.log` debe aparecer la línea de arranque
`proactivanet MCP v... escuchando por HTTP en http://127.0.0.1:3000/mcp`.

Por defecto el servicio corre como `LocalSystem`. Si el equipo exige una cuenta dedicada, configúrela con
`nssm set ProactivanetMCP ObjectName ".\cuenta" "contraseña"` y dé a esa cuenta lectura sobre
`proactivanet.env` y lectura/escritura sobre `C:\ProgramData\ProactivanetMCP\logs`.

### Paso 6. Instalar IIS y los módulos ARR y URL Rewrite

Instale el rol de IIS. En Windows Server:

```powershell
Install-WindowsFeature -Name Web-Server, Web-IP-Security -IncludeManagementTools
```

`Web-IP-Security` ("Restricciones de IP y dominio") es necesario para el control de acceso por IP que se
describe más abajo. En Windows 10/11 (no servidor) el equivalente es `Enable-WindowsOptionalFeature`, pero
este despliegue está pensado para Windows Server.

Instale los dos módulos. No son roles de Windows; hay que descargarlos de Microsoft:

1. **URL Rewrite 2.1**: https://www.iis.net/downloads/microsoft/url-rewrite
2. **Application Request Routing 3.0**: https://www.iis.net/downloads/microsoft/application-request-routing

Ejecute cada instalador MSI (o use Web Platform Installer si su equipo lo tiene). Al terminar, reinicie IIS:

```powershell
iisreset
```

Compruebe que los módulos están cargados. Tras reiniciar IIS, abra IIS Manager y compruebe que aparecen
"URL Rewrite" y "Application Request Routing Cache" en el nivel del servidor.

### Paso 7. Crear el sitio de IIS (carpeta vacía con solo el web.config)

El sitio no sirve contenido propio. Su carpeta física solo contiene `web.config`:

```powershell
Import-Module WebAdministration

# Carpeta física y web.config (la carpeta debe estar vacía salvo por este fichero)
New-Item -ItemType Directory -Force -Path "C:\inetpub\proactivanet-mcp" | Out-Null
Copy-Item "C:\mcp-proactivanet\deploy\iis\web.config" "C:\inetpub\proactivanet-mcp\web.config" -Force

# Permiso de lectura para el pool del sitio sobre la carpeta
icacls "C:\inetpub\proactivanet-mcp" /grant "IIS AppPool\ProactivanetMCP:(OI)(CI)RX"

# Pool sin runtime administrado: no ejecuta código .NET y reduce la superficie
New-WebAppPool -Name "ProactivanetMCP"
Set-ItemProperty "IIS:\AppPools\ProactivanetMCP" -Name managedRuntimeVersion -Value ""

# Libera el puerto 80 si el "Default Web Site" está activo
Stop-Website -Name "Default Web Site" -ErrorAction SilentlyContinue

# Sitio: ajuste -HostHeader al nombre DNS real
New-Website -Name "ProactivanetMCP" -PhysicalPath "C:\inetpub\proactivanet-mcp" `
  -ApplicationPool "ProactivanetMCP" -Port 80 -HostHeader "mcp.midominio.local" -Force
```

Si el nombre de sitio ya existe, `-Force` no lo reemplaza: elimínelo antes con
`Remove-Website -Name "ProactivanetMCP"`.

**HTTPS (obligatorio si el servicio sale del servidor).** Añada el enlace https en IIS Manager, porque
asociar el certificado por PowerShell es más propenso a errores:

1. IIS Manager > Sitios > ProactivanetMCP > **Enlaces...** > **Agregar**.
2. Tipo: `https`, puerto `443`, nombre de host `mcp.midominio.local`, seleccione el certificado.
3. Opcional: desactive el enlace `http` si no debe aceptar tráfico sin cifrar.

### Paso 8. Verificar

Desde el propio servidor, pasando por IIS:

```powershell
curl.exe -i http://mcp.midominio.local/health
```

Debe responder `200 OK` con `{"status":"ok"}`. Desde un cliente remoto, con HTTPS:

```powershell
curl.exe -i https://mcp.midominio.local/health
```

Compruebe que una ruta no permitida devuelve 404 (esto es correcto):

```powershell
curl.exe -i https://mcp.midominio.local/otra-ruta
```

Prueba del protocolo MCP (handshake `initialize`). Se usa `Invoke-RestMethod` y no `curl.exe` porque
Windows PowerShell 5.1 pierde las comillas dobles al pasar JSON a un programa nativo:

```powershell
$body = @{
  jsonrpc = "2.0"; id = 1; method = "initialize"
  params  = @{ protocolVersion = "2025-03-26"; capabilities = @{}; clientInfo = @{ name = "smoke"; version = "0" } }
} | ConvertTo-Json -Depth 5

Invoke-WebRequest -Uri "https://mcp.midominio.local/mcp" -Method Post -ContentType "application/json" `
  -Headers @{ Accept = "application/json, text/event-stream" } -Body $body -UseBasicParsing
```

Debe devolver `200` con un cuerpo JSON-RPC o un evento SSE (`data: {...}`) que contenga `result` y
`serverInfo` con `name: "proactivanet"`. Si devuelve 406 o 415, revise las cabeceras `Accept` y
`Content-Type`.

### Paso 9. Actualizar el servidor

Cuando haya cambios en el repositorio (o un swagger nuevo):

```powershell
& "C:\Tools\nssm\nssm.exe" stop ProactivanetMCP
cd C:\mcp-proactivanet
git pull
npm ci
npm run build
& "C:\Tools\nssm\nssm.exe" start ProactivanetMCP
curl.exe -i http://127.0.0.1:3000/health
```

Si llega un **swagger.json nuevo**, la regeneración de las tools se hace en un equipo de desarrollo,
no en el servidor:

1. Reemplace `spec/swagger.json` y ejecute `npm run generate`.
2. Revise el diff de `src/tools/generated/` y haga commit y push.
3. En el servidor, ejecute los pasos anteriores (`git pull`, `npm ci`, `npm run build`, reinicio).

`npm ci` necesita `package-lock.json`, que está en el repositorio. Los cambios de `proactivanet.env` no
requieren rebuild, solo reiniciar el servicio.

Para cambiar solo la configuración, edite `proactivanet.env` y reinicie:
`& "C:\Tools\nssm\nssm.exe" restart ProactivanetMCP`.

## Seguridad

- **El endpoint `/mcp` no tiene autenticación propia.** Quien lo alcance puede invocar la API de
  Proactivanet con el token del servidor. Este es el riesgo principal del despliegue.
- **Restrinja el acceso por red en IIS.** En `web.config` hay un bloque `<security><ipSecurity>` comentado.
  Descoméntelo, sustituya los rangos por los de su organización y reinicie IIS. Necesita el rol
  `Web-IP-Security` del paso 6. Si el rol no está instalado, el sitio devuelve 500.19.
- **Use HTTPS** para cualquier tráfico que salga de la máquina, porque el cliente envía datos sensibles
  (el token viaja en el servidor, pero las respuestas contienen datos de Proactivanet).
- **Permisos de `proactivanet.env`**: solo SYSTEM y Administradores, como indica el paso 3. No lo copie al
  repositorio ni a carpetas compartidas.
- Node escucha en `127.0.0.1`. No abra el puerto 3000 en el cortafuegos.
- Si necesita autenticación de usuario delante del endpoint, puede activar **Autenticación de Windows** en
  IIS (rol `Web-Windows-Auth`) para el sitio. Esto no está probado en este repositorio.

## Resolución de problemas

| Síntoma | Causa probable | Qué revisar |
|---|---|---|
| `HTTP 500.19` o `500.19 unrecognized element` en el sitio | Falta el módulo URL Rewrite o ARR, o el bloque `ipSecurity` sin el rol instalado | Paso 6 y el bloque `<security>` del web.config |
| `HTTP 502.3` o `502` al pedir `/health` | ARR no tiene el proxy habilitado, o Node no está escuchando | `curl.exe -i http://127.0.0.1:3000/health` directamente; si falla, el servicio está parado |
| `HTTP 504` en llamadas largas | Timeout del proxy superado | Suba `timeout` en `<proxy>` del web.config (actualmente `00:10:00`) |
| Servicio en estado `Paused` o reinicios continuos | Error al arrancar Node | `stderr.log`; errores típicos: `Falta PROACTIVANET_TOKEN`, `PROACTIVANET_HOST no es válido`, `Cannot find module`, puerto 3000 ocupado |
| `EADDRINUSE` en `stderr.log` | Otro proceso usa el puerto 3000 | `Get-NetTCPConnection -LocalPort 3000` y cambie `PORT` en ambos sitios (`.env` y web.config) |
| 404 para cualquier ruta distinta de `/mcp` y `/health` | Comportamiento esperado | No es un error |
| 403.14 o listado de carpeta | La carpeta del sitio no es la correcta o no tiene `web.config` | Paso 7 |

Si ARR devuelve 502 y `proxy enabled="true"` está en el web.config, abra IIS Manager, nivel servidor,
**Application Request Routing Cache > Server Proxy Settings**, y active **Enable proxy**.

Logs: `C:\ProgramData\ProactivanetMCP\logs\` (salida de Node) y los logs de IIS en
`C:\inetpub\logs\LogFiles\`. Para ver el error de URL Rewrite, active el seguimiento de solicitudes
fallidas en IIS Manager, o consulte el log de IIS con el campo `sc-status`.

## Limitaciones conocidas

- Las 9 operaciones con `multipart/form-data` (adjuntos) no funcionan todavía: el cliente solo envía JSON.
  Está documentado en el commit `Add MCP server entrypoint`.
- El modo HTTP es sin estado: una instancia de `Server` por petición. No hay sesiones entre peticiones.

## Lo que NO se ha podido probar en este entorno

El despliegue se preparó en un entorno Linux de desarrollo, sin IIS, ARR, URL Rewrite, Windows ni NSSM.
Lo verificado y lo pendiente:

**Verificado en el entorno de desarrollo:**

- `web.config` es XML bien formado (comprobado con `xmllint`).
- Con una copia de `.env.example` (token ficticio, puerto de prueba) y `node --env-file=<fichero> dist/server.js`,
  el servidor arranca en modo HTTP, `/health` devuelve 200, `initialize` por `/mcp` responde con
  `serverInfo.name = "proactivanet"` y 680 tools, y una ruta ajena devuelve 404. La salida va a stderr y
  stdout queda vacío.
- `npm run build` compila sin errores.

**Pendiente de verificar en el Windows Server real:**

1. Que IIS acepta el `web.config` (sin 500.19) con URL Rewrite y ARR instalados. Los atributos del elemento
   `<proxy>` (`timeout`, `responseBufferLimit`, `preserveHostHeader`) y el valor `responseBufferLimit="0"`
   están basados en la documentación de ARR, pero no se han probado.
2. Que ARR reenvía el tráfico SSE sin cortarlo ni bufferizarlo. Pruebe una llamada de tool que tarde varios
   segundos.
3. Que NSSM registra el servicio con los comandos del paso 5 (la sintaxis está verificada contra la
   documentación de NSSM 2.24, pero no ejecutada).
4. Que `icacls` con SIDs (`*S-1-5-18`, `*S-1-5-32-544`) y `New-WebAppPool`/`New-Website` funcionan en la
   versión concreta de Windows Server y del módulo WebAdministration.
5. El comportamiento del reinicio automático del servicio: localice el proceso que escucha en el puerto 3000
   con `Get-NetTCPConnection -LocalPort 3000 -State Listen` y deténgalo con `Stop-Process -Id <PID>` (no use
   `Stop-Process -Name node`, que afectaría a otros procesos Node). Compruebe que NSSM lo relanza.
6. El enlace HTTPS y el certificado.
7. El bloque de restricción por IP (si se activa), con una IP permitida y otra no permitida.

## Archivos de este despliegue

- `deploy/iis/web.config`: reverse proxy hacia `127.0.0.1:3000`, solo `/mcp` y `/health`.
- `deploy/iis/.env.example`: plantilla del fichero de configuración (copiar fuera del repositorio).
- `deploy/iis/README.md`: este documento.
