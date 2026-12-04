# 14 — Blueprint para Gemini CLI: `GEMINI.md`, Comandos, Hooks, Extensión, Skills, MCPs, SDD y Radar de Librerías

> **Fecha:** 2026-12-02  
> **Estado:** Propuesta arquitectónica de ingeniería asistida por IA (`[PROPUESTA]`).  
> **Nota:** Todo soporte dependiente de la versión instalada de Gemini CLI se marca `[VERIFICAR]`.

---

## 1. Contexto del Proyecto (`GEMINI.md`) `[PROPUESTA]`

Archivo raíz `GEMINI.md` cargado automáticamente por Gemini CLI al iniciar sesión en `/Users/ljcr/Documents/GitHub/myprojectapi02`:

```markdown
# myprojectapi02 — Reglas de Ingeniería para Agentes

## Stack Verificado
- React 18.3.1, Vite 5.4.21, Redux Toolkit 2.11.2, Tailwind CSS 4.2.2, Zod 4.3.6, Vitest 2.1.9.
- JavaScript ES Modules + JSDoc (sin TypeScript compilado). Alias: `@/` -> `./src/`.

## Arquitectura (Feature-Sliced Design)
- Capas ordenadas: `app` -> `pages` -> `widgets` -> `features` -> `entities` -> `shared`.
- Prohibido importar desde capas inferiores hacia capas superiores.

## Reglas de Calidad (Gates)
- `pnpm lint` debe salir con código 0 y 0 warnings (`--max-warnings 0`).
- `pnpm test` debe pasar al 100% sin logs `[DEBUG: ...]` nuevos.
- En modo auditoría: **PROHIBIDO** editar o borrar archivos fuera de `docs/audit/`.

## Rúbrica de Severidad
- Crítico (25 pts) | Alto (10 pts) | Medio (3 pts) | Bajo (1 pt)
```

---

## 2. Comandos Personalizados (`.gemini/commands/audit/*.toml`) `[PROPUESTA]`

Definir comandos invocables con `/audit:<nombre>` (`[VERIFICAR]` sintaxis `.toml` en la versión instalada):

| Comando | Archivo | Entregables que alimenta |
| :--- | :--- | :--- |
| `/audit:arquitecto` | `.gemini/commands/audit/arquitecto.toml` | `01`, `02`, `05`, `06` |
| `/audit:ux-ui-mobile` | `.gemini/commands/audit/ux-ui-mobile.toml` | `07`, `08`, `09`, `11` |
| `/audit:calidad-web` | `.gemini/commands/audit/calidad-web.toml` | `10` |
| `/audit:seguridad` | `.gemini/commands/audit/seguridad.toml` | `12` |
| `/audit:qa-sdd` | `.gemini/commands/audit/qa-sdd.toml` | `03`, `04`, `13` |

Ejemplo para `.gemini/commands/audit/qa-sdd.toml`:
```toml
description = "Ejecuta la pasada QA / SDD en modo solo lectura sobre myprojectapi02"
prompt = """
Actúa como Subagente QA / SDD. Lee src/test/, src/pages/, src/features/ y src/entities/.
NO modifiques archivos de producción; escribe únicamente en docs/audit/.
Aplica la rúbrica de severidad de GEMINI.md y cita siempre archivo:línea.
"""
```

---

## 3. Estrategia de Hooks (Gemini CLI, Git/DevEx y React)

### 3.1. Hooks de Gemini CLI (`settings.json`) `[VERIFICAR soporte]`
- `audit-readonly-guard` (`BeforeTool`): bloquea escrituras (`write_file` / `edit_file`) fuera de `docs/audit/` cuando el modo auditoría está activo.
- `fsd-and-lint-check` (`AfterTool`): ejecuta ESLint focalizado tras editar archivos `.js`/`.jsx` en fase de desarrollo.
- `context-bootstrap` (`SessionStart`): inyecta reglas FSD y rutas activas de `docs/specs/`.
- `quality-gate` (`BeforeAgent` / fin de turno): verifica `pnpm lint` y `pnpm test` antes de cerrar un turno de implementación.

### 3.2. Hooks Git / DevEx `[PROPUESTA]`
*(Nota: `CHANGELOG.md` menciona Husky/Lint-staged pero no están instalados en `package.json`.)*
- `pre-commit`: `husky` + `lint-staged` ejecutando `eslint --max-warnings 0` sobre archivos `*.{js,jsx}` en staging.
- `commit-msg`: `commitlint` con `@commitlint/config-conventional` (Conventional Commits).
- `pre-push`: `pnpm test` y verificación de consistencia SemVer entre `package.json` y `CHANGELOG.md`.

