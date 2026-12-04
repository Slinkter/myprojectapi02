# ADR-0006: Actualización mayor y salida de `eslint-plugin-react`

- Estado: aceptado (2026-12-04)
- Contexto: Vite, Vitest, React, jsdom y ESLint estaban una o más versiones mayores atrás. `eslint-plugin-react` solo admitía hasta ESLint 9.
- Decisión: Vite 8, Vitest 5, React 19 y ESLint 10 con configuración plana, sin `eslint-plugin-react`. TypeScript se queda en 6.0 (typescript-eslint exige `<6.1`) y `@types/node` en 22.
- Consecuencias: se pierden reglas como `react/jsx-key` y `react/jsx-no-target-blank`, que hay que cuidar en revisión. El bundle crece unos 21 kB gzip, sobre todo por React 19. Se requiere Node >= 22.22.2.
