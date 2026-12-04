# 04 — Especificación Técnica Formal (SDD) — `myprojectapi02`

> **Fecha:** 2026-12-02  
> **Audiencia:** Ingenieros humanos y agentes de código (Gemini CLI / Claude / Codex)  
> **Propósito:** Definir contratos verificables, invariantes, máquina de estados, trazabilidad y compuertas de aceptación para cualquier cambio futuro bajo metodología **Spec-Driven Development (SDD)**.

---

## 1. Contexto Tecnológico y Restricciones Inmutables

| Dimensión | Especificación Verificada | Fuente |
| :--- | :--- | :--- |
| **Runtime / Lenguaje** | JavaScript ES Modules (`"type": "module"`) + JSDoc | [`package.json:5`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L5) |
| **UI Framework** | React `^18.3.1` + React DOM `^18.3.1` | [`package.json:23-24`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L23-L24) |
| **Estado Global** | Redux Toolkit `^2.11.2` + React Redux `^9.2.0` | [`package.json:20,25`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L20) |
| **Estilos** | Tailwind CSS `^4.2.2` + `@tailwindcss/vite` + `clsx` + `tailwind-merge` | [`package.json:21,26,30,42`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L21) |
| **Validación de Contratos** | Zod `^4.3.6` + `prop-types` `^15.8.1` | [`package.json:22,27`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L22) |
| **Build & Testing** | Vite `^5.4.21`, Vitest `^2.1.9`, `@testing-library/react` `^16.3.2`, `jsdom` `^29.0.2` | [`package.json:32,41,43-44`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L32) |
| **Alias de Módulos** | `@` → `./src` | [`vitest.config.js:12`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/vitest.config.js#L12) |
| **Regla de Calidad** | ESLint `--max-warnings 0` (exit 0 obligatorio) | [`package.json:9`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L9) |

---

## 2. Matriz de Trazabilidad Completa

| Spec / Req | Historia | Módulo(s) Responsable(s) | Cobertura Actual (`src/test/`) |
| :--- | :--- | :--- | :--- |
| **RF-01** | HU-01 | `constants.js`, `useSearchInput.js`, `SearchBar.jsx`, `search-engine.js` | [`useSearchInput.test.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/hooks/useSearchInput.test.js), [`search-engine.test.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/domain/search-engine.test.js) |
| **RF-02** | HU-02 | `utils.js` (`normalizeText`), `userSlice.js`, `search-engine.js` | [`search-engine.test.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/domain/search-engine.test.js) *(duplicado en `unit/`)* |
| **RF-03** | HU-04 | `useUserSearch.js`, `UserSearchPage.jsx` | [`useUserSearch.test.jsx`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/hooks/useUserSearch.test.jsx) |
| **RF-04** | HU-01, HU-02 | `user.mappers.js`, `post.mappers.js`, `useUserProfile.js`, `UserSearchPage.jsx` | [`user.mappers.test.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/domain/user.mappers.test.js), [`post.mappers.test.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/domain/post.mappers.test.js), [`useUserProfile.test.jsx`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/hooks/useUserProfile.test.jsx) |
| **RF-05** | HU-03 | `StateBoundary.jsx`, `userSlice.js`, `user.thunks.js`, `api-client.js` | [`UserSearchPage.test.jsx`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/test/components/UserSearchPage.test.jsx) *(con hooks mockeados)* |
| **RF-06** | HU-05 | `useTheme.js` | **Sin tests dedicados** |
| **RF-07** | HU-07 | `SearchBar.jsx`, `UserSearchPage.jsx` | **Sin tests** *(comportamiento actual defectuoso)* |
| **RNF-02** | HU-03, HU-06 | `api-client.js`, `user.mappers.js`, `post.mappers.js` | `api-client.js` **sin tests dedicados** |

---

## 3. Especificación de Contratos por Módulo

### 3.1. Motor de Búsqueda (`src/entities/user/domain/search-engine.js`)
- **Función pura `isNumericId(input: string): boolean`**
  - Retorna `true` si `input` coincide con `/^\d+$/`.
- **Función pura `findUserByUsername(username: string, cachedUsersByUsername?: Record<string, number>): number | null`**
  - Precondición: si `cachedUsersByUsername` no es objeto o es `null`, retorna `null`.
  - Normaliza `username` con `normalizeText(username)` (minúsculas + eliminación de diacríticos NFD).
  - Búsqueda $O(1)$ por clave en diccionario. Retorna `number` o `null`.
- **Función pura `resolveSearchQuery(input: string, cachedUsersByUsername?: Record<string, number>): number | null`**
  - Si `typeof input !== "string"` o `input.trim() === ""` → retorna `null`.
  - Si `isNumericId(trimmed)` → retorna `parseInt(trimmed, 10)`.
  - En caso contrario → delega a `findUserByUsername(trimmed, cachedUsersByUsername)`.
- **Invariante SDD:** Las funciones de dominio deben ser **100% puras y libres de `console.log`** en producción.

### 3.2. Capa Anti-Corrupción / Mappers (`user.mappers.js` y `post.mappers.js`)
- **`mapRawUser(raw: unknown): UserDomain | null`** ([`user.mappers.js:32-63`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/domain/user.mappers.js#L32-L63))
  - Si `!raw` → `null`.
  - Valida con `UserSchema.safeParse(raw)`. Si falla → `null`.
  - Defaults obligatorios cuando el string es vacío: `"Unknown"` para `name`, `username`, `email`, `phone`, `website`, `company.name`, `company.catchPhrase`, `address.street`, `address.city`, `address.zipcode`; `"N/A"` para `address.suite`.
- **`mapRawUsers(rawArray: unknown[]): UserDomain[]`** ([`user.mappers.js:73-79`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/domain/user.mappers.js#L73-L79))
  - Si `!Array.isArray(rawArray)` → `[]`.
  - Filtra elementos `null`.

### 3.3. Cliente HTTP (`src/shared/api/api-client.js`)
- **Constantes:** `API_BASE_URL = "https://jsonplaceholder.typicode.com"` ([`constants.js:9`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/config/constants.js#L9)), `DEFAULT_TIMEOUT = 8000` ms ([`api-client.js:56`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/api/api-client.js#L56)).
- **`fetchFromApi(endpoint: string, options?: RequestInit & { timeout?: number }): Promise<any>`**
  - Lanza `Error` si `!endpoint`.
  - Combina `options.signal` con `AbortController` interno para timeout.
  - Si `!response.ok` → lanza `ApiError(status, message, statusText, errorData)`.
  - Si `error.name === "AbortError"` o `error instanceof ApiError` → relanza sin envolver.
  - Otros errores de red/parseo → lanza `Error("Error de Red/Conectividad: ...")`.

### 3.4. Máquina de Estados Redux (`userSlice.js` + `user.thunks.js`)

```mermaid
stateDiagram-v2
    [*] --> idle
    idle --> loading : fetchUserAndPosts.pending
    loading --> succeeded : fetchUserAndPosts.fulfilled (payload.user truthy)
    loading --> notFound : fetchUserAndPosts.fulfilled (!payload.user) OR rejected (status === 404)
    loading --> failed : fetchUserAndPosts.rejected (status !== 404)
    succeeded --> loading : nueva búsqueda (performSearch)
    notFound --> loading : nueva búsqueda (performSearch)
    failed --> loading : handleRetry / nueva búsqueda
```

- **Guardia de concurrencia (`condition`):** [`user.thunks.js:37-40`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/store/user.thunks.js#L37-L40) impide despachar `fetchUserAndPosts` si `user.fetchStatus === "loading"`.

### 3.5. Contratos de Hooks de Aplicación
- **`useSearchInput(initialSearch = "")`** ([`useSearchInput.js:27-78`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/hooks/useSearchInput.js#L27-L78))
  - Retorna `{ searchValue, helperMessage, hasError, onInputChange, setSearchValue }`.
  - Validación síncrona en render vía `useMemo` (sin debounce artificial).
  - Rango numérico válido: `[SEARCH_LIMITS.MIN_ID, SEARCH_LIMITS.MAX_ID]` (`1..10`).
- **`useUserSearch(initialUserId)`** ([`useUserSearch.js:28-77`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/hooks/useUserSearch.js#L28-L77))
  - Al montar: despacha `fetchUsersList()` con `abort()` en cleanup.
  - Si `initialUserId`: despacha `fetchUserAndPosts(initialUserId)` en carga silenciosa.
  - Retorna `{ user, posts, status, error, lastSearchQuery, performSearch, handleRetry }`.
- **`useUserProfile(userId)`** ([`useUserProfile.js:27-59`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-profile/hooks/useUserProfile.js#L27-L59))
  - Retorna `{ user, posts, isLoading, error, isNotFound }`.
  - `isLoading = userStatus === "loading" || postStatus === "loading"`.
- **`useTheme()`** ([`useTheme.js:75-128`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/hooks/useTheme.js#L75-L128))
  - Retorna `{ isDark, toggleTheme }`.
  - Sincroniza clase `"dark"` en `document.documentElement` y clave `"theme"` en `localStorage`.

### 3.6. Contratos de UI (`UserSearchPage.jsx`, `SearchBar.jsx`, `StateBoundary.jsx`)
- **`StateBoundary`** ([`StateBoundary.jsx:82-105`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/ui/StateBoundary.jsx#L82-L105)):
  - `status`: `"idle" | "loading" | "succeeded" | "failed" | "notFound"` (requerido).
  - `error`: `PropTypes.string` (nota SDD: `UserSearchPage.jsx:102` debe pasar `string | null | undefined`, nunca `false`).
  - `loadingComponent`, `errorComponent`, `notFoundComponent`: `PropTypes.elementType` (deben ser referencias estables a componentes, no funciones flecha inline creadas en render).

---

## 4. Compuertas de Verificación (Acceptance Gates para Agentes)

Todo agente que implemente o modifique una especificación en `src/` debe pasar estas compuertas antes de dar por cerrada una tarea:

1. **Estática / Lint:** `pnpm lint` → exit code `0`, `0` warnings.
2. **Pruebas Unitarias y de Componentes:** `pnpm test` → exit code `0`, todos los archivos y casos en verde, sin logs `[DEBUG: ...]` en salida estándar.
3. **Cobertura (tras instalar `@vitest/coverage-v8`):** `pnpm test:coverage` → objetivo ≥ 80% líneas/ramas en `domain/`, `hooks/` y `api-client.js`.
4. **Build de Producción:** `pnpm build` → exit code `0` sin errores de resolución `@/`.
5. **Integridad FSD:** Ninguna importación desde `shared` hacia `entities/features/widgets/pages`, ni desde `entities` hacia capas superiores.
