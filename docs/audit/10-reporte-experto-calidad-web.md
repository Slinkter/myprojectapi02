# Reporte Experto de Calidad Web (WCAG 2.2 AA, SEO y Core Web Vitals)

**Proyecto:** `myprojectapi02` (`/Users/ljcr/Documents/GitHub/myprojectapi02`)  
**Fecha:** 2026-12-02  
**Alcance:** Auditoría estática de accesibilidad (WCAG 2.2 AA), SEO/metadatos y rendimiento/Core Web Vitals sobre código fuente, configuración de build y artefactos generados en `dist/`.

---

## 1. Resumen Ejecutivo y Conteo de Hallazgos

| Severidad | Cantidad | Descripción resumida |
| --- | ---: | --- |
| **Crítico** | 3 | `lang="en"` en UI en español, triple `<main>` anidado sin skip link, `<span>` simulando enlace/botón inaccesible por teclado. |
| **Alto** | 6 | Ausencia de `<h1>`, búsqueda sin `<form>` ni `aria-invalid`, `outline-none` anulando foco visible + contraste bajo en dark mode, favicon `/vite.svg` inexistente, enlaces `/`, `/users` y `#` rotos en GitHub Pages, `onMouseEnter` disparando búsqueda real. |
| **Medio** | 4 | Live regions/spinners incompletos, metadatos SEO/OG/canonical ausentes, falta de code splitting (`manualChunks`), FOUC en modo oscuro y fuente `Inter` sin cargar. |
| **Bajo** | 2 | `<nav>` sin `aria-label` descriptivo, skeletons con layout divergente respecto a `UserView` (CLS). |
| **Total** | **15** | |

---

## 2. Hallazgos Detallados

### 2.1 Accesibilidad (WCAG 2.2 AA)

#### [CW-01] Crítico — Idioma de página incorrecto (`lang="en"`) y mezcla de idiomas
- **Ubicación:** `index.html:2`, `src/entities/user/ui/UserProfile.jsx:92-95`
- **Evidencia:**
  - `index.html:2` declara `<html lang="en">`, mientras que la interfaz visible está redactada en español (`MainLayout.jsx:24-25,42,44-45`, `UserSearchPage.jsx:48,55`, `SearchBar.jsx:35,38,53`, `PostList.jsx:11,18,32`, `ErrorMessage.jsx:24,48,70`, `NotFoundCard.jsx:39,42,45`).
  - En `UserProfile.jsx:92-95` se muestran etiquetas en inglés (`"Email"`, `"Website"`, `"Company"`, `"Address"`) dentro de una vista en español sin atributo `lang`.
- **Impacto:** Viola **WCAG 3.1.1 (Idioma de la página, Nivel A)** y **WCAG 3.1.2 (Idioma de las partes, Nivel AA)**. Los lectores de pantalla aplican diccionarios de pronunciación ingleses a textos en español.
- **Recomendación:** Cambiar a `<html lang="es">` en `index.html:2` y unificar las etiquetas de `UserProfile.jsx:92-95` al español (`Correo electrónico`, `Sitio web`, `Empresa`, `Dirección`).

#### [CW-02] Crítico — Tres landmarks `<main>` simultáneos y ausencia de Skip Link
- **Ubicación:** `src/widgets/layout/MainLayout.jsx:33`, `src/pages/user-search/UserSearchPage.jsx:99`, `src/widgets/user-view/UserView.jsx:57`
- **Evidencia:**
  - `MainLayout.jsx:33` renderiza `<main className="grow w-full py-golden-base">`.
  - Dentro de este, `UserSearchPage.jsx:99` renderiza `<main className={cn("min-h-100")}>`.
  - Y dentro de `UserView`, `UserView.jsx:57` renderiza un tercer `<main className="w-full mt-golden-md lg:mt-0">`.
  - No existe un enlace de salto (*skip link*) al inicio del `<body>` ni en `MainLayout.jsx`.
