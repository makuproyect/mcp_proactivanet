# Publicar mcp-proactivanet hacia Internet con TLS (nginx + Let's Encrypt)

Esta carpeta monta un reverse proxy delante del servidor MCP para poder publicarlo fuera de la
red local, con certificado TLS y una autenticación propia del proxy delante de `/mcp` (que no
tiene autenticación propia — ver el aviso en `src/server.ts`).

> **Recomendado ahora: [`../npm/`](../npm/README.md)** (Nginx Proxy Manager + login Bearer en el
> propio servidor con `MCP_AUTH_TOKEN`). Si usas esta plantilla de nginx **no combines** su
> `auth_basic` con `MCP_AUTH_TOKEN`: nginx reenvía la cabecera `Authorization: Basic` a Node, que
> esperaría un Bearer y respondería 401. Elige una: quita `auth_basic`/`auth_basic_user_file` de
> `location /mcp` y define `MCP_AUTH_TOKEN` (mejor, porque el login vive en el servidor), o deja
> `MCP_AUTH_TOKEN` vacío.

**Antes de seguir, decide si de verdad necesitas esto.** Si el cliente MCP que va a usar el
servidor está en la misma red (o conectas por VPN), usa directamente `../../docker-compose.yml`
sin publicar nada a Internet: es más simple y hay menos superficie de ataque. Esta carpeta es
para el caso en que el cliente MCP (otro servicio, otra máquina) necesita alcanzar el servidor
desde fuera de tu red.

## Qué resuelve y qué no

