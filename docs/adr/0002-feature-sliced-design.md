# ADR-0002: Límites FSD verificados por el linter

- Estado: aceptado (2026-12-04)
- Contexto: `entities/user` importaba de `entities/post` y los slices se enlazaban por strings.
- Decisión: dependencias solo hacia abajo, sin imports entre slices de una capa, API pública por `index.ts` y reglas `no-restricted-imports`. La composición usuario + publicaciones vive en `features/user-profile`.
- Consecuencias: el linter detiene las violaciones; componer dos entidades exige una capa superior.
