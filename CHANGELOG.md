# Changelog

Formato basado en [Keep a Changelog](https://keepachangelog.com/es-ES/1.0.0/) y [SemVer](https://semver.org/lang/es/).

## [3.2.0] - 2026-12-04

### Añadido
- Design system: tokens semánticos, variantes de `Button`, `Heading`, `Text`, `TextLink`, `Skeleton`, catálogo de desarrollo y `docs/DESIGN_SYSTEM.md`.
- Tests de contraste AA y de uso de tokens.

### Cambiado
- Componentes migrados a tokens; ajustes de color para cumplir contraste.

---

## [3.1.0] - 2026-12-04

### Cambiado
- React 19, Vite 8, Vitest 5, jsdom 31, ESLint 10 (configuración plana), pnpm 12.26 y menores al día.
- Requiere Node >= 22.22.2.

### Eliminado
- `eslint-plugin-react`, `.eslintrc.cjs` y el `localStorage` simulado de los tests.

---

## [3.0.0] - 2026-12-04

### Cambiado
- Migración completa a TypeScript estricto.
- Arquitectura FSD desacoplada: repositorios inyectados y `createAsyncResource`.
- Renombrado estándar de componentes, funciones y archivos.
- Deploy con las acciones oficiales de GitHub Pages; pnpm 12.

### Añadido
- Documentación de software (ARD, ADR, SRS, SDD y guías), plan por fases y cobertura de tests.

### Corregido
- Doble petición al cargar, error inicial oculto, búsqueda al pasar el cursor y envío con Enter.
- Accesibilidad (idioma, `main` único, `h1`), modo oscuro, favicon y enlaces muertos.
- Vulnerabilidad de `zod` (GHSA-mrhx-c7xc-m3w5).

### Eliminado
- PropTypes, `gh-pages`, enlace "Leer más" y documentación obsoleta.

---

## [2.1.0] - 2026-04-09

### Added
- **React 19 Patterns**: Implemented `useTransition` and `useDeferredValue` for better UX and Concurrent Mode support.
- **Suspense Support**: Added Suspense integration to StateBoundary component.
- **Card Composition**: New Card components with CardHeader, CardContent, and CardFooter slots.
- **Documentation System**: Complete documentation overhaul with master README_TECHNICAL.md and ASCII diagrams.
- **New Shared Components**: EmptyState, Typography, PageContainer, FormElements.

### Changed
- **Performance Optimization**: Removed unnecessary memoization (`useMemo` on hook returns), derived state during render.
- **State Management**: Eliminated redundant `useEffects`, simplified state derivation with `useMemo`.
- **Documentation**: Consolidated 16+ redundant files into organized docs/ folder, removed src/docs/ duplicates.
- **Code Cleanup**: Replaced `flex-grow` with `grow`, removed console.log debug statements.

### Fixed
- **Lint Issues**: Fixed unused variables, ensured 0 warnings.
- **Component Props**: Improved Card component to support custom `as` prop for element polymorphism.

---

## [2.0.0] - 2026-03-05

### Added
- **Clean Architecture & DDD:** Separation of application services and mappers to sanitize data and keep business logic independent of UI (`user-service.js`, `user.mappers.js`).
- **Professional i18n System:** Hierarchical internationalization using a `t()` hook with dot-notation support for scalable multi-language contexts.
- **Pedagogical Excellence:** Created a doctoral-grade documentation ecosystem (`MASTERCLASS_INGENIERIA.md`, `CURSO_TESTING.md`, `QUE_ES_MCP.md`) turning the project into a senior teaching tool.

### Changed
- **Infrastructure Refactoring:** Complete isolation of the external API (`api.config.js` migrated to `api-client.js`).
- **Error Management:** Implemented error handling based on HTTP status codes to protect the domain.
- **Clean Code Standardization:** Applied systematic use of **Early Returns** and universal `camelCase`/`PascalCase` naming conventions to reduce cognitive load.

## [0.1.0] - 2026-04-11
### Added
- Implemented local development security layer with Husky and Lint-staged.
- Configured pre-commit hooks for linting and pre-push hooks for testing.
- Created GitHub Actions CI/CD pipeline for automated security audits, builds, testing, and deployment to GitHub Pages.
- Added caching support to CI/CD pipeline for faster execution.
