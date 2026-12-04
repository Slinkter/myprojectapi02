# 01 — Diagnóstico Técnico de Arquitectura y Plan de Refactor

**Proyecto:** `myprojectapi02` (UserApp Pro)  
**Disciplina:** Arquitectura de Software  
**Fecha:** 2026-12-02  
**Baseline verificado (Fase 1):**
- `pnpm lint`: exit 0 (0 warnings)
- `pnpm test`: exit 0 (8 archivos de test, 47 tests aprobados)
- `pnpm build`: exit 0 (`dist/` = 336K; JS 297.06 kB / gzip 92.26 kB; CSS 40.05 kB / gzip 7.46 kB)
- `pnpm audit --prod`: exit 1 (1 vulnerabilidad **High** en `zod` `<4.6.6`, `GHSA-mrhx-c7xc-m3w5`)

---

## 1. Resumen Ejecutivo y Conteo de Hallazgos

La aplicación presenta una base sólida en **Feature-Sliced Design (FSD)** sobre React 18.3, Redux Toolkit 2.11, Tailwind CSS v4 y Zod 4, con aislamiento explícito de cliente HTTP (`fetchFromApi`), propagación de `AbortSignal` y una suite de pruebas verde. Sin embargo, la auditoría de arquitectura identifica **16 hallazgos** (0 Críticos, 6 Altos, 7 Medios, 3 Bajos) centrados en doble orquestación de carga de datos, acoplamiento cruzado entre entidades (`user` ↔ `post`), doble mapeo redundante, divergencia entre esquemas/JSDoc/PropTypes, configuración de entorno ignorada y *doc drift* severo.

| Severidad | Cantidad | IDs de Hallazgo |
| :--- | :---: | :--- |
| **Crítico** | 0 | — |
| **Alto** | 6 | A-01, A-02, A-03, A-04, A-05, A-06 |
| **Medio** | 7 | A-07, A-08, A-09, A-10, A-11, A-12, A-13 |
| **Bajo** | 3 | A-14, A-15, A-16 |
| **Total** | **16** | — |

---

## 2. Inventario Detallado de Hallazgos (Disciplina Arquitectura)

