# Reporte Experto de Auditoría — Disciplina Diseño Web

**Proyecto:** `myprojectapi02`  
**Alcance:** Semántica HTML5, regiones Landmark, jerarquía de encabezados, metadatos del documento y arquitectura CSS con Tailwind v4.

---

## Resumen Ejecutivo

| Severidad | Cantidad |
| :--- | :---: |
| **Crítico** | 2 |
| **Alto** | 2 |
| **Medio** | 2 |
| **Bajo** | 1 |
| **Total** | **7** |

---

## Hallazgos Detallados

### [Crítico] WEB-01: Landmarks `<main>` anidados (hasta tres `<main>` simultáneos en el DOM)
- **Evidencia:**
  - `src/widgets/layout/MainLayout.jsx:33` (`<main className="grow w-full py-golden-base">`)
  - `src/pages/user-search/UserSearchPage.jsx:99` (`<main className={cn("min-h-100")}>`)
  - `src/widgets/user-view/UserView.jsx:57` (`<main className="w-full mt-golden-md lg:mt-0">`)
- **Descripción:**
  La aplicación renderiza un `<main>` en el layout global, un segundo `<main>` dentro de `UserSearchPage` para el `StateBoundary`, y un tercer `<main>` dentro de `UserView` para `PostList`.
- **Impacto:**
  Viola la especificación HTML5 y las pautas WCAG (Landmark Regions), confundiendo a los lectores de pantalla que esperan un único landmark `<main>` visible por documento.
- **Recomendación:**
  Mantener exclusivamente el `<main>` de `MainLayout.jsx:33` y reemplazar los `<main>` internos de `UserSearchPage.jsx:99` y `UserView.jsx:57` por `<section>` (con `aria-label` o `aria-labelledby`).

---

### [Crítico] WEB-02: Ausencia total de encabezado `<h1>` y saltos en la jerarquía
- **Evidencia:**
  - `src/pages/user-search/UserSearchPage.jsx:43` (`<h2>Buscador de Usuarios</h2>`)
  - `src/entities/user/ui/UserProfile.jsx:85` (`<h2>{user.name}</h2>`)
  - `src/entities/post/ui/PostList.jsx:18, 24` (`<h3>Publicaciones</h3>`, `<h4>{post.title}</h4>`)
- **Descripción:**
  No existe ningún elemento `<h1>` en toda la aplicación. El título principal de la página usa `<h2>` (`UserSearchPage.jsx:43`), al igual que el nombre del perfil (`UserProfile.jsx:85`), seguido de `<h3>` y `<h4>` en `PostList`.
- **Impacto:**
  Incumple WCAG 1.3.1 (Información y relaciones) y 2.4.6, impidiendo la navegación por encabezados desde el nivel 1 para usuarios de tecnologías asistivas.
- **Recomendación:**
  Convertir `"Buscador de Usuarios"` (`UserSearchPage.jsx:43`) en `<h1>`, manteniendo `<h2>` para `"Publicaciones"` y el nombre del usuario, y `<h3>` para los títulos de cada post.

---

### [Alto] WEB-03: Atributo `lang="en"` en `index.html` pese a que toda la UI está en español
- **Evidencia:**
  - `index.html:2` (`<html lang="en">`)
  - `src/widgets/layout/MainLayout.jsx:24-25, 42-45` (textos en español)
  - `src/pages/user-search/UserSearchPage.jsx:48, 55` (textos en español)
- **Descripción:**
  El documento raíz declara `lang="en"`, mientras que todo el contenido textual de la aplicación está redactado en español.
- **Impacto:**
  Incumple WCAG 3.1.1 (Idioma de la página): los lectores de pantalla aplicarán reglas de pronunciación inglesas a textos en español.
- **Recomendación:**
  Cambiar a `<html lang="es">` en `index.html:2`.

---

### [Alto] WEB-04: Uso semántico impreciso de `<header>`, `<nav>`, `<aside>` y `<footer>`
- **Evidencia:**
  - `src/widgets/layout/MainLayout.jsx:14, 22` (`<header>` y `<nav>` sin `aria-label`)
  - `src/widgets/layout/MainLayout.jsx:40-47` (`<footer>` con enlaces sin `<nav>` ni lista `<ul>`)
  - `src/pages/user-search/UserSearchPage.jsx:42` (segundo `<header>` dentro de `<main>`)
  - `src/widgets/user-view/UserView.jsx:52` (`<aside>` envolviendo `UserProfile`)
