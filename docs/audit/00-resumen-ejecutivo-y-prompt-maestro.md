# 00 — Resumen Ejecutivo, Scorecard Global y Prompt Maestro v2 (`myprojectapi02`)

> **Fecha de ejecución:** 2026-12-02  
> **Plan maestro:** [PLAN_AUDITORIA_360.md](./PLAN_AUDITORIA_360.md)  
> **Regla de integridad:** Auditoría 100% de **solo lectura** sobre código fuente y configuración de producción (`src/`, `index.html`, `package.json`, `.github/` intactos). Todos los entregables (`00`–`14`) residen exclusivamente en `docs/audit/`.

---

## 1. Nota de Entorno y Diagnósticos Reales (Fase 0 & Fase 1)

### Entorno (Fase 0)
- **Runtime / Package Manager:** `node v26.13.1`, `pnpm 12.23.0`
- **Gemini CLI:** `0.46.0` (ejecución coordinada desde Antigravity CLI con 5 subagentes especialistas en paralelo)
- **Skills CLI:** `1.10.0` — **24 skills globales** instalados en `~/.agents/skills/` (12 base + 12 adicionales instalados tras aprobación explícita del usuario, evitando solapamientos en seguridad: `accessibility`, `core-web-vitals`, `e2e-testing-patterns`, `performance`, `responsive-design`, `security-and-hardening`, `security-threat-model`, `seo`, `tailwind-4-docs`, `tailwind-design-system`, `web-quality-audit`, `webapp-testing`).
- **Estado Git inicial:** `## main...origin/main` con `M docs/audit/PLAN_AUDITORIA_360.md` y `?? CLAUDE.md` (sin cambios en `src/`).

### Métricas Reales de Diagnóstico (Fase 1)
| Comando | Resultado | Detalle observado |
| :--- | :---: | :--- |
| `pnpm lint` | **Exit 0** | ESLint (`--max-warnings 0`): 0 errores, 0 warnings |
| `pnpm test` | **Exit 0** | Vitest `2.1.9`: **8/8 archivos**, **47/47 tests** aprobados en `5.99s` (`user.mappers.test.js` emite logs `[DEBUG: user-mappers]`) |
| `pnpm build` | **Exit 0** | Vite `5.4.21`: 817 módulos en `1.81s`; `dist/` = **336K** (`index.html` `0.52 kB` / gzip `0.32 kB`, CSS `40.05 kB` / gzip `7.46 kB`, JS `297.06 kB` / gzip `92.26 kB`) |
| `pnpm audit --prod` | **Exit 1** | **1 vulnerabilidad High**: `zod` `<4.6.6` (instalado `4.3.6`) — `GHSA-mrhx-c7xc-m3w5` (*Zod can exhaust memory while validating oversized constrained collections*, parcheado en `>=4.6.6`) |
| `pnpm test:coverage` | **Bloqueado** | `@vitest/coverage-v8` no está instalado en `package.json:29-45` (documentado como hallazgo `QA-01`, Opción A) |

---

## 2. Scorecard Global (8 Disciplinas)

Fórmula aplicada (mínimo `0`):  
$$\text{Nota} = \max\bigl(0,\; 100 - (25 \cdot \text{Críticos} + 10 \cdot \text{Altos} + 3 \cdot \text{Medios} + 1 \cdot \text{Bajos})\bigr)$$

