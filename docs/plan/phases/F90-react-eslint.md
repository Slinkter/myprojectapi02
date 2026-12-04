# F10 React 19 y ESLint 10

## Checklist

- [x] React 19.3 y tipos
- [x] `eslint.config.js` plano sin `eslint-plugin-react`
- [x] Import prohibido sigue fallando
- [x] Reglas de react-hooks 7 resueltas en el código

## Criterio de salida

`pnpm check` en verde y límites FSD comprobados.

## Bitácora

| Fecha | Acción | Resultado | Commit |
| --- | --- | --- | --- |
| 2026-12-04 | React 19.3.1 y tipos; sin cambios de código necesarios | `pnpm check` exit 0, 49/49 | commit F10 |
| 2026-12-04 | ESLint 10.16 plano, react-hooks 7, react-refresh 0.5; se quita `eslint-plugin-react` | 0 errores; 4 imports prohibidos y `console.log` bloqueados en sondas; las reglas nuevas no señalaron nada | commit F10 |
