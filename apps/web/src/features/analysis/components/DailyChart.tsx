import { cn, formatARS } from "@expense-bot/ui";
import { formatAmount } from "@/features/dashboard/format";
import { dayOfMonth, daysInMonth, monthAbbreviation, monthName } from "../dates";
import type { TotalsOverTime } from "../types";
import { RequestState } from "./RequestState";

interface DailyChartProps {
  month: string;
  isCurrent: boolean;
  daily: { data?: TotalsOverTime; failed: boolean; retry: () => void };
  withHousing: boolean;
  onToggleHousing: () => void;
}

export function DailyChart({ month, isCurrent, daily, withHousing, onToggleHousing }: DailyChartProps) {
  return (
    <section className="flex flex-col gap-3 rounded-lg border border-border bg-surface-000 p-4.5 min-[820px]:gap-4.5 min-[820px]:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2 min-[820px]:gap-3">
        <h2 className="m-0 font-display text-body font-bold tracking-[-0.02em] min-[820px]:text-body-l">
          Gasto por día
        </h2>
        <label className="flex min-h-11 cursor-pointer items-center gap-2 text-label font-normal text-ink-muted min-[820px]:gap-2.5">
          <input type="checkbox" checked={withHousing} onChange={onToggleHousing} className="m-0 size-5 accent-brand" />
          <span className="min-[820px]:hidden">Con Vivienda</span>
          <span className="hidden min-[820px]:inline">Incluir Vivienda</span>
        </label>
      </div>
      {daily.data ? (
        <Bars month={month} isCurrent={isCurrent} totals={daily.data} withHousing={withHousing} />
      ) : (
        <RequestState failed={daily.failed} onRetry={daily.retry} />
      )}
    </section>
  );
}

interface BarsProps {
  month: string;
  isCurrent: boolean;
  totals: TotalsOverTime;
  withHousing: boolean;
}

function Bars({ month, isCurrent, totals, withHousing }: BarsProps) {
  const lastReal = dayOfMonth(totals.to);
  const today = isCurrent ? lastReal : null;
  const amounts = new Map(totals.points.map((point) => [dayOfMonth(point.start), point.total]));
  const days = Array.from({ length: daysInMonth(month) }, (_, index) => {
    const day = index + 1;
    return { day, amount: day <= lastReal ? (amounts.get(day) ?? 0) : null };
  });
  const max = Math.max(0, ...days.map(({ amount }) => amount ?? 0));
  const maxDay = days.find(({ amount }) => amount === max)?.day;
  const short = monthAbbreviation(month);

  const chartLabel =
    `Gasto diario de ${monthName(month)}, ${withHousing ? "con" : "sin"} Vivienda.` +
    (max > 0 ? ` Máximo ${formatAmount(max)} el ${maxDay}.` : " Sin gastos.");

  return (
    <>
      {max > 0 && (
        <p className="m-0 text-caption font-normal text-ink-subtle">
          Máximo: <span className="font-semibold tabular-nums text-ink">{formatAmount(max)}</span> el {maxDay}{" "}
          <span className="min-[820px]:hidden">{short}</span>
          <span className="hidden min-[820px]:inline">de {monthName(month)}</span>
        </p>
      )}
      <div
        role="img"
        aria-label={chartLabel}
        className="flex h-35 items-end gap-0.5 border-b border-border min-[820px]:h-50 min-[820px]:gap-1 min-[820px]:pb-1"
      >
        {days.map(({ day, amount }) => (
          <div
            key={day}
            title={amount === null ? `${day} ${short}` : `${day} ${short}: ${formatARS(amount)}`}
            // Bar corners from the design; no tokens.
            className={cn(
              "min-w-0 flex-1 rounded-t-[3px] rounded-b-[1px] min-[820px]:rounded-t-[6px] min-[820px]:rounded-b-[2px]",
              amount === null && "h-6 border border-dashed border-border-strong min-[820px]:h-10",
              amount !== null && "min-h-1",
              amount !== null && (day === today ? "bg-surface-inverse" : "bg-brand"),
            )}
            style={amount === null ? undefined : { height: `${max > 0 ? (amount / max) * 90 : 0}%` }}
          />
        ))}
      </div>
      <div aria-hidden="true" className="-mt-1 flex gap-0.5 min-[820px]:-mt-2.5 min-[820px]:gap-1">
        {days.map(({ day }) => (
          <AxisLabel key={day} day={day} today={today} />
        ))}
      </div>
      {isCurrent && (
        <div className="hidden flex-wrap gap-x-5 gap-y-2 text-caption font-normal text-ink-subtle min-[820px]:flex">
          <Legend swatch="bg-surface-inverse">Hoy</Legend>
          <Legend swatch="bg-brand">Días anteriores</Legend>
          <Legend swatch="border border-dashed border-border-strong">Lo que falta del mes</Legend>
        </div>
      )}
    </>
  );
}

/** Phones have room for fewer day numbers; one next to today's would overlap it. */
function AxisLabel({ day, today }: { day: number; today: number | null }) {
  const isToday = day === today;
  const nextToToday = today !== null && Math.abs(day - today) === 1;
  const onPhones = [1, 10, 20, 30].includes(day);
  const shown = isToday || (!nextToToday && (onPhones || [5, 15, 25].includes(day)));
  return (
    // 10px on phones, 11px on desktop, from the design; no tokens.
    <div
      className={cn(
        "flex min-w-0 flex-1 justify-center text-[0.625rem] whitespace-nowrap tabular-nums min-[820px]:text-[0.6875rem]",
        isToday ? "font-bold text-ink" : "font-medium text-ink-subtle",
        !isToday && !onPhones && "invisible min-[820px]:visible",
      )}
    >
      {shown ? day : ""}
    </div>
  );
}

function Legend({ swatch, children }: { swatch: string; children: string }) {
  return (
    <span className="flex items-center gap-2">
      {/* 3px corner from the design; no token. */}
      <span aria-hidden="true" className={cn("size-2.5 rounded-[3px]", swatch)} />
      {children}
    </span>
  );
}
