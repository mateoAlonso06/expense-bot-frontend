import type { CategoryTotal } from "@/features/dashboard/types";

/** GET /api/expenses/totals/by-category. `to` is never after today in Buenos Aires. */
export interface CategoryTotals {
  from: string;
  to: string;
  currency: string;
  total: number;
  count: number;
  /** Only the categories with spending, highest total first. */
  byCategory: CategoryTotal[];
}

export type Granularity = "day" | "month";

/** GET /api/expenses/totals/over-time */
export interface TotalsOverTime {
  from: string;
  to: string;
  currency: string;
  granularity: Granularity;
  total: number;
  count: number;
  /** One per day or month, oldest first, zeros included. */
  points: TotalPoint[];
}

export interface TotalPoint {
  /** First day of the point: "2026-11-01". */
  start: string;
  total: number;
  count: number;
}
