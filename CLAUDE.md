# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

Package manager is **pnpm** (CI uses pnpm 9, Node 22).

- `pnpm dev` — Vite dev server (base path is `/myprojectapi02/`, so the app serves under that prefix)
- `pnpm build` / `pnpm preview`
- `pnpm lint` — ESLint with `--max-warnings 0` (warnings fail)
- `pnpm test` — Vitest single run (jsdom, globals enabled, setup in `src/test/setup.js`)
- `pnpm test:watch`, `pnpm test:coverage`
- Single test: `pnpm vitest run src/test/domain/search-engine.test.js` (add `-t "name"` to filter by test name)
- `pnpm deploy` — publishes `dist` via gh-pages; real deploys happen through `.github/workflows/deploy.yml` on push to `main` (security audit → build+test → GitHub Pages)

Copy `.env.example` to `.env`; the only variable is `VITE_API_BASE_URL` (defaults to public JSONPlaceholder, no key needed).

## Stack notes

Plain JavaScript/JSX (not TypeScript; `jsconfig.json` only provides the `@/` → `src/` alias, mirrored in `vite.config.js` and `vitest.config.js`). React 18, Redux Toolkit, Zod 4, Tailwind CSS v4 (via `@tailwindcss/vite`). Code comments and docs are largely in Spanish, with JSDoc on hooks/components/modules. The README mentions Tailwind 3.4, but the actual dependency is v4.

## Architecture

Feature-Sliced Design under `src/` (`app`, `pages`, `widgets`, `features`, `entities`, `shared`). The one real flow is looking up a user (by ID or username) and showing their profile and posts:

1. `features/user-search` — `useUserSearch` hook is the orchestrator: on mount it dispatches `fetchUsersList` (populates a username→ID cache) and, if given an initial ID, `fetchUserAndPosts`; effect cleanup calls `promise.abort()`. `useSearchInput` and `SearchBar` handle the input.
2. `entities/user/store/user.thunks.js` — thunks use the RTK `signal` and `rejectWithValue({status, message})`. `fetchUserAndPosts` first resolves the query to an ID via `entities/user/domain/search-engine` against `state.user.cachedUsersByUsername`, and its `condition` blocks re-entry while `fetchStatus === "loading"`. Error `message` values are often i18n-style keys (e.g. `user.notFoundTitle`, `error.generic`), not display text.
3. `entities/user/services/user-service.js` — application service combining the user API (`entities/user/api`), post API (`entities/post/api`), and the mappers in each entity's `domain/` to produce the `{user, posts}` profile.
4. `shared/api/api-client.js` — the only HTTP layer: a `fetch` wrapper with 8s timeout, `AbortSignal` propagation, and a typed `ApiError` (status/statusText/data). Base URL comes from `shared/config/constants`.
5. `shared/lib/schemas` (Zod) validate external API data; `zod-to-prop-types.js` derives PropTypes from those schemas so components share the same contract.
6. State: `app/store/store.js` combines `user` (`entities/user/store/userSlice`), `post` (`entities/post/store/post.slice`), and `ui` (`app/store/uiSlice`, currently empty). Components read through memoized selectors (e.g. `selectMemoizedCurrentUser`, `selectMemoizedPosts`).
7. `pages/user-search/UserSearchPage.jsx` → `widgets/user-view` + `widgets/layout/MainLayout` compose the UI; entity UI (`UserProfile`, `PostList`, skeletons) lives in `entities/*/ui`.

Layer imports go downward only (pages → widgets → features → entities → shared); use the `@/` alias rather than deep relative paths across layers.

## Conventions (from AGENTS.md)

- Async thunks must support abort via `AbortController`/RTK `signal`.
- Use `createSelector` for derived state; `cn()` (clsx + tailwind-merge, in `shared/lib/utils.js`) for conditional classes.
- Conventional commits (`feat:`, `fix:`, ...); lint must pass with 0 warnings.

## Tests

All tests live in `src/test/` (`components/`, `domain/`, `hooks/`, `unit/`), with shared helpers in `src/test/test-utils.jsx` (use it to render with providers/store). Note `search-engine.test.js` exists in both `domain/` and `unit/`.

## Docs

`src/docs/` holds numbered project documentation (scope, requirements, architecture, development, quality/deploy); `src/src/docs/` is a stray duplicate of it. `CHANGELOG.md` is at the repo root.
