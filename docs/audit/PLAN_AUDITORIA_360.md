# Plan Maestro de Auditoría 360° — `myprojectapi02` (Ejecutor: Gemini CLI)

> **Estado:** Planificado y pendiente de aprobación final para ejecutar.
> **Última revisión:** 2026-12-02
> **Ejecutor:** **Gemini CLI**, lanzado desde la raíz del repositorio (`/Users/ljcr/Documents/GitHub/myprojectapi02`).
> **Regla estricta:** **No modificar ni eliminar código fuente de producción** durante la fase de auditoría. Todos los entregables se generan exclusivamente en `docs/audit/`.
> **Convención:** toda característica de Gemini CLI cuyo soporte dependa de la versión instalada se marca `[VERIFICAR]` y se confirma en la Fase 0.

---

## Cómo retomar cuando vuelvas

Abre Gemini CLI en la raíz del repo (`gemini`) y escribe:

> *"Lee `docs/audit/PLAN_AUDITORIA_360.md` y ejecuta la **Fase 0 (preflight)** y la **Fase 1 (diagnósticos de solo lectura)**. Guarda los resultados en `docs/audit/`. **No instales skills, no edites código de producción y detente para pedirme confirmación** antes de pasar a la Fase 2."*

La instalación de skills (sección 4) **nunca** es automática: requiere confirmación explícita del usuario tras revisar cada `SKILL.md`.

---

## 0. Fases de Ejecución

| Fase | Contenido | Salida | ¿Pide confirmación? |
| :-: | :--- | :--- | :-: |
| **0 — Preflight** | `gemini --version`; confirmar soporte de skills / hooks / MCP `[VERIFICAR]`; `git status -sb` limpio; `pnpm install` hecho | Nota de entorno en `docs/audit/00-…` | No |
| **1 — Diagnósticos** | `pnpm lint`, `pnpm test`, `pnpm build` (tamaño de `dist/`), `pnpm audit --prod` (ver sección 7) | Métricas reales para `10`, `12`, `13` | **Sí, antes de la Fase 2** |
| **2 — Pasadas de auditoría** | 5 pasadas secuenciales por rol (sección 5) + instalación opcional de skills aprobados | Entregables `01`–`14` | Sí, antes de instalar skills |
| **3 — Consolidación** | Scorecard, Top hallazgos y Prompt Maestro v2 | Entregable `00` | No |

### Rúbrica de severidad (común a todos los reportes)

| Nivel | Criterio |
| :--- | :--- |
| **Crítico** | Rompe una función principal, expone datos/credenciales o bloquea el acceso (p. ej. barrera WCAG nivel A). |
| **Alto** | Degrada seriamente UX, seguridad, accesibilidad o mantenibilidad; corregir en el siguiente ciclo. |
| **Medio** | Deuda técnica o inconsistencia con impacto acotado. |
| **Bajo** | Mejora cosmética o de consistencia. |

### Fórmula del scorecard global
Cada disciplina (Arquitectura, UX, UI, Diseño Web, Calidad Web, Mobile-First, Seguridad, QA) recibe una nota de 0–100: `100 − (25·Críticos + 10·Altos + 3·Medios + 1·Bajos)`, con mínimo 0. La nota global es el promedio simple de las 8 disciplinas.

### Prompt Maestro v2
Es el prompt reutilizable que cierra el entregable `00`: resume el contexto del repo, las reglas (FSD, lint 0 warnings, solo lectura en auditoría), la rúbrica de severidad anterior y la lista priorizada de hallazgos, de modo que cualquier agente (Gemini CLI u otro) pueda continuar el trabajo sin releer todo. (Versión 1 = este plan; v2 incorpora los hallazgos reales de las Fases 1–2.)

---

## 1. Evaluación del Prompt Original y Ajustes para `myprojectapi02`

**Veredicto:** El prompt original de auditoría es **correcto, sólido y aplicable** a `myprojectapi02`, pero se optimiza con **6 ajustes clave**:

