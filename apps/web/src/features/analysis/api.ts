import { apiGet } from "@/lib/api/client";
import type { CategoryTotals, Granularity, TotalsOverTime } from "./types";

export function fetchCategoryTotals(from: string, to: string, signal?: AbortSignal) {
  const query = new URLSearchParams({ from, to });
  return apiGet<CategoryTotals>(`/api/expenses/totals/by-category?${query}`, signal);
}

export function fetchTotalsOverTime(
  from: string,
  to: string,
  granularity: Granularity,
  excludeCategoryId?: string,
  signal?: AbortSignal,
) {
  const query = new URLSearchParams({ from, to, granularity });
  if (excludeCategoryId) query.set("excludeCategoryId", excludeCategoryId);
  return apiGet<TotalsOverTime>(`/api/expenses/totals/over-time?${query}`, signal);
}