| Disciplina | Entregable | Críticos | Altos | Medios | Bajos | Total | Nota (0–100) |
| :--- | :--- | :---: | :---: | :---: | :---: | :---: | :---: |
| **Arquitectura** | [`01`](./01-diagnostico-y-refactor.md), [`02`](./02-estrategia-ai-first-y-ai-augmented.md), [`05`](./05-diagramas-arquitectura.md), [`06`](./06-versionado-y-documentacion-base.md) | 0 | 6 | 7 | 3 | 16 | **16** |
| **UX** | [`07-reporte-experto-ux.md`](./07-reporte-experto-ux.md) | 1 | 4 | 3 | 1 | 9 | **25** |
| **UI** | [`08-reporte-experto-ui.md`](./08-reporte-experto-ui.md) | 0 | 3 | 3 | 1 | 7 | **60** |
| **Diseño Web** | [`09-reporte-experto-diseno-web.md`](./09-reporte-experto-diseno-web.md) | 2 | 2 | 2 | 1 | 7 | **23** |
| **Calidad Web** | [`10-reporte-experto-calidad-web.md`](./10-reporte-experto-calidad-web.md) | 3 | 6 | 4 | 2 | 15 | **0** |
| **Mobile-First** | [`11-reporte-experto-mobile-first.md`](./11-reporte-experto-mobile-first.md) | 1 | 3 | 2 | 1 | 7 | **38** |
| **Seguridad** | [`12-reporte-experto-ciberseguridad.md`](./12-reporte-experto-ciberseguridad.md) | 0 | 4 | 4 | 1 | 9 | **47** |
| **QA** | [`13-reporte-experto-qa.md`](./13-reporte-experto-qa.md) | 0 | 3 | 5 | 3 | 11 | **52** |
| **TOTAL / PROMEDIO** | **15 entregables (`00`–`14`)** | **7** | **31** | **30** | **13** | **81** | **32.6 / 100** |

---

## 3. Índice de los 15 Entregables

| # | Archivo | Alcance principal |
| :---: | :--- | :--- |
| `00` | [00-resumen-ejecutivo-y-prompt-maestro.md](./00-resumen-ejecutivo-y-prompt-maestro.md) | Nota de entorno, métricas Fase 1, scorecard global, Top hallazgos y Prompt Maestro v2 |
| `01` | [01-diagnostico-y-refactor.md](./01-diagnostico-y-refactor.md) | Diagnóstico FSD, deuda técnica, React 18, JSDoc/Zod, plan de refactor y ADRs |
| `02` | [02-estrategia-ai-first-y-ai-augmented.md](./02-estrategia-ai-first-y-ai-augmented.md) | Estrategia AI-First por horizontes con BFF/Edge proxy `[PROPUESTA]` y AI-Augmented |
| `03` | [03-requerimientos-y-historias-usuario.md](./03-requerimientos-y-historias-usuario.md) | Catálogo `RF`, `RNF` e Historias de Usuario con criterios Gherkin |
| `04` | [04-spec-sdd.md](./04-spec-sdd.md) | Especificación técnica formal Spec-Driven Development (SDD) |
| `05` | [05-diagramas-arquitectura.md](./05-diagramas-arquitectura.md) | Diagramas Mermaid estándar (`flowchart TB` estilo C4, As-Is/To-Be, secuencias, `erDiagram`) |
| `06` | [06-versionado-y-documentacion-base.md](./06-versionado-y-documentacion-base.md) | SemVer, ramas, Conventional Commits, reconciliación de *doc drift* y `LICENSE` faltante |
| `07` | [07-reporte-experto-ux.md](./07-reporte-experto-ux.md) | Flujos, enlaces rotos, supresión de error inicial, estados y heurísticas |
| `08` | [08-reporte-experto-ui.md](./08-reporte-experto-ui.md) | Tokens en `src/index.css`, `--font-inter`, `animate-in`, `.glass` en modo oscuro |
| `09` | [09-reporte-experto-diseno-web.md](./09-reporte-experto-diseno-web.md) | Semántica HTML5, landmarks `<main>`, jerarquía de headings y Tailwind v4 |
| `10` | [10-reporte-experto-calidad-web.md](./10-reporte-experto-calidad-web.md) | WCAG 2.2 AA, SEO (`index.html`, `/vite.svg`), Core Web Vitals y análisis de `dist/` |
| `11` | [11-reporte-experto-mobile-first.md](./11-reporte-experto-mobile-first.md) | Menú móvil, `100dvh` vs `min-h-screen`, padding acumulado y tipografía áurea |
| `12` | [12-reporte-experto-ciberseguridad.md](./12-reporte-experto-ciberseguridad.md) | OWASP Frontend, Zod `GHSA-mrhx-c7xc-m3w5`, CSP, CI/CD `deploy.yml` y Threat Model AI |
| `13` | [13-reporte-experto-qa.md](./13-reporte-experto-qa.md) | Suite Vitest/RTL, cobertura, duplicados, antipatrones React y plan E2E/a11y |
| `14` | [14-blueprint-gemini-cli-skills-hooks-extension-y-librerias.md](./14-blueprint-gemini-cli-skills-hooks-extension-y-librerias.md) | Blueprint Gemini CLI: `GEMINI.md`, comandos `.toml`, hooks, extensión, skills, MCPs, SDD y librerías |

