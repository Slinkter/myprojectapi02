# F8 Servidor y menores

## Checklist

- [x] Detener el `vite` obsoleto
- [x] Menores y parches; pnpm 12.26.0

## Criterio de salida

`pnpm check` en verde.

## Bitácora

| Fecha | Acción | Resultado | Commit |
| --- | --- | --- | --- |
| 2026-12-04 | Proceso 8549 ya no existía al ir a detenerlo; puertos 517x libres | n/a | n/a |
| 2026-12-04 | Menores y pnpm 12.26.0. RTK 2.16 ofrece enlazar skills de agente: denegado en pnpm-workspace.yaml | `pnpm check` exit 0, 49/49 | commit F8 |
