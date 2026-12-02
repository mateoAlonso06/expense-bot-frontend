import { CategoryIcon, Chip } from "@expense-bot/ui";
import { categoryKey, dayLabel, formatAmount } from "../format";
import type { ExpenseDay, ExpenseItem } from "../types";

/** One day: its label, its total and its expenses. 16-20px display sizes come from the design; no tokens. */
export function DaySection({ day }: { day: ExpenseDay }) {
  return (
    <section className="flex flex-col gap-2 min-[820px]:gap-2.5">
      <div className="flex items-baseline justify-between gap-4 px-1 min-[820px]:px-2">
        <h2 className="m-0 font-display text-body font-bold tracking-[-0.02em] min-[820px]:text-[1.125rem]">
          {dayLabel(day.date)}
        </h2>
        <span className="text-label tabular-nums text-ink-muted">{formatAmount(day.total)}</span>
      </div>
      <ul className="m-0 list-none overflow-hidden rounded-lg border border-border bg-surface-000 p-0">
        {day.expenses.map((expense) => (
          <ExpenseEntry key={expense.id} expense={expense} />
        ))}
      </ul>
    </section>
  );
}

function ExpenseEntry({ expense }: { expense: ExpenseItem }) {
  const category = categoryKey(expense.categoryName);
  return (
    <li className="flex items-center gap-3 border-t border-border px-3.5 py-3 first:border-t-0 min-[820px]:gap-3.5 min-[820px]:px-4.5 min-[820px]:py-3.5">
      <CategoryIcon category={category} size="responsive" />
      <div className="flex min-w-0 flex-1 flex-col gap-1">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
          <span className="max-w-full truncate text-chat font-semibold">
            {expense.description ?? "Sin descripción"}
          </span>
          <Chip variant={category}>{expense.categoryName}</Chip>
        </div>
        <div className="flex min-w-0 items-center gap-1.5 text-caption font-normal text-ink-subtle">
          <svg
            className="size-3.5 shrink-0"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M21 12a8 8 0 0 1-11.6 7.1L4 20l1-4.6A8 8 0 1 1 21 12z" />
          </svg>
          <span className="truncate">“{expense.originalMessage}”</span>
        </div>
      </div>
      <span className="shrink-0 font-display text-[1.0625rem] font-extrabold tracking-[-0.02em] tabular-nums min-[820px]:text-[1.25rem]">
        {formatAmount(expense.amount)}
      </span>
    </li>
  );
}
