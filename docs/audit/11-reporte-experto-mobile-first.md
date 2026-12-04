# Reporte Experto de Auditoría — Disciplina Mobile-First

**Proyecto:** `myprojectapi02`  
**Alcance:** Navegación en dispositivos móviles, unidades de viewport (`100dvh` vs `min-h-screen`), acumulación de padding, escala tipográfica áurea en pantallas pequeñas, áreas táctiles (touch targets) y ergonomía móvil.

---

## Resumen Ejecutivo

| Severidad | Cantidad |
| :--- | :---: |
| **Crítico** | 1 |
| **Alto** | 3 |
| **Medio** | 2 |
| **Bajo** | 1 |
| **Total** | **7** |

---

## Hallazgos Detallados

### [Crítico] MOB-01: Navegación principal oculta en móviles (`hidden md:flex`) sin menú alternativo
- **Evidencia:**
  - `src/widgets/layout/MainLayout.jsx:23-26` (`<div className="hidden md:flex items-center gap-6 mr-4 ...">`)
- **Descripción:**
  Los enlaces de navegación (`Inicio` y `Usuarios`) se ocultan por completo debajo del breakpoint `md` (`768px`) mediante `hidden md:flex`. No existe ningún botón de menú hamburguesa, drawer ni barra de navegación móvil alternativa.
- **Impacto:**
  Bloquea el acceso a la navegación principal para cualquier usuario en teléfono móvil o ventana estrecha.
- **Recomendación:**
  Implementar un menú colapsable accesible para pantallas `< 768px` (con `aria-expanded` y `aria-controls`) o mantener enlaces visibles compactos si solo hay dos rutas.

---

### [Alto] MOB-02: Acumulación de doble/triple padding horizontal en viewports pequeños (`320px`)
- **Evidencia:**
  - `src/index.css:50` (`min-width: 320px;` en `body`)
  - `src/widgets/layout/MainLayout.jsx:34` (envuelve `{children}` en `<PageContainer>`)
  - `src/shared/ui/PageContainer.jsx:5` (`px-4 sm:px-6 lg:px-8` → `16px` por lado)
  - `src/pages/user-search/UserSearchPage.jsx:88` (`px-golden-base` → `16px` adicionales por lado)
  - `src/features/user-search/components/SearchBar.jsx:32` (`px-golden-sm` → `~10px` adicionales por lado)
- **Descripción:**
  Los contenedores anidados suman `16px + 16px = 32px` por lado en toda la página (`64px` totales), y en `SearchBar` llegan a `~42px` por lado (`84px` totales). En un viewport de `320px`, el ancho útil para la barra de búsqueda se reduce a `~236px`.
- **Impacto:**
  Desperdicia espacio horizontal valioso en móviles pequeños y provoca saltos de línea prematuros en títulos y tarjetas.
- **Recomendación:**
  Eliminar `px-golden-base` de `UserSearchPage.jsx:88` y `px-golden-sm` de `SearchBar.jsx:32`, dejando que `PageContainer` gestione de forma centralizada el padding horizontal de la página.

---

### [Alto] MOB-03: Uso de `min-h-screen` (`100vh`) en contenedores raíz en lugar de `min-h-dvh`
- **Evidencia:**
  - `src/index.css:51` (`min-height: 100dvh;` en `body`)
  - `src/widgets/layout/MainLayout.jsx:12` (`min-h-screen`)
  - `src/shared/ui/ErrorBoundary.jsx:24` (`min-h-screen`)
- **Descripción:**
  Aunque `body` define `min-height: 100dvh` en `src/index.css:51`, tanto `MainLayout` como `ErrorFallback` usan `min-h-screen` (`100vh`). En navegadores móviles con barras de direcciones dinámicas (Safari iOS, Chrome Android), `100vh` excede el alto visible real cuando la barra está desplegada.
- **Impacto:**
  Genera scroll vertical fantasma o recorte parcial del pie de página en pantallas móviles.
- **Recomendación:**
  Reemplazar `min-h-screen` por `min-h-dvh` en `MainLayout.jsx:12` y `ErrorBoundary.jsx:24`.

---

