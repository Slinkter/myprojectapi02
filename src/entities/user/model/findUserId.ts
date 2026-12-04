import { normalizeText } from "@/shared/lib";
import type { User } from "./userSchema";

export const isNumericId = (query: string): boolean => /^\d+$/.test(query);

/** Busca por nombre de usuario sin distinguir mayúsculas ni acentos. */
export function findUserIdByUsername(username: string, users: readonly User[]): number | null {
  const target = normalizeText(username.trim());
  return users.find((user) => normalizeText(user.username) === target)?.id ?? null;
}
