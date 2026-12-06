import { CheckIcon } from "./Icons";

/** Onboarding progress from the design: account created, link Telegram (current), first expense. */
export function LinkSteps() {
  return (
    <ol aria-label="Primeros pasos" className="m-0 flex list-none flex-wrap gap-3 p-0">
      <li className="flex items-center gap-2.5 rounded-pill border border-border bg-surface-000 py-1.5 pr-4 pl-1.5 text-label font-normal text-ink-muted">
        <span className="flex size-7 items-center justify-center rounded-pill bg-brand-tint text-brand">
          <CheckIcon className="size-4" />
        </span>
        Cuenta creada
      </li>
      <li
        aria-current="step"
        className="flex items-center gap-2.5 rounded-pill bg-surface-inverse py-1.5 pr-4 pl-1.5 text-label text-ink-inverse"
      >
        <span className="flex size-7 items-center justify-center rounded-pill bg-mint text-caption font-extrabold text-ink">
          2
        </span>
        Vincular Telegram
      </li>
      <li className="flex items-center gap-2.5 rounded-pill border border-border bg-surface-000 py-1.5 pr-4 pl-1.5 text-label font-normal text-ink-muted">
        <span className="flex size-7 items-center justify-center rounded-pill bg-cat-other-bg text-caption font-bold text-ink-muted">
          3
        </span>
        Primer gasto
      </li>
    </ol>
  );
}