### [Alto] MOB-04: Escala tipográfica áurea (`text-golden-h2` ≈ `42px`) sobredimensionada para móviles
- **Evidencia:**
  - `src/index.css:12-13` (`--font-size-golden-h2: 2.618rem;` ≈ `41.9px`, `--font-size-golden-h1: 4.236rem;` ≈ `67.8px`)
  - `src/pages/user-search/UserSearchPage.jsx:45` (`text-golden-h2 md:text-golden-h1`)
- **Descripción:**
  El título `"Buscador de Usuarios"` arranca en móvil con `2.618rem` (`~42px`). En pantallas de `320px–375px`, este tamaño parte el título en 2-3 líneas y empuja la barra de búsqueda y los resultados hacia abajo.
- **Impacto:**
  Reduce el contenido visible *above the fold* en dispositivos móviles.
- **Recomendación:**
  Usar un tamaño base más contenido en móvil (por ejemplo `text-3xl sm:text-golden-h2 lg:text-golden-h1`) manteniendo la proporción áurea a partir de tablets/desktop.

---

### [Medio] MOB-05: Áreas táctiles (touch targets) inferiores a `44x44px` y acciones dependientes de hover
- **Evidencia:**
  - `src/shared/ui/ThemeToggleButton.jsx:32, 37, 39` (`p-2.5` + `h-5 w-5` ≈ `40x40px`)
  - `src/widgets/layout/MainLayout.jsx:44-45` (enlaces `text-sm` sin padding vertical en footer)
  - `src/entities/post/ui/PostList.jsx:31` (`opacity-0 group-hover:opacity-100` en `"Leer más →"`)
- **Descripción:**
  El botón de cambio de tema mide aproximadamente `40x40px` (por debajo del mínimo recomendado de `44x44px` en WCAG 2.5.5 / Apple HIG), los enlaces del footer carecen de área táctil vertical suficiente, y `"Leer más →"` en `PostList` depende de `:hover`, estado inexistente en pantallas táctiles.
- **Impacto:**
  Dificulta la interacción precisa con el dedo y oculta elementos en dispositivos táctiles.
- **Recomendación:**
  Añadir `min-h-[44px] min-w-[44px]` (o `p-3`) a `ThemeToggleButton`, añadir `py-2` a los enlaces del footer y no depender de `group-hover` para mostrar información en móvil.

---

### [Medio] MOB-06: Espaciado vertical excesivo en móvil y márgenes acumulados entre perfil y posts
- **Evidencia:**
  - `src/pages/user-search/UserSearchPage.jsx:42, 88` (`mb-golden-xl` ≈ `68px` y `py-golden-lg` ≈ `42px`)
  - `src/shared/ui/EmptyState.jsx:6` (`p-12` = `48px` fijo)
  - `src/shared/ui/NotFoundCard.jsx:26` (`p-10` = `40px` fijo)
  - `src/widgets/user-view/UserView.jsx:49, 57` (`gap-golden-md` + `mt-golden-md`) y `src/entities/user/ui/UserProfile.jsx:77` (`mb-golden-md`)
- **Descripción:**
  En móvil se suman `py-golden-lg` + `mb-golden-xl` en la cabecera (~`110px` de aire vertical), paddings fijos de `40px–48px` en tarjetas de estado, y triple espaciado vertical (`mb-golden-md` + `gap-golden-md` + `mt-golden-md`) entre `UserProfile` y `PostList`.
- **Impacto:**
  Obliga a realizar scroll excesivo en pantallas pequeñas para llegar al contenido principal.
- **Recomendación:**
  Escalar paddings y márgenes de forma progresiva desde móvil (`py-6 lg:py-golden-xl`, `mb-6 md:mb-golden-xl`, `p-6 sm:p-10`) y eliminar el `mb-golden-md`/`mt-golden-md` redundante cuando ya existe `gap-golden-md`.

---

### [Bajo] MOB-07: Falta de atributos de optimización para teclados virtuales móviles en `SearchBar`
- **Evidencia:**
  - `src/features/user-search/components/SearchBar.jsx:36-43`
- **Descripción:**
  El `<Input>` de búsqueda no define `type="search"`, `enterKeyHint="search"` ni `autoComplete="off"`.
- **Impacto:**
  En iOS y Android el teclado muestra una tecla genérica de retorno en lugar de "Buscar" y puede autocorregir nombres de usuario.
- **Recomendación:**
  Añadir `type="search"`, `enterKeyHint="search"` y `autoComplete="off"` al `<Input>` de `SearchBar.jsx`.
