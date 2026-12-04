# ADR-0004: `createAsyncResource` en lugar de slices escritos a mano

- Estado: aceptado (2026-12-04)
- Contexto: dos slices duplicaban el mismo ciclo, la página pedía los datos dos veces y un `condition` descartaba búsquedas nuevas.
- Decisión: una fábrica genera thunk, reducer y selector. Cada búsqueda cancela la anterior y se ignoran respuestas antiguas. Un solo orquestador: `useUserProfile`.
- Consecuencias: menos código. La fábrica no cachea; si hiciera falta caché, evaluar RTK Query.
