"use client";

import { useEffect } from "react";
import { Button } from "@expense-bot/ui";
import { ChatPreview } from "./components/ChatPreview";
import { CodePanel } from "./components/CodePanel";
import { LinkSteps } from "./components/LinkSteps";
import { ExpiredPanel, LinkedPanel, MisconfiguredPanel, StartPanel } from "./components/StagePanels";
import { telegramBot, type TelegramBot } from "./telegram";
import { useTelegramLink } from "./useTelegramLink";

// Read by screen readers when the screen changes by itself.
const announcements = {
  checking: "",
  "check-failed": "",
  start: "",
  code: "Código generado.",
  linked: "Telegram quedó vinculado.",
  expired: "El código venció.",
} as const;

/** Links Telegram with a single-use code, from design/screens/link/Vincular.dc.html. */
export function TelegramLinkView() {
  if (!telegramBot) return <MisconfiguredView />;
  return <LinkFlow bot={telegramBot} />;
}

/** No bot configured: no code, link, QR or handle, since they would point to a guessed bot. */
function MisconfiguredView() {
  useEffect(() => {
    if (process.env.NODE_ENV === "development") {
      console.error("NEXT_PUBLIC_TELEGRAM_BOT is not set: set the bot username in .env.local and restart `next dev`.");
    }
  }, []);

  return (
    <div className="mx-auto flex w-full max-w-300 flex-col px-4 py-6 min-[820px]:px-6 min-[820px]:pt-12 min-[820px]:pb-18">
      <section className="flex flex-col rounded-xl border border-border bg-surface-000 p-6 min-[820px]:p-11">
        <MisconfiguredPanel />
      </section>
    </div>
  );
}

function LinkFlow({ bot }: { bot: TelegramBot }) {
  const { state, lastCode, secondsLeft, generate, generating, generateFailed, retryCheck } =
    useTelegramLink();
  const generateProps = { onGenerate: generate, generating, failed: generateFailed };

  return (
    <div className="mx-auto flex w-full max-w-300 flex-col gap-6 px-4 py-6 min-[820px]:gap-10 min-[820px]:px-6 min-[820px]:pt-12 min-[820px]:pb-18">
      <LinkSteps />

      <div className="flex flex-wrap items-center gap-12">
        <section
          className="flex min-w-0 flex-[1_1_520px] flex-col rounded-xl border border-border bg-surface-000 p-6 min-[820px]:p-11"
          aria-busy={state.stage === "checking"}
        >
          <p role="status" className="sr-only">
            {announcements[state.stage]}
          </p>

          {state.stage === "checking" && (
            <p role="status" className="m-0 py-8 text-center text-body text-ink-muted">
              Revisando tu vinculación…
            </p>
          )}

          {state.stage === "check-failed" && (
            <div role="alert" className="flex flex-col items-center gap-4 py-8 text-center">
              <p className="m-0 text-body text-ink-muted">No pudimos ver si tu Telegram ya está vinculado.</p>
              <Button onClick={retryCheck}>Reintentar</Button>
            </div>
          )}

          {/* Keyed per state so each one pops in, as in the design. */}
          {state.stage !== "checking" && state.stage !== "check-failed" && (
            <div key={state.stage} className="flex flex-col gap-7 motion-safe:animate-pop-in">
              {state.stage === "start" && <StartPanel {...generateProps} />}
              {state.stage === "code" && <CodePanel bot={bot} code={state.code} secondsLeft={secondsLeft} />}
              {state.stage === "linked" && <LinkedPanel bot={bot} />}
              {state.stage === "expired" && <ExpiredPanel {...generateProps} />}
            </div>
          )}
        </section>

        {/* Decorative, and too tall for a phone: large screens only. */}
        {state.stage !== "checking" && state.stage !== "check-failed" && (
          <div className="mx-auto hidden min-w-0 flex-[0_1_360px] justify-center min-[820px]:flex">
            <ChatPreview stage={state.stage} code={lastCode} />
          </div>
        )}
      </div>
    </div>
  );
}
