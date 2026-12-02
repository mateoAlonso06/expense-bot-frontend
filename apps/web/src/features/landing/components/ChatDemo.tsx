"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { ChatBubble, ChatWorking, ExpenseCard, cn, formatARS } from "@expense-bot/ui";
import type { InputFormat } from "@expense-bot/ui";
import {
  CHAT_PHASES,
  CHAT_SCENARIOS,
  CHAT_STEP_MS,
  FORMAT_LABELS,
  WAVE_HEIGHTS,
  type ChatScenario,
} from "../data";
import { MicIcon, PlayIcon, ReceiptIcon } from "./Icons";

const TOTAL_STEPS = CHAT_SCENARIOS.length * CHAT_PHASES;
/** Last step of the first scenario: what the demo shows, still, under reduced motion. */
const STILL_TICK = CHAT_PHASES - 1;
const FORMATS: InputFormat[] = ["text", "photo", "audio"];

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)";

function subscribeToReducedMotion(onChange: () => void) {
  const query = window.matchMedia(REDUCED_MOTION_QUERY);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

/** The setting is only known in the browser; the server render assumes motion. */
function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeToReducedMotion,
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
    () => false,
  );
}

/** Which scenario and step of it the loop is on, plus the running total for "Hoy". */
function frameAt(tick: number) {
  const step = tick % TOTAL_STEPS;
  const index = Math.floor(step / CHAT_PHASES);
  const phase = step % CHAT_PHASES;
  const recorded = phase >= 2;
  const todayTotal = CHAT_SCENARIOS.slice(0, recorded ? index + 1 : index).reduce(
    (sum, scenario) => sum + scenario.amount,
    0,
  );
  return { index, scenario: CHAT_SCENARIOS[index], phase, working: phase === 1, recorded, todayTotal };
}

/**
 * Phone mockup that loops through six expenses sent as text, photo and audio,
 * one step every 1.5 s. Under reduced motion it stays on one recorded expense.
 * Decorative: exposed to assistive tech as one image.
 */
export function ChatDemo() {
  const [tick, setTick] = useState(0);
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const timer = setInterval(() => setTick((t) => t + 1), CHAT_STEP_MS);
    return () => clearInterval(timer);
  }, [reducedMotion]);

  const { index, scenario, phase, working, recorded, todayTotal } = frameAt(reducedMotion ? STILL_TICK : tick);

  return (
    <div className="flex w-full min-w-0 flex-[0_1_400px] flex-col items-center gap-5">
      <div
        role="img"
        aria-label="Animación: resiAI registra gastos enviados por texto, foto y audio"
        // Device frame radii (44px / 34px) have no token: they follow the 12px bezel.
        className="w-full max-w-95 rounded-[2.75rem] bg-surface-inverse p-3 shadow-device"
      >
        <div className="flex h-150 flex-col overflow-hidden rounded-[2.125rem] bg-surface-200">
          <div className="flex items-center gap-3 border-b border-border bg-surface-000 px-5 py-4">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-pill bg-surface-inverse text-mint">
              <ReceiptIcon className="size-5" />
            </span>
            <span className="flex flex-1 flex-col gap-0.5">
              <span className="text-chat font-semibold text-ink">resiAI</span>
              <span className="text-caption font-normal text-brand">{working ? "procesando…" : "en línea"}</span>
            </span>
            <span className="flex flex-col items-end gap-0.5">
              <span className="text-caption font-normal text-ink-subtle">Hoy</span>
              <span className="font-display text-body font-extrabold tabular-nums text-ink">
                {formatARS(todayTotal, { decimals: false })}
              </span>
            </span>
          </div>

          <div className="flex flex-1 flex-col justify-end gap-3 px-4 py-5">
            <UserMessage key={`user-${index}`} scenario={scenario} phase={phase} />
            {working && (
              <ChatWorking key={`working-${index}`} className="motion-safe:animate-pop-in">
                {scenario.working}
              </ChatWorking>
            )}
            {recorded && (
              <ExpenseCard
                key={`card-${index}`}
                // Same 86% width as resiAI's bubbles; no token.
                className="w-[86%] motion-safe:animate-pop-in"
                amount={scenario.amount}
                category={scenario.category}
                description={scenario.description}
                dateLabel="Hoy"
                format={scenario.format}
              />
            )}
          </div>

          <div className="flex items-center gap-2.5 border-t border-border bg-surface-000 px-3.5 py-3">
            <span className="flex-1 rounded-pill bg-surface-200 px-4 py-2.75 text-label font-normal text-ink-subtle">
              Escribí un gasto…
            </span>
            <span className="flex size-10 items-center justify-center rounded-pill bg-brand text-on-brand">
              <MicIcon className="size-4.5" />
            </span>
          </div>
        </div>
      </div>

      <div className="flex w-full max-w-75 flex-col items-center gap-2.5" aria-hidden="true">
        <div className="flex gap-1.5">
          {FORMATS.map((format) => (
            <span
              key={format}
              // 13px from the design; no token.
              className={cn(
                "rounded-pill border px-3.5 py-1.75 text-[0.8125rem] font-semibold transition-colors duration-300",
                format === scenario.format
                  ? "border-surface-inverse bg-surface-inverse text-ink-inverse"
                  : "border-border bg-surface-000/85 text-ink-subtle",
              )}
            >
              {FORMAT_LABELS[format]}
            </span>
          ))}
        </div>
        <div className="h-1 w-full overflow-hidden rounded-pill bg-ink/8">
          <div
            className="h-full rounded-pill bg-brand motion-safe:transition-[width] motion-safe:duration-1300 motion-safe:ease-linear"
            style={{ width: `${((phase + 1) / CHAT_PHASES) * 100}%` }}
          />
        </div>
      </div>
    </div>
  );
}