1. **Reconciliación de documentación existente (*doc drift*):** El repo ya tiene 3 árboles documentales (`docs/`, `src/docs/` con 7 archivos, y `src/src/docs/` con carpetas vacías), además de `README.md`, `CHANGELOG.md` y `.env.example`, con contradicciones reales entre ellos y `package.json`. La auditoría debe reconciliarlos en lugar de asumir que no existen.
2. **Adaptación a SPA puramente frontend:** Stack real = React `18.3.1`, Vite `5.4.21`, Redux Toolkit `2.11.2`, Tailwind CSS `4.2.2`, Zod `4.3.6`, Vitest `2.1.9`, JS + JSDoc (`jsconfig.json`), consumiendo `JSONPlaceholder`. No hay backend propio, `tsconfig.json`, `Dockerfile` ni BD:
   - El ERD modela el **dominio del cliente** (`User` → `Post`).
   - Las propuestas **AI-First** incluyen una frontera BFF/Edge proxy `[PROPUESTA]` para no exponer llaves LLM en el navegador.
3. **Mermaid estándar garantizado:** Para diagramas estilo C4, usar `flowchart TB` + `subgraph` (100% compatible con GitHub/VS Code) en lugar de `C4Context`.
4. **Diagnósticos de solo lectura permitidos:** `pnpm lint`, `pnpm test`, `pnpm build` y `pnpm audit --prod` para incluir métricas reales (ver sección 7 para `test:coverage`).
5. **Ampliación a Panel Multidisciplinario (7 especialistas adicionales):** UX, UI, Diseño Web, Calidad Web, Mobile-First/Responsive Design, Ciberseguridad y QA, cada uno con su reporte individual.
6. **Ejecución por fases con rúbrica común:** se añaden la sección 0 (fases, severidad y scorecard) para que los 15 reportes sean comparables.

---

## 2. Evidencia Preliminar Ya Detectada en `myprojectapi02` (verificada contra el repo)

| Disciplina | Evidencia real encontrada en el repositorio |
| :--- | :--- |
| **Arquitectura & Docs** | 3 árboles documentales (`docs/`, `src/docs/`, `src/src/docs/` vacío); `package.json` en `0.0.0` vs `CHANGELOG.md` en `2.1.0` (con `0.1.0` fechado 2026-04-11, posterior a `2.1.0`); `README.md` dice Tailwind `3.4`, Redux Toolkit `2.2` y enlaza a `LICENSE`, **que no existe**; `CHANGELOG.md` menciona React 19 Patterns y Husky/Lint-staged no instalados. |
| **UX** | Enlaces rotos o muertos en `src/widgets/layout/MainLayout.jsx` (`href="/users"` sin router, `href="#"` x2 en el footer); supresión de error inicial (`lastSearchQuery !== 1 && error`) en `src/pages/user-search/UserSearchPage.jsx`. |
| **UI** | `src/index.css` declara `--font-inter` sin cargar la fuente Inter; `UserSearchPage.jsx` usa `animate-in fade-in` sin `tailwindcss-animate` instalado; revisar `.glass` (`@utility glass`) en modo oscuro. |
| **Diseño Web (HTML/CSS)** | **Doble landmark `<main>`** inválido (`MainLayout.jsx` l.33 + `UserSearchPage.jsx` l.99) y **ausencia total de `<h1>`** (salta directo a `<h2>`). |
| **Calidad Web (WCAG/SEO)** | `index.html` tiene `<html lang="en">` aunque la UI está en español, `<title>MyProjectApi02</title>`, sin `<meta name="description">`, sin Open Graph, y **`/vite.svg` apunta a un favicon inexistente** (no hay carpeta `public/`). |
| **Mobile-First / Responsive** | Navegación oculta en móvil (`hidden md:flex` en `MainLayout.jsx`) sin menú móvil alternativo; mezcla `min-h-screen` vs `100dvh`; posible doble padding horizontal (`PageContainer` + `px-golden-base`); tipografía áurea grande (`--font-size-golden-h2: 2.618rem`) en pantallas pequeñas. |
| **Ciberseguridad** | `.github/workflows/deploy.yml`: `permissions: contents: write`, `persist-credentials: true`, `git push origin gh-pages --force`, **sin paso `pnpm lint`**, actions fijadas por tag y no por SHA; falta CSP/cabeceras de seguridad; evaluar `pnpm audit` + frontera Zod (`src/shared/api/api-client.js`). |
| **QA** | `UserSearchPage.jsx` pasa `notFoundComponent={() => <NotFoundCard ... />}` inline (recrea componente en cada render); `handlePrefetch` invoca `performSearch` directamente; evaluar cobertura real (`src/test/`), duplicado `search-engine.test.js` en `domain/` y `unit/`, y ausencia de pruebas E2E/accesibilidad. |

