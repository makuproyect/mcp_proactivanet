# Publicar mcp-proactivanet hacia Internet con Nginx Proxy Manager (NPM)

Opción **recomendada** para publicar el servidor fuera de tu red:

- **Login en el propio servidor**: token Bearer (`MCP_AUTH_TOKEN`). Sin
  `Authorization: Bearer <token>` válido, `/mcp` responde `401` antes de tocar Proactivanet.
  Como vive en la app, protege igual detrás de NPM, de nginx o de IIS, y también si alguien
  expone el puerto 3000 por error.
- **Nginx Proxy Manager delante** solo para lo que mejor hace: certificado TLS de Let's Encrypt
  desde su interfaz, lista de IPs opcional, y bloquear `/admin` y `/dashboard`.

> ¿Por qué no usar la Access List con usuario/contraseña de NPM? Basic Auth y Bearer usan la
> misma cabecera `Authorization`: con una Access List con usuarios, el Bearer nunca llegaría al
> servidor. Además, el login quedaría solo en el proxy y el servidor seguiría abierto por
> detrás. Una Access List **solo de IPs** (sin usuarios) sí es compatible.

## Qué clientes MCP pueden conectarse así

- Con `MCP_AUTH_TOKEN` (cabecera Bearer): Claude Code (terminal y pestaña Code de la app),
  Claude Desktop vía `mcp-remote`, VS Code, Cursor, n8n, scripts propios.
- Con OAuth (opcional, ver "Conector en el chat de Claude" más abajo): los **conectores
  personalizados** del chat de Claude (claude.ai, app de escritorio y móvil), que no admiten
  cabeceras propias.

## Requisitos

