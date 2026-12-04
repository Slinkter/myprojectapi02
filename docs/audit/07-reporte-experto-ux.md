# Reporte Experto de Auditoría — Disciplina UX (Experiencia de Usuario)

**Proyecto:** `myprojectapi02`  
**Alcance:** Flujos de búsqueda y perfil, navegación, manejo de errores, estados de interfaz (carga/vacío/error) y heurísticas de usabilidad de Nielsen.

---

## Resumen Ejecutivo

| Severidad | Cantidad |
| :--- | :---: |
| **Crítico** | 1 |
| **Alto** | 4 |
| **Medio** | 3 |
| **Bajo** | 1 |
| **Total** | **9** |

---

## Hallazgos Detallados

### [Crítico] UX-01: Supresión silenciosa de errores en la carga inicial y para el ID `1`
- **Evidencia:**
  - `src/pages/user-search/UserSearchPage.jsx:72-73` (`useUserSearch(1)`)
  - `src/pages/user-search/UserSearchPage.jsx:100-103` (`error={lastSearchQuery !== 1 && error}`)
  - `src/features/user-search/hooks/useUserSearch.js:44-50` (`dispatch(fetchUserAndPosts(initialUserId)).catch(...)`)
  - `src/shared/ui/StateBoundary.jsx:51-54`
  - `src/shared/ui/ErrorMessage.jsx:23-24`
- **Descripción:**
  En la carga inicial (`initialUserId = 1`), `useUserSearch` captura y silencia la promesa rechazada con un `console.info`. Adicionalmente, `UserSearchPage` evalúa `error={lastSearchQuery !== 1 && error}` antes de pasarlo a `StateBoundary`. Si la petición falla (`status === "failed"`), `StateBoundary` renderiza `ErrorMessage` con `message={false}`, perdiendo el detalle real del error de la API y mostrando el fallback genérico `"¡Ups! Algo salió mal"`. Más grave aún: si el usuario busca explícitamente el ID `1` o pulsa "Reintentar" cuando `lastSearchQuery === 1`, el mensaje de error real sigue siendo suprimido.
- **Impacto:**
  Viola la heurística de Nielsen *Visibilidad del estado del sistema* y *Ayudar a los usuarios a reconocer, diagnosticar y recuperarse de errores*.
- **Recomendación:**
  Eliminar la condición `lastSearchQuery !== 1 && error` en `UserSearchPage.jsx` y gestionar el estado de error de forma transparente con un mensaje claro y acción de reintento efectiva.

---

### [Alto] UX-02: Enlace de navegación roto (`/users`) y enlaces muertos (`#`)
- **Evidencia:**
  - `src/App.jsx:14-20` (la aplicación solo renderiza `<UserSearchPage />`, sin enrutador)
  - `src/widgets/layout/MainLayout.jsx:24-25` (`href="/"` y `href="/users"`)
  - `src/widgets/layout/MainLayout.jsx:44-45` (`href="#"` en "Documentación" y "Privacidad")
- **Descripción:**
  El enlace `Usuarios` apunta a `/users` en una SPA que no cuenta con sistema de rutas, provocando una recarga completa hacia una página 404 inexistente. En el pie de página, los enlaces `Documentación` y `Privacidad` apuntan a `#`, desplazando la vista al inicio sin ofrecer ningún contenido ni modal informativo.
- **Impacto:**
  Rompe la confianza del usuario y viola la heurística de *Consistencia y estándares*.
- **Recomendación:**
  Eliminar o reemplazar los enlaces sin destino real, o implementar las vistas/modales correspondientes si forman parte del producto.

---

### [Alto] UX-03: Affordance falso ("Leer más →") no interactivo en publicaciones
- **Evidencia:**
  - `src/entities/post/ui/PostList.jsx:31-33` (`<span className="... cursor-pointer hover:underline">Leer más →</span>`)
- **Descripción:**
  Cada tarjeta de publicación muestra al hacer hover un texto `"Leer más →"` con cursor de puntero y subrayado, simulando un enlace o botón accionable. Sin embargo, es un `<span>` sin `onClick`, sin ruta de detalle y oculto por defecto (`opacity-0 group-hover:opacity-100`).
- **Impacto:**
  Genera frustración directa al hacer clic sin respuesta y resulta inaccesible mediante teclado.
- **Recomendación:**
  Implementar un modal/vista de detalle real con `<button>` o `<a>`, o eliminar el indicador `"Leer más →"` si las tarjetas muestran todo el contenido disponible.

---

### [Alto] UX-04: La barra de búsqueda no responde a la tecla `Enter`
- **Evidencia:**
  - `src/features/user-search/components/SearchBar.jsx:33-55`
  - `src/shared/ui/FormElements.jsx:10-21`
- **Descripción:**
  `SearchBar` agrupa `<Input>` y `<Button>` dentro de un `<div>` en lugar de un `<form onSubmit={...}>`, y tampoco define `onKeyDown` en el input. Presionar `Enter` tras escribir un ID o nombre de usuario no ejecuta `handleSearch`.
- **Impacto:**
  Rompe el flujo estándar esperado en cualquier buscador web, obligando al usuario a desplazar el foco o el cursor hasta el botón `"Buscar"`.