### 3.3. Auditoría de Custom Hooks React y Nuevas Propuestas
- **Hooks actuales auditados:**
  - `useUserSearch` ([`useUserSearch.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/hooks/useUserSearch.js)): mezcla carga inicial silenciosa + suscripción Redux; requiere desacoplar prefetch de `performSearch`.
  - `useUserProfile` ([`useUserProfile.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-profile/hooks/useUserProfile.js)): bien estructurado; deriva `isLoading`, `error` y `isNotFound` con cleanup `promise.abort()`.
  - `useSearchInput` ([`useSearchInput.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/features/user-search/hooks/useSearchInput.js)): validación síncrona limpia con `useMemo`.
  - `useTheme` ([`useTheme.js`](file:///Users/ljcr/Documents/GitHub/myprojectapi02/src/shared/hooks/useTheme.js)): sincroniza `localStorage` y `prefers-color-scheme`; falta cobertura de tests.
- **Hooks propuestos (`[PROPUESTA]`):**
  - `useDebouncedValue(value, delay)`: para futuras búsquedas reactivas sin saturar renders/red.
  - `useReducedMotion()`: consultar `(prefers-reduced-motion: reduce)` para degradar animaciones en gama baja.
  - `useFocusTrap(ref, isOpen)`: para futuros modales o menús móviles accesibles.

---

## 4. Extensión de Gemini CLI: `userapp-engineering-kit` `[PROPUESTA]`

Estructura empaquetable en `.gemini/extensions/userapp-engineering-kit/` (`[VERIFICAR]` esquema exacto del manifiesto):

```text
.gemini/extensions/userapp-engineering-kit/
├── gemini-extension.json      # nombre, versión, contextFileName: "GEMINI.md", mcpServers
├── GEMINI.md                  # reglas FSD, alias @/, lint 0 warnings y rúbrica de severidad
├── commands/
│   └── audit/
│       ├── arquitecto.toml
│       ├── ux-ui-mobile.toml
│       ├── calidad-web.toml
│       ├── seguridad.toml
│       └── qa-sdd.toml
└── skills/
    ├── fsd-feature-scaffolder/SKILL.md   # guía creación de slices FSD (ui, hooks, domain, test)
    └── sdd-spec-writer/SKILL.md          # plantilla para crear SPEC-NNN en docs/specs/
```

---

## 5. Inventario de los 24 Skills Instalados (`~/.agents/skills/`)

Verificados mediante `ls -1 ~/.agents/skills/` en esta sesión (**24 skills activos**):

| Disciplina | Skills Instalados (24 en total) | Uso en Auditoría / Desarrollo |
| :--- | :--- | :--- |
| **Arquitectura y Código** | `software-architecture`, `jsdoc-typescript-docs`, `find-skills` | Diseño FSD, JSDoc, descubrimiento de capacidades. |
| **React / Frontend** | `react-best-practices`, `react-doctor`, `react-patterns`, `vercel-react-best-practices` | Auditoría de hooks, `memo`, `useTransition`, `useDeferredValue`. |
| **UI / Diseño Web / Tailwind** | `frontend-design`, `ui-ux-pro-max`, `web-design-guidelines`, `tailwind-4-docs`, `tailwind-design-system` | Tokens Tailwind v4, glassmorphism, contraste, jerarquía visual. |
| **Mobile-First / Responsive** | `responsive-design`, `sleek-design-mobile-apps` | Breakpoints, viewport `100dvh`, navegación móvil. |
| **Calidad Web (WCAG / SEO / CWV)** | `accessibility`, `core-web-vitals`, `performance`, `seo`, `web-quality-audit` | WCAG 2.2 AA, metadatos, LCP/CLS/INP, auditoría integral. |
| **Ciberseguridad** | `security-and-hardening`, `security-threat-model` | OWASP Frontend, Zod boundary, CSP, Threat Modeling. |
| **QA y Testing** | `vitest`, `webapp-testing`, `e2e-testing-patterns` | Unit/Component tests en Vitest, Playwright E2E y patrones anti-flakiness. |

---

## 6. MCPs Opcionales (Fuera del Camino Crítico)

Configuración sugerida en `~/.gemini/settings.json` (`[VERIFICAR]` con `gemini mcp list`):

```json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp"],
      "env": { "CONTEXT7_API_KEY": "$CONTEXT7_API_KEY" }
    },
    "chrome-devtools-mcp": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest"]
    }
  }
}
```
- **Regla de seguridad:** Nunca pegar `CONTEXT7_API_KEY` en texto plano; exportarla en el shell (`export CONTEXT7_API_KEY=...`).

---

## 7. Estructura `docs/specs/` para SDD Continuo `[PROPUESTA]`

```text
docs/specs/
├── SPEC-TEMPLATE.md                    # Plantilla estándar (Contexto, Contrato, Gherkin, Gates)
├── SPEC-001-user-search-engine.md      # Motor O(1), normalizeText y límites 1-10
├── SPEC-002-user-profile-and-posts.md  # Mappers Zod, useUserProfile y UserView
├── SPEC-003-design-system-a11y.md      # Landmarks, <h1>, contraste, tema dark/light
├── SPEC-004-http-resilience-zod.md     # fetchFromApi, ApiError, timeout 8000ms y AbortSignal
└── SPEC-005-ai-first-bff-proxy.md      # Frontera BFF/Edge proxy para capacidades AI-First
```

---

## 8. Radar de Librerías (`[PROPUESTA]` para Fases Posteriores)

| Categoría | Paquetes Propuestos | Propósito Principal |
| :--- | :--- | :--- |
| **Tipado y Calidad** | `typescript`, `@types/react-dom` | Validación `tsc --noEmit` sobre JSDoc (`checkJs`). |
| **Linting FSD & A11y** | `eslint-plugin-jsx-a11y`, `eslint-plugin-boundaries`, migración a ESLint v9 flat config | Bloquear violaciones de accesibilidad y capas FSD en lint. |
| **QA & Testing** | `@vitest/coverage-v8`, `vitest-axe`, `msw`, `@playwright/test`, `@axe-core/playwright` | Habilitar `pnpm test:coverage`, mocks HTTP deterministas y E2E + A11y. |
| **Git Hooks & Releases** | `husky`, `lint-staged`, `@commitlint/cli`, `@commitlint/config-conventional`, `release-please` | Automatizar calidad pre-commit y versionado SemVer. |
| **UI / Tipografía / Routing / Bundle** | `@fontsource-variable/inter`, `react-router-dom` (si se mantienen rutas), `rollup-plugin-visualizer` | Fuente Inter local sin FOUT, navegación real y análisis de bundle `dist/`. |
| **AI-First (solo en BFF)** | `ai` (Vercel AI SDK) o `@google/genai` + `zod` v4 | Orquestación LLM en servidor sin exponer API keys en el navegador. |
