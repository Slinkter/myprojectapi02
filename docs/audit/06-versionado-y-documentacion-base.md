# 06 — Versionado, Gobernanza y Reconciliación Documental

**Proyecto:** `myprojectapi02` (UserApp Pro)  
**Disciplina:** Arquitectura de Software  
**Fecha:** 2026-12-02  

---

## 1. Diagnóstico de *Doc Drift* (Desfase Documentación vs. Código Real)

El repositorio presenta **tres árboles documentales paralelos** (`docs/`, `src/docs/`, `src/src/docs/`) y múltiples contradicciones entre manifiestos y código fuente (`A-12`, `A-16`):

| Artefacto | Qué afirma actualmente | Realidad verificada en código | Acción recomendada |
| :--- | :--- | :--- | :--- |
| `package.json:4` | `"version": "0.0.0"` | `CHANGELOG.md:8` declara `2.1.0`; `docs/README.md:4` declara `2.0.0`. | Sincronizar `package.json`, `CHANGELOG.md` y `docs/README.md` bajo una versión SemVer real (p. ej. `1.0.0` o `2.1.0` tras baseline). |
| `CHANGELOG.md:8,20-21,41` | Versión `2.1.0` (`2026-04-09`), `2.0.0` (`2026-03-05`), `0.1.0` (`2026-04-11` — orden cronológico invertido); afirma *"removed src/docs/ duplicates"* y *"removed console.log debug statements"*. | `src/docs/` sigue existiendo con 7 archivos; `src/src/docs/` existe con 6 subcarpetas vacías; hay 12 `console.log`/`warn` `[DEBUG: ...]` activos en `user-service.js`, `search-engine.js` y `user.mappers.js`. | Corregir orden cronológico, eliminar `src/docs/` y `src/src/docs/` tras consolidar, y limpiar logs `[DEBUG:]`. |
| `README.md:6,33,44,90` | Declara **Tailwind 3.4**, páginas `UserListPage` y `UserDetailPage`, widgets `UserHeader` y `UserPostsList`, y licencia `MIT` en archivo `LICENSE`. | Usa **Tailwind CSS v4** (`@tailwindcss/vite ^4.2.2`), la única página es `UserSearchPage.jsx`, el widget es `UserView.jsx`, y **no existe archivo `LICENSE`** en la raíz. | Actualizar `README.md` al stack real (Tailwind v4, estructura FSD real) y crear `LICENSE`. |
| `src/README.md:10-14` | Enlaza a `docs/1_INICIO_Y_ALCANCE/...` relativo a `src/` (`src/docs/`). | Duplica el índice de documentación dentro de `src/`. | Eliminar `src/README.md`, `src/docs/` y `src/src/docs/` dejando `docs/` en raíz como única fuente de verdad. |
| `docs/README.md:48-57` vs `docs/` | Lista 6 archivos en `docs/`, omitiendo `docs/6_TECHNICAL_ASSETS/FUTURE_ROADMAP.md` y `docs/audit/`. | Existen `docs/6_TECHNICAL_ASSETS/FUTURE_ROADMAP.md` y `docs/audit/`. | Actualizar el índice maestro `docs/README.md`. |
| `docs/README_TECHNICAL.md:6` y `CHANGELOG.md:43` | Afirman uso de **Husky** y hooks locales (`pre-commit`, `pre-push`). | No existe directorio `.husky/` ni dependencia `husky`/`lint-staged`/`commitlint` en `package.json`. | Instalar y configurar Husky + Commitlint + lint-staged o retirar esa afirmación de la doc. |
| `index.html:2,5,7` | `lang="en"`, `/vite.svg`, `<title>MyProjectApi02</title>`. | La interfaz completa está en español bajo la marca **UserApp Pro**. | Actualizar a `lang="es"` y `<title>UserApp Pro</title>`. |

### Inventario de los 3 Árboles Documentales
1. **`docs/` (Raíz — Fuente de verdad recomendada):** 7 archivos (`README.md`, `README_TECHNICAL.md`, `DIAGRAMS.md`, `MIGRATION_PLAN.md`, `PERFORMANCE.md`, `THEME.md`, `6_TECHNICAL_ASSETS/FUTURE_ROADMAP.md`) + `docs/audit/`.
2. **`src/docs/` (Árbol duplicado/legado):** 7 archivos (`1_INICIO_Y_ALCANCE/PROJECT_OVERVIEW.md`, `2_REQUERIMIENTOS/FUNCTIONAL_REQUIREMENTS.md`, `3_ARQUITECTURA_Y_DISEÑO/ARCHITECTURE.md`, `4_DESARROLLO_E_IMPLEMENTACION/DEVELOPMENT_GUIDE.md`, `6_TECHNICAL_ASSETS/{PROMPT_MOBILE,TECHNICAL_PROMPT,WORK_PLAN}.md`).
3. **`src/src/docs/` (Árbol fantasma):** 6 carpetas vacías (`1_INICIO_Y_ALCANCE` .. `6_TECHNICAL_ASSETS`) sin archivos.

