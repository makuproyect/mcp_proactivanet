# Spec de la API de Proactivanet

`swagger.json` es el contrato OpenAPI/Swagger 2.0 completo exportado desde Proactivanet
(Administración -> Gestión de accesos -> API REST).

## Cómo actualizarlo

Cuando Proactivanet publique una versión nueva del API (nuevos métodos, campos, etc.):

1. Exporta el nuevo swagger desde el formulario de activación del API.
2. Reemplaza este archivo: `spec/swagger.json`.
3. Regenera las tools del MCP:

   ```bash
   npm run generate
   ```

4. Revisa el diff en `src/tools/generated/` antes de hacer commit.
5. Reconstruye el contenedor Docker (o redeploy en IIS) para que los cambios tomen efecto.

No se edita `swagger.json` a mano: siempre se reemplaza completo por la exportación oficial.
