# ADR-0001: Migrar a TypeScript

- Estado: aceptado (2026-12-04)
- Contexto: los contratos dependían de JSDoc y de un `zodToPropTypes` que devolvía `PropTypes.any`.
- Decisión: TypeScript estricto; los tipos de DTO salen de `z.infer`; se eliminan PropTypes. Versión `~6.0` porque typescript-eslint 8 no admite la 7.
- Consecuencias: errores en compilación y reutilización más segura. Subir a TypeScript 7 depende de typescript-eslint (ver ADR-0006).
