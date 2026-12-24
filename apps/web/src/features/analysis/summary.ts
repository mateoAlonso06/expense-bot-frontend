import { dayOfMonth, daysInMonth } from "./dates";
import type { CategoryTotals } from "./types";

/** What the summary cards derive from the month's totals. */
export function summarize(totals: CategoryTotals, month: string) {
  const daysElapsed = dayOfMonth(totals.to);
  const days = daysInMonth(month);
  const dailyAverage = totals.total / daysElapsed;

  return {
    daysElapsed,
    days,
    dailyAverage,
    /** The month's close if spending keeps the pace of the days so far. */
    projection: dailyAverage * days,
  };
}

export const countLabel = (count: number) => (count === 1 ? "1 gasto" : `${count} gastos`);
