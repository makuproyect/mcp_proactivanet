/**
 * Pistas para errores de negocio conocidos de Proactivanet. Se añaden al mensaje de error que ve
 * el LLM para que no reintente lo mismo y sepa qué alternativa existe.
 * Solo mensajes observados en la API real; añadir aquí los nuevos.
 */

const HINTS: ReadonlyArray<{ pattern: RegExp; hint: string | ((m: RegExpExecArray) => string) }> = [
  {
    pattern: /can ?not modify mobile devices/i,
    hint:
      "Este dispositivo es un móvil: la API no permite modificarlo por /api/Devices. No dé por hecho que su id " +
      "en Mobiles es el mismo: búsquelo con mobiles_get filtrando por Name, Serial o IMEI y modifíquelo con " +
      "mobiles_patch_by_id usando el id que devuelva. Si está recorriendo devices_get, omita los móviles.",
  },
  {
    // 404 de una operación sobre un elemento concreto: el id no existe en ESE recurso.
    pattern: /No data found on (\w+) with (PATCH|PUT|DELETE|POST)/i,
    hint: (m) =>
      `No existe ningún elemento en ${m[1]} con ese id: probablemente es un id de otro recurso o no existe. ` +
      `No invente ni reutilice ids entre recursos: obtenga el id correcto con la tool de listado de ${m[1]} ` +
      "(filtrando por nombre u otro dato) y no reintente con este.",
  },
  {
    pattern: /ElementAssociated_id must have value/i,
    hint:
      "Si cambia AssociatedTo (PC, User, Device) debe indicar en la MISMA operación ElementAssociated_id con " +
      "el id de ese PC, usuario o dispositivo. Si no quiere cambiar la asociación, no incluya AssociatedTo.",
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
  for (const { pattern, hint } of HINTS) {
    const match = pattern.exec(message);
    if (match) return typeof hint === "string" ? hint : hint(match);
  }
  return undefined;
}
