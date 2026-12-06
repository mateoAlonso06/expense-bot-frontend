# Feature: telegram-link (issue mateoAlonso06/expense-bot-frontend#6)

Objective: link Telegram from `(app)/telegram` with a one-tap deep link, QR, polling and countdown.
Branch: `feat/telegram-link`. TDD: off (no test runner in repo); checks = `pnpm typecheck && pnpm lint && pnpm build`.
Scope: `apps/web` only. Out of scope: "Desvincular", Settings screen.

## Tasks
- [x] T1 `apiPost` in `lib/api/client.ts`; `features/telegram-link/{api,types,telegram}.ts` (bot from `NEXT_PUBLIC_TELEGRAM_BOT`)
- [x] T2 `useTelegramLink` hook: initial status, generate, countdown to `expiresAt`, polling (3s, visible only), expired
- [x] T3 View + components: start / code (copy, Abrir Telegram, QR >=820px) / linked / expired, chat preview
- [x] T4 Wire `page.tsx`, document env var, run checks, open PR

## Progress
All tasks T1-T4 done. typecheck/lint/build pass; visual check of the 4 states at 1440/375 via a temporary route (deleted).
Not verified: real API flow, QR scan with a phone. PR: https://github.com/mateoAlonso06/expense-bot-frontend/pull/7
Follow-ups in the same PR: removed the placeholder bot username (no t.me link without `NEXT_PUBLIC_TELEGRAM_BOT`, a wrong bot would receive the link code) and versioned `apps/web/.env.example` (the `.env*` ignore rule had excluded it).
The user tested the flow locally against the real API and bot before merging.

## Status
Done: merged in PR #7 (2026-12-06), #6 closed. Next on the frontend side: the Settings screen, which will show the same link status (`GET /api/channel-links`).
