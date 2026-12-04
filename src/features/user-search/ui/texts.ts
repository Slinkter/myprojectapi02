import { SEARCH_LIMITS } from "../model/searchLimits";
import type { QueryKind } from "../model/validateQuery";

export const SEARCH_TEXTS = {
  inputLabel: "ID o nombre de usuario",
  placeholder: `ID (${SEARCH_LIMITS.MIN_ID}-${SEARCH_LIMITS.MAX_ID}) o usuario...`,
  submit: "Buscar",
  loading: "Buscando",
} as const;

export const QUERY_HINTS: Record<QueryKind, string> = {
  empty: "",
  id: "Buscando por ID numérico.",
  username: "Buscando por nombre de usuario.",
  outOfRange: `La API solo admite IDs del ${SEARCH_LIMITS.MIN_ID} al ${SEARCH_LIMITS.MAX_ID}.`,
};
