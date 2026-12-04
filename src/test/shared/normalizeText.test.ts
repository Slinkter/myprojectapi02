import { cn, normalizeText } from "@/shared/lib";

describe("utilidades", () => {
  it("normaliza mayúsculas y acentos", () => {
    expect(normalizeText("ÁRBOL Niño")).toBe("arbol nino");
  });

  it("resuelve conflictos de clases", () => {
    expect(cn("px-2", false, "px-4")).toBe("px-4");
  });
});
