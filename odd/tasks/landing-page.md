# Feature: landing-page

## Objective

Implement the public landing page in `apps/web` from `design/screens/landing/Landing.dc.html` ("resiAI — idea 2", the animated V2), replacing the placeholder at `src/app/(marketing)/page.tsx`.

## Why

The landing is the first public surface. The design is final and the shared atoms/molecules it needs already exist in `@expense-bot/ui`.

## Scope

- Sections: header/nav, hero (badge, title, CTAs, checks, animated phone chat demo, format indicator), background motif (banknotes + hummingbird), how it works, input modes, web panel preview, channels, FAQ, CTA band, footer.
- Motion: message pop-in, typing dots, receipt scan line, audio waveform, floating banknotes. All stop under `prefers-reduced-motion`.
- Also ships the CLAUDE.md stack + recipes update in the same PR (user request).

Out of scope: real auth/Telegram links (CTAs point to in-page anchors as in the design), logo (the brand book says to use the "resi" + "AI" wordmark only until the new logo exists, so the receipt glyph is dropped), accent/bgNotes canvas props (fixed to brand / on).

## Constraints

- Tokens only, no raw hex. Spanish (AR, voseo) copy taken verbatim from the design. Money via `formatARS`.
- Next.js 16 App Router; page stays statically rendered; only the chat demo is a client component. FAQ uses native exclusive `<details name>` (no JS).
- TDD: off (no test runner configured in the repo). Checks: `pnpm typecheck`, `pnpm lint`, `pnpm build`, visual comparison in the browser.

## Tasks

- [x] T1 Move CLAUDE.md commit onto `feat/landing-page`.
- [x] T2 Add landing motion tokens to `packages/ui` (theme.css + tokens.json).
- [x] T3 Feature module `apps/web/src/features/landing/` (data, icons, sections, chat demo).
- [x] T4 Wire `(marketing)/page.tsx` and page metadata.
- [x] T5 typecheck, lint, build pass.
- [x] T6 Visual check vs. design at desktop and phone width, reduced motion.

## Acceptance criteria

- Page matches the design's layout, copy and colors at 1440px and 375px, with no horizontal scroll.
- Chat demo loops 6 scenarios × 5 phases at 1.5 s per step with the running "Hoy" total.
- No hex values in the new code; reduced motion stops ambient and decorative loops.

## Progress

- T1: branch renamed `docs/claude-md-guide` → `feat/landing-page` (commit ee5a553).
- T2: `animate-pop-in`, `wave`, `scan`, `float-a/b/c` added to `theme.css` and a `motion` group to `tokens.json`.
- T3/T4: `apps/web/src/features/landing/` (data, icons, 7 sections, client `ChatDemo`); page is a thin wrapper with metadata.
- T5: `pnpm typecheck`, `pnpm lint`, `pnpm --filter @expense-bot/web build` pass; `/` stays static.
- T6: checked at 1440px (hero, chat loop text/photo/audio with correct running total, all sections) and 375px (no horizontal scroll). All animations are `motion-safe:`; no raw hex in the feature. Reduced motion verified by code, not emulated in the browser.
- Close-out fixes: `ChatBubble` `padding` prop (photo and audio bubbles now match the design), category bars announce the amount, the chat demo stays still under reduced motion, comments on arbitrary values. Reduced motion emulated in headless Chrome (no running animations, chat does not advance); Channels checked at 1440px. typecheck, lint and build pass.
- Open: `ChatWorking` renders at 15px (`text-chat` beats `text-label`); the design says 13px. The chat loop has no pause control (WCAG 2.2.2); the design has none.

## Deviations from the design (pending user review)

- Colors snapped to tokens: hummingbird stroke uses `banknote-ink` (design had an off-palette purple); panel category bars use category `-fg` colors; recent rows use `ExpenseRow` (category tiles).
- 18px / 32px / 52px texts mapped to `body-l` / `display-m` / `display-l`.
- Footer "GitHub" link dropped (pointed to `#top`). Header uses the wordmark only (logo pending); the chat avatar keeps the placeholder receipt glyph.
- CTAs still point to in-page anchors, as in the design. Real targets (sign-up, `t.me/<bot>`) are pending.

## Next step

Wire CTAs to Keycloak sign-up and the Telegram bot once `[DOMINIO]`/bot handle are decided. SEO metadata is tracked in mateoAlonso06/expense-bot-frontend#2.
