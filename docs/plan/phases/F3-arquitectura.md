# F3 Arquitectura

## Checklist

- [ ] Cliente HTTP y repositorios inyectados desde `app/`
- [ ] `createAsyncResource` sustituye slices y thunks; gana la última petición
- [ ] Un solo orquestador y un solo mapeo por respuesta
- [ ] `user` y `post` desacoplados; API pública por `index.ts`; límites en ESLint
- [ ] `shared/` sin dominio ni textos fijos; URL por entorno; `AppError`
- [ ] Nombres estándar aplicados
- [ ] Sin logs de depuración, barrels rotos ni código muerto

## Criterio de salida

`pnpm check` en verde y `shared/` sin imports hacia arriba.

## Bitácora

| Fecha | Acción | Resultado | Commit |
| --- | --- | --- | --- |
