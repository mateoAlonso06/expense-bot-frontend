/** GET /api/expenses. Dates are "2026-11-15", without time. */
export interface ExpensePage {
  days: ExpenseDay[];
  /** Sent back as `before` to get the next page; null on the last one. */
  nextCursor: string | null;
}

export interface ExpenseDay {
  date: string;
  /** Everything spent that day, even if some of its expenses are in another page. */
  total: number;
  expenses: ExpenseItem[];
}

export interface ExpenseItem {
  id: string;
  description: string | null;
  categoryId: string;
  categoryName: string;
  amount: number;
  originalMessage: string;
  spentOn: string;
}

/** GET /api/expenses/summary */
export interface MonthlySummary {
  /** "2026-11" */
  month: string;
  currency: string;
  total: number;
  count: number;
  dailyAverage: number;
  /** Only the categories with spending, highest total first. */
  byCategory: CategoryTotal[];
}

export interface CategoryTotal {
  categoryId: string;
  name: string;
  total: number;
  count: number;
  /** Percentage of the month total. */
  share: number;
}