- Un dominio (o subdominio) que apunte por DNS a la IP pública del servidor.
- Puertos 80 y 443 abiertos hacia el servidor (80 hace falta para el reto de Let's Encrypt).
- Docker con Compose.

## Paso 1: token del cliente MCP (NO el token de Proactivanet)

Genera un token largo y aleatorio (mínimo 32 caracteres; si es más corto el servidor no arranca):

```bash
openssl rand -hex 32
```

Añádelo al `.env` de la raíz del repo, junto a `PROACTIVANET_TOKEN` y el resto:

```bash
cp -n .env.example .env    # si no lo tenías ya
# editar .env:
MCP_AUTH_TOKEN=<el valor generado>
```

- **Rotación sin corte**: admite varios separados por comas (`MCP_AUTH_TOKEN=nuevo,viejo`).
  Reparte el nuevo, y cuando todos los clientes lo usen, quita el viejo y reinicia.
- **Multi-instancia**: `PROACTIVANET_<ID>_MCP_AUTH_TOKEN` da a `/mcp/<id>` un token propio que
  **sustituye** al genérico en esa ruta (así quien tiene el token de `demo` no entra en `prod`).
  Funciona también para instancias dadas de alta en `/admin` (la variable se lee del entorno del
  proceso).
- Si alguna ruta `/mcp*` queda sin token aplicable, el servidor lo avisa al arrancar con una
  línea `AVISO: ... SIN login`. Revisa los logs tras el primer arranque.

## Paso 2: arrancar el stack

```bash
cd deploy/npm
docker compose up -d --build
docker compose logs mcp-proactivanet | grep -E "Login|AVISO"   # debe decir "Login de /mcp habilitado"
```

Esto levanta:
- `mcp-proactivanet`, **sin puerto publicado al host**: solo NPM lo alcanza por la red `mcp-npm`.
- `npm` (Nginx Proxy Manager) en 80/443, y su panel en el puerto 81 **solo en localhost del
  host**.

### Si ya tienes NPM en otro compose

Borra el servicio `npm` de `docker-compose.yml` y conecta `mcp-proactivanet` a la red de tu NPM:

```yaml
networks:
  mcp-npm:
    external: true
    name: <nombre-de-la-red-de-tu-npm>   # docker network ls
```

En el paso 3, "Forward Hostname" sigue siendo `mcp-proactivanet`.

## Paso 3: configurar el Proxy Host en NPM

Abre el panel. Desde tu equipo, con un túnel SSH:

```bash
ssh -L 8181:127.0.0.1:81 usuario@servidor
```

Luego abre `http://localhost:8181`. La primera vez NPM pide crear el usuario administrador
(cámbialo por uno con contraseña fuerte).

**Hosts → Proxy Hosts → Add Proxy Host**

| Pestaña | Campo | Valor |
|---|---|---|
| Details | Domain Names | `mcp.tu-dominio.com` |
| Details | Scheme | `http` |
| Details | Forward Hostname / IP | `mcp-proactivanet` |
| Details | Forward Port | `3000` |
| Details | Block Common Exploits | ✅ |
| Details | Websockets Support | no hace falta |
| Details | Access List | `Publicly Accessible`, o una lista **solo de IPs** (ver más abajo) |
| SSL | SSL Certificate | `Request a new SSL Certificate` (Let's Encrypt) |
| SSL | Force SSL, HTTP/2 Support, HSTS Enabled | ✅ |
| Advanced | Custom Nginx Configuration | pega el contenido de [`advanced.conf`](advanced.conf) |

El bloque de `advanced.conf` hace tres cosas:
1. **`/admin` y `/dashboard` responden 404 en el propio NPM**, sin llegar a Node. Importante:
   detrás de un proxy, Node ve la IP privada del contenedor de NPM, y la de `X-Forwarded-For` es
   falsificable, así que el filtro de "solo red local" de `/admin` no es suficiente por sí solo
   en este montaje.
2. **`/mcp` sin búfer** (respuestas SSE en streaming) y con timeouts de 600 s.
3. **`X-Forwarded-For` = IP real del cliente**, sobrescribiendo la que mande el cliente, para que
   las métricas no registren IPs falseadas.

### Opcional: restringir también por IP

Si conoces las IPs de los clientes, crea en **Access Lists** una lista con solo reglas
`allow`/`deny` (**sin** usuarios en la pestaña Authorization) y asígnala al Proxy Host. O
descomenta el bloque `allow`/`deny` dentro de `location /mcp` en `advanced.conf`. Así, quien
robe el token tendría que llamar además desde una IP permitida.

## Paso 4: comprobar

```bash
D=https://mcp.tu-dominio.com
T=<tu MCP_AUTH_TOKEN>
H='-H Content-Type:application/json -H Accept:application/json,text/event-stream'
B='{"jsonrpc":"2.0","id":1,"method":"tools/list"}'

curl -s -o /dev/null -w '%{http_code}\n' $H -X POST -d "$B" $D/mcp                              # 401
curl -s -o /dev/null -w '%{http_code}\n' $H -X POST -d "$B" -H "Authorization: Bearer $T" $D/mcp # 200
curl -s -o /dev/null -w '%{http_code}\n' $D/admin                                               # 404
curl -s -o /dev/null -w '%{http_code}\n' $D/dashboard                                           # 404
curl -s -o /dev/null -w '%{http_code}\n' $D/health                                              # 200
```

## Paso 5: conectar el cliente MCP

**Claude Code**:

```bash
claude mcp add --transport http proactivanet https://mcp.tu-dominio.com/mcp --header "Authorization: Bearer <tu MCP_AUTH_TOKEN>"
```

**Claude Desktop** (`claude_desktop_config.json`, vía `mcp-remote`):

```json
{
  "mcpServers": {
    "proactivanet": {
      "command": "npx",
      "args": ["-y", "mcp-remote", "https://mcp.tu-dominio.com/mcp",
               "--header", "Authorization:${AUTH_HEADER}"],
      "env": { "AUTH_HEADER": "Bearer <tu MCP_AUTH_TOKEN>" }
    }
  }
}
```

(El valor con espacio, `Bearer <token>`, va en `env` y no en `args` porque algunos clientes,
sobre todo en Windows, parten los argumentos por los espacios.)

**Multi-instancia**: misma forma, con la URL `https://mcp.tu-dominio.com/mcp/<id>` y el token de
esa instancia si le diste uno propio.

## Conector en el chat de Claude (OAuth)

Para añadirlo en Claude → Configuración → Conectores → **Añadir conector personalizado**:

1. En el `.env` del servidor (en el homelab, `/etc/mcp-proactivanet.env`):
   ```bash
   OAUTH_ISSUER=https://mcp.tu-dominio.com   # URL pública, solo esquema y host
   OAUTH_USER=operador
   OAUTH_PASSWORD=<openssl rand -base64 24>  # mínimo 12 caracteres, solo para esto
   ```
   Reinicia y comprueba en el log: `OAuth habilitado (issuer ...)`.
2. El `advanced.conf` ya incluye `location /oauth/`. Si lo pegaste antes de este cambio, vuelve a
   pegarlo. `/.well-known/oauth-*` lo reenvía el `location /` de NPM sin configuración extra.
3. En Claude, como URL del conector pon la ruta MCP completa, p. ej.
   `https://mcp.tu-dominio.com/mcp/cadm`. Pulsa **Conectar**: se abre la pantalla de login de tu
   servidor; usuario y contraseña de `OAUTH_USER`/`OAUTH_PASSWORD` → **Permitir**.

Cómo funciona: el `401` de `/mcp` indica dónde están los metadatos OAuth (RFC 9728); Claude se
registra solo (RFC 7591), hace el login con PKCE y recibe un token ligado a esa ruta (`/mcp/cadm`
no sirve para `/mcp/prod`), válido 1 hora y que renueva solo durante 30 días. `MCP_AUTH_TOKEN`
sigue funcionando a la vez para Claude Code.

Seguridad:
- Solo se permite volver a `claude.ai`, `claude.com` y localhost tras el login
  (`OAUTH_ALLOWED_REDIRECT_HOSTS`): nadie puede registrar un cliente propio para quedarse con un
  token tuyo.
- 5 logins fallidos desde una IP en 15 min la bloquean 15 min; además los 401 del login entran en
  el filtro de fail2ban.
- Los tokens se guardan solo como hash en `data/oauth.json` (0600); sobreviven a los reinicios.
  Para invalidar todos los conectores de golpe: para el servicio, borra ese fichero y arranca.
- Las llamadas de un conector vienen de los servidores de Anthropic, no de tu red: si restringes
  `/mcp` por IP, el conector deja de funcionar.

## fail2ban: banear tras varios 401

Los `401` (token incorrecto en `/mcp` y contraseña incorrecta en el login OAuth) los genera el servidor y NPM los registra en `deploy/npm/data/logs/proxy-host-<N>_access.log`
(formato propio de NPM, distinto del `combined` de nginx: por eso hay un filtro específico).

```bash
sudo apt-get install fail2ban
sudo cp fail2ban/filter.d/mcp-proactivanet-npm.conf /etc/fail2ban/filter.d/
sudo sed "s#CAMBIA-ESTO#$(cd ../.. && pwd)#" fail2ban/jail.d/mcp-proactivanet-npm.local \
  | sudo tee /etc/fail2ban/jail.d/mcp-proactivanet-npm.local
sudo systemctl restart fail2ban
sudo fail2ban-client status mcp-proactivanet-npm
```

- El jail banea en la cadena **`DOCKER-USER`** de iptables, no en `INPUT` (el valor por
  defecto). NPM corre en Docker y el tráfico hacia sus puertos pasa por `FORWARD`, así que un
  baneo en `INPUT` no bloquearía nada.
- Por defecto: 5 fallos en 10 min → baneo de 1 h. Ajusta `maxretry`/`findtime`/`bantime` en el
  jail. Si varios usuarios legítimos salen por la misma IP (NAT), un baneo los afecta a todos.
- Comprueba el filtro contra tu log real antes de confiar en él (por si tu versión de NPM cambia
  el formato):
  ```bash
  fail2ban-regex data/logs/proxy-host-1_access.log fail2ban/filter.d/mcp-proactivanet-npm.conf
  ```

## Qué se validó y qué no

Validado en el entorno de desarrollo, sin Docker (no había daemon disponible):
- El login Bearer del servidor: tests unitarios, y en vivo contra el servidor compilado. Sin
  token → 401 con `WWW-Authenticate: Bearer`; token incorrecto → 401; token correcto → respuesta
  MCP; token propio por instancia; token corto → el proceso no arranca.
- `advanced.conf`: `nginx -t` y en vivo con nginx, incluido en un bloque `server` que imita el que
  genera NPM (con su `location /` y su `log_format proxy`). `/mcp` con Bearer → 200 en streaming;
  sin Bearer → 401; `/admin` (incluso con `X-Forwarded-For` falso de red privada) y `/dashboard`
  → 404; `/health` → 200.
- El filtro de fail2ban, con `fail2ban-regex`, contra ese log real en formato NPM: detecta solo
  los 401 de `/mcp` y `/mcp/<id>` (también IPv6), e ignora un intento de inyectarlo en la URL. La
  jail se interpretó con `fail2ban-client -d` y genera las reglas en `DOCKER-USER`.

**No probado**: el contenedor real de NPM con `docker compose up`, la emisión del certificado
(requiere un dominio público), y fail2ban baneando contra tráfico real.
