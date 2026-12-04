# Reporte Experto de Auditoría — Disciplina UI (Interfaz de Usuario y Sistema Visual)

**Proyecto:** `myprojectapi02`  
**Alcance:** Sistema de diseño, tokens CSS en `src/index.css`, tipografía, animaciones, modo oscuro/claro y consistencia de componentes en `src/shared/ui`, `src/entities/*/ui` y `src/features/user-search/components`.

---

## Resumen Ejecutivo

| Severidad | Cantidad |
| :--- | :---: |
| **Crítico** | 0 |
| **Alto** | 3 |
| **Medio** | 3 |
| **Bajo** | 1 |
| **Total** | **7** |

---

## Hallazgos Detallados

### [Alto] UI-01: Fuente `--font-inter` declarada en `@theme` pero nunca cargada
- **Evidencia:**
  - `src/index.css:7, 28` (`--font-inter: Inter, system-ui, sans-serif;`, `font-family: var(--font-inter);`)
  - `index.html:1-13` (sin `<link>` a Google Fonts ni `@font-face`)
  - `package.json:18-45` (sin `@fontsource/inter` u otro paquete tipográfico)
- **Descripción:**
  El sistema visual define `Inter` como fuente principal en `@theme` y `:root`, pero la tipografía no está instalada ni enlazada en `index.html` ni en CSS. El navegador siempre recurre al fallback `system-ui, sans-serif`.
- **Impacto:**
  La identidad tipográfica diseñada no se renderiza y varía según el sistema operativo del usuario.
- **Recomendación:**
  Instalar `@fontsource/inter` (o `@fontsource-variable/inter`) e importarlo en la entrada de la aplicación, o cargar `Inter` en `index.html`.

---

### [Alto] UI-02: Clases de animación `animate-in` utilizadas sin `tailwindcss-animate`
- **Evidencia:**
  - `package.json:18-45` (no incluye `tailwindcss-animate` ni `tw-animate-css`)
  - `src/index.css:1-98` (solo define `@keyframes loading` y `.animate-loading`)
  - `src/widgets/user-view/UserView.jsx:46` (`animate-in fade-in slide-in-from-bottom-4 duration-500`)
  - `src/pages/user-search/UserSearchPage.jsx:27` (`animate-in fade-in duration-500`)
  - `src/shared/ui/ErrorMessage.jsx:31` (`animate-in fade-in slide-in-from-top-4 duration-300 ease-out`)
  - `src/shared/ui/NotFoundCard.jsx:26` (`animate-in fade-in zoom-in-95 duration-300 ease-out`)
  - `src/shared/ui/ThemeToggleButton.jsx:37, 39` (`animate-in spin-in-12 duration-500`, `animate-in zoom-in-50 duration-500`)
- **Descripción:**
  Cinco componentes clave utilizan utilidades de entrada (`animate-in`, `fade-in`, `slide-in-from-*`, `zoom-in-*`, `spin-in-12`) propias de plugins externos que no están instalados ni configurados en Tailwind v4.
- **Impacto:**
  Todas las transiciones de entrada de estados y del botón de tema son código muerto sin efecto visual alguno.
- **Recomendación:**
  Instalar `tw-animate-css` (compatible con Tailwind v4) e importarlo en `src/index.css`, o definir `@keyframes` propios en `src/index.css`.

---

### [Alto] UI-03: La utilidad `.glass` fuerza fondo claro en modo oscuro, rompiendo el contraste
- **Evidencia:**
  - `src/index.css:4-6, 62-68` (`--color-glass-bg: rgba(255, 255, 255, 0.85)`, `--color-glass-border: rgba(255, 255, 255, 0.4)`, `@utility glass`)
  - `src/index.css:39-43` (`.dark` no sobreescribe `--color-glass-bg` ni `--color-glass-border`)
  - `src/shared/ui/EmptyState.jsx:6`
  - `src/shared/ui/ErrorMessage.jsx:31`
  - `src/shared/ui/NotFoundCard.jsx:26`
  - `src/shared/ui/ThemeToggleButton.jsx:32`
  - `src/entities/user/ui/skeletons/ProfileSkeleton.jsx:20`
  - `src/widgets/user-view/UserView.jsx:61`
- **Descripción:**
  `@utility glass` aplica `background: var(--color-glass-bg)` (`rgba(255, 255, 255, 0.85)`) de forma fija. Al activar `.dark`, ninguno de los tokens de glassmorphism cambia a valores oscuros. Los componentes que usan `glass` sin sobreescribir `dark:bg-*` muestran tarjetas casi blancas con texto claro encima (`dark:text-slate-300`, `dark:text-red-400`, `dark:text-blue-400`). Incluso en `Card.jsx:12`, `bg-white/40 dark:bg-slate-900/40` compite con `background` de `.glass`.
- **Impacto:**
  Degrada gravemente la legibilidad y el contraste de color en modo oscuro.