- **Impacto:** Viola **WCAG 1.3.1 (Información y relaciones, Nivel A)** y **WCAG 2.4.1 (Saltar bloques, Nivel A)**. La especificación HTML/ARIA prohíbe múltiples elementos `<main>` visibles, desorientando la navegación por regiones en tecnologías de asistencia.
- **Recomendación:** Mantener únicamente el `<main id="main-content">` de `MainLayout.jsx:33`; reemplazar los `<main>` internos de `UserSearchPage.jsx:99` y `UserView.jsx:57` por `<section>` (con `aria-label` o `aria-labelledby` apropiado) y añadir un enlace `"Saltar al contenido principal"` visualmente oculto hasta recibir foco (`sr-only focus:not-sr-only`).

#### [CW-03] Crítico — Acción simulada con `<span>` inaccesible por teclado (`Leer más →`)
- **Ubicación:** `src/entities/post/ui/PostList.jsx:31-33`
- **Evidencia:**
  ```jsx
  <span className="text-xs font-bold text-blue-600 dark:text-blue-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 cursor-pointer hover:underline">
    Leer más →
  </span>
  ```
- **Impacto:** Viola **WCAG 2.1.1 (Teclado, Nivel A)** y **WCAG 4.1.2 (Nombre, función, valor, Nivel A)**. Presenta affordance de enlace/botón (`cursor-pointer`, `hover:underline`), permanece invisible sin puntero (`opacity-0 group-hover:opacity-100`) y no es enfocable ni activable mediante teclado o lectores de pantalla.
- **Recomendación:** Si debe abrir un detalle, convertirlo en `<button type="button">` o `<a href=...>` visible también en `:focus-within`; si no tiene funcionalidad, eliminarlo para evitar controles falsos.

#### [CW-04] Alto — Jerarquía de encabezados rota por ausencia de `<h1>`
- **Ubicación:** `src/pages/user-search/UserSearchPage.jsx:43`, `src/widgets/layout/MainLayout.jsx:17`, `src/entities/user/ui/UserProfile.jsx:85`, `src/entities/post/ui/PostList.jsx:18,24`
- **Evidencia:**
  - `MainLayout.jsx:17` usa `<span>` para el título de marca `UserAppPro`.
  - `UserSearchPage.jsx:43` inicia la jerarquía directamente en `<h2>Buscador de Usuarios</h2>`.
  - `UserProfile.jsx:85` usa `<h2>{user.name}</h2>`, `PostList.jsx:18` usa `<h3>Publicaciones</h3>` y `PostList.jsx:24` usa `<h4>{post.title}</h4>`.
- **Impacto:** Viola **WCAG 1.3.1 (Nivel A)** / **WCAG 2.4.6 (Encabezados y etiquetas, Nivel AA)**. Los usuarios de lectores de pantalla que navegan por `<h1>` no encuentran encabezado principal.
- **Recomendación:** Promover `<h2>Buscador de Usuarios</h2>` en `UserSearchPage.jsx:43` a `<h1>` (y ajustar el nivel de `PostList.jsx:18` a `<h2>` / `PostList.jsx:24` a `<h3>` para mantener jerarquía continua `h1 → h2 → h3`).

#### [CW-05] Alto — Búsqueda sin `<form>` (Enter no envía) y falta de `aria-invalid`
- **Ubicación:** `src/features/user-search/components/SearchBar.jsx:33-55`, `src/shared/ui/FormElements.jsx:10-21`
- **Evidencia:**
  - `SearchBar.jsx:33` agrupa `<Input>` y `<Button>` en un `<div>` sin `<form onSubmit={...}>` ni `type="submit"`. Presionar `Enter` dentro del campo de texto no ejecuta la búsqueda.
  - `FormElements.jsx:10-21` usa `hasError` únicamente para aplicar la clase `border-red-500` y no pasa `aria-invalid={hasError}` al `<input>` nativo.
- **Impacto:** Degrada seriamente la operabilidad por teclado (**WCAG 2.1.1**) y la identificación programática de errores (**WCAG 3.3.1, Nivel A**; **WCAG 4.1.2**).
- **Recomendación:** Envolver los controles de `SearchBar.jsx:33` en `<form onSubmit={(e) => { e.preventDefault(); handleSearch(); }}>` con `<Button type="submit" ...>` y añadir `aria-invalid={hasError || undefined}` en `FormElements.jsx:11`.