---

## 2. Política de Versionado (SemVer 2.0.0)

Adoptar **Semantic Versioning 2.0.0** (`MAJOR.MINOR.PATCH`) con `package.json` como fuente única de verdad:
- **`MAJOR` (`X.0.0`)**: Cambios incompatibles en arquitectura, contratos de estado Redux, variables de entorno requeridas o migración de framework (ej. Vite → Next.js).
- **`MINOR` (`0.X.0`)**: Nuevas funcionalidades retrocompatibles (ej. búsqueda fuzzy, nuevas vistas, integración BFF AI-First).
- **`PATCH` (`0.0.X`)**: Corrección de bugs, parches de seguridad (`zod`), limpieza de deuda técnica o mejoras de documentación/accesibilidad.

---

## 3. Estrategia de Ramas (GitHub Flow Ligero)

El repositorio ya cuenta con `main` y `gh-pages` (`origin/gh-pages`), además de ramas locales históricas de refactor (`refactor/phase-1-analysis` .. `phase-5-testing-hardening`). Se recomienda estandarizar **GitHub Flow**:

| Rama | Propósito | Reglas de Protección |
| :--- | :--- | :--- |
| `main` | Rama principal estable y desplegable. Todo push dispara `.github/workflows/deploy.yml`. | Prohibido push directo para cambios de código; requiere PR verde (`security-audit` + `build-and-test`). |
| `feat/<slug>` | Nuevas funcionalidades (ej. `feat/fuzzy-user-search`). | Parte de `main`, se integra vía Squash & Merge. |
| `fix/<slug>` | Corrección de bugs o parches (ej. `fix/double-user-fetch`). | Parte de `main`, requiere test de regresión. |
| `docs/<slug>` | Actualizaciones documentales y ADRs. | Puede omitir tests de UI si no toca `src/`, pero pasa lint. |
| `chore/<slug>` | Dependencias, CI/CD, limpieza de deuda técnica. | Pasa `pnpm audit --prod`, `pnpm lint`, `pnpm test`, `pnpm build`. |
| `gh-pages` | Rama de artefactos estáticos generada automáticamente por CI (`deploy.yml:53-58`). | Solo escritura por `github-actions[bot]`. |

---

## 4. Convención de Commits (Conventional Commits)

En el historial reciente (`git log -n 10 --oneline`) conviven commits válidos (`fix: resolve circular dependencies...`, `feat: complete CI/CD automation...`) con commits fuera de estándar como `a1463303 update`.

Formato obligatorio: `<type>(<scope>): <descripción imperativa en minúsculas>`
- **Tipos permitidos:** `feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `build`, `ci`, `chore`.
- **Scopes sugeridos:** `user`, `post`, `search`, `store`, `shared`, `ui`, `ci`, `deps`, `docs`.
- **Automatización recomendada:** Añadir `@commitlint/cli`, `@commitlint/config-conventional` y `husky` para validar mensajes en `commit-msg` y ejecutar `pnpm lint` en `pre-commit`.

---

## 5. Artefactos Faltantes de Gobernanza

| Artefacto | Estado Actual | Prioridad | Propósito |
| :--- | :--- | :---: | :--- |
| `LICENSE` | **Ausente** (referenciado en `README.md:9,90`) | Alta | Formalizar la licencia MIT declarada en el README. |
| `.husky/` + `commitlint.config.js` | **Ausente** (afirmado en `CHANGELOG.md:43`) | Media | Hacer cumplir Conventional Commits y lint pre-commit localmente. |
| `.github/PULL_REQUEST_TEMPLATE.md` | **Ausente** | Media | Checklist de PR (lint, tests, FSD, sin `console.log` debug, sin secretos). |
| `CONTRIBUTING.md` | **Ausente** | Baja | Guía rápida de ramas, SemVer, FSD y comandos `pnpm`. |
