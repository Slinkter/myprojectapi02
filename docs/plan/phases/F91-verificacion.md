# F11 Documentación y verificación

## Checklist

- [x] Documentación, ADR-0006 y CHANGELOG 3.1.0
- [x] Instalación limpia, `check`, cobertura, audit y outdated
- [x] Chrome headless en `dev` y `preview`
- [x] Comparar tamaño del bundle

## Criterio de salida

Verificado en `dev` y `preview`.

## Bitácora

| Fecha | Acción | Resultado | Commit |
| --- | --- | --- | --- |
| 2026-12-04 | Documentación, ADR-0006, CHANGELOG y versión 3.1.0 | OK | commit F11 |
| 2026-12-04 | Instalación limpia, `check`, cobertura, audit, outdated, peers | 49/49; 100 % líneas, 95.45 % ramas; sin vulnerabilidades; solo quedan atrás TypeScript 7 y `@types/node` 26, a propósito | commit F11 |
| 2026-12-04 | Chrome headless en `dev` y `preview` | Flujos correctos; sin overlay ni errores. En dev la carga inicial pide dos veces por StrictMode (la primera se cancela); en producción, una | commit F11 |
| 2026-12-04 | Bundle JS | 309.95 → 386.37 kB (gzip 98.08 → 119.76). Con Vite 8 era 307.43: el aumento llega con React 19 | commit F11 |
