import { Chip } from "@expense-bot/ui";

/** Announces spending limits. Desktop only, as in the design; 18px title has no token. */
export function LimitsTeaser() {
  return (
    <section className="hidden flex-col gap-3.5 rounded-lg border border-border bg-surface-000 p-6 min-[820px]:flex">
      <div className="flex items-center justify-between gap-2">
        <h2 className="m-0 font-display text-[1.125rem] font-bold tracking-[-0.02em]">Límites</h2>
        <Chip>Próximamente</Chip>
      </div>
      <p className="m-0 text-label font-normal text-ink-muted">
        Vas a poder ponerle un tope mensual a cada categoría y ver cuánto te queda.
      </p>
    </section>
  );
}