| ID | Severidad | Hallazgo | Evidencia (`archivo:línea`) | Impacto |
| :--- | :---: | :--- | :--- | :--- |
| **A-01** | **Alto** | **Doble orquestación de `fetchUserAndPosts`**: `UserSearchPage` invoca `useUserSearch(1)` que dispara `fetchUserAndPosts(1)` al montar; al resolver `user`, monta `UserView`, el cual invoca `useUserProfile(userId)` y vuelve a disparar `fetchUserAndPosts(userId)` en un segundo `useEffect`. | `src/pages/user-search/UserSearchPage.jsx:72-73,110`<br>`src/features/user-search/hooks/useUserSearch.js:43-51`<br>`src/widgets/user-view/UserView.jsx:29`<br>`src/features/user-profile/hooks/useUserProfile.js:40-45` | Peticiones HTTP duplicadas en cada carga y cambio de usuario; condición de carrera mitigada solo parcialmente durante `loading`. |
| **A-02** | **Alto** | **Violación de límites FSD entre entidades**: `entities/user` importa directamente de `entities/post`; `post.slice.js` se acopla por string hardcoded `"user/fetchById/fulfilled"` y guarda `meta.arg` (posible username string) en `currentUserId`. Los esquemas Zod de entidad viven en `shared/lib/schemas/`. | `src/entities/user/services/user-service.js:13,15`<br>`src/entities/post/store/post.slice.js:54-67`<br>`src/shared/lib/schemas/user.schema.js:1-29`<br>`src/shared/lib/schemas/post.schema.js:1-12` | Rompe la regla unidireccional de FSD (`entities` no deben depender entre sí); dificulta escalar o extraer módulos. |
| **A-03** | **Alto** | **Doble mapeo redundante y contratos JSDoc/Zod divergentes**: `user.api.js` y `post.api.js` ya ejecutan `mapRawUser`/`mapRawUsers`/`mapRawPosts`, y `user-service.js` vuelve a mapear objetos ya transformados. Además, `@typedef UserEntity` (`company: string`, `companyExt`, `userId`) no coincide con `UserDomain` (`company: { name, catchPhrase }`). | `src/entities/user/api/user.api.js:37,65`<br>`src/entities/post/api/post.api.js:37`<br>`src/entities/user/services/user-service.js:18-31,75-86,111-115`<br>`src/entities/user/domain/user.mappers.js:4-13,45-62` | Doble validación Zod en runtime; contratos de documentación interna falsos que inducen errores al refactorizar. |
| **A-04** | **Alto** | **`API_BASE_URL` hardcodeada ignorando `.env.example`**: `constants.js` define la URL literal sin leer `import.meta.env.VITE_API_BASE_URL`. | `src/shared/config/constants.js:9`<br>`.env.example:11` | Imposibilita cambiar de backend/proxy por entorno sin editar código fuente. |
| **A-05** | **Alto** | **Prefetch destructivo en `onMouseEnter`**: Pasar el cursor sobre el botón "Buscar" ejecuta `performSearch`, reemplazando `currentUser` y `posts` globales en Redux. | `src/features/user-search/components/SearchBar.jsx:25-29,47`<br>`src/pages/user-search/UserSearchPage.jsx:81-83` | Degrada UX con cambios inesperados de pantalla y tráfico HTTP no solicitado al pasar el puntero. |
| **A-06** | **Alto** | **Vulnerabilidad High en dependencia de producción (`zod`)**: `zod ^4.3.6` afectado por `GHSA-mrhx-c7xc-m3w5` (`<4.6.6`), provocando `pnpm audit --prod` exit 1 y bloqueando el job `security-audit` del CI/CD. | `package.json:27`<br>`.github/workflows/deploy.yml:20` | Riesgo de seguridad en runtime y bloqueo total del pipeline de despliegue automático a `gh-pages`. |
| **A-07** | **Medio** | **Validación de email anulada en `UserSchema`**: `z.string().email().or(z.string())` acepta cualquier string no vacío como email válido. | `src/shared/lib/schemas/user.schema.js:11` | Falsa sensación de validación de dominio para correos malformados. |
| **A-08** | **Medio** | **`zodToPropTypes` es un placeholder**: Retorna `PropTypes.any.isRequired` para todas las propiedades y mezcla el contrato crudo (`UserSchema`) con el mapeado (`UserDomain`). | `src/shared/lib/zod-to-prop-types.js:8-19`<br>`src/entities/user/ui/UserProfile.jsx:104`<br>`src/entities/post/ui/PostList.jsx:45` | Sin verificación real de props en desarrollo; falso acoplamiento entre UI y esquema de API crudo. |
| **A-09** | **Medio** | **Selectores sin memoización real (`createSelector`)**: `selectMemoizedUserList` ejecuta `Object.values(...)` en cada invocación devolviendo una nueva referencia de array. | `src/entities/user/store/userSlice.js:78-79`<br>`src/entities/post/store/post.slice.js:91` | Re-renders innecesarios en suscriptores cuando cambia cualquier parte del store. |
| **A-10** | **Medio** | **`Suspense` decorativo y componente inline en `StateBoundary`**: `StateBoundary` envuelve en `<Suspense>` sin componentes lazy/suspendibles; `UserSearchPage` pasa una arrow function inline a `notFoundComponent`. | `src/shared/ui/StateBoundary.jsx:71`<br>`src/pages/user-search/UserSearchPage.jsx:106-108` | Desmontaje/remontaje del fallback `NotFoundCard` en cada render de `UserSearchPage`. |
| **A-11** | **Medio** | **Navegación rota en `MainLayout`**: Enlaces `<a href="/">`, `<a href="/users">` y `href="#"` sin router en una SPA con `base: '/myprojectapi02/'`. | `src/widgets/layout/MainLayout.jsx:24-25,44-45`<br>`vite.config.js:8` | 404 en GitHub Pages al hacer clic en "Usuarios" o "Inicio". |
| **A-12** | **Medio** | **Doc drift severo en 3 árboles documentales**: `package.json` en `0.0.0` vs `CHANGELOG.md` en `2.1.0` (con fechas futuras `2026-04-09`); `src/docs/` duplicado y `src/src/docs/` con carpetas vacías; `README.md` cita Tailwind 3.4, páginas inexistentes y `LICENSE` ausente. | `package.json:4`<br>`CHANGELOG.md:8,20-21,41`<br>`README.md:6,33,44,90`<br>`docs/README.md:4` | Confusión para onboarding y mantenimiento; documentación no refleja el código real. |
| **A-13** | **Medio** | **`uiSlice` vacío y fuga menor de listener en `fetchFromApi`**: `uiSlice` no tiene estado ni reducers; `fetchFromApi` no limpia `addEventListener("abort", ...)` ni verifica `signal.aborted` inicial. | `src/app/store/uiSlice.js:7-11`<br>`src/shared/api/api-client.js:97-99` | Código muerto en store y potencial retención de referencias en señales reutilizadas. |
| **A-14** | **Bajo** | **Logs `[DEBUG: ...]` activos en producción**: Múltiples `console.log`/`console.warn` de depuración contradicen `CHANGELOG.md`. | `src/entities/user/services/user-service.js:62,76-77,81,87-88`<br>`src/entities/user/domain/search-engine.js:44,54,60`<br>`src/entities/user/domain/user.mappers.js:33,37,39` | Ruido en consola del navegador en producción. |
| **A-15** | **Bajo** | **Test duplicado e `index.html` genérico**: `search-engine.test.js` existe en `domain/` y `unit/`; `index.html` usa `lang="en"`, `/vite.svg` y `<title>MyProjectApi02</title>`. | `src/test/domain/search-engine.test.js`<br>`src/test/unit/search-engine.test.js`<br>`index.html:2,5,7` | Mantenimiento duplicado de pruebas y metadatos HTML desalineados con la app en español. |
| **A-16** | **Bajo** | **Artefactos de gobernanza faltantes**: No existe `LICENSE`, ni Husky/Commitlint configurados; último commit `a1463303 update` no sigue Conventional Commits. | `README.md:9,90`<br>`CHANGELOG.md:43`<br>`docs/README_TECHNICAL.md:6` | Incumplimiento de licencia declarada y brecha entre gobernanza documentada y real. |

