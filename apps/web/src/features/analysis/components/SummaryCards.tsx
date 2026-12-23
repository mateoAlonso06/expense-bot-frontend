import { formatARS } from "@expense-bot/ui";
import { countLabel, type summarize } from "../summary";
import type { CategoryTotals } from "../types";

interface SummaryCardsProps {
  totals: CategoryTotals;
  summary: ReturnType<typeof summarize>;
  isCurrent: boolean;
}

const whole = (amount: number) => formatARS(amount, { decimals: false });

/** Three cards on desktop; a single contrast card on phones. */
export function SummaryCards({ totals, summary, isCurrent }: SummaryCardsProps) {
  const { daysElapsed, days, projection, dailyAverage } = summary;
  return (
    <section
      aria-label="Resumen"
      className="grid grid-cols-2 gap-x-3 gap-y-4 rounded-lg bg-surface-inverse p-5 min-[820px]:grid-cols-3 min-[820px]:gap-5 min-[820px]:bg-transparent min-[820px]:p-0"
    >
      <div className="col-span-2 flex flex-col gap-1.5 text-ink-inverse min-[820px]:col-span-1 min-[820px]:gap-2 min-[820px]:rounded-lg min-[820px]:bg-surface-inverse min-[820px]:p-6">
        <p className="m-0 text-caption text-ink-inverse-muted min-[820px]:text-label">
          {isCurrent ? "Gastado hasta hoy" : "Gastado en el mes"}
        </p>
        {/* 34px on phones, 36px on desktop, from the design; no tokens. */}
        <p className="m-0 font-display text-[2.125rem] leading-none font-extrabold tracking-[-0.02em] tabular-nums min-[820px]:text-[2.25rem]">
          {whole(totals.total)}
        </p>
        <p className="m-0 text-caption text-mint">
          {countLabel(totals.count)}
          {isCurrent && ` · día ${daysElapsed} de ${days}`}
        </p>
      </div>

      {/* The divider on the phone card uses the dark theme's border. */}
      <div data-theme="dark" aria-hidden="true" className="col-span-2 border-t border-border min-[820px]:hidden" />

      <Figure
        label={isCurrent ? "Proyección de cierre" : "Cierre del mes"}
        amount={isCurrent ? projection : totals.total}
        note={isCurrent ? "El alquiler se cuenta una sola vez." : "Mes cerrado."}
      />
      <Figure
        label="Promedio diario sin Vivienda"
        shortLabel="Por día, sin Vivienda"
        amount={dailyAverage}
        note="Lo que gastás en el día a día."
      />
    </section>
  );
}

interface FigureProps {
  label: string;
  /** Used on phones, where the card is half as wide. */
  shortLabel?: string;
  amount: number;
  /** Desktop only, as in the design. */
  note: string;
}

function Figure({ label, shortLabel, amount, note }: FigureProps) {
  return (
    <div className="flex flex-col gap-1 text-ink-inverse min-[820px]:gap-2 min-[820px]:rounded-lg min-[820px]:border min-[820px]:border-border min-[820px]:bg-surface-000 min-[820px]:p-6 min-[820px]:text-ink">
      <p className="m-0 text-caption font-normal text-ink-inverse-muted min-[820px]:text-label min-[820px]:text-ink-subtle">
        {shortLabel ? (
          <>
            <span className="min-[820px]:hidden">{shortLabel}</span>
            <span className="hidden min-[820px]:inline">{label}</span>
          </>
        ) : (
          label
        )}
      </p>
      {/* 18px on phones, from the design; no token. */}
      <p className="m-0 font-display text-[1.125rem] font-extrabold tabular-nums min-[820px]:text-amount">
        {whole(amount)}
      </p>
      <p className="m-0 hidden text-caption font-normal text-ink-subtle min-[820px]:block">{note}</p>
    </div>
  );
}