---

## 3. Estado de MCPs (Opcionales — fuera del camino crítico)

La auditoría **no depende** de ningún MCP. Context7 y chrome-devtools son opcionales para consultar documentación actualizada y medir en navegador.

### Configuración en Gemini CLI
- Archivo: **`~/.gemini/settings.json`** (clave `mcpServers`) o `.gemini/settings.json` a nivel de proyecto. `[VERIFICAR]` con `gemini mcp list` / `/mcp` dentro de la sesión.
- **Context7:** el tier gratuito requiere API key (obtenible en `https://context7.com/dashboard`). **No pegar la key en claro** en el archivo; exportarla como variable de entorno (`export CONTEXT7_API_KEY=...`) y referenciarla desde la configuración. Alternativa: `npx ctx7 setup`.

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
*(Confirmar en la documentación de la versión instalada que `env` admite expansión de variables y que el paquete lee `CONTEXT7_API_KEY`; si no, usar el método oficial de `ctx7 setup`.)*

---

## 4. Mapa de Skills (12 Ya Instalados + 14 Candidatos)

> **Regla:** antes de instalar cualquier skill de terceros, abrir y revisar su `SKILL.md` (los skills son instrucciones que guían al agente) y pedir confirmación al usuario. **No usar `-y`.** Instalar solo los necesarios; los 4 skills de seguridad se solapan, así que elegir como máximo 2.

### A. 12 Skills Ya Instalados (`~/.agents/skills/`)
- `find-skills`
- `frontend-design`
- `jsdoc-typescript-docs`
- `react-best-practices`
- `react-doctor`
- `react-patterns`
- `sleek-design-mobile-apps`
- `software-architecture`
- `ui-ux-pro-max`
- `vercel-react-best-practices`
- `vitest` *(ya presente: se elimina `antfu/skills@vitest` de la lista a instalar)*
- `web-design-guidelines`

### B. 14 Skills Candidatos a Instalar Globalmente — Verificados en `skills.sh`

Comando base (destino Gemini CLI, **sin `-y`**): `npx skills add <owner/repo@skill> -g -a gemini-cli` `[VERIFICAR que la versión del instalador soporta `-a gemini-cli`; si no, instalar a `~/.gemini/skills/` según la documentación]`.

| # | Categoría | Skill (`owner/repo@skill`) | Installs | Prioridad |
| :-: | :--- | :--- | :---: | :---: |
| 1 | Calidad Web | `addyosmani/web-quality-skills@web-quality-audit` | 41.7K | Alta |
| 2 | Calidad Web | `addyosmani/web-quality-skills@accessibility` | 76.8K | Alta |
| 3 | Calidad Web | `addyosmani/web-quality-skills@seo` | 59.8K | Alta |
| 4 | Calidad Web | `addyosmani/web-quality-skills@core-web-vitals` | 38.8K | Media |
| 5 | Calidad Web | `addyosmani/web-quality-skills@performance` | 47.9K | Media |
| 6 | Ciberseguridad | `addyosmani/agent-skills@security-and-hardening` | 96.8K | Alta |
| 7 | Ciberseguridad | `getsentry/skills@security-review` | 25.6K | Opcional (solapa con 6/8) |
| 8 | Ciberseguridad | `openai/skills@security-best-practices` | 13.9K | Opcional (solapa con 6/7) |
| 9 | Ciberseguridad | `openai/skills@security-threat-model` | 10.1K | Media |
| 10 | QA / Testing | `anthropics/skills@webapp-testing` | 220.6K | Alta |
| 11 | QA / Testing | `wshobson/agents@e2e-testing-patterns` | 25.9K | Media |
| 12 | Mobile-First | `wshobson/agents@responsive-design` | 23.5K | Alta |
| 13 | Diseño Web / UI | `wshobson/agents@tailwind-design-system` | 76.9K | Media |
| 14 | Tailwind v4 | `lombiq/tailwind-agent-skills@tailwind-4-docs` | 20.0K | Media |

---

## 5. Diseño de Pasadas de Auditoría, Hooks, Extensión, Specs SDD y Librerías (Gemini CLI)