/** The user's message: plain text, a receipt photo or a voice note. */
function UserMessage({ scenario, phase }: { scenario: ChatScenario; phase: number }) {
  const pop = "motion-safe:animate-pop-in";

  if (scenario.format === "photo") {
    return (
      // Photo and audio bubble widths, the 13px radius and text, and the scan glow come from the design; no tokens.
      <ChatBubble from="user" padding="photo" className={cn("w-[62%]", pop)}>
        <div className="relative flex -rotate-2 flex-col gap-1.75 overflow-hidden rounded-[0.8125rem] bg-surface-000 px-3.5 pt-3.5 pb-4.5 font-mono">
          <span className="text-center text-caption font-bold text-ink-muted">{scenario.store}</span>
          <span className="h-1.25 rounded-full bg-surface-200" />
          <span className="h-1.25 w-4/5 rounded-full bg-surface-200" />
          <span className="h-1.25 w-2/3 rounded-full bg-surface-200" />
          <span className="h-1.25 w-11/12 rounded-full bg-surface-200" />
          <span className="mt-1 border-t border-dashed border-border-strong" />
          <span className="flex justify-between text-caption font-bold text-ink">
            <span>TOTAL</span>
            <span>{formatARS(scenario.amount).replace(/^\$\s/, "")}</span>
          </span>
          {phase === 1 && (
            <span className="absolute inset-x-0 top-1/2 h-0.5 bg-brand shadow-[0_0_12px_2px_color-mix(in_oklab,var(--color-brand)_45%,transparent)] motion-safe:animate-scan" />
          )}
        </div>
      </ChatBubble>
    );
  }

  if (scenario.format === "audio") {
    return (
      <ChatBubble from="user" padding="audio" className={cn("flex w-[74%] flex-col gap-2", pop)}>
        <span className="flex items-center gap-2.5">
          <span className="flex size-8 shrink-0 items-center justify-center rounded-pill bg-brand text-on-brand">
            <PlayIcon className="size-3.5" />
          </span>
          <span className="flex h-7 flex-1 items-center gap-0.75">
            {WAVE_HEIGHTS.map((height, i) => (
              <span
                key={i}
                className="w-0.75 rounded-full bg-brand motion-safe:animate-wave"
                style={{ height, animationDelay: `${(i % 6) * 80}ms` }}
              />
            ))}
          </span>
          <span className="text-caption font-normal text-ink-muted">{scenario.duration}</span>
        </span>
        {phase >= 1 && (
          <span className="text-[0.8125rem] italic text-ink-muted">&ldquo;{scenario.text}&rdquo;</span>
        )}
      </ChatBubble>
    );
  }

  return (
    <ChatBubble from="user" className={pop}>
      {scenario.text}
    </ChatBubble>
  );
}
