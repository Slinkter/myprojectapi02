# Estado de los hallazgos de la auditoría 360°

Revisado el 2026-12-04 sobre la rama `refactor/typescript-core`. Los reportes `00`–`14` describen el estado **anterior** y se conservan sin cambios.

✅ cerrado · 🟡 parcial · ⬜ pendiente

## Arquitectura (`01`)
| ID | Sev. | Estado | Evidencia o motivo |
| --- | --- | --- | --- |
| A-01 | Alto | ✅ | Un orquestador (`useUserProfile`); test de peticiones únicas |
| A-02 | Alto | ✅ | `user` y `post` independientes; límites en `eslint.config.js` |
| A-03 | Alto | ✅ | Un solo mapeo en repositorios; tipos TS |
| A-04 | Alto | ✅ | `app/config/env.ts` |
| A-05 | Alto | ✅ | Sin búsqueda en hover; test en `SearchForm` |
| A-06 | Alto | ✅ | `zod` 4.6.7; audit limpio |
| A-07 | Medio | ✅ | Se quitó la validación aparente de email |
| A-08 | Medio | ✅ | PropTypes eliminado |
| A-09 | Medio | ✅ | Selector del recurso sin derivaciones |
| A-10 | Medio | ✅ | `StateBoundary` recibe nodos; sin `Suspense` decorativo |
| A-11 | Medio | ✅ | Solo enlace de inicio con `BASE_URL` |
| A-12 | Medio | ✅ | Documentación consolidada |
| A-13 | Medio | ✅ | Sin `uiSlice`; listener de abort retirado al terminar |
| A-14 | Bajo | ✅ | Sin logs; regla `no-console` |
| A-15 | Bajo | ✅ | Suite sin duplicados; `index.html` rehecho |
| A-16 | Bajo | 🟡 | `LICENSE` añadido; sin Husky ni commitlint |

## UX (`07`)
| ID | Sev. | Estado | Evidencia o motivo |
| --- | --- | --- | --- |
| UX-01 | Crítico | ✅ | Error inicial visible con reintento (test y navegador) |
| UX-02 | Alto | ✅ | Enlaces muertos eliminados |
| UX-03 | Alto | ✅ | "Leer más" eliminado |
| UX-04 | Alto | ✅ | `<form>`; test de Enter |
| UX-05 | Alto | ✅ | Hover no busca |
| UX-06 | Medio | ✅ | Ver A-01 |
| UX-07 | Medio | ✅ | `ErrorBoundary` reintenta sin recargar |
| UX-08 | Medio | ✅ | Un único estado vacío en `PostList` |
| UX-09 | Bajo | ⬜ | El campo sigue iniciando en "1", coherente con el perfil mostrado |

## UI (`08`)
| ID | Sev. | Estado | Evidencia o motivo |
| --- | --- | --- | --- |
| UI-01 | Alto | ✅ | Inter vía Fontsource (comprobado en navegador) |
| UI-02 | Alto | ✅ | `tw-animate-css` |
| UI-03 | Alto | ✅ | Variables de `glass` por tema |
| UI-04 | Medio | ✅ | Skeletons rehechos con modo oscuro |
| UI-05 | Medio | 🟡 | Reintento usa `Button`; el botón de tema es propio |
| UI-06 | Medio | 🟡 | Radios unificados en tarjetas; `Typography` solo en contacto |
| UI-07 | Bajo | ✅ | Heroicons en lugar de emojis |

## Diseño web (`09`)
| ID | Sev. | Estado | Evidencia o motivo |
| --- | --- | --- | --- |
| WEB-01 | Crítico | ✅ | Un `main` (test) |
| WEB-02 | Crítico | ✅ | `h1` y jerarquía (test) |
| WEB-03 | Alto | ✅ | `lang="es"` |
| WEB-04 | Alto | ✅ | Landmarks revisados en `AppLayout` |
| WEB-05 | Medio | ✅ | Estilos en `@layer base` y `@custom-variant` |
| WEB-06 | Medio | ✅ | `mailto:` sin pestaña nueva; aviso en enlace web |
| WEB-07 | Bajo | ✅ | Metadatos y marca |

## Calidad web (`10`)
| ID | Sev. | Estado | Evidencia o motivo |
| --- | --- | --- | --- |
| CW-01 | Crítico | ✅ | `lang="es"` y etiquetas en español |
| CW-02 | Crítico | ✅ | Un `main` y skip link |
| CW-03 | Crítico | ✅ | Control falso eliminado |
| CW-04 | Alto | ✅ | `h1` |
| CW-05 | Alto | ✅ | `<form>` y `aria-invalid` (test) |
| CW-06 | Alto | 🟡 | Foco visible restaurado y colores reforzados; contraste no medido con herramienta |
| CW-09 | Alto | ✅ | `public/favicon.svg` (200 en preview) |
| CW-10 | Alto | ✅ | Sin rutas inexistentes |
| CW-12 | Alto | ✅ | Ver UX-05 |
| CW-07 | Medio | ✅ | Carga con `role="status"`; iconos ocultos |
| CW-11 | Medio | 🟡 | Título, descripción y OG; sin `canonical` |
| CW-13 | Medio | ⬜ | Sin división de código |
| CW-14 | Medio | 🟡 | Fuente cargada; el tema puede parpadear al iniciar |
| CW-08 | Bajo | ✅ | `nav` etiquetado |
| CW-15 | Bajo | ✅ | Skeleton con el mismo layout |

## Mobile-first (`11`)
| ID | Sev. | Estado | Evidencia o motivo |
| --- | --- | --- | --- |
| MOB-01 | Crítico | ✅ | Navegación visible en móvil |
| MOB-02 | Alto | ✅ | Un contenedor; sin scroll horizontal a 320 px |
| MOB-03 | Alto | ✅ | `min-h-dvh` |
| MOB-04 | Alto | ✅ | Título con `clamp()` |
| MOB-05 | Medio | 🟡 | Controles principales ≥ 44 px; enlaces de contacto en línea |
| MOB-06 | Medio | ✅ | Espaciado simplificado |
| MOB-07 | Bajo | ✅ | `enterKeyHint`, `autoCapitalize`, `spellCheck` |

## Seguridad (`12`)
| ID | Sev. | Estado | Evidencia o motivo |
| --- | --- | --- | --- |
| SEC-01 | Alto | ✅ | `pnpm audit --prod` sin vulnerabilidades |
| SEC-02 | Alto | ✅ | CSP por `meta`; sin cabeceras por límite de Pages |
| SEC-03 | Alto | ✅ | Acciones por SHA |
| SEC-04 | Alto | 🟡 | Workflow endurecido; falta cambiar la fuente de Pages y verlo ejecutarse |
| SEC-05 | Medio | 🟡 | `href` con esquema fijo; email sin validar formato |
| SEC-06 | Medio | ✅ | IDs numéricos y validación en repositorios |
| SEC-07 | Medio | ✅ | `lint` en CI |
| SEC-08 | Medio | ✅ | Sin logs |
| SEC-09 | Bajo | ✅ | `VITE_API_BASE_URL` respetada |

## QA (`13`)
| ID | Sev. | Estado | Evidencia o motivo |
| --- | --- | --- | --- |
| QA-01 | Alto | ✅ | `@vitest/coverage-v8` |
| QA-02 | Alto | ✅ | Ver UX-05 |
| QA-03 | Alto | 🟡 | Módulos críticos cubiertos; E2E y axe fuera de alcance |
| QA-04 a QA-08 | Medio | ✅ | Suite reescrita con fakes |
| QA-09 a QA-11 | Bajo | ✅ | Suite reescrita; tipos estrictos |
