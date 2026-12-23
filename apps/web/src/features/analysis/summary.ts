import { dayOfMonth, daysInMonth } from "./dates";
import type { CategoryTotals } from "./types";

const HOUSING = "Vivienda";

/** What the summary cards derive from the month's totals. */
export function summarize(totals: CategoryTotals, month: string) {
  const housing = totals.byCategory.find((category) => category.name === HOUSING);
  const housingTotal = housing?.total ?? 0;
  const daysElapsed = dayOfMonth(totals.to);
  const days = daysInMonth(month);
  const dailyAverage = (totals.total - housingTotal) / daysElapsed;

  return {
    housingId: housing?.categoryId,
    daysElapsed,
    days,
    dailyAverage,
    /** Rent is paid once, so only the rest is projected over the month. */
    projection: housingTotal + dailyAverage * days,
  };
}

export const countLabel = (count: number) => (count === 1 ? "1 gasto" : `${count} gastos`);
