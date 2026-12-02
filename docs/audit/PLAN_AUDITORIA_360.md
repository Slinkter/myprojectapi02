# Plan Maestro de Auditoría 360° — `myprojectapi02` (Punto de Guardado de Conversación)

> **Estado:** Planificado y pendiente de aprobación final para ejecutar.
> **Fecha de guardado:** 2026-12-02
> **Repositorio:** `/Users/ljcr/Documents/GitHub/myprojectapi02`
> **Regla estricta:** **No modificar ni eliminar código fuente de producción** durante la fase de auditoría. Todos los entregables se generan exclusivamente en `docs/audit/`.

---

## Cómo retomar cuando vuelvas

Cuando regreses, solo abre una conversación (o continúa esta misma) y escribe:

> *"Lee `docs/audit/PLAN_AUDITORIA_360.md` y ejecuta el plan completo: instala los 15 skills globales, corre los diagnósticos de solo lectura y genera los 15 reportes (`00` a `14`) en `docs/audit/` sin modificar código de producción."*

---

## 1. Evaluación del Prompt Original y Ajustes para `myprojectapi02`

**Veredicto:** El prompt original de auditoría es **correcto, sólido y totalmente aplicable** a `myprojectapi02`, pero se optimiza con **5 ajustes clave**:

1. **Reconciliación de documentación existente (*doc drift*):** El repo ya tiene 3 árboles documentales (`docs/`, `src/docs/`, y carpetas vacías `src/src/docs/`), además de `README.md`, `CHANGELOG.md` y `.env.example`, con contradicciones reales entre ellos y `package.json`. La auditoría debe reconciliarlos en lugar de asumir que no existen.
2. **Adaptación a SPA puramente frontend:** Stack real = React `18.3.1`, Vite `5.4.21`, Redux Toolkit `2.11.2`, Tailwind CSS `4.2.2`, Zod `4.3.6`, Vitest `2.1.9`, JS + JSDoc (`jsconfig.json`), consumiendo `JSONPlaceholder`. No hay backend propio, `tsconfig.json`, `Dockerfile` ni BD:
   - El ERD modela el **dominio del cliente** (`User` → `Post`).
   - Las propuestas **AI-First** incluyen una frontera BFF/Edge proxy `[PROPUESTA]` para no exponer llaves LLM en el navegador.
3. **Mermaid estándar garantizado:** Para diagramas estilo C4, usar `flowchart TB` + `subgraph` (100% compatible con GitHub/VS Code) en lugar de `C4Context`.
4. **Diagnósticos de solo lectura permitidos:** Ejecutar `pnpm lint`, `pnpm test`, `pnpm test:coverage` y `pnpm audit --prod` para incluir métricas reales.
5. **Ampliación a Panel Multidisciplinario (7 especialistas adicionales):** UX, UI, Diseño Web, Calidad Web, Mobile-First/Responsive Design, Ciberseguridad y QA, cada uno con su reporte individual.

---

## 2. Evidencia Preliminar Ya Detectada en `myprojectapi02`

| Disciplina | Evidencia real encontrada en el repositorio |
| :--- | :--- |
| **Arquitectura & Docs** | 3 árboles documentales (`docs/`, `src/docs/`, `src/src/docs/` vacío); `package.json` en `0.0.0` vs `CHANGELOG.md` en `2.1.0` (con `0.1.0` fechado después de `2.1.0`); `README.md` dice Tailwind `3.4`, Redux Toolkit `2.2` y enlaza a `LICENSE` inexistente; `CHANGELOG.md` menciona React 19 Patterns y Husky/Lint-staged no instalados. |
| **UX** | Enlaces rotos o muertos en `src/widgets/layout/MainLayout.jsx` (`href="/users"` sin router, `href="#"` en footer); supresión de error inicial (`lastSearchQuery !== 1 && error`) en `src/pages/user-search/UserSearchPage.jsx`. |
| **UI** | `src/index.css` declara `--font-inter` sin cargar la fuente Inter; `UserSearchPage.jsx` usa `animate-in fade-in` sin `tailwindcss-animate` instalado; revisar `.glass` en modo oscuro. |
| **Diseño Web (HTML/CSS)** | **Doble landmark `<main>`** inválido (`MainLayout.jsx` + `UserSearchPage.jsx`) y **ausencia total de `<h1>`** (salta directo a `<h2>`). |
| **Calidad Web (WCAG/SEO)** | `index.html` tiene `<html lang="en">` aunque la UI está en español, `<title>MyProjectApi02</title>`, sin `<meta name="description">`, sin Open Graph y `/vite.svg` por verificar. |
| **Mobile-First / Responsive** | Navegación oculta en móvil (`hidden md:flex` en `MainLayout.jsx`) sin menú móvil alternativo; mezcla `min-h-screen` vs `100dvh`; posible doble padding horizontal (`PageContainer` + `px-golden-base`); tipografía áurea grande (`2.618rem`) en pantallas pequeñas. |
| **Ciberseguridad** | `.github/workflows/deploy.yml` usa `permissions: contents: write` y `git push origin gh-pages --force`, omite `pnpm lint`, no fija actions por SHA; falta CSP/cabeceras de seguridad y evaluación de `pnpm audit` + frontera Zod (`src/shared/api/api-client.js`). |
| **QA** | `UserSearchPage.jsx` pasa `notFoundComponent={() => <NotFoundCard ... />}` inline (recrea componente en cada render); `handlePrefetch` invoca `performSearch` directamente; evaluar cobertura real (`src/test/`) y ausencia de pruebas E2E/accesibilidad. |

