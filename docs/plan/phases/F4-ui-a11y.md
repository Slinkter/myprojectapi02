# F4 UI y accesibilidad

## Checklist

- [x] Metadatos de `index.html` y favicon
- [x] CSP y `referrer` en el build
- [x] Un `<main>`, skip link, `<h1>`, landmarks y textos en español
- [x] Formulario de búsqueda accesible y sin búsqueda en hover
- [x] Sin enlaces muertos ni falsos controles; error inicial visible
- [x] Fuente, animaciones, `.glass`, `dvh`, padding y tipografía fluida

## Criterio de salida

Revisión en navegador a 320 px y en modo oscuro.

## Bitácora

| Fecha | Acción | Resultado | Commit |
| --- | --- | --- | --- |
| 2026-12-04 | Chrome headless sobre `pnpm preview`: 1280 px y 320 px, modo oscuro, red bloqueada | Una petición por recurso; 1 `main`, 1 `h1`; sin scroll horizontal; Inter cargada; favicon 200; consola sin mensajes tras activar `z.config({ jitless: true })` | commit F2–F5 |
