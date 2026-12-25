# expense-bot-front

Frontend monorepo for resiAI (Expense Bot). See `README.md` for commands. The backend is a separate Spring Boot API.

## Rules

- User-facing copy is Spanish (Argentina, voseo). Code, comments, docs and commits are in English.
- Money is ARS, formatted `$ 23.890,00`. Always use `formatARS` from `@expense-bot/ui`; never format by hand.
- No emoji in UI. Mock data is labelled "Datos de ejemplo". Never invent metrics.
- Use tokens, never raw hex (`bg-[#...]`) or Tailwind defaults. `theme.css` resets Tailwind's palette, fonts, sizes, radii and shadows, so only design-system utilities exist. Arbitrary values only when the design has no token (e.g. the phone frame radius), with a comment saying so.
- `cn` only joins classes; it does not resolve conflicts. Never pass two classes for the same property (`text-label text-[13px]`, `bg-x bg-y`): pick one, or add a prop/variant to the component.
- Every animation goes behind `motion-safe:` so `prefers-reduced-motion` stops it.

## Stack

| Layer | Tech |
|---|---|
| Monorepo | pnpm workspaces (`apps/*`, `packages/*`), Node >= 24, no Turborepo |
| Language | TypeScript 5, React 19 |
| Web app (`apps/web`) | Next.js 16 App Router (`cacheComponents`, `partialPrefetching`), Turbopack |
| Auth screens (`apps/keycloak-theme`) | Keycloakify 11 + Vite 5 + Storybook 8; login and email themes for Keycloak |
| Styling | Tailwind CSS v4 (CSS-first `@theme`, no `tailwind.config`) |
| Design system (`packages/ui`) | React components shipped as TS source (no build step), `cn` helper, atomic design |
| Fonts | Plus Jakarta Sans (display), Inter (body) |
| Auth | Keycloak (OIDC); Google is a Keycloak identity provider |
| CI | GitHub Actions: typecheck, lint, build |

Next.js 16 has breaking changes vs. older versions: read `apps/web/AGENTS.md` and `node_modules/next/dist/docs/` before writing Next code.

## Where things live

```
design/                         Reference screens (.dc.html). Read-only, never imported.
packages/ui/
  design-system/                Spec: brand book (README.md), tokens.json, components/<Name>/{README.md,preview.html}
  src/styles/theme.css          Tokens as Tailwind @theme (keep in sync with tokens.json)
  src/styles/index.css          Entry stylesheet imported by both apps
  src/components/atoms|molecules|organisms/
  src/lib/                      cn, formatARS
  src/index.ts                  Public API (re-exports every layer)
apps/web/src/
  app/(marketing)/              Public routes (landing)
  app/(app)/                    Authenticated routes (dashboard, analisis, telegram, ajustes)
  features/<feature>/           Feature code: landing, dashboard, telegram-link
  lib/api, lib/auth             Backend client and Keycloak session
apps/keycloak-theme/src/login/  KcPage.tsx switches on kcContext.pageId
```

Design sources, in order: `design/README.md` (screen index, how to read `.dc.html`, open placeholders) → `packages/ui/design-system/README.md` (voice, color, type, layout, motion) → `tokens.json` → `components/<Name>/README.md`. If a design is missing or a value is a `[PLACEHOLDER]`, ask; do not invent.

## Recipes

### New design token

1. Add it to `packages/ui/design-system/tokens.json` with a usage note.
2. Add the matching variable to `packages/ui/src/styles/theme.css` in the right `@theme` group (`--color-*`, `--font-*`, `--text-*`, `--radius-*`, `--shadow-*`, `--animate-*`). It becomes both `var(--x)` and a utility. Spacing uses Tailwind's default 4px scale (`space-6` = `p-6` = 24px), so it needs no tokens.
3. Mention the rule of use in the brand book if it is not obvious.

### New shared component (`packages/ui`)

1. Spec first: `packages/ui/design-system/components/<Name>/README.md` (purpose, tokens, variants, a11y) plus `preview.html` (static HTML/CSS on tokens).
2. Pick the layer: **atom** (no children components: Button, Chip), **molecule** (composes atoms: ExpenseCard), **organism** (section-level block with layout: header, chat demo).
3. Create `src/components/<layer>/<Name>.tsx`:
   - Named export, `<Name>Props extends HTMLAttributes<...>`, spread `...props`, merge `className` with `cn`.
   - Variants as a typed `Record<Variant, string>` of token classes (see `atoms/Chip.tsx`).
   - Presentational only: no data fetching, no app routing, no `"use client"` unless it needs state or effects.
   - JSDoc on the component and non-obvious props.
4. Export it from `src/components/<layer>/index.ts`. `src/index.ts` already re-exports every layer.
5. Run `pnpm typecheck`.

Only components reused across screens or apps go here. Screen-specific pieces live in the app's `features/`.

### New page in `apps/web` (from a `.dc.html` screen)

1. Find the screen in `design/README.md`; read the file and its `<script type="text/x-dc">` block as behavior docs.
2. Route: public → `src/app/(marketing)/<route>/page.tsx`; authenticated → `src/app/(app)/<route>/page.tsx`.
3. Keep `page.tsx` thin (container): it loads data and composes. Put sections and state in `src/features/<feature>/` (`components/`, `hooks/`, `api.ts`, `types.ts`).
4. Map every hex to its token (`#0A7D48` → `brand`). Reuse `@expense-bot/ui` components; promote a piece to `packages/ui` only when a second screen needs it.
5. Rewrite the canvas state class as React state; `href="X.dc.html"` links become real routes.
6. Honor `prefers-reduced-motion` for any ambient animation (`motion-safe:` / `motion-reduce:`).
7. Backend calls go through `src/lib/api`; auth checks through `src/lib/auth` and the `(app)/layout.tsx`.

### New Keycloak page (`apps/keycloak-theme`)

1. Add a `case "<page>.ftl":` in `src/login/KcPage.tsx` rendering a component in `src/login/pages/`.
2. Build it with `@expense-bot/ui` components and token classes; keep Keycloak's form field names and `kcContext` URLs.
3. Add a story via `KcPageStory` and check it with `pnpm storybook:theme`.

## Commands

```
pnpm dev               # web on http://localhost:3000
pnpm dev:theme         # Keycloak theme (Vite)
pnpm storybook:theme   # Keycloak pages in Storybook
pnpm typecheck && pnpm lint && pnpm build   # what CI runs
```