#### [CW-06] Alto — `outline-none` anula el foco visible global y contraste insuficiente en modo oscuro/glass
- **Ubicación:** `src/index.css:57-60`, `src/shared/ui/FormElements.jsx:14,29`, `src/shared/ui/ErrorMessage.jsx:52,66`, `src/shared/ui/ErrorBoundary.jsx:53`, `src/shared/ui/NotFoundCard.jsx:44`, `src/shared/ui/Typography.jsx:5`
- **Evidencia:**
  - `index.css:57-60` define un anillo global `*:focus-visible { outline: 2px solid #3b82f6; outline-offset: 2px; }`, pero `FormElements.jsx:14` (`Input`), `FormElements.jsx:29` (`Button`), `ErrorMessage.jsx:66` y `ErrorBoundary.jsx:53` incluyen `outline-none`. En `Input` (`FormElements.jsx:14`), al tener `outline-none` sin `focus-visible:ring-*`, el foco por teclado queda reducido a un sutil cambio de color de borde (`focus:border-blue-600`).
  - `NotFoundCard.jsx:44` aplica `text-slate-500 dark:text-slate-500` (`#64748b`) sobre fondo oscuro (`#0f172a` / `bg-slate-900/40`), resultando en un contraste aproximado de ~3.9:1 (< 4.5:1).
  - `ErrorMessage.jsx:52` usa `dark:text-red-500/80` sobre fondo oscuro, reduciendo legibilidad.
  - `Typography.jsx:5` (`Label`) usa `text-xs` (`12px`) con `text-slate-500` sobre superficies glass translúcidas (`bg-white/40`, `bg-slate-100/50`).
- **Impacto:** Incumple **WCAG 2.4.7 (Foco visible, Nivel AA)** y **WCAG 1.4.3 (Contraste mínimo, Nivel AA)**.
- **Recomendación:** Eliminar `outline-none` en `FormElements.jsx:14,29`, `ErrorMessage.jsx:66` y `ErrorBoundary.jsx:53` para aprovechar el `*:focus-visible` global (o usar `focus-visible:ring-2 focus-visible:ring-blue-500` con color explícito). Cambiar `dark:text-slate-500` por `dark:text-slate-300` en `NotFoundCard.jsx:44` y `dark:text-red-500/80` por `dark:text-red-300` en `ErrorMessage.jsx:52`.

#### [CW-07] Medio — Live regions en carga incompletas, `Spinner` sin rol accesible e iconos sin `aria-hidden`
- **Ubicación:** `src/shared/ui/FormElements.jsx:4-6,33-34`, `src/features/user-search/components/SearchBar.jsx:50-52`, `src/shared/ui/ThemeToggleButton.jsx:37,39`
- **Evidencia:**
  - `SearchBar.jsx:57` (`aria-live="polite"`), `ErrorMessage.jsx:28-29` (`role="alert" aria-live="assertive"`) y `NotFoundCard.jsx:29-30` (`role="status" aria-live="polite"`) están bien encaminados, pero el contenedor de resultados (`UserSearchPage.jsx:99`) no anuncia estados de carga (`aria-busy={status === "loading"}`).
  - `SearchBar.jsx:50` enlaza `aria-busy={isPending}` a `useTransition`, no al estado real de carga `isLoading`.
  - `FormElements.jsx:4-6` (`Spinner`) y `FormElements.jsx:34` son `<div>` sin `role="status"` ni `<span className="sr-only">Cargando...</span>`.
  - `SearchBar.jsx:52` (`MagnifyingGlassIcon`) y `ThemeToggleButton.jsx:37,39` (`SunIcon`, `MoonIcon`) carecen de `aria-hidden="true"`.
- **Recomendación:** Añadir `role="status"` y texto `sr-only` a `Spinner`, propagar `aria-busy={isLoading}` en el botón y en la región de resultados, y añadir `aria-hidden="true"` a los iconos decorativos.

#### [CW-08] Bajo — `<nav>` sin etiqueta accesible (`aria-label`) y validación positiva de `prefers-reduced-motion`
- **Ubicación:** `src/widgets/layout/MainLayout.jsx:22`, `src/index.css:86-98`
- **Evidencia:**
  - `MainLayout.jsx:22` declara `<nav className="flex items-center gap-4">` sin `aria-label`.
  - **Punto positivo verificado:** `src/index.css:86-98` implementa `@media (prefers-reduced-motion: reduce)` anulando duraciones de animación/transición (`0.01ms !important`) y desactivando `backdrop-filter` en `.glass`.
