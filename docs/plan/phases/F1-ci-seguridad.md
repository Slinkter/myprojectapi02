# F1 CI y seguridad

## Checklist

- [x] `packageManager` fijado y compatible con la versión de Node del CI
- [x] `zod` >= 4.6.6
- [x] `deploy.yml`: acciones por SHA, permisos mínimos, compuertas y deploy oficial de Pages
- [!] Manual (dueño): Settings → Pages → Source = GitHub Actions, antes de mergear

## Criterio de salida

`pnpm install --frozen-lockfile` y `pnpm audit --prod` sin vulnerabilidades altas.

## Bitácora

| Fecha | Acción | Resultado | Commit |
| --- | --- | --- | --- |
| 2026-12-04 | `packageManager` pnpm@12.23.0 (engines: node >=18), workflow sin `version`, acciones por SHA, deploy con `deploy-pages`, se quita `gh-pages` | Validado en local; el CI real se comprueba tras el push | commit de F1 |
| 2026-12-04 | `zod` 4.3.6 → 4.6.7 | `pnpm install --frozen-lockfile` OK, `pnpm audit --prod`: No known vulnerabilities; lint OK, 47/47 tests, build OK | commit de F1 |
| 2026-12-04 | Bloqueada: fuente de GitHub Pages | Solo el dueño puede cambiarla en Settings → Pages antes de mergear | n/a |
