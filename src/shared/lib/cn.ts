import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/** Registra los tokens propios para que los conflictos entre clases se resuelvan bien. */
const twMerge = extendTailwindMerge({
  extend: { theme: { text: ["display"], radius: ["control", "card"] } },
});

/** Combina clases de Tailwind resolviendo conflictos. */
export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}
