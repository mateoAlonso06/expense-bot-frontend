import { cn } from "@expense-bot/ui";
import { addMonths, monthTitle } from "../dates";

interface MonthSelectorProps {
  month: string;
  /** There is nothing after the current month. */
  isCurrent: boolean;
  onChange: (month: string) => void;
}

/** Screen title and month switcher. Phones show only the switcher. */
export function MonthSelector({ month, isCurrent, onChange }: MonthSelectorProps) {
  return (
    <div className="flex flex-wrap items-end justify-between min-[820px]:gap-4">
      <div className="flex flex-col gap-1.5">
        <p className="m-0 hidden text-eyebrow uppercase text-brand min-[820px]:block">Análisis</p>
        <h1 className="sr-only font-display text-display-m min-[820px]:not-sr-only">En qué se va tu plata</h1>
      </div>
      <div
        role="group"
        aria-label="Mes"
        className="flex w-full items-center justify-between gap-1 rounded-pill border border-border bg-surface-000 p-0.5 min-[820px]:w-auto min-[820px]:p-1"
      >
        <Arrow label="Mes anterior" path="m15 6-6 6 6 6" onClick={() => onChange(addMonths(month, -1))} />
        <span aria-live="polite" className="min-w-35 text-center text-label">
          {monthTitle(month)}
        </span>
        <Arrow
          label="Mes siguiente"
          path="m9 6 6 6-6 6"
          disabled={isCurrent}
          onClick={() => onChange(addMonths(month, 1))}
        />
      </div>
    </div>
  );
}

interface ArrowProps {
  label: string;
  path: string;
  disabled?: boolean;
  onClick: () => void;
}

function Arrow({ label, path, disabled, onClick }: ArrowProps) {
  return (
    <button
      type="button"
      aria-label={label}
      disabled={disabled}
      onClick={onClick}
      className={cn(
        "flex size-11 items-center justify-center rounded-pill border-0 bg-transparent min-[820px]:size-10",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand",
        disabled ? "text-border-strong" : "cursor-pointer text-ink",
      )}
    >
      <svg
        className="size-4.5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path d={path} />
      </svg>
    </button>
  );
}
