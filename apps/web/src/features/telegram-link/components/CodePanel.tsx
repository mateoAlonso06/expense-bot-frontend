import { useEffect, useState } from "react";
import { ProgressBar, buttonClasses, cn } from "@expense-bot/ui";
import type { TelegramBot } from "../telegram";
import { CODE_TTL_SECONDS } from "../useTelegramLink";
import { CopyIcon, SendIcon } from "./Icons";
import { LinkQrCode } from "./LinkQrCode";
import { PanelTitle, PanelText } from "./StagePanels";

export interface CodePanelProps {
  bot: TelegramBot;
  code: string;
  secondsLeft: number;
}

type CopyStatus = "idle" | "copied" | "failed";

const copyLabels: Record<CopyStatus, string> = {
  idle: "Copiar",
  copied: "Copiado",
  failed: "No se pudo copiar",
};

function formatTimeLeft(seconds: number) {
  const ss = seconds % 60;
  return `${Math.floor(seconds / 60)}:${ss < 10 ? "0" : ""}${ss}`;
}

/** A code waiting for the bot: one-tap deep link, copy for another device, QR on large screens. */
export function CodePanel({ bot, code, secondsLeft }: CodePanelProps) {
  const [copy, setCopy] = useState<CopyStatus>("idle");
  const link = bot.deepLink(code);

  useEffect(() => {
    if (copy === "idle") return;
    const timer = setTimeout(() => setCopy("idle"), 2000);
    return () => clearTimeout(timer);
  }, [copy]);

  function handleCopy() {
    navigator.clipboard.writeText(code).then(
      () => setCopy("copied"),
      () => setCopy("failed"),
    );
  }

  return (
    <>
      <div className="flex flex-col gap-3">
        <PanelTitle>Mandale este código al bot</PanelTitle>
        <PanelText>
          Abrí Telegram con el botón y tocá <strong className="text-ink">Iniciar</strong>. Si preferís, copiá
          el código y mandáselo a <strong className="text-ink">{bot.handle}</strong>.
        </PanelText>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex min-w-0 flex-1 flex-wrap items-center gap-4 rounded-lg border border-dashed border-border-strong bg-surface-100 px-6 py-5">
          {/* 0.12em code tracking from the design; no token. */}
          <span className="flex-auto font-display text-display-m tracking-[0.12em] tabular-nums min-[820px]:text-[2.75rem]">
            {code}
          </span>
          <button
            type="button"
            onClick={handleCopy}
            className={buttonClasses({ variant: "secondary" })}
          >
            <CopyIcon className="size-4" />
            <span aria-live="polite">{copyLabels[copy]}</span>
          </button>
        </div>
        <LinkQrCode value={link} className="hidden min-[820px]:flex" />
      </div>

      <div className="flex flex-wrap items-center gap-4">
        {/* New tab, so this page keeps waiting for the link while Telegram opens. */}
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonClasses({ size: "lg" }), "no-underline")}
        >
          <SendIcon className="size-5" />
          Abrir Telegram
        </a>
        <span className="inline-flex items-center gap-2 text-label font-normal text-ink-subtle">
          <span className="size-2 rounded-pill bg-brand motion-safe:animate-typing-dot" aria-hidden="true" />
          Esperando el código · vence en{" "}
          <strong className="font-semibold text-ink tabular-nums">{formatTimeLeft(secondsLeft)}</strong>
        </span>
      </div>

      <ProgressBar
        value={secondsLeft}
        max={CODE_TTL_SECONDS}
        size="sm"
        track="card"
        aria-label="Tiempo restante del código"
      />
    </>
  );
}
