# F14 Catálogo y documentación

## Checklist

- [x] Catálogo `design-system.html`
- [x] `DESIGN_SYSTEM.md`, ADR-0007 y documentos actualizados
- [x] `shared/` aislado compila y genera sus clases
- [x] Verificación final en navegador

## Criterio de salida

Verificado en navegador; el build no incluye el catálogo.

## Bitácora

| Fecha | Acción | Resultado | Commit |
| --- | --- | --- | --- |
| 2026-12-04 | Catálogo `design-system.html`, `DESIGN_SYSTEM.md`, ADR-0007, versión 3.2.0 | `pnpm check` exit 0; 110/110; el build no incluye el catálogo | commit F14 |
| 2026-12-04 | `shared/` copiado y compilado aislado | tsc y build OK; el CSS genera utilidades y tokens | commit F14 |
| 2026-12-04 | Chrome headless: app (preview) y catálogo (dev del usuario en 5173), claro y oscuro, 1280 y 320 px | Sin scroll horizontal ni consola con errores; catálogo sin controles menores de 44 px. Corregida regresión de interlineado en `Text` | commit F14 |
