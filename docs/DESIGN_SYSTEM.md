# Design system

Vive en `src/shared/ui`: tokens, estilos base y componentes sin textos ni dominio.

Catálogo: `pnpm dev` y abrir `http://localhost:5173/myprojectapi02/design-system.html` (no se publica).

## Principios
1. Los componentes usan **tokens semánticos**, nunca colores de la paleta (lo comprueba `tokenUsage.test.ts`).
2. El tema cambia los valores de los tokens; los componentes no necesitan clases `dark:` para el color.
3. Contraste WCAG 2.2 AA en ambos temas (`contrast.test.ts`).
4. El significado va en el nivel semántico; el aspecto, en variantes.

## Tokens (`ui/styles/tokens.css`)

| Grupo | Utilidades | Uso |
| --- | --- | --- |
| Fondo | `canvas`, `surface`, `glass` | Página, campos, tarjetas |
| Texto | `content`, `content-muted`, `danger-content`, `accent` | Principal, secundario, error, enlaces |
| Bordes | `line`, `line-control`, `line-danger` | Decorativo, controles (≥ 3:1), error |
| Acciones | `primary`, `secondary`, `danger` (con `-hover` y `on-`) | Botones |
| Apoyo | `accent-solid`, `focus`, `skeleton`, `disabled` | Iconos, foco, carga, deshabilitado |
| Marca | `brand-from/via/to`, `on-brand`, `on-brand-muted` | Cabecera con degradado |
| Forma | `rounded-control`, `rounded-card` | Controles y tarjetas |
| Tipografía | `font-sans`, `text-display` | Fuente y título fluido |
| Movimiento | `animate-shimmer`; `tw-animate-css` | Carga y entradas; se anula con `prefers-reduced-motion` |

Espaciado, resto de tamaños y sombras: escala estándar de Tailwind.

## Componentes

| Componente | Props principales | Cuándo |
| --- | --- | --- |
| `Button` | `variant`, `size`, `isLoading`, `loadingLabel` | Acciones |
| `Input` | `hasError` | Campos; añade siempre un `label` |
| `Card` | `as` | Agrupar contenido |
| `Heading` | `level`, `size` | Títulos |
| `Text` | `tone`, `size` | Párrafos |
| `Label`, `PrimaryText`, `SecondaryText` | | Pares etiqueta y dato |
| `TextLink` | `href`, `newTabHint` | Enlaces en bloque (≥ 44 px) |
| `Skeleton`, `Shimmer`, `Spinner` | `className` | Carga |
| `EmptyState`, `ErrorState`, `NotFoundState` | textos por props | Resultados sin datos |
| `StateBoundary` | `status`, nodos por estado | Elegir vista según un recurso |
| `ErrorBoundary` | `fallback` | Fallos de render |
| `ThemeToggleButton` | etiquetas | Cambiar tema |

### Variantes de `Button`

| Variante | Uso |
| --- | --- |
| `primary` | La acción principal de la vista |
| `secondary` | Alternativas |
| `danger` | Acciones destructivas o recuperación de un error |
| `ghost` | Acciones discretas, sobre todo con `size="icon"` |

`size="icon"` exige `aria-label`.

## Accesibilidad
Foco visible global con el token `focus`; controles principales de 44 px o más; los estados usan `role="alert"` o `role="status"`.

## Tematizar otro proyecto
1. Copia `src/shared`.
2. En tu CSS: `@import "tailwindcss"; @import "tw-animate-css"; @import "<ruta>/shared/ui/styles/index.css";`
3. Cambia los valores `--ds-*` en `:root` y `:root.dark` (en hex, para que el test de contraste los lea).
4. Carga tu fuente y ajusta `--font-sans`.
5. Un tamaño de texto, radio o sombra nuevos se registran también en `shared/lib/cn.ts`.
