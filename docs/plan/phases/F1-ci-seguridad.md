# F1 CI y seguridad

## Checklist

- [ ] `packageManager` fijado y compatible con la versión de Node del CI
- [ ] `zod` >= 4.6.6
- [ ] `deploy.yml`: acciones por SHA, permisos mínimos, compuertas y deploy oficial de Pages
- [ ] Manual (dueño): Settings → Pages → Source = GitHub Actions, antes de mergear

## Criterio de salida

`pnpm install --frozen-lockfile` y `pnpm audit --prod` sin vulnerabilidades altas.

## Bitácora

| Fecha | Acción | Resultado | Commit |
| --- | --- | --- | --- |