---

## 3. Estado de MCPs (Context7 y Otros)

### Diagnóstico actual
- **Context7 NO está activo:** Solo existen el skill (`~/.gemini/skills/context7-mcp/SKILL.md`) y la regla global, pero **ningún servidor MCP está configurado en `~/.gemini/config/mcp_config.json`** (el archivo está vacío).
- En `~/.gemini/antigravity/mcp_config.json` existen `firebase-mcp-server` y `chrome-devtools-mcp` (sin Context7).

### ¿Context7 necesita API key?
- **Sí, se recomienda API key gratuita** (Free tier sin tarjeta de crédito, ~1,000 llamadas/mes) obtenida en `https://context7.com/dashboard` (o conexión vía OAuth en `https://mcp.context7.com/mcp/oauth`).

### Configuración recomendada para `~/.gemini/config/mcp_config.json`
```json
{
  "mcpServers": {
    "context7": {
      "command": "npx",
      "args": ["-y", "@upstash/context7-mcp", "--api-key", "TU_CONTEXT7_API_KEY"]
    },
    "chrome-devtools-mcp": {
      "command": "npx",
      "args": ["-y", "chrome-devtools-mcp@latest"]
    }
  }
}
```
*(Alternativa automática para Context7: ejecutar `npx ctx7 setup`.)*

---

## 4. Mapa Completo de los 24 Skills (9 Instalados + 15 a Instalar)

### A. 9 Skills Relevantes Ya Instalados
- `software-architecture`
- `react-best-practices`
- `vercel-react-best-practices`
- `react-patterns`
- `react-doctor`
- `web-design-guidelines`
- `ui-ux-pro-max`
- `frontend-design`
- `jsdoc-typescript-docs`

### B. 15 Skills Nuevos a Instalar Globalmente (`-g`) — Verificados en `skills.sh`

| # | Categoría | Skill (`owner/repo@skill`) | Installs | Comando |
| :-: | :--- | :--- | :---: | :--- |
| 1 | Calidad Web | `addyosmani/web-quality-skills@web-quality-audit` | 41.7K | `npx skills add addyosmani/web-quality-skills@web-quality-audit -g -y` |
| 2 | Calidad Web | `addyosmani/web-quality-skills@accessibility` | 76.8K | `npx skills add addyosmani/web-quality-skills@accessibility -g -y` |
| 3 | Calidad Web | `addyosmani/web-quality-skills@seo` | 59.8K | `npx skills add addyosmani/web-quality-skills@seo -g -y` |
| 4 | Calidad Web | `addyosmani/web-quality-skills@core-web-vitals` | 38.8K | `npx skills add addyosmani/web-quality-skills@core-web-vitals -g -y` |
| 5 | Calidad Web | `addyosmani/web-quality-skills@performance` | 47.9K | `npx skills add addyosmani/web-quality-skills@performance -g -y` |
| 6 | Ciberseguridad | `addyosmani/agent-skills@security-and-hardening` | 96.8K | `npx skills add addyosmani/agent-skills@security-and-hardening -g -y` |
| 7 | Ciberseguridad | `getsentry/skills@security-review` | 25.6K | `npx skills add getsentry/skills@security-review -g -y` |
| 8 | Ciberseguridad | `openai/skills@security-best-practices` | 13.9K | `npx skills add openai/skills@security-best-practices -g -y` |
| 9 | Ciberseguridad | `openai/skills@security-threat-model` | 10.1K | `npx skills add openai/skills@security-threat-model -g -y` |
| 10 | QA / Testing | `anthropics/skills@webapp-testing` | 220.6K | `npx skills add anthropics/skills@webapp-testing -g -y` |
| 11 | QA / Testing | `antfu/skills@vitest` | 50.4K | `npx skills add antfu/skills@vitest -g -y` |
| 12 | QA / Testing | `wshobson/agents@e2e-testing-patterns` | 25.9K | `npx skills add wshobson/agents@e2e-testing-patterns -g -y` |
| 13 | Mobile-First | `wshobson/agents@responsive-design` | 23.5K | `npx skills add wshobson/agents@responsive-design -g -y` |
| 14 | Diseño Web / UI | `wshobson/agents@tailwind-design-system` | 76.9K | `npx skills add wshobson/agents@tailwind-design-system -g -y` |
| 15 | Tailwind v4 | `lombiq/tailwind-agent-skills@tailwind-4-docs` | 20.0K | `npx skills add lombiq/tailwind-agent-skills@tailwind-4-docs -g -y` |