- **TLS**: certificado real (Let's Encrypt) para tu dominio, renovado automáticamente.
- **Autenticación delante de `/mcp`**: HTTP Basic Auth con un usuario/contraseña **propios del
  proxy, distintos del token de Proactivanet**. Sin esto, TLS por sí solo no autentica a nadie:
  cualquiera que encuentre la URL podría operar la API de Proactivanet con el token del servidor.
- **`/admin` y `/dashboard` nunca salen por aquí**: el fichero de nginx no tiene `location` para
  ellos, así que caen en el 404 por defecto. `/admin` además se autoprotege (solo acepta IPs de
  red local), pero esta es una segunda barrera independiente, a propósito.
- **Lo que esto NO hace**: no valida que quien tiene el usuario/contraseña del proxy debería
  tener acceso a Proactivanet (eso lo decides tú al repartir esa credencial), ni sustituye un
  firewall/VPN si quieres restringir por IP además de por contraseña (ver "Extra: lista de IPs"
  más abajo).

## Requisitos

- Un dominio (o subdominio) que resuelva por DNS a la IP pública de este servidor.
- Puertos 80 y 443 abiertos hacia este servidor (80 hace falta para el reto ACME de Let's
  Encrypt, aunque todo el tráfico real vaya por 443).
- `htpasswd` (paquete `apache2-utils`/`httpd-tools`) para generar la credencial del proxy, o el
  contenedor `httpd:alpine` si no quieres instalar nada en el host (ver paso 2).

## Paso 0: variables y ficheros que no se versionan

```bash
cd deploy/nginx
cp ../../.env.example ../../.env        # si no lo tenías ya: PROACTIVANET_TOKEN, etc.
cp conf.d/mcp-proactivanet.conf.example conf.d/mcp-proactivanet.conf
```

Edita `conf.d/mcp-proactivanet.conf` y sustituye **todas** las apariciones de
`CAMBIA-ESTO.example.com` por tu dominio real.

`conf.d/mcp-proactivanet.conf` y `conf.d/mcp.htpasswd` quedan fuera de git (ver `.gitignore` de
esta carpeta): el primero porque lleva tu dominio, el segundo porque es una credencial.

## Paso 1: credencial del proxy (NO el token de Proactivanet)

```bash
htpasswd -c conf.d/mcp.htpasswd operador
# o, sin instalar nada en el host:
docker run --rm httpd:alpine htpasswd -Bbn operador 'una-contraseña-larga' > conf.d/mcp.htpasswd
```

Usa un usuario/contraseña que no uses en ningún otro sitio. Repartir esta credencial equivale a
dar acceso a la API de Proactivanet con el token del servidor: trátala con la misma seriedad.

## Paso 2: primer certificado (manual, una sola vez)

Hay un problema de huevo y gallina: nginx no arranca con un `server { listen 443 ssl; ... }` si
el certificado todavía no existe, pero Let's Encrypt necesita que nginx responda en el puerto 80
para comprobar que el dominio es tuyo. La forma estándar de resolverlo:

**2.1 — Arranca solo con el bloque del puerto 80** (el que resuelve el reto ACME y redirige a
HTTPS). Comenta temporalmente el segundo `server { listen 443 ssl; ... }` completo en
`conf.d/mcp-proactivanet.conf` (selecciona desde `server {` hasta su `}` de cierre y coméntalo
con `#`, o bórralo temporalmente — lo recuperas en el paso 2.3).

**2.2 — Levanta nginx y pide el certificado:**

```bash
docker compose up -d nginx
docker compose run --rm --entrypoint certbot certbot certonly \
  --webroot -w /var/www/certbot \
  -d CAMBIA-ESTO.example.com \
  --email tu@correo.com --agree-tos --no-eff-email
```

Si todo va bien, certbot deja el certificado en el volumen `certbot-conf` (lo verás con
`docker compose run --rm --entrypoint ls certbot /etc/letsencrypt/live/CAMBIA-ESTO.example.com`).

**2.3 — Restaura el bloque de 443** que comentaste en 2.1 (debe quedar igual que en
`mcp-proactivanet.conf.example`) y recarga nginx:

```bash
docker compose exec nginx nginx -s reload
```

## Paso 3: arrancar todo

```bash
docker compose up -d --build
```

Esto construye la imagen de `mcp-proactivanet` (igual que el compose de la raíz), y arranca
`mcp-proactivanet` (sin puerto publicado al host), `nginx` (80/443) y `certbot` (renovación cada
12 h; no reemite nada hasta que el certificado esté cerca de caducar).

## Comprobación

```bash
curl -i https://CAMBIA-ESTO.example.com/mcp                         # 401 (sin credenciales)
curl -i -u operador:tu-contraseña https://CAMBIA-ESTO.example.com/mcp -X POST -d '{}' \
  -H 'Content-Type: application/json'                               # llega a Node
curl -i https://CAMBIA-ESTO.example.com/admin                       # 404: no tiene location
curl -i https://CAMBIA-ESTO.example.com/dashboard                   # 404: no tiene location
curl -i https://CAMBIA-ESTO.example.com/health                      # 200, sin autenticar
```

La configuración (auth_basic + proxy sin búfer para el streaming + que `/admin` y `/dashboard`
nunca llegan a Node) se validó en este repositorio contra una instancia real del servidor, en
HTTP plano (sin dominio/certificado real, que esta sandbox no puede obtener). La emisión del
certificado en sí —pasos 2.1 a 2.3— sigue el procedimiento estándar de certbot+nginx, pero no se
ha podido probar aquí contra un dominio real: pruébalo primero en un entorno de staging de Let's
Encrypt si quieres verificarlo sin gastar los límites de emisión reales (`certbot certonly
--staging ...`).

## Extra: restringir también por IP (recomendado si conoces quién llama)

Si sabes de antemano qué IPs van a llamar a `/mcp` (una oficina, otro servidor fijo), añade esto
dentro del `location /mcp { ... }` de `conf.d/mcp-proactivanet.conf`, antes de `auth_basic`:

```nginx
allow 203.0.113.0/24;   # sustituye por tu rango real
deny all;
```

Así, aunque alguien robe la contraseña del proxy, tendría que llamar además desde una IP
permitida. Si el llamador tiene IP dinámica (p. ej. un servicio en la nube de terceros), esto no
es viable y toca quedarse solo con la autenticación.

## Baneo automático por intentos de login (fail2ban)

Ya hay una defensa básica integrada: `limit_req_zone` en `conf.d/mcp-proactivanet.conf.example`
limita a ~5 peticiones/seg (ráfaga 10) cualquier IP que golpee `/mcp`, aunque acierte la
contraseña. Eso frena ráfagas, pero no **banea** a quien falla el usuario/contraseña repetidas
veces — para eso hace falta fail2ban, corriendo en el host (no dentro de un contenedor, porque
necesita poder tocar el firewall del host).

Esta carpeta ya trae lo necesario en `fail2ban/`:
- `fail2ban/filter.d/mcp-proactivanet.conf`: reconoce las respuestas `401` a `/mcp` en el log.
- `fail2ban/jail.d/mcp-proactivanet.local`: banea 1h tras 5 fallos en 10 min.

Pasos:

1. El log de `/mcp` ya sale por bind mount a `deploy/nginx/logs/` (ver `docker-compose.yml`),
   no en un volumen nombrado de Docker, precisamente para que fail2ban —en el host— pueda leerlo
   por una ruta de fichero normal.
2. Instala fail2ban en el host: `apt-get install fail2ban` (Debian/Ubuntu) o el equivalente de tu
   distro.
3. Copia los dos ficheros a su sitio y sustituye `CAMBIA-ESTO` en el jail por la ruta absoluta
   real de este checkout en el servidor:
   ```bash
   sudo cp fail2ban/filter.d/mcp-proactivanet.conf /etc/fail2ban/filter.d/
   sudo sed "s#CAMBIA-ESTO#$(cd ../.. && pwd)#" fail2ban/jail.d/mcp-proactivanet.local \
     | sudo tee /etc/fail2ban/jail.d/mcp-proactivanet.local
   sudo systemctl restart fail2ban
   ```
4. Comprueba que el jail está activo: `sudo fail2ban-client status mcp-proactivanet`.

El jail banea en la cadena `DOCKER-USER` de iptables (`banaction = iptables-multiport`,
`chain = DOCKER-USER`): nginx corre en Docker y el tráfico hacia sus puertos publicados pasa por
`FORWARD`, no por `INPUT`, que es la cadena por defecto de fail2ban y no bloquearía nada aquí. Así
el baneo corta la IP en el firewall del host antes de que llegue a nginx. No se ha
probado en vivo en esta sandbox (no corre fail2ban aquí), pero el filtro sí se validó contra una
línea de log real con el formato `combined` por defecto de nginx (ver comprobación de regex más
abajo si cambias el formato del log).

**Nota**: si personalizas `log_format` en nginx (en vez del `combined` por defecto), revisa que
el filtro siga encontrando `<HOST>` y el código `401` en la posición esperada — pruébalo con
`fail2ban-regex /ruta/al/log fail2ban/filter.d/mcp-proactivanet.conf` antes de confiar en él.

## Renovación y logs

- Renovación: automática, cada 12 h, vía el contenedor `certbot` de este compose. Para forzarla:
  `docker compose run --rm --entrypoint certbot certbot renew --webroot -w /var/www/certbot`.
- Logs de nginx: `docker compose logs -f nginx`.
- Si cambias `conf.d/mcp-proactivanet.conf`, recarga sin cortar conexiones:
  `docker compose exec nginx nginx -s reload`.
