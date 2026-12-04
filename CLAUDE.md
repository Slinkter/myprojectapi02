# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **pnpm**, pinned in `packageManager` (CI uses Node 22; `engines` requires >=22.22.2).

- `pnpm dev` — Vite dev server (base path `/myprojectapi02/`)
- `pnpm check` — lint, typecheck, tests, build
- `pnpm lint` (`--max-warnings 0`), `pnpm typecheck`, `pnpm test`, `pnpm test:coverage` (80% thresholds)
- Single test: `pnpm vitest run src/test/features/loadProfile.test.ts` (`-t "name"` to filter)
- `pnpm plan:status` — progress bar for `docs/plan/`

## Architecture

TypeScript SPA using Feature-Sliced Design: `app → pages → widgets → features → entities → shared`. ESLint `no-restricted-imports` (`eslint.config.js`, ESLint 10 flat config, without `eslint-plugin-react`) enforces downward-only imports and public `index.ts` access; inside a slice use relative paths.

- Composition root: `src/app/dependencies.ts` builds `createHttpClient` + repositories; the store passes them to thunks as `extraArgument`.
- Async state: `shared/lib/createAsyncResource` (thunk + reducer + selector, latest request wins). Don't hand-write slices.
- Only data flow: `useUserProfile` (single orchestrator) → `loadProfile` → repositories → Zod validation.
- `shared/` must stay domain-free with no visible text (it is meant to be copied to other projects); UI strings live in each slice's `texts.ts`. Errors are `AppError` codes translated by the page.
- Production build injects a CSP (`vite.config.ts`); `app/config/zod.ts` sets `jitless` and must stay the first import in `main.tsx`.

## Design system

Tokens in `src/shared/ui/styles/tokens.css`. Use semantic utilities (`bg-canvas`, `text-content`, `border-line-control`…), never palette classes (a test fails). New text-size/radius/shadow tokens must be registered in `shared/lib/cn.ts`. Dev-only catalog: `/myprojectapi02/design-system.html`. See `docs/DESIGN_SYSTEM.md`.

## Tests

In `src/test/`, injecting `createFakeHttp` (`src/test/fakes.ts`) instead of `vi.mock`.

## Conventions

See `docs/CONVENTIONS.md`. Comments and docs in Spanish. Conventional commits. Design docs: `docs/ARD.md`, `docs/adr/`, `docs/SDD.md`.