### Contexto del proyecto (`GEMINI.md`) `[PROPUESTA]`
Crear en la raíz un `GEMINI.md` (Gemini CLI lo carga automáticamente) con: reglas FSD, `@/` alias, lint 0 warnings, la regla de solo lectura y la rúbrica de severidad. Puede reutilizar el contenido de `CLAUDE.md`/`AGENTS.md`.

### 5 Pasadas de Auditoría (secuenciales, por rol)
No se asume que Gemini CLI ejecute subagentes en paralelo `[VERIFICAR]`. Cada pasada adopta un rol y un prompt acotado, solo lectura, y escribe únicamente en `docs/audit/`:

1. **Arquitecto**: Arquitectura FSD, deuda técnica, React 18/19, JSDoc/TS, CI/CD, *doc drift*, AI-First/Augmented → alimenta `01`, `02`, `05`, `06`.
2. **UX / UI / Mobile**: UX, UI, Diseño Web (HTML/Tailwind v4), Mobile-First/Responsive → alimenta `07`, `08`, `09`, `11`.
3. **Calidad Web**: WCAG 2.2 AA, SEO, Core Web Vitals, bundle `dist/`, W3C → alimenta `10`.
4. **Seguridad**: OWASP Frontend, Zod/API, secretos, CSP, `pnpm audit`, CI/CD, Threat Model AI → alimenta `12`.
5. **QA / SDD**: Suite Vitest/RTL, cobertura, bugs React, casos borde, E2E + trazabilidad RF/RNF/HU/Gherkin/SDD → alimenta `03`, `04`, `13`.

*(Si la versión instalada soporta subagentes `[VERIFICAR]`, las pasadas pueden paralelizarse; el resultado esperado no cambia.)*

### Comandos personalizados `[PROPUESTA]`
Definir en `.gemini/commands/` archivos `.toml` (p. ej. `audit/arquitecto.toml`, `audit/seguridad.toml`) que encapsulen el prompt de cada pasada, para relanzarlas con `/audit:arquitecto`, etc. `[VERIFICAR sintaxis en la versión instalada]`.

### Protección de solo lectura
- Ejecutar con aprobación manual de herramientas (`--approval-mode default`) y **no** usar `--yolo`. `[VERIFICAR flag]`
- Rutas de escritura permitidas: **solo `docs/audit/`**. Si la versión soporta hooks `[VERIFICAR]`, un hook `BeforeTool` puede bloquear escrituras fuera de esa ruta.
- Comprobación final obligatoria: `git status -sb` (ver sección 7).

### Hooks a Documentar (`[PROPUESTA]` en Entregable `14`)
- **Hooks de Gemini CLI (en `settings.json`, `[VERIFICAR soporte]`):**
  - `audit-readonly-guard` (antes de herramienta): bloquea ediciones fuera de `docs/audit/` en modo auditoría.
  - `fsd-and-lint-check` (después de herramienta): lint automático en archivos modificados en desarrollo.
  - `context-bootstrap` (inicio de sesión): inyecta reglas FSD y rutas SDD activas.
  - `quality-gate` (fin de turno): valida `pnpm lint` y `pnpm test` antes de cerrar un turno de implementación.
- **Git / DevEx Hooks:** `husky` + `lint-staged` (`pre-commit`) + `commitlint` (`commit-msg` Conventional Commits) + `pre-push` (`pnpm test` + verificación SemVer).
- **React Custom Hooks:** Auditoría de `useUserSearch`, `useUserProfile`, `useSearchInput`, `useTheme` + propuestas (`useDebouncedValue`, `useReducedMotion`, `useFocusTrap`).

### Extensión de Gemini CLI (`[PROPUESTA]` en Entregable `14`)
```text
.gemini/extensions/userapp-engineering-kit/
├── gemini-extension.json      # manifiesto (nombre, versión, mcpServers, contextFileName)
├── GEMINI.md                  # reglas FSD y rúbrica de auditoría
├── commands/
│   └── audit/*.toml           # pasadas de auditoría
└── skills/
    ├── fsd-feature-scaffolder/SKILL.md
    └── sdd-spec-writer/SKILL.md
```
`[VERIFICAR estructura exacta del manifiesto en la versión instalada]`

### Estructura SDD / Specs (`[PROPUESTA]`)
```text
docs/specs/
├── SPEC-TEMPLATE.md
├── SPEC-001-user-search-engine.md
├── SPEC-002-user-profile-and-posts.md
├── SPEC-003-design-system-a11y.md
├── SPEC-004-http-resilience-zod.md
└── SPEC-005-ai-first-bff-proxy.md
```

