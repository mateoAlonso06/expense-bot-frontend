# Feature: dashboard-movimientos

## Objective

Build the panel shell and the Movimientos screen at `/dashboard` with the user's real expenses, from `design/screens/dashboard/` (Movimientos, Header, Footer, CatIcon and their mobile versions).

## Scope

- Shell for the `(app)` routes: header, footer, mobile tab bar, sign out.
- API client: base URL, bearer token with refresh, typed errors.
- Movimientos: expenses by day with "Ver más", month summary, loading, empty and error states.

Out of scope: Análisis, Límites and Ajustes screens, editing expenses, the quick-entry box (no `POST /api/expenses` in the backend).

## Constraints

- `GET /api/expenses?limit&before` (opaque `nextCursor`; a day may be split between pages, with the same total) and `GET /api/expenses/summary`. All totals come from the API.
- Categories are matched by name: the seeded ids are random, except Otros. Unknown ones fall back to Otros.
- TDD: off (no test runner in the repo). Checks: `pnpm typecheck`, `pnpm lint`, `pnpm build`, browser check with a stubbed API.

## Tasks

- [x] T1 `CategoryIcon` and `Wordmark` atoms in `packages/ui` (spec, preview, component).
- [x] T2 Access token with refresh, API client.
- [x] T3 Panel shell.
- [x] T4 Movimientos.
- [x] T5 Checks: typecheck, lint, build, desktop and phone width.

## Deviations from the design (pending user review)

- Screens that do not exist yet show as disabled items in the navigation; "Ver análisis" is left out.
- The account button is replaced by "Cerrar sesión" until Ajustes exists.
- Quick-entry box left out. Footer links left out: every target is undecided.
- No "Datos de ejemplo" chip: the data is real.
- Amounts show cents only when there are any.
- Phones show the category as a chip; the mobile design shows it as plain text before the message.

## Progress

- Checked in headless Chrome at 1440px and 390px with Keycloak and the API stubbed: login callback with PKCE, two pages joined in one day, token refresh, empty and error states, retry, no horizontal scroll, no console errors, no tokens in web storage.
- Not checked: the real API (it was not running) and whether the real token carries the audience the API requires.

## Next step

User review, then a run against the real API. After rebasing on main, fix the dashboard note in `design/README.md` (the list endpoint exists and totals come from the API).

## Change: pages of 20 and "Mostrar menos" (uncommitted)

- [x] `GET /api/expenses?limit=20`, next pages `limit=20&before=<cursor>` (`PAGE_SIZE` in `api.ts`).
- [x] The hook keeps each page with its `nextCursor`; `appendDays` merges them for rendering. A late page is dropped if the list changed meanwhile.
- [x] "Mostrar menos" shows with 2+ pages, keeps page 1 and its cursor, no request. Focus and scroll move to "Ver más" (smooth only without reduced motion).
- [x] `Button` takes `ref` (React 19 `ComponentPropsWithRef<"button">`).
- Checks: typecheck, lint, build pass. No test setup in the repo. Not run in a browser: needs the user's signed-in session with data.
