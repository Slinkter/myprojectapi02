---
name: fsd-slice
description: Crea una entidad, feature, widget o página siguiendo Feature-Sliced Design y las convenciones del repo. Usar al añadir un módulo nuevo bajo src/.
---

# Nuevo slice FSD

Lee antes `docs/CONVENTIONS.md` y `docs/REUSE.md`.

1. Elige la capa: `entities` (concepto de dominio), `features` (caso de uso), `widgets` (composición de UI), `pages` (pantalla). Imports solo hacia abajo; nunca entre slices de la misma capa.
2. Estructura: `src/<capa>/<nombre-kebab>/{api,model,ui}` según haga falta, más `index.ts` como única API pública.
3. Entidad: `model/<name>Schema.ts` (Zod, tipos con `z.infer`), `model/to<Name>.ts` (mapper), `api/create<Name>Repository.ts` (recibe `HttpClient`).
4. Estado asíncrono: usa `createAsyncResource` de `@/shared/lib`; no escribas slices a mano.
5. Dependencias externas: decláralas como interfaz en el slice e inyéctalas desde `src/app/dependencies.ts`.
6. `shared/` no conoce el dominio ni contiene textos visibles.
7. Tests en `src/test/` con fakes inyectados. Termina con `pnpm check`.
