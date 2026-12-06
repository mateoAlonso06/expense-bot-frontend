import { ChatBubble } from "@expense-bot/ui";
import { CheckIcon } from "./Icons";

export interface ChatPreviewProps {
  stage: "start" | "code" | "linked" | "expired";
  /** The last code generated on this page, if any. */
  code: string | null;
}

const pop = "motion-safe:animate-pop-in";

/** Illustration of the bot chat, following the link state. Decorative: hidden from assistive tech. */
export function ChatPreview({ stage, code }: ChatPreviewProps) {
  const sent = code !== null && (stage === "linked" || stage === "expired");

  return (
    // Phone frame radii from the design; no token.
    <div
      className="w-full max-w-90 rounded-[2.625rem] bg-surface-inverse p-2.75 shadow-device"
      role="img"
      aria-label="Vista previa del chat con resiAI en Telegram"
    >
      <div className="flex h-140 flex-col overflow-hidden rounded-[2rem] bg-surface-200" aria-hidden="true">
        <div className="flex items-center gap-3 border-b border-border bg-surface-000 px-4.5 py-4">
          <span className="flex size-9.5 items-center justify-center rounded-pill bg-surface-inverse font-display text-caption font-extrabold text-mint">
            AI
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="text-chat font-semibold text-ink">resiAI</span>
            <span className="text-caption font-normal text-ink-subtle">bot</span>
          </span>
        </div>
        <div className="flex flex-1 flex-col justify-end gap-2.5 px-3.5 py-4.5">
          <ChatBubble from="bot">Hola, soy resiAI. Para empezar, mandame el código que te da el panel.</ChatBubble>
          {sent && (
            <ChatBubble from="user" // 0.08em tracking from the design; no token.
              className={`font-mono font-bold tracking-[0.08em] ${pop}`}>
              /start {code}
            </ChatBubble>
          )}
          {stage === "linked" && (
            <ChatBubble from="bot" className={`flex flex-col gap-1.5 ${pop}`}>
              <span className="inline-flex items-center gap-1.5 text-label text-brand">
                <CheckIcon className="size-4" />
                Cuenta vinculada
              </span>
              Listo, ya podés mandarme gastos. Probá con: café 2500
            </ChatBubble>
          )}
          {stage === "expired" && (
            <ChatBubble from="bot" className={pop}>
              Ese código ya venció o ya se usó. Generá uno nuevo desde el panel.
            </ChatBubble>
          )}
        </div>
        <div className="border-t border-border bg-surface-000 px-3.5 py-3">
          <span className="block rounded-pill bg-surface-200 px-4 py-2.75 text-label font-normal text-ink-subtle">
            Mensaje
          </span>
        </div>
      </div>
    </div>
  );
}