---

## 5. Diseño de Subagentes, Hooks, Plugins, Specs SDD y Librerías

### Subagentes Auditores en Paralelo (Solo Lectura)
1. **`architect-auditor`**: Arquitectura FSD, deuda técnica, React 18/19, JSDoc/TS, CI/CD, *doc drift*, AI-First/Augmented → alimenta `01`, `02`, `05`, `06`.
2. **`ux-ui-mobile-auditor`**: UX, UI, Diseño Web (HTML/Tailwind v4), Mobile-First/Responsive → alimenta `07`, `08`, `09`, `11`.
3. **`web-quality-auditor`**: WCAG 2.2 AA, SEO, Core Web Vitals, bundle `dist/`, W3C → alimenta `10`.
4. **`security-auditor`**: OWASP Frontend, Zod/API, secretos, CSP, `pnpm audit`, CI/CD, Threat Model AI → alimenta `12`.
5. **`qa-sdd-auditor`**: Suite Vitest/RTL, cobertura, bugs React, casos borde, E2E + trazabilidad RF/RNF/HU/Gherkin/SDD → alimenta `03`, `04`, `13`.

### Hooks a Documentar (`[PROPUESTA]` en Entregable `14`)
- **Antigravity Lifecycle Hooks (`.agents/hooks.json`):**
  - `audit-readonly-guard` (`PreToolUse`): bloquea ediciones fuera de `docs/audit/` en modo auditoría.
  - `fsd-and-lint-check` (`PostToolUse`): lint automático en archivos modificados en desarrollo.
  - `context-bootstrap` (`SessionStart`): inyecta reglas FSD y rutas SDD activas.
  - `quality-gate-stop` (`Stop`): valida `pnpm lint` y `pnpm test` antes de finalizar un turno de implementación.
- **Git / DevEx Hooks:** `husky` + `lint-staged` (`pre-commit`) + `commitlint` (`commit-msg` Conventional Commits) + `pre-push` (`pnpm test` + verificación SemVer).
- **React Custom Hooks:** Auditoría de `useUserSearch`, `useUserProfile`, `useSearchInput`, `useTheme` + propuestas (`useDebouncedValue`, `useReducedMotion`, `useFocusTrap`).

### Plugin Nativo de Antigravity (`[PROPUESTA]` en Entregable `14`)
```text
.agents/plugins/userapp-engineering-kit/
├── plugin.json
├── hooks.json
├── mcp_config.json
├── rules/
│   └── AGENTS.md
└── skills/
    ├── fsd-feature-scaffolder/SKILL.md
    └── sdd-spec-writer/SKILL.md
```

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

- `00-resumen-ejecutivo-y-prompt-maestro.md` — Índice, scorecard global, Top hallazgos y **Prompt Maestro v2**.
- `01-diagnostico-y-refactor.md` — Diagnóstico técnico, plan de refactor y evolución arquitectónica (ADRs).
- `02-estrategia-ai-first-y-ai-augmented.md` — Estrategia AI-First (por horizontes con BFF `[PROPUESTA]`) y AI-Augmented.
- `03-requerimientos-y-historias-usuario.md` — `RF`, `RNF` e Historias de Usuario con Gherkin (`Given / When / Then`).
- `04-spec-sdd.md` — Especificación técnica formal lista para humanos y agentes de código.
- `05-diagramas-arquitectura.md` — Diagramas Mermaid estándar (C4 con `flowchart TB`, As-Is vs To-Be, secuencias y modelo de dominio `erDiagram`).
- `06-versionado-y-documentacion-base.md` — SemVer, ramas, Conventional Commits, reconciliación de *doc drift* y plantillas faltantes.
- `07-reporte-experto-ux.md` — Reporte individual del Experto en UX.
- `08-reporte-experto-ui.md` — Reporte individual del Experto en UI.
- `09-reporte-experto-diseno-web.md` — Reporte individual del Experto en Diseño Web.
- `10-reporte-experto-calidad-web.md` — Reporte individual del Experto en Calidad Web (WCAG, SEO, CWV).
- `11-reporte-experto-mobile-first.md` — Reporte individual del Experto en Mobile-First / Responsive Design.
- `12-reporte-experto-ciberseguridad.md` — Reporte individual del Experto en Ciberseguridad.
- `13-reporte-experto-qa.md` — Reporte individual del Experto en QA.
- `14-blueprint-ecosistema-agentes-hooks-plugins-y-librerias.md` — Blueprint completo de los 24 skills, hooks, plugin nativo, subagentes, MCPs, SDD/Specs y radar de librerías.

---

## 7. Verificación Prevista al Ejecutar

```bash
# 1. Skills globales instalados
ls -1 ~/.agents/skills/

# 2. Diagnósticos de solo lectura del repositorio
pnpm lint
pnpm test
pnpm test:coverage
pnpm audit --prod

# 3. Comprobar integridad (ningún archivo de producción modificado)
git status -sb
ls -1 docs/audit/
```
