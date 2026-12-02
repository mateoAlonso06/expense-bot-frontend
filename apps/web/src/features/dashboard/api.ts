import { apiGet } from "@/lib/api/client";
import type { ExpenseDay, ExpensePage, MonthlySummary } from "./types";

export function fetchExpenses(before: string | null, signal?: AbortSignal) {
  const query = before ? `?before=${encodeURIComponent(before)}` : "";
  return apiGet<ExpensePage>(`/api/expenses${query}`, signal);
}

export function fetchMonthlySummary(signal?: AbortSignal) {
  return apiGet<MonthlySummary>("/api/expenses/summary", signal);
}

/** Appends a page. A page may start in the middle of the last day already shown. */
export function appendDays(shown: ExpenseDay[], next: ExpenseDay[]): ExpenseDay[] {
  const last = shown.at(-1);
  const [first, ...rest] = next;
  if (!last || !first || last.date !== first.date) return [...shown, ...next];
  const joined = { ...first, expenses: [...last.expenses, ...first.expenses] };
  return [...shown.slice(0, -1), joined, ...rest];
}
