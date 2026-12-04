# ADR-0003: Inversión de dependencias desde `app/`

- Estado: aceptado (2026-12-04)
- Contexto: los módulos importaban un cliente HTTP y una URL concretos.
- Decisión: `createHttpClient` y los repositorios son fábricas; `app/dependencies.ts` las compone y el store las entrega como `extraArgument`.
- Consecuencias: los tests usan implementaciones falsas; cambiar de backend toca un archivo.
