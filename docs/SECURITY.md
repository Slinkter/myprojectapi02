# Seguridad

## Controles
- CSP inyectada en el build (`vite.config.ts`); Zod en modo `jitless` para no necesitar `eval`.
- `referrer` estricto; enlaces externos con `rel="noopener noreferrer"`.
- Datos externos validados con Zod; React escapa el contenido.
- CI con permisos mínimos, acciones por SHA, lockfile congelado y `pnpm audit --prod`.
- Sin secretos: la API es pública. Toda variable `VITE_*` queda visible en el navegador.

## Riesgos aceptados
- GitHub Pages no permite cabeceras: no hay `frame-ancestors` ni HSTS propios.
- El correo se muestra tal como llega; no se valida su formato.
- El audit solo cubre dependencias de producción.
