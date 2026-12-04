# 03 — Requerimientos (RF / RNF) e Historias de Usuario (`myprojectapi02`)

> **Fecha:** 2026-12-02  
> **Rol:** Subagente QA / SDD y Blueprint  
> **Fuentes base:** [`src/docs/2_REQUERIMIENTOS/FUNCTIONAL_REQUIREMENTS.md`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/docs/2_REQUERIMIENTOS/FUNCTIONAL_REQUIREMENTS.md), [`docs/audit/PLAN_AUDITORIA_360.md`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/docs/audit/PLAN_AUDITORIA_360.md) e inspección directa del código fuente.

---

## 1. Reconciliación con Documentación Existente (*Doc Drift*)

El documento original [`src/docs/2_REQUERIMIENTOS/FUNCTIONAL_REQUIREMENTS.md`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/docs/2_REQUERIMIENTOS/FUNCTIONAL_REQUIREMENTS.md) define 4 bloques de alto nivel. Al contrastarlos con el código fuente actual se detectan las siguientes brechas:

1. **Estados de error y carga inicial:** El documento lista los estados `idle`, `loading`, `succeeded`, `failed`, `notFound` y recuperación mediante `ApiError`, pero omite la **carga silenciosa inicial** (`useUserSearch(1)` en [`UserSearchPage.jsx:73`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/pages/user-search/UserSearchPage.jsx#L73)) y la supresión de error cuando `lastSearchQuery === 1` ([`UserSearchPage.jsx:102`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/pages/user-search/UserSearchPage.jsx#L102)).
2. **Validación de rango numérico:** No documenta la restricción de IDs numéricos (`MIN_ID: 1`, `MAX_ID: 10`) definida en [`constants.js:12-15`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/config/constants.js#L12-L15) y validada en tiempo real en [`useSearchInput.js:41-52`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/hooks/useSearchInput.js#L41-L52).
3. **Gestión de tema:** No contempla el cambio de tema claro/oscuro con persistencia en `localStorage` y detección de `prefers-color-scheme` implementado en [`useTheme.js:75-128`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/hooks/useTheme.js#L75-L128).
4. **Prefetching:** `SearchBar` expone `onPrefetch` en `onMouseEnter` ([`SearchBar.jsx:47`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/components/SearchBar.jsx#L47)), pero en [`UserSearchPage.jsx:81-83`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/pages/user-search/UserSearchPage.jsx#L81-L83) `handlePrefetch` ejecuta `performSearch(term)` directamente (efecto secundario no silencioso).

---

## 2. Catálogo de Requerimientos Funcionales (RF)

| ID | Nombre | Descripción | Evidencia en Código | Estado |
| :--- | :--- | :--- | :--- | :--- |
| **RF-01** | Búsqueda por ID numérico | El sistema debe permitir buscar usuarios ingresando un ID numérico entero dentro del rango configurado (`1` a `10`) y mostrar retroalimentación de validación en tiempo real. | [`constants.js:12-15`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/config/constants.js#L12-L15), [`useSearchInput.js:41-52`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/hooks/useSearchInput.js#L41-L52), [`search-engine.js:52-56`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/domain/search-engine.js#L52-L56) | Implementado |
| **RF-02** | Búsqueda por nombre de usuario $O(1)$ | El sistema debe resolver nombres de usuario mediante un mapa indexado (`cachedUsersByUsername`) de complejidad $O(1)$, ignorando mayúsculas/minúsculas y acentos diacríticos (`normalizeText`). | [`userSlice.js:60-63`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/store/userSlice.js#L60-L63), [`utils.js:28-34`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/lib/utils.js#L28-L34), [`search-engine.js:25-31`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/domain/search-engine.js#L25-L31) | Implementado |
| **RF-03** | Carga inicial silenciosa | Al montar la página principal, el sistema debe precargar la lista de usuarios para caché (`fetchUsersList`) y solicitar el usuario inicial (`id = 1`) sin bloquear la UI si la carga inicial falla. | [`useUserSearch.js:38-51`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/hooks/useUserSearch.js#L38-L51), [`UserSearchPage.jsx:73,102`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/pages/user-search/UserSearchPage.jsx#L73) | Implementado (con deuda de tipo en prop `error`) |
| **RF-04** | Visualización de perfil y publicaciones | Al resolverse un usuario válido, el sistema debe mostrar su información de perfil sanitizada (nombre, username, contacto, empresa, dirección) y la lista de publicaciones asociadas. | [`user.mappers.js:32-63`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/domain/user.mappers.js#L32-L63), [`useUserProfile.js:27-59`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-profile/hooks/useUserProfile.js#L27-L59), [`UserSearchPage.jsx:110`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/pages/user-search/UserSearchPage.jsx#L110) | Implementado |
| **RF-05** | Gestión declarativa de estados y reintentos | La UI debe reflejar los estados `idle`, `loading`, `succeeded`, `failed` y `notFound`, permitiendo reintentar la última consulta fallida mediante `handleRetry`. | [`StateBoundary.jsx:31-78`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/ui/StateBoundary.jsx#L31-L78), [`useUserSearch.js:62-66`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/hooks/useUserSearch.js#L62-L66), [`userSlice.js:31-49`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/entities/user/store/userSlice.js#L31-L49) | Implementado |
| **RF-06** | Gestión de tema claro/oscuro | El usuario debe poder alternar entre tema claro y oscuro, persistiendo la preferencia en `localStorage` (`"theme"`) y respetando `prefers-color-scheme` si no hay preferencia guardada. | [`useTheme.js:75-128`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/hooks/useTheme.js#L75-L128) | Implementado |
| **RF-07** | Prefetch silencioso al hover | Al pasar el cursor sobre el botón de búsqueda con un término válido, el sistema debería precargar los datos en caché sin mutar la vista actual ni disparar transiciones de UI. | [`SearchBar.jsx:25-29,47`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/components/SearchBar.jsx#L25-L29), [`UserSearchPage.jsx:81-83`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/pages/user-search/UserSearchPage.jsx#L81-L83) | **Deficiente** (invoca `performSearch`) |

---

## 3. Catálogo de Requerimientos No Funcionales (RNF)

| ID | Categoría | Descripción | Criterio de Verificación |
| :--- | :--- | :--- | :--- |
| **RNF-01** | Arquitectura | Respetar separación por capas Feature-Sliced Design (`app`, `pages`, `widgets`, `features`, `entities`, `shared`) usando el alias `@/` definido en [`vitest.config.js:11-13`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/vitest.config.js#L11-L13). | 0 importaciones circulares o ascendentes entre capas. |
| **RNF-02** | Resiliencia HTTP y Contratos | Toda respuesta externa de `JSONPlaceholder` debe pasar por [`fetchFromApi`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/api/api-client.js#L83) (timeout `8000` ms, soporte `AbortSignal`, errores tipados `ApiError`) y validarse con esquemas Zod en la capa Anti-Corrupción (`user.mappers.js`, `post.mappers.js`). | Datos inválidos retornan `null` o son filtrados sin romper la UI. |
| **RNF-03** | Rendimiento y Fluidez | Uso de `React.memo`, `useDeferredValue` ([`UserSearchPage.jsx:75`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/pages/user-search/UserSearchPage.jsx#L75)) y `useTransition` ([`SearchBar.jsx:14`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/components/SearchBar.jsx#L14)) para evitar bloqueos del hilo principal durante búsquedas y renderizado de listas. | Animaciones y transiciones estables sin jank en móvil. |
| **RNF-04** | Accesibilidad (WCAG 2.2 AA) | Controles etiquetados (`<label htmlFor="userId">`), regiones vivas (`aria-live="polite"` en [`SearchBar.jsx:57`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/components/SearchBar.jsx#L57)), `aria-busy`, un único landmark `<main>` y jerarquía de encabezados válida (`<h1>` presente). | 0 violaciones críticas/serias en `vitest-axe` / `@axe-core/playwright`. |
| **RNF-05** | Calidad y Pruebas | Código libre de advertencias ESLint (`--max-warnings 0` en [`package.json:9`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/package.json#L9)), suite de pruebas unitarias/integración/E2E y medición de cobertura automatizada. | `pnpm lint`, `pnpm test` y `pnpm test:coverage` con exit code 0. |
| **RNF-06** | Seguridad Frontend | Sin exposición de credenciales ni secretos en cliente; validación estricta de entrada y salida; cabeceras CSP en despliegue. | `pnpm audit --prod` sin vulnerabilidades altas/críticas sin mitigar. |

---

## 4. Historias de Usuario y Criterios de Aceptación (Gherkin)

### HU-01: Búsqueda de usuario por ID numérico válido
**Trazabilidad:** `RF-01`, `RF-04`, `RNF-02`  
**Como** usuario de la aplicación, **quiero** ingresar un ID numérico entre 1 y 10 en la barra de búsqueda **para** visualizar rápidamente el perfil y las publicaciones de ese usuario.

```gherkin
Feature: Búsqueda de usuario por ID numérico
  Scenario: Búsqueda exitosa con ID dentro del rango permitido (1-10)
    Given el usuario se encuentra en la página principal de búsqueda
    When escribe "5" en el campo de búsqueda con id "userId"
    Then el mensaje de ayuda muestra "Buscando por ID numérico."
    And el botón "Buscar" permanece habilitado
    When hace clic en el botón "Buscar"
    Then el sistema entra en estado "loading" mostrando el esqueleto de carga
    And al completarse la petición muestra el perfil del usuario con ID 5 y sus publicaciones

  Scenario: Validación preventiva de ID numérico fuera de rango
    Given el usuario se encuentra en la página principal de búsqueda
    When escribe "99" en el campo de búsqueda
    Then el mensaje de ayuda muestra "La API solo soporta IDs del 1 al 10."
    And el campo indica estado de error (hasError = true)
    And el botón "Buscar" se deshabilita
```

### HU-02: Búsqueda de usuario por nombre de usuario (case-insensitive y sin acentos)
**Trazabilidad:** `RF-02`, `RF-04`  
**Como** usuario de la aplicación, **quiero** buscar por nombre de usuario sin preocuparme por mayúsculas o acentos **para** encontrar perfiles aunque no recuerde su ID numérico.

```gherkin
Feature: Búsqueda por nombre de usuario en caché O(1)
  Scenario: Resolución exitosa ignorando mayúsculas y minúsculas
    Given la lista de usuarios fue precargada en "cachedUsersByUsername" con "bret": 1
    When el usuario escribe "Bret" en el campo de búsqueda
    Then el mensaje de ayuda muestra "Buscando por nombre o usuario."
    When hace clic en "Buscar"
    Then el motor de búsqueda resuelve "Bret" al ID 1
    And se muestra el perfil del usuario 1 y sus publicaciones

  Scenario: Usuario no encontrado en la caché local
    Given la lista de usuarios está cargada en caché
    When el usuario escribe "UsuarioInexistente" y hace clic en "Buscar"
    Then "resolveSearchQuery" retorna null
    And el estado cambia a "notFound"
    And se renderiza "NotFoundCard" mostrando el término "UsuarioInexistente"
```

### HU-03: Manejo de errores de red y recuperación mediante reintento
**Trazabilidad:** `RF-05`, `RNF-02`  
**Como** usuario de la aplicación, **quiero** ver un mensaje claro cuando falla la conexión con la API y poder reintentar **para** recuperar la consulta sin recargar la página.

```gherkin
Feature: Recuperación ante fallos de red o API
  Scenario: Error de servidor o red durante una búsqueda explícita
    Given el usuario realiza una búsqueda con el término "3"
    And la petición HTTP falla con un ApiError 500 o timeout de 8000 ms
    When el thunk "fetchUserAndPosts" es rechazado
    Then el estado pasa a "failed"
    And "StateBoundary" renderiza "ErrorMessage" con la opción de reintentar
    When el usuario hace clic en el botón de reintento ("handleRetry")
    Then el sistema ejecuta nuevamente "performSearch" con "3"
```

### HU-04: Carga silenciosa inicial sin bloqueo por error
**Trazabilidad:** `RF-03`  
**Como** visitante que abre la aplicación por primera vez, **quiero** ver un perfil inicial cargado por defecto sin pantallas de error intrusivas si la carga automática falla **para** poder usar el buscador de inmediato.

```gherkin
Feature: Carga inicial silenciosa
  Scenario: Fallo en la carga inicial del usuario 1
    Given la aplicación se monta ejecutando "useUserSearch(1)"
    And la petición inicial para el ID 1 falla
    When "UserSearchPage" evalúa "error={lastSearchQuery !== 1 && error}"
    Then el componente no muestra un mensaje de error bloqueante para la carga inicial
    And el usuario puede ingresar un nuevo término en "SearchBar"
```

### HU-05: Alternancia de tema claro/oscuro con persistencia
**Trazabilidad:** `RF-06`  
**Como** usuario de la aplicación, **quiero** alternar entre modo claro y oscuro **para** adaptar la interfaz a mis preferencias visuales y que se recuerde en futuras visitas.

```gherkin
Feature: Gestión de tema visual
  Scenario: Cambio de tema y persistencia en localStorage
    Given el tema inicial es claro y no hay clase "dark" en document.documentElement
    When el usuario invoca "toggleTheme"
    Then "isDark" cambia a true
    And se añade la clase "dark" al elemento HTML raíz
    And se guarda "dark" bajo la clave "theme" en localStorage
```

### HU-06: Sanitización de datos malformados desde la API (Capa Anti-Corrupción)
**Trazabilidad:** `RNF-02`  
**Como** desarrollador y usuario, **quiero** que los datos provenientes de la API sean validados con Zod antes de entrar al estado **para** evitar caídas de la UI por campos faltantes o tipos incorrectos.

```gherkin
Feature: Validación de esquemas en mappers de dominio
  Scenario: Usuario con campos opcionales vacíos
    Given la API retorna un objeto de usuario válido en estructura pero con strings vacíos
    When "mapRawUser" procesa la respuesta
    Then asigna "Unknown" a los campos de texto vacíos y "N/A" a "address.suite"

  Scenario: Post con tipo de ID inválido en una lista
    Given la API retorna un arreglo con posts válidos y un objeto con "id": "invalid"
    When "mapRawPosts" procesa la colección
    Then filtra el elemento inválido y retorna únicamente los posts válidos
```

### HU-07: Precarga no intrusiva al pasar el cursor (*Prefetch*)
**Trazabilidad:** `RF-07` *(Comportamiento objetivo a corregir)*  
**Como** usuario de la aplicación, **quiero** que al pasar el cursor sobre el botón Buscar se precarguen datos en segundo plano sin cambiar el perfil que estoy leyendo actualmente **para** acelerar la navegación sin perder mi contexto.

```gherkin
Feature: Prefetch silencioso (To-Be)
  Scenario: Hover sobre el botón Buscar con término válido
    Given el usuario está visualizando el perfil del usuario 1
    And ha escrito "2" en el campo de búsqueda sin hacer clic en Buscar
    When el cursor entra en el botón "Buscar" (onMouseEnter)
    Then el sistema puede precargar los datos del usuario 2 en caché en segundo plano
    And el perfil visible en pantalla sigue siendo el del usuario 1 hasta que haga clic en Buscar
```
