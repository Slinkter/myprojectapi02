# F2 TypeScript

## Checklist

- [x] TypeScript 6, typescript-eslint 8 y tipos
- [x] `tsconfig.json` estricto y configs de Vite/Vitest en TS
- [x] Scripts `typecheck` y `check`; paso en CI
- [x] Código migrado; sin `prop-types` ni `zod-to-prop-types`

## Criterio de salida

`pnpm check` en verde.

## Bitácora

| Fecha | Acción | Resultado | Commit |
| --- | --- | --- | --- |
| 2026-12-04 | TS 6.0.3, typescript-eslint 8, configs en TS; migración hecha junto con F3 para no escribir cada archivo dos veces | `pnpm check`: exit 0 | commit F2–F5 |