---

## 4. Top Hallazgos Priorizados (Evidencia Verificada)

### Críticos (7 hallazgos totales — remediación inmediata)
1. **Triple landmark `<main>` anidado y ausencia total de `<h1>`:** `<main>` en `src/widgets/layout/MainLayout.jsx:33`, `src/pages/user-search/UserSearchPage.jsx:99` y `src/widgets/user-view/UserView.jsx:57`; la jerarquía inicia en `<h2>` (`UserSearchPage.jsx:43`). *(Diseño Web / Calidad Web)*
2. **`<html lang="en">` en una UI en español + mezcla de idiomas:** `index.html:2` declara `lang="en"`, la UI está en español y `src/entities/user/ui/UserProfile.jsx:92-95` mezcla etiquetas en inglés (`Email`, `Website`, `Company`, `Address`). *(Calidad Web)*
3. **Control simulado con `<span>` inaccesible por teclado:** `src/entities/post/ui/PostList.jsx:31-33` renderiza `"Leer más →"` en un `<span>` con `cursor-pointer` sin `<button>`/`<a>`, `tabIndex` ni handler de teclado. *(Calidad Web / UX)*
4. **Supresión silenciosa del error inicial / ID `1`:** `src/pages/user-search/UserSearchPage.jsx:72-73,102` (`lastSearchQuery !== 1 && error`) y `src/features/user-search/hooks/useUserSearch.js:44-50` (`.catch` silencioso) ocultan fallos reales de red/API en el arranque. *(UX)*
5. **Navegación principal oculta en móvil sin menú alternativo:** `src/widgets/layout/MainLayout.jsx:23-26` aplica `hidden md:flex` dejando a usuarios `< 768px` sin navegación. *(Mobile-First)*

### Altos Prioritarios (selección de mayor impacto de los 31 Altos)
6. **Vulnerabilidad High `GHSA-mrhx-c7xc-m3w5` en `zod` (`4.3.6` < `4.6.6`):** `package.json:27` bloquea `pnpm audit --prod` en CI. *(Seguridad / Arquitectura)*
7. **Hardening pendiente en CI/CD:** `.github/workflows/deploy.yml:11-58` usa `permissions: contents: write`, `persist-credentials: true`, `git push --force`, actions por tag `@v4` (no SHA) y omite `pnpm lint`. *(Seguridad)*
8. **`onMouseEnter` mutando estado global y doble orquestación:** `SearchBar.jsx:47` → `UserSearchPage.jsx:81-83` dispara `performSearch` completo al pasar el cursor; además `UserSearchPage` (`useUserSearch(1)`) y `UserView` (`useUserProfile(userId)`) disparan doblemente `fetchUserAndPosts`. *(Arquitectura / UX / QA)*
9. **Violación de límites FSD y `API_BASE_URL` hardcodeada:** `src/entities/user/services/user-service.js:13,15` importa de `entities/post/`; `post.slice.js:54-67` usa action strings hardcoded; `src/shared/config/constants.js:9` ignora `VITE_API_BASE_URL`. *(Arquitectura)*
10. **Rutas rotas, favicon inexistente y ausencia de `<form>`/`CSP`:** `MainLayout.jsx:24-25,44-45` (`href="/users"`, `href="#"` sin router), `index.html:5` (`/vite.svg` inexistente sin `public/`), `SearchBar.jsx:33-55` sin `<form>` ni `aria-invalid` (`FormElements.jsx:10-21`), y falta de CSP en `index.html`. *(UX / Calidad Web / Seguridad)*
11. **Tokens UI rotos y cobertura QA bloqueada:** `--font-inter` sin cargar (`src/index.css:7,28`), `animate-in` sin `tailwindcss-animate`, `.glass` sin contraste dark (`src/index.css:62-68`), `@vitest/coverage-v8` ausente (`package.json:16,29-45`) y sin tests E2E/a11y ni unitarios de `api-client.js`. *(UI / QA)*

---

## 5. Prompt Maestro v2 (Reutilizable para Remediación e Implementación)