- **Recomendación:**
  Definir valores oscuros para `--color-glass-bg`, `--color-glass-border` y `--glass-shadow` dentro de `.dark` en `src/index.css`.

---

### [Medio] UI-04: Skeletons desalineados con la interfaz real y sin soporte completo de modo oscuro
- **Evidencia:**
  - `src/pages/user-search/UserSearchPage.jsx:27-30` (`LoadingView` apila `ProfileSkeleton` y `PostListSkeleton`)
  - `src/widgets/user-view/UserView.jsx:49` (`lg:grid lg:grid-cols-[1fr_1.618fr]`)
  - `src/entities/user/ui/skeletons/ProfileSkeleton.jsx:20-38` (`max-w-2xl`, colores `bg-slate-200` / `bg-slate-300` sin `dark:`)
  - `src/entities/post/ui/skeletons/PostListSkeleton.jsx:20, 27` (`max-w-4xl`, `grid gap-6` de 1 columna frente a `sm:grid-cols-2` en `src/entities/post/ui/PostList.jsx:21`)
- **Descripción:**
  Los esqueletos de carga no replican la retícula de dos columnas de `UserView` ni las dos columnas de tarjetas de `PostList`. Además, `ProfileSkeleton` omite todas las variantes `dark:bg-slate-*` que sí tiene `PostListSkeleton`.
- **Impacto:**
  Provoca saltos visuales (layout shift) al finalizar la carga y desentona visualmente en modo oscuro.
- **Recomendación:**
  Alinear la estructura de `LoadingView` con el grid `[1fr_1.618fr]` de `UserView`, usar `sm:grid-cols-2` en `PostListSkeleton` y añadir clases `dark:` a `ProfileSkeleton`.

---

### [Medio] UI-05: Botones duplicados fuera del sistema de diseño (`FormElements.jsx`)
- **Evidencia:**
  - `src/shared/ui/FormElements.jsx:25-37` (`Button`)
  - `src/shared/ui/ErrorBoundary.jsx:50-57` (`<button>` ad-hoc)
  - `src/shared/ui/ErrorMessage.jsx:58-71` (`<button>` ad-hoc)
  - `src/entities/user/ui/UserProfile.jsx:43` (`transition-colors` duplicado en el mismo `className`)
- **Descripción:**
  Los botones de acción en `ErrorBoundary` y `ErrorMessage` reimplementan estilos de botón manualmente en lugar de reutilizar o parametrizar variantes en `Button` (`src/shared/ui/FormElements.jsx`).
- **Impacto:**
  Aumenta la deuda técnica y dificulta mantener consistencia en estados de foco, radios y transiciones.
- **Recomendación:**
  Añadir soporte de variantes (`primary`, `danger`, `fullWidth`) al componente `Button` y reutilizarlo en toda la UI.

---

### [Medio] UI-06: Inconsistencia en radios de borde y uso parcial de `Typography.jsx`
- **Evidencia:**
  - `src/shared/ui/Card.jsx:12` (`rounded-3xl`)
  - `src/entities/user/ui/skeletons/ProfileSkeleton.jsx:20` (`rounded-2xl`)
  - `src/entities/post/ui/skeletons/PostListSkeleton.jsx:29` (`rounded-xl`)
  - `src/shared/ui/ThemeToggleButton.jsx:32` (`rounded-4xl`)
  - `src/shared/ui/Typography.jsx:4-20` vs `src/entities/post/ui/PostList.jsx:18, 24, 27`
- **Descripción:**
  Conviven cuatro radios distintos (`rounded-xl`, `rounded-2xl`, `rounded-3xl`, `rounded-4xl`) para contenedores equivalentes, y `PostList` no utiliza los componentes de `Typography.jsx`, aplicando clases tipográficas directamente.
- **Impacto:**
  Resta cohesión visual al sistema de componentes.
- **Recomendación:**
  Estandarizar los radios por jerarquía de componente y extender `Typography.jsx` si se requieren variantes de encabezado/cuerpo.

---

### [Bajo] UI-07: Uso de emojis nativos en lugar de iconografía `@heroicons/react`
- **Evidencia:**
  - `package.json:19` (`@heroicons/react`)
  - `src/shared/ui/ErrorBoundary.jsx:40` (`⚠️`)
  - `src/shared/ui/ErrorMessage.jsx:41` (`⚠️`)
  - `src/shared/ui/NotFoundCard.jsx:36` (`🔍`)
- **Descripción:**
  Mientras `SearchBar`, `UserProfile`, `PostList` y `ThemeToggleButton` usan iconos vectoriales de `@heroicons/react`, los estados de error y no encontrado recurren a emojis del sistema operativo.
- **Impacto:**
  Apariencia inconsistente entre plataformas y menor integración con la paleta cromática.
- **Recomendación:**
  Sustituir los emojis por `ExclamationTriangleIcon` y `MagnifyingGlassIcon` de `@heroicons/react`.
