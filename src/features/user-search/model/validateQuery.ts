import { isNumericId } from "@/entities/user";
import { SEARCH_LIMITS } from "./searchLimits";

export type QueryKind = "empty" | "id" | "username" | "outOfRange";

export function validateQuery(query: string): QueryKind {
  const term = query.trim();
  if (!term) return "empty";
  if (!isNumericId(term)) return "username";
  const id = Number(term);
  return id < SEARCH_LIMITS.MIN_ID || id > SEARCH_LIMITS.MAX_ID ? "outOfRange" : "id";
}