```markdown
Actúa como un equipo de ingeniería senior trabajando sobre el repositorio `myprojectapi02` (`/Users/ljcr/Documents/GitHub/myprojectapi02`).

CONTEXTO DEL REPO:
- Stack real: React 18.3.1, Vite 5.4.21 (base `/myprojectapi02/`), Redux Toolkit 2.11.2, Tailwind CSS v4.2.2 (`@tailwindcss/vite`), Zod 4.3.6 (actualizar a >=4.6.6), Vitest 2.1.9, JS + JSDoc (`jsconfig.json` con alias `@/` -> `src/`), gestor `pnpm`.
- Arquitectura: Feature-Sliced Design (`app`, `pages`, `widgets`, `features`, `entities`, `shared`). Tests en `src/test/`.
- Estado base de la Auditoría 360° (2026-12-02): Scorecard global 32.6/100 (7 Críticos, 31 Altos, 30 Medios, 13 Bajos en `docs/audit/00`–`14`).

REGLAS ESTRICTAS DE TRABAJO:
1. Respeta la dirección de dependencias FSD (`pages -> widgets -> features -> entities -> shared`), sin imports cruzados entre entidades y usando siempre `@/`.
2. Todo cambio debe mantener `pnpm lint` (0 warnings), `pnpm test` (100% pass) y `pnpm build` en verde, además de `pnpm audit --prod` sin vulnerabilidades High/Critical.
3. Trabaja por lotes pequeños y trazables contra las especificaciones de `docs/audit/03-requerimientos-y-historias-usuario.md` y `docs/audit/04-spec-sdd.md`, usando Conventional Commits.

PRIORIDAD DE REMEDIACIÓN (ORDEN DE EJECUCIÓN):
- **Ola 1 (Críticos + Seguridad High):**
  1) Actualizar `zod` a `>=4.6.6` (`GHSA-mrhx-c7xc-m3w5`) y endurecer `.github/workflows/deploy.yml` (SHA pinning, `pnpm lint`, permisos mínimos).
  2) Corregir `index.html` (`lang="es"`, `<title>`, meta description/OG, CSP y favicon válido con `base` de Vite).
  3) Eliminar los 3 `<main>` anidados (dejar uno único en `MainLayout.jsx`), añadir skip link y jerarquía `<h1>` -> `<h2>` -> `<h3>`.
  4) Reemplazar `<span>Leer más →</span>` en `PostList.jsx` por elemento semántico accesible o eliminarlo si no hay vista de detalle; envolver `SearchBar.jsx` en `<form>` con `aria-invalid` y foco visible.
  5) Eliminar supresión silenciosa de error en `UserSearchPage.jsx` / `useUserSearch.js`, arreglar menú móvil en `MainLayout.jsx` y reparar/eliminar enlaces muertos (`href="/users"`, `href="#"`).
- **Ola 2 (Arquitectura + UI + QA):**
  6) Resolver doble orquestación `useUserSearch` / `useUserProfile`, desacoplar `user-service.js` de `entities/post/`, leer `import.meta.env.VITE_API_BASE_URL` en `constants.js` y eliminar `performSearch` en `onMouseEnter`.
  7) Cargar `@fontsource-variable/inter` o ajustar `--font-inter`, resolver `animate-in` y contraste `.glass` en `.dark`, y corregir triple padding horizontal en móvil.
  8) Instalar `@vitest/coverage-v8`, deduplicar `search-engine.test.js`, añadir tests de `api-client.js`, `userSlice.js`, `user.thunks.js`, `useTheme.js` y configurar Playwright + `vitest-axe`.
- **Ola 3 (Doc Drift & Gemini CLI Kit):**
  9) Reconciliar `README.md`, `CHANGELOG.md`, `package.json`, eliminar `src/src/docs/` vacío, añadir `LICENSE` e implementar `GEMINI.md` + `.gemini/` según `docs/audit/14-blueprint-gemini-cli-skills-hooks-extension-y-librerias.md`.

Lee primero el entregable específico en `docs/audit/` correspondiente al lote que vayas a ejecutar y reporta evidencia (`archivo:línea` y salida real de `pnpm lint`, `pnpm test`, `pnpm build`, `pnpm audit --prod`).
```