---

## 3. Análisis Técnico Profundo

### 3.1 Evaluación FSD (Feature-Sliced Design)
La estructura en `src/` sigue las 6 capas estándar (`app`, `pages`, `widgets`, `features`, `entities`, `shared`), pero presenta dos fugas estructurales:
1. **Acoplamiento horizontal entre entidades (`A-02`)**: `src/entities/user/services/user-service.js:13,15` importa `getPostsByUser` y `mapRawPosts` desde `@/entities/post/`. En FSD, una entidad (`user`) debe ser independiente de otras entidades (`post`). La coordinación `user + posts` corresponde a un caso de uso en `features/` (p. ej. `features/user-profile/model/` o `features/user-search/services/`).
2. **Ubicación de esquemas y dominio (`A-02`)**: `user.schema.js` y `post.schema.js` están en `src/shared/lib/schemas/`, cuando pertenecen al contrato de dominio de `entities/user/model/` y `entities/post/model/`.

### 3.2 React 18, Concurrencia y Flujo de Datos
- **React 18.3.1** (`package.json:23`) es el runtime real. El uso de `useTransition` (`SearchBar.jsx:14`) y `useDeferredValue` (`UserSearchPage.jsx:75`) es válido en React 18, pero `StateBoundary.jsx:27,71` documenta soporte "React 19+" con `<Suspense>` sin que ningún hijo suspenda.
- **Doble fetch en cascada (`A-01`)**: `UserSearchPage` ejecuta `useUserSearch(1)` → `fetchUserAndPosts(1)`. Al completarse, `user` deja de ser `null`, se renderiza `<UserView userId={deferredUserId} />`, y `UserView` ejecuta `useUserProfile(userId)` → `fetchUserAndPosts(userId)` nuevamente. `UserView` debe comportarse como widget presentacional/composicional que recibe `{ user, posts }` o lee selectores sin re-disparar la carga que ya orquesta la página/feature.

### 3.3 JSDoc, PropTypes y Zod
- **Contratos desincronizados (`A-03`, `A-08`)**: El proyecto declara usar JSDoc + Zod + `zodToPropTypes` como sustituto ligero de TypeScript. En la práctica:
  - `zodToPropTypes` (`src/shared/lib/zod-to-prop-types.js:14`) solo genera `PropTypes.any.isRequired`.
  - `UserSchema` valida la respuesta **cruda** de JSONPlaceholder (incluye `address.geo` y `company.ceo`), mientras `mapRawUser` produce `UserDomain` (sin `geo` ni `ceo`, y con `suite: "N/A"`). Usar `UserSchema` en `UserProfile.propTypes` valida contra el DTO crudo, no contra el modelo de dominio que consume el componente.
  - `@typedef UserEntity` en `user-service.js:18-31` describe propiedades inexistentes (`companyExt`, `companySlogan`, `userId`).

---

## 4. Plan de Refactor Priorizado

