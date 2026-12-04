# Plan de pruebas

| Nivel | Qué cubre | Carpeta |
| --- | --- | --- |
| Unidad | HTTP, recurso asíncrono, utilidades, tema | `src/test/shared` |
| Dominio | Mappers, repositorios | `src/test/entities` |
| Caso de uso y componente | `loadProfile`, `SearchForm` | `src/test/features` |
| Integración | Aplicación completa con HTTP falso | `src/test/pages` |

- Design system: contraste AA calculado desde los tokens, variantes de componentes y prohibición de colores de paleta.
- Dobles: `src/test/fakes.ts` (`createFakeHttp`); no se mockean módulos.
- Umbral de cobertura: 80 % en `shared/lib`, `shared/api` y `model/` (se exige en CI).
- `src/test/setup.ts` sustituye `matchMedia`, que jsdom no implementa.

## Pendiente
Pruebas E2E (Playwright), accesibilidad automatizada (axe) sobre la página renderizada y medición de Core Web Vitals.

## Revisión manual antes de publicar
Búsqueda por ID y nombre, Enter, usuario inexistente, red bloqueada y reintento, 320 px, modo oscuro, consola sin errores.
