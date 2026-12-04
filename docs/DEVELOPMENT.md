# Desarrollo y despliegue

## Scripts

| Comando | Acción |
| --- | --- |
| `pnpm dev` | Servidor de desarrollo |
| `pnpm lint` | ESLint, 0 warnings |
| `pnpm typecheck` | `tsc --noEmit` |
| `pnpm test` / `test:watch` / `test:coverage` | Vitest |
| `pnpm build` / `preview` | Build de producción y vista previa |
| `pnpm check` | Lint, tipos, tests y build |
| `pnpm plan:status` / `plan:watch` | Barra de progreso del plan |

Un solo test: `pnpm vitest run src/test/features/loadProfile.test.ts -t "username"`.

## Entorno
`VITE_API_BASE_URL` (opcional). Por defecto, `src/app/config/defaultApiBaseUrl.ts`. La CSP del build permite conectar solo con ese origen.

## CI/CD
`.github/workflows/deploy.yml`, en PR y en push a `main`: instalación con lockfile, audit, lint, tipos, tests con cobertura y build. En `main` despliega a GitHub Pages.

### Runbook de deploy
1. **Una sola vez:** Settings → Pages → Build and deployment → Source = **GitHub Actions**.
2. Merge a `main`.
3. Comprobar el workflow (`gh run watch`) y el sitio publicado.
4. Revertir: `git revert` del merge y push.

Si la variable `VITE_API_BASE_URL` debe cambiar en CI, hay que declararla en el paso de build.

## Automatizaciones de Claude Code
`.claude/settings.json` ejecuta ESLint sobre cada archivo de `src/` editado y refresca `docs/plan/PROGRESS.md`.
