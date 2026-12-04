# 13 — Reporte del Experto en QA (`myprojectapi02`)

> **Fecha:** 2026-12-02  
> **Rol:** Experto en QA (Calidad de Software, Testing y Confiabilidad)  
> **Modo:** Auditoría de solo lectura (sin modificaciones a `src/` ni `package.json`)

---

## 1. Resumen Ejecutivo y Scorecard QA

### Métricas Base Verificadas (Fase 1)
- `pnpm lint`: **exit 0** (`0` warnings con `--max-warnings 0` según [`package.json:9`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L9)).
- `pnpm test`: **exit 0** — **8 archivos de test ejecutados, 47 tests aprobados en 5.99s** (entorno `jsdom` configurado en [`vitest.config.js:9`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/vitest.config.js#L9)).
- `pnpm test:coverage`: **Bloqueado / No ejecutable** — `@vitest/coverage-v8` no está instalado en [`package.json:29-45`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L29-L45) aunque el script `"test:coverage": "vitest run --coverage"` existe en [`package.json:16`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L16).

### Conteo de Hallazgos y Puntuación
| Severidad | Cantidad | Penalización (Fórmula Plan §0) |
| :--- | :---: | :---: |
| **Crítico** | 0 | `0 × 25 = 0` |
| **Alto** | 3 | `3 × 10 = 30` |
| **Medio** | 5 | `5 × 3 = 15` |
| **Bajo** | 3 | `3 × 1 = 3` |
| **Total** | **11** | **−48 pts → Scorecard QA: 52 / 100** |

---

## 2. Inventario de la Suite Actual (`src/test/`)

El directorio `src/test/` contiene **10 archivos** (2 de infraestructura + 8 suites de test):

| Archivo | Tipo | Casos (`it`) | Qué prueba realmente | Observaciones |
| :--- | :--- | :---: | :--- | :--- |
| [`src/test/setup.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/setup.js) | Setup | — | Importa `@testing-library/jest-dom` y ejecuta `cleanup()` en `afterEach`. | Correcto. |
| [`src/test/test-utils.jsx`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/test-utils.jsx) | Helper | — | `createMockStore`, `renderWithProviders`, `renderHookWithProviders` con `user`, `post` y `ui` reducers. | Subutilizado por `UserSearchPage.test.jsx`. |
| [`src/test/domain/post.mappers.test.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/domain/post.mappers.test.js) | Dominio | 6 | `mapPost` y `mapRawPosts` (válidos, inválidos, `null`, no-arrays). | Sólido. |
| [`src/test/domain/user.mappers.test.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/domain/user.mappers.test.js) | Dominio | 7 | `mapRawUser` (defaults `"Unknown"`/`"N/A"`, Zod fail) y `mapRawUsers`. | Imprime logs `[DEBUG: user-mappers]` en consola. |
| [`src/test/domain/search-engine.test.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/domain/search-engine.test.js) | Dominio | 10 | `isNumericId`, `findUserByUsername`, `resolveSearchQuery`. | Imprime logs `[DEBUG: search-engine]`. |
| [`src/test/unit/search-engine.test.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/unit/search-engine.test.js) | Unitario | 5 | `resolveSearchQuery` (IDs, username cache, case-insensitive, vacío). | **Duplicado** parcial de `domain/search-engine.test.js`. |
| [`src/test/hooks/useSearchInput.test.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/hooks/useSearchInput.test.js) | Hook | 5 | Validación numérica `1..10`, texto, vacío y `setSearchValue`. | Comentario obsoleto sobre "debounce delay". |
| [`src/test/hooks/useUserProfile.test.jsx`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/hooks/useUserProfile.test.jsx) | Hook | 6 | Derivación de `isLoading`, `isNotFound`, `error` y dispatch inicial. | Mockea `fetchUserAndPosts`. |
| [`src/test/hooks/useUserSearch.test.jsx`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/hooks/useUserSearch.test.jsx) | Hook | 4 | Montaje (`fetchUsersList`), `initialUserId`, `performSearch`. | No prueba `handleRetry` ni errores de red. |
| [`src/test/components/UserSearchPage.test.jsx`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/components/UserSearchPage.test.jsx) | Componente | 4 | Renderizado en `succeeded`, `loading`, `notFound` y click en Buscar. | Mockea los 3 hooks; duplica `createMockStore`. |

*(Total: 6 + 7 + 10 + 5 + 5 + 6 + 4 + 4 = **47 tests**.)*

---

## 3. Hallazgos Detallados de QA

### Severidad Alto

#### [QA-01] Ausencia de `@vitest/coverage-v8` rompe `pnpm test:coverage`
- **Evidencia:** [`package.json:16`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L16) define `"test:coverage": "vitest run --coverage"`, pero ni `@vitest/coverage-v8` ni `@vitest/coverage-istanbul` figuran en `devDependencies` ([`package.json:29-45`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L29-L45)).
- **Impacto:** Imposible medir cobertura real de líneas, ramas y funciones en CI o auditoría sin modificar dependencias (Opción A de la Sección 7 del Plan).
- **Recomendación:** Instalar `@vitest/coverage-v8` compatible con `vitest@^2.1.9` y definir umbrales mínimos en [`vitest.config.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/vitest.config.js).

#### [QA-02] `handlePrefetch` ejecuta `performSearch` completo en evento `onMouseEnter`
- **Evidencia:** [`UserSearchPage.jsx:81-83`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/pages/user-search/UserSearchPage.jsx#L81-L83) define `handlePrefetch = (term) => { performSearch(term); }`, conectado a `onMouseEnter={handlePrefetch}` en [`SearchBar.jsx:47`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/components/SearchBar.jsx#L47).
- **Impacto:** Simplemente pasar el cursor por encima del botón "Buscar" dispara la búsqueda real, cambia el estado global a `loading`, reemplaza el perfil visible actual y actualiza `lastSearchQuery`, rompiendo la expectativa de un prefetch no intrusivo. Además, `user.thunks.js:37-40` bloquea peticiones concurrentes si `fetchStatus === "loading"`.
- **Recomendación:** Desacoplar el prefetch en una acción silenciosa de caché (o eliminarlo si JSONPlaceholder no lo requiere) y añadir un test de interacción en `SearchBar`/`UserSearchPage` que verifique que `onMouseEnter` no muta el perfil activo.

#### [QA-03] Cobertura ciega en módulos críticos y ausencia total de E2E / A11y automatizada
- **Evidencia:** [`package.json:29-45`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L29-L45) carece de `@playwright/test`, `vitest-axe`, `@axe-core/playwright` y `msw`. En `src/test/` no existen pruebas para:
  - [`src/shared/api/api-client.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/api/api-client.js) (timeouts de 8000ms, `AbortSignal`, `ApiError`).
  - [`src/entities/user/store/userSlice.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/store/userSlice.js) y [`src/entities/user/store/user.thunks.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/store/user.thunks.js) (transiciones reales de estado y condición `fetchStatus === "loading"`).
  - [`src/shared/hooks/useTheme.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/hooks/useTheme.js) (persistencia en `localStorage` y `matchMedia`).
  - Flujos de error (`failed`) y reintento (`handleRetry`) en [`UserSearchPage.test.jsx`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/components/UserSearchPage.test.jsx).
- **Impacto:** Fallos en resiliencia HTTP, reducers Redux o accesibilidad pasan desapercibidos aunque los 47 tests actuales estén en verde.

---

### Severidad Medio

#### [QA-04] Duplicación de pruebas para `search-engine` entre `domain/` y `unit/`
- **Evidencia:** [`src/test/domain/search-engine.test.js:37-63`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/domain/search-engine.test.js#L37-L63) y [`src/test/unit/search-engine.test.js:4-25`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/unit/search-engine.test.js#L4-L25) prueban exactamente la misma función `resolveSearchQuery`.
- **Impacto:** Mantenimiento duplicado y estructura inconsistente (`unit/` solo contiene ese archivo redundante).
- **Recomendación:** Consolidar los casos faltantes en `src/test/domain/search-engine.test.js` y eliminar `src/test/unit/search-engine.test.js`.

#### [QA-05] Antipatón React: componente inline en `notFoundComponent` de `UserSearchPage`
- **Evidencia:** [`UserSearchPage.jsx:106-108`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/pages/user-search/UserSearchPage.jsx#L106-L108):
  ```jsx
  notFoundComponent={() => (
      <NotFoundCard attemptedId={lastSearchQuery} />
  )}
  ```
  `StateBoundary` declara `notFoundComponent: PropTypes.elementType` ([`StateBoundary.jsx:100`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/ui/StateBoundary.jsx#L100)) y lo invoca como `<NotFoundUI attemptedId={error} />` ([`StateBoundary.jsx:58`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/ui/StateBoundary.jsx#L58)).
- **Impacto:** Se crea una nueva referencia de función en cada render de `UserSearchPage`, forzando a React a desmontar y remontar el subárbol cuando está en estado `notFound`, además de ignorar el prop `attemptedId` que `StateBoundary` ya intenta pasar.
- **Recomendación:** Pasar `NotFoundCard` directamente como referencia estable (`notFoundComponent={NotFoundCard}`) y unificar el prop `attemptedId` / `notFoundId` en `StateBoundary`.

#### [QA-06] Logs de depuración ruidosos en código de dominio durante ejecución de tests
- **Evidencia:**
  - [`user.mappers.js:33,37,39`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/domain/user.mappers.js#L33): `console.log("[DEBUG: user-mappers] ...")` y `console.error("[DEBUG: user-mappers] ...")`.
  - [`search-engine.js:44,54,60`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/domain/search-engine.js#L44): `console.log("[DEBUG: search-engine] ...")`.
- **Impacto:** Contaminan la salida de `pnpm test` (observado en Fase 1) y filtran trazas internas en la consola del navegador en producción.
- **Recomendación:** Eliminar los `console.log` de depuración o encapsularlos bajo un logger condicional controlado por `import.meta.env.DEV`.

#### [QA-07] Duplicación de `createMockStore` / `renderWithProviders` y store incompleto en `UserSearchPage.test.jsx`
- **Evidencia:** [`UserSearchPage.test.jsx:25-39`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/components/UserSearchPage.test.jsx#L25-L39) redefine `createMockStore` y `renderWithProviders` solo con `{ user, post }`, ignorando [`src/test/test-utils.jsx:9-31`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/test-utils.jsx#L9-L31) que incluye `ui: uiReducer`.
- **Impacto:** Si `UserSearchPage` o sus hijos leen estado de `ui`, el test fallará o divergirá de la configuración real de la app.
- **Recomendación:** Importar `renderWithProviders` desde `../test-utils`.

#### [QA-08] Aserción débil en test de `LoadingView` y exceso de mocking en `UserSearchPage.test.jsx`
- **Evidencia:** [`UserSearchPage.test.jsx:13-23`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/components/UserSearchPage.test.jsx#L13-L23) mockea `useUserSearch`, `useSearchInput` y `useUserProfile`. En el caso `should render LoadingView when status is loading` ([`UserSearchPage.test.jsx:76-90`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/components/UserSearchPage.test.jsx#L76-L90)), la única aserción es `expect(screen.getByText(/Buscador de Usuarios/i)).toBeInTheDocument()`, texto que pertenece al `<Header />` estático y **no verifica que `LoadingView` o los skeletons se hayan renderizado**.
- **Impacto:** El test seguiría pasando incluso si `StateBoundary` no renderizara `LoadingView`.

---

### Severidad Bajo

#### [QA-09] Comentario/título de test desactualizado respecto a implementación en `useSearchInput.test.js`
- **Evidencia:** [`src/test/hooks/useSearchInput.test.js:23`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/hooks/useSearchInput.test.js#L23) titula `"should set helperMessage and hasError after debounce delay"`, pero [`useSearchInput.js:58-60`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/hooks/useSearchInput.js#L58-L60) valida síncronamente con `useMemo` sin ningún debounce.
- **Recomendación:** Actualizar el nombre del test para reflejar la validación síncrona real.

#### [QA-10] Inconsistencia de tipo en prop `error` pasado a `StateBoundary`
- **Evidencia:** [`UserSearchPage.jsx:102`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/pages/user-search/UserSearchPage.jsx#L102) pasa `error={lastSearchQuery !== 1 && error}`, lo cual evalúa a `false` (booleano) cuando `lastSearchQuery === 1`. Sin embargo, [`StateBoundary.jsx:92`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/ui/StateBoundary.jsx#L92) declara `error: PropTypes.string`.
- **Recomendación:** Usar operador ternario `lastSearchQuery !== 1 ? error : null`.

#### [QA-11] `preloadedState` parcial en tests de hooks
- **Evidencia:** [`useUserProfile.test.jsx:42-43`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/hooks/useUserProfile.test.jsx#L42-L43) y [`useUserSearch.test.jsx:22-27`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/hooks/useUserSearch.test.jsx#L22-L27) omiten campos del `initialState` real definido en [`userSlice.js:9-16`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/store/userSlice.js#L9-L16) (`listStatus`, `cachedUsersById`).
- **Recomendación:** Crear una factory `createInitialUserState(overrides)` en `test-utils.jsx`.

---

## 4. Plan de Pruebas E2E (Playwright) y Accesibilidad (`vitest-axe`)

### 4.1. Pruebas de Accesibilidad en Vitest (`vitest-axe`)
1. Instalar `vitest-axe` como `devDependency` y registrar `expect.extend(matchers)` en `src/test/setup.js`.
2. Añadir aserciones `await expect(container).toHaveNoViolations()` en:
   - `UserSearchPage` (estados `succeeded`, `loading`, `failed`, `notFound`).
   - `SearchBar` (estado normal y estado `hasError` con `aria-describedby` + `aria-live="polite"`).

### 4.2. Suite E2E con Playwright (`@playwright/test` + `@axe-core/playwright`)
Configurar `playwright.config.js` apuntando a `pnpm preview` / `pnpm dev` (`http://localhost:5173`) y cubrir los 5 flujos críticos:
1. **Carga inicial y búsqueda por ID válido (`1..10`):** verificar que al buscar `"5"` se muestra el perfil y posts correspondientes.
2. **Validación en cliente:** ingresar `"99"`, verificar mensaje `"La API solo soporta IDs del 1 al 10."` y botón deshabilitado.
3. **Búsqueda por username case-insensitive:** ingresar `"Bret"` o `"bret"`, verificar resolución $O(1)$ al usuario 1.
4. **Resiliencia ante red (`page.route`):** interceptar `**/users/*` con `status: 500`, verificar `ErrorMessage` y recuperación al hacer clic en Reintentar.
5. **Auditoría WCAG automatizada en navegador real:** ejecutar `new AxeBuilder({ page }).analyze()` en modo claro y modo oscuro (`localStorage.theme = "dark"`).
