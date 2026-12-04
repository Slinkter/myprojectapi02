import { readFileSync } from "node:fs";
import { resolve } from "node:path";

const css = readFileSync(resolve(process.cwd(), "src/shared/ui/styles/tokens.css"), "utf8");

const readTokens = (selector: string): Record<string, string> => {
  const block = css.split(`${selector} {`)[1]?.split("}")[0] ?? "";
  return Object.fromEntries([...block.matchAll(/--ds-([\w-]+):\s*(#[0-9a-f]{6});/g)].map((m) => [m[1], m[2]]));
};

const light = readTokens(":root");
const themes = { claro: light, oscuro: { ...light, ...readTokens(":root.dark") } };

const luminance = (hex: string) => {
  const [r, g, b] = [1, 3, 5].map((start) => {
    const channel = parseInt(hex.slice(start, start + 2), 16) / 255;
    return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r! + 0.7152 * g! + 0.0722 * b!;
};

const contrast = (a: string, b: string) => {
  const [high, low] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (high! + 0.05) / (low! + 0.05);
};

/** [primer plano, fondo, mínimo WCAG 2.2 AA] */
const PAIRS: Array<[string, string, number]> = [
  ["content", "canvas", 4.5],
  ["content", "surface", 4.5],
  ["content-muted", "canvas", 4.5],
  ["content-muted", "surface", 4.5],
  ["accent", "canvas", 4.5],
  ["accent", "surface", 4.5],
  ["danger-content", "canvas", 4.5],
  ["danger-content", "surface", 4.5],
  ["on-primary", "primary", 4.5],
  ["on-primary", "primary-hover", 4.5],
  ["on-secondary", "secondary", 4.5],
  ["on-secondary", "secondary-hover", 4.5],
  ["on-danger", "danger", 4.5],
  ["on-danger", "danger-hover", 4.5],
  ["on-accent", "accent-solid", 4.5],
  ["on-brand", "brand-from", 4.5],
  ["on-brand", "brand-via", 4.5],
  ["on-brand", "brand-to", 4.5],
  ["on-brand-muted", "brand-via", 4.5],
  ["line-control", "canvas", 3],
  ["line-control", "surface", 3],
  ["focus", "canvas", 3],
  ["focus", "surface", 3],
  ["line-danger", "surface", 3],
  ["line-danger", "canvas", 3],
];

describe.each(Object.entries(themes))("contraste en tema %s", (_name, tokens) => {
  it.each(PAIRS)("%s sobre %s alcanza %s:1", (foreground, background, minimum) => {
    expect(tokens[foreground], foreground).toBeDefined();
    expect(tokens[background], background).toBeDefined();
    expect(contrast(tokens[foreground]!, tokens[background]!)).toBeGreaterThanOrEqual(minimum);
  });
});
