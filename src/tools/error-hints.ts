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
  {
    // PUT /api/Portfolio/{id}/pipeline|construction|production|rejected|retired fuera de orden.
    pattern: /Portfolio does not exists? or it'?s status is incompatible with the action/i,
    hint:
      "El servicio no cumple lo que exige este cambio de fase. El ciclo de vida va en orden: Nuevo (New) → " +
      "portfolio_pipeline (Evaluación) → portfolio_construction (Construcción) → portfolio_production " +
      "(Producción); portfolio_retired retira y portfolio_rejected rechaza. Para pasar a producción debe estar " +
      "en construcción o retirado Y tener una categoría relacionada marcada por defecto " +
      "(portfolio_post_related_categories_by_id con SetAsDefault=true). Compruebe la fase con " +
      "portfolio_get_by_id (Status) y las categorías con portfolio_get_related_categories_by_id; corrija lo " +
      "que falte y vuelva a intentarlo.",
  },
  {
    pattern: /at least two categories located within the same route/i,
    hint:
      "El servicio ya tiene una categoría relacionada en la misma rama del árbol (una ascendiente o " +
      "descendiente de la que intenta añadir). Revise las ya asociadas con " +
      "portfolio_get_related_categories_by_id y relacione solo una categoría por rama.",
  },
  {
    pattern: /PadCategories_id[^"\]]*Field value does not exists? or is not valid/i,
    hint:
      "PadCategories_id no es una categoría válida para servicios: debe ser el id de una categoría " +
      "existente y activa del árbol de categorías (búsquela con categories_get). No use ids de otros " +
      "recursos ni categorías dadas de baja.",
  },
  {
    // GET /api/Incidents/{id}/sources: error interno de la API con algunas fuentes (valor nulo).
    pattern: /El objeto que acepta valores Null debe tener un valor|Nullable object must have a value/i,
    hint:
      "Es un fallo interno de la API de Proactivanet al leer este registro (un valor nulo que no comprueba): " +
      "el dato es DESCONOCIDO, no vacío. No lo interprete como \"sin fuentes\" ni \"sin datos\", no lo " +
      "reintente e indique al usuario que ese registro no se pudo leer.",
  },
  {
    pattern: /Status not compatible with the CI type/i,
    hint:
      "El estado elegido no es válido para ese tipo de CI. Consulte los estados de la CMDB con cmdbstatus_get " +
      "y el tipo con citypes_get_by_id, y use un estado admitido por ese tipo.",
  },
  {
    pattern: /ManualWarranty is true, is mandatory set value in WarrantyEndDate/i,
    hint:
      "Este PC tiene garantía manual (ManualWarranty=true). Fallo conocido de la API: al cambiar CUALQUIER " +
      "campo exige WarrantyEndDate y solo la acepta si es distinta de la guardada. Rodeo: en la misma " +
      "petición añada /ManualWarranty=true y /WarrantyEndDate con la misma fecha pero otra hora (p. ej. " +
      "T12:00:00), y después restaure la hora original con otro PATCH y compruébelo leyendo el PC. Avise " +
      "al usuario si la restauración falla.",
  },
  {
    pattern: /Path not found/i,
    hint:
      "Ese campo no se puede modificar por PATCH en este recurso, aunque aparezca en el GET. No lo reintente " +
      "con otro formato: indíquelo al usuario o busque la operación específica (p. ej. un subrecurso o una acción).",
  },
  {
    // Un filtro IN(...)/BETWEEN(...) mal formado (paréntesis sin cerrar, valor cortado) que haya
    // llegado a la API sin pasar por la validación del cliente: el valor literal no es un id/fecha/número válido.
    // También aparece, bien formado y con un solo valor, cuando IN()/BETWEEN() se usa sobre un campo
    // de id (uuid): la API no lo admite ahí aunque sí sobre número, fecha y texto (ver checkFilterValue).
    pattern: /Cannot parse string '([^']*)' into \w+ for property '(\w+)'/i,
    hint: (m) =>
      /^(IN|BETWEEN)\(/i.test(m[1] ?? "")
        ? `El filtro "${m[2]}" usa IN(...)/BETWEEN(...) sobre un campo de id (uuid): la API de Proactivanet no ` +
          "admite ese operador ahí, aunque el filtro esté bien escrito. Para \"igual a alguno de estos ids\" use " +
          "una lista separada por comas SIN el envoltorio IN(), p. ej. \"id1,id2\"; para un id exacto, solo el valor."
        : `El valor "${m[1]}" enviado para el filtro "${m[2]}" no es válido: parece un filtro IN(...)/BETWEEN(...) ` +
          "mal formado (paréntesis sin cerrar o cortado a mitad) o un id/fecha/número con formato incorrecto. " +
          "Revise el valor completo del filtro antes de reintentar; no repita la misma llamada sin corregirlo.",
  },
  {
    pattern: /Problem does not exist or is archived/i,
    hint:
      "Ese Problem_id no existe o está archivado: no se puede anotar. No reintente con el mismo id; " +
      "compruebe el id con problems_get (filtrando por nombre u otro dato) antes de volver a llamar.",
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
