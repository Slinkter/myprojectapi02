# F9 Vite 8 y Vitest 5

## Checklist

- [x] Vite 8 y plugin-react 6
- [x] Vitest 5, coverage 5, jsdom 31 y jest-dom 8

## Criterio de salida

`pnpm check` y cobertura en verde.

## Bitácora

| Fecha | Acción | Resultado | Commit |
| --- | --- | --- | --- |
| 2026-12-04 | Vite 8.4.1 y plugin-react 6.3.1; imports de config con extensión; esbuild ya no se usa (se quita `allowBuilds`) | `pnpm check` exit 0 | commit F9 |
| 2026-12-04 | Vitest 5.1.2, jsdom 31, jest-dom 8; se elimina el `localStorage` en memoria; `engines.node >=22.22.2`; `.vitest/` ignorado | 49/49; cobertura 100 % líneas, 95.45 % ramas | commit F9 |