### Radar de Librerías (`[PROPUESTA]` para Fases Posteriores)
- **Tipado y Calidad:** `typescript`, `@types/react-dom`.
- **Linting FSD & A11y:** `eslint-plugin-jsx-a11y`, `eslint-plugin-boundaries`, migración a ESLint v9 flat config.
- **QA & Testing:** `@vitest/coverage-v8`, `vitest-axe`, `msw`, `@playwright/test`, `@axe-core/playwright`.
- **Git Hooks & Releases:** `husky`, `lint-staged`, `@commitlint/cli`, `@commitlint/config-conventional`, `release-please`.
- **UI / Tipografía / Routing / Bundle:** `@fontsource-variable/inter`, `react-router-dom` (si se conservan rutas), `rollup-plugin-visualizer`.
- **AI-First (solo en BFF):** `ai` (Vercel AI SDK) o `@google/genai` + `zod` v4.

---

## 6. Lista de los 15 Entregables a Generar en `docs/audit/`

- `00-resumen-ejecutivo-y-prompt-maestro.md` — Nota de entorno (Fase 0), índice, scorecard global, Top hallazgos y **Prompt Maestro v2**.
- `01-diagnostico-y-refactor.md` — Diagnóstico técnico, plan de refactor y evolución arquitectónica (ADRs).
- `02-estrategia-ai-first-y-ai-augmented.md` — Estrategia AI-First (por horizontes con BFF `[PROPUESTA]`) y AI-Augmented.
- `03-requerimientos-y-historias-usuario.md` — `RF`, `RNF` e Historias de Usuario con Gherkin (`Given / When / Then`).
- `04-spec-sdd.md` — Especificación técnica formal lista para humanos y agentes de código.
- `05-diagramas-arquitectura.md` — Diagramas Mermaid estándar (C4 con `flowchart TB`, As-Is vs To-Be, secuencias y modelo de dominio `erDiagram`).
- `06-versionado-y-documentacion-base.md` — SemVer, ramas, Conventional Commits, reconciliación de *doc drift* y plantillas faltantes (p. ej. `LICENSE`).
- `07-reporte-experto-ux.md` — Reporte individual del Experto en UX.
- `08-reporte-experto-ui.md` — Reporte individual del Experto en UI.
- `09-reporte-experto-diseno-web.md` — Reporte individual del Experto en Diseño Web.
- `10-reporte-experto-calidad-web.md` — Reporte individual del Experto en Calidad Web (WCAG, SEO, CWV).
- `11-reporte-experto-mobile-first.md` — Reporte individual del Experto en Mobile-First / Responsive Design.
- `12-reporte-experto-ciberseguridad.md` — Reporte individual del Experto en Ciberseguridad.
- `13-reporte-experto-qa.md` — Reporte individual del Experto en QA.
- `14-blueprint-gemini-cli-skills-hooks-extension-y-librerias.md` — Blueprint para Gemini CLI: `GEMINI.md`, comandos, hooks, extensión, skills, MCPs, SDD/Specs y radar de librerías.

Cada reporte usa la rúbrica de severidad de la sección 0 y cita la evidencia (archivo:línea) y las métricas reales de la Fase 1.

---

## 7. Verificación Prevista al Ejecutar

```bash
# Fase 0 — Preflight
gemini --version
git status -sb            # debe estar limpio antes de empezar
pnpm install --frozen-lockfile

# Fase 1 — Diagnósticos de solo lectura
pnpm lint
pnpm test
pnpm build                # medir tamaño de dist/ (dist/ ya existe; no se versiona código fuente)
pnpm audit --prod

# Cobertura: @vitest/coverage-v8 NO está en package.json.
# Opción A: documentarlo como hallazgo de QA y omitir la cobertura.
# Opción B (sin tocar package.json ni el lockfile): ejecutar en un directorio temporal o con `pnpm dlx`.
# Confirmar antes que `coverage/` esté en .gitignore.

# Fase 2 (solo tras confirmación) — skills instalados
ls -1 ~/.agents/skills/

# Comprobar integridad al finalizar (ningún archivo de producción modificado)
git status -sb            # solo debe aparecer docs/audit/ (y GEMINI.md / .gemini/ si el usuario lo aprobó)
ls -1 docs/audit/
```
