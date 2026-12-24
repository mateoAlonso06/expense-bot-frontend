import { cn, formatARS } from "@expense-bot/ui";
import type { CSSProperties } from "react";
import { monthShortTitle, monthTitle } from "../dates";
import type { TotalsOverTime } from "../types";
import { RequestState } from "./RequestState";

interface SixMonthChartProps {
  month: string;
  /** Expected close of `month`; null once the month is over. */
  projection: number | null;
  totals: { data?: TotalsOverTime; failed: boolean; retry: () => void };
}

const whole = (amount: number) => formatARS(amount, { decimals: false });
const percent = (part: number, total: number) => `${total > 0 ? (part / total) * 100 : 0}%`;

/** Columns on desktop, horizontal bars on phones. */
export function SixMonthChart({ month, projection, totals }: SixMonthChartProps) {
  const name = monthTitle(month).split(" ")[0];
  return (
    <section className="flex flex-col gap-3 rounded-lg border border-border bg-surface-000 p-4.5 min-[820px]:gap-4.5 min-[820px]:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="m-0 font-display text-body font-bold tracking-[-0.02em] min-[820px]:text-body-l">
          Últimos 6 meses
        </h2>
        {projection !== null && (
          <span className="hidden text-caption font-normal text-ink-subtle min-[820px]:inline">
            {name} muestra lo gastado hasta hoy y la proyección.
          </span>
        )}
      </div>
      {totals.data ? (
        <Months month={month} projection={projection} points={totals.data.points} />
      ) : (
        <RequestState failed={totals.failed} onRetry={totals.retry} />
      )}
      {projection !== null && (
        <p className="m-0 text-caption font-normal text-ink-subtle min-[820px]:hidden">
          {name}: lo gastado hasta hoy, con la proyección punteada.
        </p>
      )}
    </section>
  );
}

interface MonthsProps {
  month: string;
  projection: number | null;
  points: TotalsOverTime["points"];
}

function Months({ month, projection, points }: MonthsProps) {
  const months = points.map((point) => {
    const key = point.start.slice(0, 7);
    const projected = key === month ? projection : null;
    return { key, spent: point.total, projected, outer: Math.max(point.total, projected ?? 0) };
  });
  const top = Math.max(0, ...months.map(({ outer }) => outer));

  return (
    <ul className="m-0 flex list-none flex-col gap-2.5 p-0 min-[820px]:h-55 min-[820px]:flex-row min-[820px]:gap-5">
      {months.map(({ key, spent, projected, outer }) => {
        const current = projected !== null;
        // Sizes are widths on phones and heights on desktop.
        const sizes = { "--size": percent(outer, top), "--fill": percent(spent, outer) } as CSSProperties;
        return (
          <li
            key={key}
            style={sizes}
            className="flex min-w-0 items-center gap-2.5 min-[820px]:flex-1 min-[820px]:flex-col min-[820px]:items-stretch min-[820px]:gap-2"
          >
            <span
              className={cn(
                "w-8 shrink-0 text-label min-[820px]:order-3 min-[820px]:w-auto min-[820px]:text-center",
                current ? "font-bold text-ink" : "font-medium text-ink-subtle",
              )}
            >
              {monthShortTitle(key)}
            </span>
            <div
              aria-hidden="true"
              className="flex h-3.5 flex-1 items-center min-[820px]:order-2 min-[820px]:h-auto min-[820px]:min-h-0 min-[820px]:flex-col min-[820px]:items-stretch min-[820px]:justify-end"
            >
              <div
                className={cn(
                  "flex h-3.5 w-(--size) items-end overflow-hidden rounded-pill min-[820px]:h-(--size) min-[820px]:w-auto min-[820px]:rounded-sm",
                  current && "border border-dashed border-brand",
                )}
              >
                <div
                  className={cn(
                    "h-full w-(--fill) rounded-pill min-[820px]:h-(--fill) min-[820px]:w-full min-[820px]:rounded-sm",
                    current ? "bg-brand" : "bg-border-strong",
                  )}
                />
              </div>
            </div>
            <span
              className={cn(
                "w-23 shrink-0 text-right text-label tabular-nums min-[820px]:order-1 min-[820px]:w-auto min-[820px]:text-center",
                current ? "font-bold text-ink" : "font-medium text-ink",
              )}
            >
              {whole(spent)}
              {current && <span className="hidden min-[820px]:inline"> de {whole(projected)}</span>}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
