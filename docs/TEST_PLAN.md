# Plan de pruebas

| Nivel | Qué cubre | Carpeta |
| --- | --- | --- |
| Unidad | HTTP, recurso asíncrono, utilidades, tema | `src/test/shared` |
| Dominio | Mappers, repositorios | `src/test/entities` |
| Caso de uso y componente | `loadProfile`, `SearchForm` | `src/test/features` |
| Integración | Aplicación completa con HTTP falso | `src/test/pages` |

- Dobles: `src/test/fakes.ts` (`createFakeHttp`); no se mockean módulos.
- Umbral de cobertura: 80 % en `shared/lib`, `shared/api` y `model/` (se exige en CI).
- `src/test/setup.ts` sustituye `localStorage` (Node 26 define uno vacío) y `matchMedia`.

## Pendiente
Pruebas E2E (Playwright), accesibilidad automatizada (axe) y medición de contraste y Core Web Vitals.

## Revisión manual antes de publicar
Búsqueda por ID y nombre, Enter, usuario inexistente, red bloqueada y reintento, 320 px, modo oscuro, consola sin errores.
