# F3 Arquitectura

## Checklist

- [x] Cliente HTTP y repositorios inyectados desde `app/`
- [x] `createAsyncResource` sustituye slices y thunks; gana la última petición
- [x] Un solo orquestador y un solo mapeo por respuesta
- [x] `user` y `post` desacoplados; API pública por `index.ts`; límites en ESLint
- [x] `shared/` sin dominio ni textos fijos; URL por entorno; `AppError`
- [x] Nombres estándar aplicados
- [x] Sin logs de depuración, barrels rotos ni código muerto

## Criterio de salida

`pnpm check` en verde y `shared/` sin imports hacia arriba.

## Bitácora

| Fecha | Acción | Resultado | Commit |
| --- | --- | --- | --- |
| 2026-12-04 | Nueva estructura FSD; `createHttpClient`, repositorios, `createAsyncResource` | `pnpm check`: exit 0; `shared/` compila copiado de forma aislada; ESLint bloquea imports hacia arriba | commit F2–F5 |
| 2026-12-04 | Cambios respecto al plan: orquestador único `useUserProfile` (sin `useUserSearch`); sin recurso de directorio (el listado solo se pide al buscar por username); `env` vive en `app/config` para que `shared/` no tenga valores de la app; tokens `golden-*` sustituidos por la escala estándar de Tailwind | Documentado | commit F2–F5 |