| Fase | Prioridad | Alcance | Hallazgos Resueltos | Criterio de Aceptación |
| :--- | :---: | :--- | :--- | :--- |
| **Fase R1: Seguridad y Config** | P0 | Actualizar `zod` a `>=4.6.6`; leer `import.meta.env.VITE_API_BASE_URL` en `constants.js`; eliminar logs `[DEBUG: ...]`. | A-04, A-06, A-14 | `pnpm audit --prod` exit 0; `VITE_API_BASE_URL` funcional; consola limpia. |
| **Fase R2: Flujo de Datos y FSD** | P1 | Eliminar doble fetch en `UserView`/`useUserProfile`; mover `fetchUserProfileById` a `features/user-profile/`; corregir `onMouseEnter` en `SearchBar` (quitar `performSearch` del hover o usar caché real sin mutar UI); fijar `currentUserId` en `postSlice` usando `payload.user.id`. | A-01, A-02, A-05 | 1 sola petición `/users/1` + `/posts?userId=1` al inicio; hover no cambia usuario activo. |
| **Fase R3: Contratos y Selectores** | P1 | Eliminar doble mapeo (`api/*.js` retorna DTO crudo, `domain/` mapea 1 sola vez); unificar `@typedef UserDomain`; corregir `UserSchema.email`; memoizar `selectMemoizedUserList` con `createSelector`; limpiar `zodToPropTypes` o definir `PropTypes.shape` explícito de dominio. | A-03, A-07, A-08, A-09 | `pnpm test` verde; 0 doble-validación Zod; selectores estables. |
| **Fase R4: UI, Limpieza y Docs** | P2 | Estabilizar `notFoundComponent` en `UserSearchPage`; resolver enlaces en `MainLayout`; eliminar `uiSlice` vacío o darle uso; limpiar `signal` listener en `api-client.js`; deduplicar test `search-engine.test.js`; actualizar `index.html`. | A-10, A-11, A-13, A-15 | 0 enlaces rotos; `pnpm lint` y `pnpm build` exit 0. |

---

## 5. Architecture Decision Records (ADRs)

### ADR-001: Separación de Responsabilidades en Capas FSD y Eliminación de Doble Mapeo
- **Estado:** Propuesto
- **Contexto:** Actualmente `entities/user/api/user.api.js` y `entities/post/api/post.api.js` invocan los mappers Zod (`mapRawUser`, `mapRawPosts`), y luego `entities/user/services/user-service.js` vuelve a invocarlos, además de cruzar la frontera `entities/user` → `entities/post`.
- **Decisión:** Los adaptadores `*.api.js` retornarán datos crudos (DTOs) desde `fetchFromApi`. La capa `domain/*.mappers.js` validará y transformará una sola vez hacia entidades de dominio. La orquestación multi-entidad (`user` + `posts`) se moverá a `features/user-profile/`.
- **Consecuencias:** Elimina validación redundante, respeta FSD estricto y desacopla `user` de `post`.

### ADR-002: Fuente Única de Orquestación de Carga de Perfil
- **Estado:** Propuesto
- **Contexto:** `UserSearchPage` (`useUserSearch`) y `UserView` (`useUserProfile`) disparan ambos `fetchUserAndPosts`, generando llamadas duplicadas.
- **Decisión:** `UserSearchPage` / `features/user-search` será el único orquestador de comandos (`dispatch(fetchUserAndPosts)`). `UserView` consumirá datos únicamente mediante selectores memoizados (`createSelector`) o props, sin disparar efectos de carga propios.
- **Consecuencias:** Flujo unidireccional predecible, menor tráfico de red y eliminación de condiciones de carrera en montaje.

### ADR-003: Estrategia de Tipado en JS (JSDoc + Zod de Dominio) frente a Migración a TypeScript
- **Estado:** Propuesto
- **Contexto:** El proyecto usa JS + JSDoc + `zodToPropTypes` (stub). Existe un `MIGRATION_PLAN.md` hacia Next.js + TS, pero hoy la app es una SPA Vite.
- **Decisión:** A corto plazo (v1.x/v2.x en Vite), separar `UserApiSchema` (DTO crudo) de `UserDomain` (JSDoc único en `entities/user/domain/`) y reemplazar `zodToPropTypes` por `PropTypes` explícitos o migración incremental a TypeScript (`.ts`/`.tsx`) con `z.infer`.
- **Consecuencias:** Elimina falsos positivos de validación de props y prepara el terreno real para TypeScript sin mantener stubs engañosos.