- **Recomendación:** Añadir `aria-label="Navegación principal"` al `<nav>` en `MainLayout.jsx:22`.

---

### 2.2 SEO y Despliegue en GitHub Pages

#### [CW-09] Alto — Favicon `/vite.svg` inexistente (`public/` ausente) y ruta incompatible con `base`
- **Ubicación:** `index.html:5`, `vite.config.js:8`
- **Evidencia:**
  - `index.html:5` solicita `<link rel="icon" type="image/svg+xml" href="/vite.svg" />`.
  - El directorio `public/` **no existe** en el proyecto (verificado en raíz del repositorio), por lo que `/vite.svg` devuelve **HTTP 404**.
  - Además, `vite.config.js:8` define `base: '/myprojectapi02/'`; una ruta raíz `/vite.svg` apunta fuera del subdirectorio del proyecto en GitHub Pages.
- **Recomendación:** Crear `public/favicon.svg` (o `favicon.ico`) y referenciarlo con ruta relativa `./favicon.svg` o `%BASE_URL%favicon.svg`.

#### [CW-10] Alto — Enlaces de navegación rotos para GitHub Pages y ausencia de router / `404.html`
- **Ubicación:** `src/widgets/layout/MainLayout.jsx:24-25,44-45`, `vite.config.js:8`, `.github/workflows/deploy.yml:53-58`, `package.json:18-28`
- **Evidencia:**
  - `MainLayout.jsx:24-25` contiene `<a href="/">Inicio</a>` y `<a href="/users">Usuarios</a>`. `package.json` no incluye ningún router (`react-router-dom`) y `.github/workflows/deploy.yml:55` publica `dist/*` en `gh-pages` sin `404.html` de respaldo.
  - Al desplegar bajo `base: '/myprojectapi02/'`, hacer clic en `/` o `/users` navega fuera de `/myprojectapi02/` provocando un **404 de GitHub Pages**.
  - `MainLayout.jsx:44-45` tiene enlaces vacíos `<a href="#">Documentación</a>` y `<a href="#">Privacidad</a>`.
- **Recomendación:** Eliminar o implementar rutas reales coherentes con `import.meta.env.BASE_URL` (o usar navegación por hash/router con `404.html` si se añaden vistas), y reemplazar los enlaces `#` por rutas reales o botones informativos.

#### [CW-11] Medio — Metadatos SEO, `<title>` descriptivo, Open Graph y `canonical` ausentes
- **Ubicación:** `index.html:4-8`, `dist/index.html:4-10`
- **Evidencia:**
  - `index.html:7` usa `<title>MyProjectApi02</title>` (identificador técnico de repositorio).
  - No existen `<meta name="description">`, `<link rel="canonical">`, ni etiquetas Open Graph (`og:title`, `og:description`, `og:type`, `og:url`) o Twitter Cards.
- **Recomendación:** Definir un `<title>` descriptivo (ej. `UserApp Pro — Buscador de Usuarios y Publicaciones`), añadir `<meta name="description">`, `<link rel="canonical">` y metadatos Open Graph básicos.

---

### 2.3 Core Web Vitals & Performance

#### [CW-12] Alto — `onMouseEnter={handlePrefetch}` ejecuta `performSearch` y muta la UI en hover
- **Ubicación:** `src/features/user-search/components/SearchBar.jsx:47`, `src/pages/user-search/UserSearchPage.jsx:81-83`, `src/features/user-search/hooks/useUserSearch.js:53-60`
- **Evidencia:**
  - `SearchBar.jsx:47` asigna `onMouseEnter={handlePrefetch}` al botón `"Buscar"`.
  - `UserSearchPage.jsx:81-83` define `handlePrefetch` llamando directamente a `performSearch(term)`, que en `useUserSearch.js:56` despacha `fetchUserAndPosts(input)`.
