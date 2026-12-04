import { postSchema, type Post } from "./postSchema";

/** Valida un dato externo; `null` si no cumple el contrato. */
export function toPost(raw: unknown): Post | null {
  const result = postSchema.safeParse(raw);
  return result.success ? result.data : null;
}

/** Convierte una lista y descarta los elementos inválidos. */
export function toPosts(raw: unknown): Post[] {
  if (!Array.isArray(raw)) return [];
  return raw.map(toPost).filter((post): post is Post => post !== null);
}