- **Recomendación:**
  Envolver el input y el botón en `<form onSubmit={(e) => { e.preventDefault(); handleSearch(); }}>` y usar `type="submit"` en el botón.

---

### [Alto] UX-05: Búsqueda disparada involuntariamente al pasar el cursor (`onMouseEnter`)
- **Evidencia:**
  - `src/features/user-search/components/SearchBar.jsx:47` (`onMouseEnter={handlePrefetch}`)
  - `src/pages/user-search/UserSearchPage.jsx:81-83` (`handlePrefetch` invoca `performSearch(term)`)
- **Descripción:**
  El evento `onMouseEnter` del botón `"Buscar"` está conectado a `handlePrefetch`, que a su vez llama a `performSearch(term)` (la misma función que el clic). Pasar el ratón sobre el botón dispara la petición real y reemplaza inmediatamente la vista actual por los esqueletos de carga y el nuevo resultado antes de que el usuario haga clic.
- **Impacto:**
  Viola el principio de *Control y libertad del usuario* y genera cambios de interfaz inesperados.
- **Recomendación:**
  Desacoplar el prefetch (si se desea precargar en caché en segundo plano sin mutar el usuario activo) o eliminar `onMouseEnter` del botón de búsqueda.

---

### [Medio] UX-06: Doble disparo de `fetchUserAndPosts` entre página y vista de usuario
- **Evidencia:**
  - `src/pages/user-search/UserSearchPage.jsx:72-73, 110` (`useUserSearch(1)` y `<UserView userId={deferredUserId} />`)
  - `src/features/user-search/hooks/useUserSearch.js:46`
  - `src/widgets/user-view/UserView.jsx:29`
  - `src/features/user-profile/hooks/useUserProfile.js:40-45`
- **Descripción:**
  `UserSearchPage` ejecuta `fetchUserAndPosts` mediante `useUserSearch`, y al obtener `user`, monta `UserView`, cuyo hook `useUserProfile` vuelve a despachar `fetchUserAndPosts(userId)` en su `useEffect`.
- **Impacto:**
  Produce llamadas redundantes y posibles transiciones visuales innecesarias entre el estado de carga de la página y el de `UserView`.
- **Recomendación:**
  Centralizar la obtención de datos en un único punto o evitar el re-fetch en `useUserProfile` cuando los datos del `userId` ya están cargados.

---

### [Medio] UX-07: Recuperación destructiva en `ErrorBoundary` (`window.location.reload()`) y etiqueta ARIA sobreescrita
- **Evidencia:**
  - `src/shared/ui/ErrorBoundary.jsx:110-113` (`handleReset`)
  - `src/shared/ui/ErrorMessage.jsx:64-70` (`aria-label="Reintentar la operación"` sobre botón `"Reintentar"`)
- **Descripción:**
  Ante un error de renderizado, `ErrorBoundary` fuerza una recarga completa del navegador (`window.location.reload()`), descartando el estado de la sesión. Por otro lado, `ErrorMessage` define `aria-label="Reintentar la operación"` en un botón cuyo texto visible es `"Reintentar"`, generando discrepancia entre la etiqueta visual y la anunciada (WCAG 2.5.3).
- **Impacto:**
  Dificulta la recuperación suave y afecta la consistencia para usuarios de control por voz o lectores de pantalla.
- **Recomendación:**
  Permitir un reinicio de estado sin recarga completa cuando sea posible y alinear el texto visible del botón con su nombre accesible.

---

### [Medio] UX-08: Duplicación e inconsistencia en el estado vacío de publicaciones
- **Evidencia:**
  - `src/widgets/user-view/UserView.jsx:58-66`
  - `src/entities/post/ui/PostList.jsx:10-12`
  - `src/shared/ui/EmptyState.jsx:4-15`
- **Descripción:**
  `UserView` intercepta `posts.length === 0` y renderiza un `<div>` manual con texto en cursiva, impidiendo que se ejecute el estado vacío estandarizado `<EmptyState>` que ya implementa `PostList`.
- **Impacto:**
  Experiencia visual inconsistente respecto al componente `EmptyState` diseñado para este fin.
- **Recomendación:**
  Delegar el estado vacío directamente a `PostList` pasando `userPosts={posts || []}`.

---

### [Bajo] UX-09: Valor inicial `"1"` en `SearchBar` oculta el placeholder de ayuda
- **Evidencia:**
  - `src/features/user-search/components/SearchBar.jsx:15, 38` (`useSearchInput("1")`, `placeholder="ID (1-10) o Nombre..."`)
  - `src/features/user-search/hooks/useSearchInput.js:51`
- **Descripción:**
  Al iniciar con `"1"` precargado en el input, el usuario nunca ve el placeholder `"ID (1-10) o Nombre..."` y el mensaje inferior indica `"Buscando por ID numérico."`, obligando a borrar el campo para descubrir la sintaxis de búsqueda por nombre.
- **Impacto:**
  Reduce ligeramente la descubribilidad inicial de la búsqueda por nombre de usuario.
- **Recomendación:**
  Iniciar el input vacío (`""`) mientras se muestra el usuario por defecto, o mantener visible la pista de uso en el `helperMessage` inicial.