- **Impacto:** Al pasar el cursor sobre el botón sin hacer clic, la aplicación dispara inmediatamente la transición a estado `"loading"`, reemplaza el contenido actual por `LoadingView` y provoca cambios de diseño inesperados (**CLS**) y peticiones de red no confirmadas.
- **Recomendación:** Si se desea prefetch, implementar un precargado silencioso en caché sin alterar `status` ni la vista activa; en caso contrario, eliminar `onMouseEnter={handlePrefetch}` de `SearchBar.jsx:47`.

#### [CW-13] Medio — Ausencia de Code Splitting / `manualChunks` en Vite
- **Ubicación:** `vite.config.js:7-18`, `dist/assets/index-CDL3N5-Z.js`, `dist/assets/index-DQS0YGfe.css`
- **Evidencia:**
  - Artefactos verificados en `dist/`:
    - `dist/index.html`: `0.52 kB` (gzip `0.32 kB`)
    - `dist/assets/index-DQS0YGfe.css`: `40.05 kB` (gzip `7.46 kB`)
    - `dist/assets/index-CDL3N5-Z.js`: `297.06 kB` (gzip `92.26 kB`)
    - Total `dist/`: `336K`.
  - `vite.config.js` no define `build.rollupOptions.output.manualChunks`, generando un único bundle JS de `297.06 kB` (`92.26 kB` gzip) que mezcla `react`, `react-dom`, `@reduxjs/toolkit`, `zod` y el código de negocio.
- **Impacto:** Aunque el peso total comprimido (`~100 kB` gzip JS+CSS) es contenido para una SPA pequeña, cualquier cambio en la lógica de negocio invalida la caché HTTP de todas las dependencias de terceros.
- **Recomendación:** Configurar `manualChunks` en `vite.config.js` para aislar `vendor` (`react`, `react-dom`, `react-redux`, `@reduxjs/toolkit`) y evaluar carga diferida para componentes de estado secundario si la app crece.

#### [CW-14] Medio — FOUC en modo oscuro y fuente `Inter` declarada pero no cargada
- **Ubicación:** `src/shared/hooks/useTheme.js:82-109`, `src/index.css:7,27-43`, `index.html`
- **Evidencia:**
  - `useTheme.js:100-109` añade/quita la clase `dark` en `document.documentElement` dentro de un `useEffect` (post-render). Hasta que React hidrata y ejecuta el efecto, `index.css:32` pinta el fondo claro (`#f8fafc`).
  - `src/index.css:7` declara `--font-inter: Inter, system-ui, sans-serif;`, pero `index.html` no carga la fuente `Inter` (ni local ni por CDN), usando siempre `system-ui`. (Esto evita peticiones bloqueantes externas, pero deja la tipografía declarada sin uso).
- **Recomendación:** Añadir un `<script>` inline mínimo en `<head>` de `index.html` para aplicar `.dark` antes del primer pintado leyendo `localStorage.getItem('theme')` y `prefers-color-scheme`. Decidir si cargar `Inter` vía `@fontsource/inter` (con `font-display: swap`) o actualizar `--font-inter` a `system-ui, sans-serif`.

#### [CW-15] Bajo — Esqueletos con layout divergente respecto a `UserView` (CLS en transición de carga)
- **Ubicación:** `src/entities/user/ui/skeletons/ProfileSkeleton.jsx:20`, `src/entities/post/ui/skeletons/PostListSkeleton.jsx:20,27`, `src/widgets/user-view/UserView.jsx:49`, `src/entities/post/ui/PostList.jsx:21`
- **Evidencia:**
  - `LoadingView` (`UserSearchPage.jsx:26-31`) apila verticalmente `ProfileSkeleton` (`max-w-2xl mx-auto`) y `PostListSkeleton` (`max-w-4xl mx-auto` con `grid gap-6` de 1 columna).
  - Al finalizar la carga, `UserView.jsx:49` cambia a un grid asimétrico de dos columnas en desktop (`lg:grid lg:grid-cols-[1fr_1.618fr]`) y `PostList.jsx:21` usa `sm:grid-cols-2`.
- **Impacto:** Genera desplazamiento visual (**CLS**) al sustituir los skeletons por el contenido real.
- **Recomendación:** Alinear la estructura de `LoadingView` con el mismo grid `lg:grid-cols-[1fr_1.618fr]` de `UserView.jsx:49` y `sm:grid-cols-2` en `PostListSkeleton.jsx:27`.
