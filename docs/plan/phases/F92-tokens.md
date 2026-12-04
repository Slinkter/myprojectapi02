# F12 Tokens

## Checklist

- [x] Capturas antes
- [x] `tokens.css` y `base.css` en `shared/ui/styles`
- [x] Test de contraste en ambos temas

## Criterio de salida

`pnpm check` en verde y contraste AA comprobado.

## Bitácora

| Fecha | Acción | Resultado | Commit |
| --- | --- | --- | --- |
| 2026-12-04 | Capturas antes sobre preview | guardadas fuera del repo | commit F12 |
| 2026-12-04 | Tokens y base en `shared/ui/styles`; `cn` registra `text-display` y los radios | `pnpm check` exit 0 | commit F12 |
| 2026-12-04 | Contraste AA desde los tokens | Falló 1 par (rojo como borde en oscuro, 2.78:1); se añade `line-danger`; todos pasan | commit F12 |
