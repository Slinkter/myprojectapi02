/** Minúsculas y sin acentos, para comparar texto sin distinguirlos. */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");
}