- **Descripción:**
  `<aside>` en `UserView` envuelve el perfil del usuario buscado, que es parte central del resultado y no contenido tangencial. Además, `<nav>` en `MainLayout` carece de `aria-label` para distinguirse de otros bloques de navegación, y la cabecera de `UserSearchPage` usa `<header>` en lugar de una sección o bloque introductorio simple.
- **Impacto:**
  Reduce la claridad de la estructura semántica para lectores de pantalla y motores de búsqueda.
- **Recomendación:**
  Sustituir `<aside>` en `UserView.jsx:52` por `<section aria-label="Perfil del usuario">`, añadir `aria-label="Navegación principal"` al `<nav>` de `MainLayout.jsx:22` y estructurar los enlaces del footer con `<ul>`/`<li>`.

---

### [Medio] WEB-05: Reglas globales fuera de `@layer base` y mezcla de convenciones en Tailwind v4
- **Evidencia:**
  - `src/index.css:26-44` (`:root` y `.dark` dentro de `@layer base`)
  - `src/index.css:46-60` (`body` y `*:focus-visible` fuera de `@layer base`)
  - `src/index.css:6` (`--glass-shadow` fuera del namespace `--shadow-*` de `@theme`)
- **Descripción:**
  En `src/index.css`, `:root` y `.dark` están correctamente encapsulados en `@layer base`, pero `body` (líneas 46-54) y `*:focus-visible` (líneas 57-60) se declaran sin capa, dándoles mayor prioridad en cascada sobre utilidades de Tailwind v4 (como `p-*` o `m-*` en `body`, o `focus-visible:ring-*`). Asimismo, `--glass-shadow` en `@theme` no sigue el prefijo `--shadow-*` de Tailwind v4 para generar utilidades.
- **Impacto:**
  Puede generar conflictos de especificidad con utilidades de foco (`focus-visible:outline-none` en `UserProfile.jsx:43` vs `*:focus-visible` en `src/index.css:57`).
- **Recomendación:**
  Mover `body` y `*:focus-visible` dentro de `@layer base` en `src/index.css`.

---

### [Medio] WEB-06: Uso inadecuado de `target="_blank"` en `mailto:` y ausencia de aviso de nueva pestaña
- **Evidencia:**
  - `src/entities/user/ui/UserProfile.jsx:39-46` (`href={label === "Email" ? \`mailto:\${value}\` : \`https://\${value}\`}`, `target="_blank"`)
- **Descripción:**
  El enlace de correo electrónico (`mailto:`) incluye `target="_blank" rel="noopener noreferrer"`, lo cual puede abrir pestañas en blanco innecesarias en ciertos navegadores. Además, los enlaces externos (`Website`) no informan visualmente ni mediante `aria-label` que se abrirán en una nueva pestaña.
- **Impacto:**
  Comportamiento inconsistente al abrir clientes de correo y menor previsibilidad para usuarios con lectores de pantalla.
- **Recomendación:**
  Aplicar `target="_blank" rel="noopener noreferrer"` solo a enlaces `https://` y añadir indicación accesible de apertura en nueva pestaña.

---

### [Bajo] WEB-07: Metadatos mínimos y marca inconsistente en `index.html`
- **Evidencia:**
  - `index.html:5, 7` (`href="/vite.svg"`, `<title>MyProjectApi02</title>`)
  - `src/widgets/layout/MainLayout.jsx:18` (`UserAppPro`)
- **Descripción:**
  El documento carece de `<meta name="description">`, conserva el favicon de Vite y muestra `<title>MyProjectApi02</title>` en la pestaña del navegador mientras la marca visible en la cabecera es `UserAppPro`.
- **Impacto:**
  Peor presentación en pestañas, marcadores y resultados de búsqueda.
- **Recomendación:**
  Unificar el `<title>` con la marca (`UserApp Pro — Buscador de Usuarios`), añadir `<meta name="description">` y actualizar el favicon.
