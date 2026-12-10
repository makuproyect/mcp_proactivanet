# syntax=docker/dockerfile:1

# ---------------------------------------------------------------------------
# Stage 1: build. Instala todas las dependencias (incluidas las de desarrollo,
# p. ej. typescript) y compila src/ a dist/.
# Las tools ya están generadas y commiteadas en src/tools/generated/, así que
# NO se ejecuta `npm run generate` aquí (no hace falta spec/swagger.json).
# ---------------------------------------------------------------------------
FROM node:20-alpine AS build

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src
RUN npm run build

# ---------------------------------------------------------------------------
# Stage 2: runtime. Imagen limpia con solo dependencias de producción y dist/.
# ---------------------------------------------------------------------------
FROM node:20-alpine AS runtime

ENV NODE_ENV=production

WORKDIR /app

# Usuario no-root dedicado para ejecutar el proceso.
RUN addgroup -S mcp && adduser -S -G mcp -h /app mcp

COPY package.json package-lock.json ./
RUN npm ci --omit=dev && npm cache clean --force

COPY --from=build /app/dist ./dist

# Valores por defecto para modo HTTP. PROACTIVANET_TOKEN NO va aquí: se inyecta en
# tiempo de ejecución (docker-compose.yml / .env / -e). MCP_HOST=0.0.0.0 es necesario
# para que el puerto publicado sea alcanzable desde fuera del contenedor.
ENV MCP_TRANSPORT=http \
    MCP_HOST=0.0.0.0 \
    PORT=3000

USER mcp

EXPOSE 3000

CMD ["node", "dist/server.js"]
