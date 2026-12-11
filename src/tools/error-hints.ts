/**
 * Pistas para errores de negocio conocidos de Proactivanet. Se añaden al mensaje de error que ve
 * el LLM para que no reintente lo mismo y sepa qué alternativa existe.
 * Solo mensajes observados en la API real; añadir aquí los nuevos.
 */

const HINTS: ReadonlyArray<{ pattern: RegExp; hint: string }> = [
  {
    pattern: /can ?not modify mobile devices/i,
    hint:
      "Este dispositivo es un móvil: la API no permite modificarlo por /api/Devices. Use las tools " +
      "mobiles_* (mobiles_get_by_id para comprobar que existe con ese id, mobiles_patch_by_id o " +
      "mobiles_put_by_id para modificarlo). Si está recorriendo una lista de devices_get, omita los móviles.",
  },
  {
    pattern: /can ?not modify stack device/i,
    hint:
      "Este dispositivo forma parte de una pila (stack) y la API no permite modificarlo. No lo " +
      "reintente: omítalo y avise al usuario de que debe cambiarse desde la consola de Proactivanet.",
  },
];

/** Pista para el mensaje de error, o undefined si no es un error conocido. */
export function hintForApiError(message: string): string | undefined {
  return HINTS.find((h) => h.pattern.test(message))?.hint;
}
