import { cn, formatARS, type CategoryKey } from "@expense-bot/ui";
import { categoryKey, formatAmount, monthLabel } from "../format";
import type { MonthlySummary } from "../types";

// Under data-theme="dark" the *-fg colors are the light ones the design uses on this card.
const fills: Record<CategoryKey, string> = {
  food: "bg-cat-food-fg",
  housing: "bg-cat-housing-fg",
  transport: "bg-cat-transport-fg",
  health: "bg-cat-health-fg",
  leisure: "bg-cat-leisure-fg",
  services: "bg-cat-services-fg",
  other: "bg-cat-other-fg",
};

interface MonthSummaryProps {
  summary: MonthlySummary | null;
  failed: boolean;
}

/** The month's total on the contrast card. Phones show it without the category list. */
export function MonthSummary({ summary, failed }: MonthSummaryProps) {
  return (
    <section
      aria-label="Resumen del mes"
      className="flex flex-col gap-2.5 rounded-lg bg-surface-inverse p-5 text-ink-inverse min-[820px]:gap-4.5 min-[820px]:rounded-xl min-[820px]:p-7"
    >
      {summary ? (
        <SummaryContent summary={summary} />
      ) : (
        <p role={failed ? "alert" : "status"} className="m-0 text-label font-normal text-ink-inverse-muted">
          {failed ? "No pudimos cargar el resumen del mes." : "Cargando el resumen…"}
        </p>
      )}
    </section>
  );
}

function SummaryContent({ summary }: { summary: MonthlySummary }) {
  const { count, byCategory } = summary;
  return (
    <>
      <h2 className="m-0 text-eyebrow uppercase text-mint">{monthLabel(summary.month)}</h2>
      {/* 36px on phones, 44px on desktop, from the design; no tokens. */}
      <p className="m-0 font-display text-[2.25rem] leading-none font-extrabold tracking-[-0.02em] tabular-nums min-[820px]:text-[2.75rem]">
        {formatARS(summary.total, { decimals: false })}
      </p>
      <p className="m-0 text-label font-normal text-ink-inverse-muted">
        {count === 1 ? "1 gasto" : `${count} gastos`} · {formatARS(summary.dailyAverage, { decimals: false })} por día
      </p>
      {byCategory.length > 0 && (
        <div data-theme="dark" className="flex flex-col gap-4.5">
          <div aria-hidden="true" className="flex h-2 gap-0.5 overflow-hidden rounded-pill min-[820px]:h-3">
            {byCategory.map((category) => (
              <div
                key={category.categoryId}
                className={fills[categoryKey(category.name)]}
                style={{ width: `${category.share}%` }}
              />
            ))}
          </div>
          <ul className="m-0 hidden list-none flex-col gap-2 p-0 min-[820px]:flex">
            {byCategory.map((category) => (
              <li key={category.categoryId} className="flex items-center gap-2.5 text-label font-normal">
                <span
                  aria-hidden="true"
                  className={cn("size-2.5 shrink-0 rounded-pill", fills[categoryKey(category.name)])}
                />
                <span className="flex-1 text-ink-muted">{category.name}</span>
                <span className="font-semibold tabular-nums text-ink">{formatAmount(category.total)}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  );
}
