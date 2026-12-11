import type { PaginationInfo } from "../client/proactivanet-client.js";

/**
 * Resumen de paginación para el LLM. Sin esto, la API devuelve el total en cabeceras
 * (X-Total-Count) que el LLM nunca ve, y para contar tiene que recorrer páginas a ciegas.
 * Devuelve null si la respuesta no es de un listado paginado.
 */
export function describePagination(
  status: number,
  pagination: PaginationInfo | undefined,
  returnedItems: number | undefined,
  requestedOffset: number | undefined,
): string | null {
  if (!pagination && status !== 206) return null;
  const offset = requestedOffset ?? (pagination?.rangeStart !== undefined ? pagination.rangeStart : 0);
  const count = pagination?.count ?? returnedItems;
  const parts: string[] = [];
  if (pagination?.total !== undefined) parts.push(`total=${pagination.total}`);
  if (count !== undefined) parts.push(`devueltos=${count}`);
  parts.push(`offset=${offset}`);

  let next: string;
  if (pagination?.nextOffset !== undefined) {
    next = `siguiente página: offset=${pagination.nextOffset}${pagination.nextLimit !== undefined ? `, limit=${pagination.nextLimit}` : ""}`;
  } else if (pagination?.total !== undefined && count !== undefined) {
    next = offset + count < pagination.total ? `siguiente página: offset=${offset + count}` : "no hay más páginas";
  } else if (status === 206) {
    next = "respuesta parcial (HTTP 206): hay más elementos, pida la siguiente página con offset";
  } else {
    next = "no hay más páginas";
  }
  return `[Paginación] ${parts.join(", ")}; ${next}.`;
}
