import type { ReactNode } from "react";
import Link from "next/link";
import { Button, buttonClasses, cn } from "@expense-bot/ui";
import type { TelegramBot } from "../telegram";
import { CheckIcon, ClockIcon, LockIcon } from "./Icons";

/** 40px title from the design on large screens; no token between display-m and display-l. */
export function PanelTitle({ children }: { children: ReactNode }) {
  return <h1 className="m-0 font-display text-display-m min-[820px]:text-[2.5rem]">{children}</h1>;
}

export function PanelText({ children }: { children: ReactNode }) {
  return <p className="m-0 max-w-120 text-body text-ink-muted">{children}</p>;
}

/** Square icon tile at the top of the linked and expired states. */
function StageIcon({ className, children }: { className: string; children: ReactNode }) {
  return (
    <span className={cn("flex size-16 items-center justify-center rounded-lg", className)}>{children}</span>
  );
}

interface GenerateProps {
  onGenerate: () => void;
  generating: boolean;
  failed: boolean;
}

function GenerateButton({ onGenerate, generating, failed, children }: GenerateProps & { children: string }) {
  return (
    <div className="flex flex-col items-start gap-3">
      <Button size="lg" onClick={onGenerate} disabled={generating}>
        {generating ? "Generando…" : children}
      </Button>
      {failed && (
        <p role="alert" className="m-0 text-label font-normal text-ink-muted">
          No pudimos generar el código. Probá de nuevo.
        </p>
      )}
    </div>
  );
}

export function StartPanel(props: GenerateProps) {
  return (
    <>
      <div className="flex flex-col gap-3">
        <PanelTitle>Conectá tu Telegram</PanelTitle>
        <PanelText>
          Así resiAI sabe que los gastos que le mandás son tuyos. Te damos un código, se lo mandás al bot y
          listo.
        </PanelText>
      </div>
      <ul className="m-0 flex list-none flex-col gap-3.5 p-0 text-chat text-ink-muted">
        <li className="flex items-center gap-3">
          <ClockIcon className="size-5 shrink-0 text-brand" />
          El código sirve una sola vez y vence en 10 minutos.
        </li>
        <li className="flex items-center gap-3">
          <LockIcon className="size-5 shrink-0 text-brand" />
          Podés vincular una cuenta de Telegram por usuario.
        </li>
      </ul>
      <GenerateButton {...props}>Generar código</GenerateButton>
    </>
  );
}

export function LinkedPanel({ bot }: { bot: TelegramBot }) {
  return (
    <>
      <StageIcon className="bg-brand-tint text-brand">
        <CheckIcon className="size-8" />
      </StageIcon>
      <div className="flex flex-col gap-3">
        <PanelTitle>Listo, Telegram quedó vinculado</PanelTitle>
        <PanelText>
          Ya podés mandarle gastos al bot. Probá con algo simple, como{" "}
          <strong className="text-ink">café 2500</strong>.
        </PanelText>
      </div>
      <div className="flex flex-wrap gap-3">
        <a
          href={bot.chatUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(buttonClasses({ size: "lg" }), "no-underline")}
        >
          Abrir Telegram
        </a>
        <Link href="/dashboard" className={cn(buttonClasses({ variant: "secondary", size: "lg" }), "no-underline")}>
          Ir al panel
        </Link>
      </div>
    </>
  );
}

/** Shown instead of the flow when the bot username is not configured. */
export function MisconfiguredPanel() {
  return (
    <div role="alert" className="flex flex-col gap-3">
      <PanelTitle>No podemos vincular Telegram ahora</PanelTitle>
      <PanelText>
        Falta configurar el bot de Telegram en este panel, así que por ahora no se puede vincular.
        Probá de nuevo más tarde.
      </PanelText>
    </div>
  );
}

export function ExpiredPanel(props: GenerateProps) {
  return (
    <>
      {/* The design's warning tile uses the food category pair; there is no warning token. */}
      <StageIcon className="bg-cat-food-bg text-cat-food-fg">
        <ClockIcon className="size-7.5" />
      </StageIcon>
      <div className="flex flex-col gap-3">
        <PanelTitle>El código venció</PanelTitle>
        <PanelText>
          Pasaron más de 10 minutos o el código ya se usó. Generá uno nuevo y mandalo enseguida.
        </PanelText>
      </div>
      <GenerateButton {...props}>Generar otro código</GenerateButton>
    </>
  );
}
