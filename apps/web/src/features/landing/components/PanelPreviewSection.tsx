import { CATEGORY_LABELS, Chip, ExpenseRow, ProgressBar, cn, formatARS } from "@expense-bot/ui";
import { PANEL_SAMPLE } from "../data";
import { CheckIcon } from "./Icons";
import { Container, Eyebrow, sectionTitleClasses } from "./layout";

const FEATURES = [
  "Dashboard mensual por categoría",
  "Límites de gasto con avisos en el chat",
  "Editá monto, descripción o categoría",
];

/**
 * The page's one contrast band: pitch for the web panel next to a sample dashboard.
 * The 18px month and 13px card texts come from the design; no tokens.
 */
export function PanelPreviewSection() {
  const { month, spent, limit, categories, recent } = PANEL_SAMPLE;

  return (
    <section id="panel" className="bg-surface-inverse py-28 text-ink-inverse">
      <Container className="flex flex-wrap items-center gap-14">
        <div className="flex min-w-0 flex-[1_1_360px] flex-col gap-5">
          <Eyebrow onDark>Panel web</Eyebrow>
          <h2 className={cn(sectionTitleClasses, "m-0")}>Todo lo que anotaste, claro de un vistazo.</h2>
          <p className="m-0 text-body-l text-ink-inverse-muted">
            Historial completo, gastos por categoría y por mes. Corregí un monto o una categoría en dos clics.
          </p>
          <ul className="m-0 mt-2 flex list-none flex-col gap-3.5 p-0 text-body text-ink-inverse">
            {FEATURES.map((feature) => (
              <li key={feature} className="flex items-start gap-3">
                <CheckIcon className="size-5.5 shrink-0 text-mint" />
                {feature}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex min-w-0 flex-[1.4_1_520px] flex-col gap-5 rounded-xl bg-surface-100 p-7 text-ink shadow-device">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-display text-[1.125rem] font-bold">{month}</span>
            <Chip>Datos de ejemplo</Chip>
          </div>

          <div className="flex flex-wrap gap-4">
            <div className="flex flex-[1_1_200px] flex-col gap-1.5 rounded-lg bg-surface-000 p-5">
              <span id="panel-spent" className="text-[0.8125rem] text-ink-subtle">
                Gastado este mes
              </span>
              <span className="font-display text-display-m tabular-nums">
                {formatARS(spent, { decimals: false })}
              </span>
              <span className="text-[0.8125rem] text-ink-subtle">
                de un límite de {formatARS(limit, { decimals: false })}
              </span>
              <ProgressBar
                className="mt-1.5"
                value={spent}
                max={limit}
                track="card"
                aria-labelledby="panel-spent"
              />
            </div>

            <div className="flex flex-[1_1_200px] flex-col gap-3 rounded-lg bg-surface-000 p-5">
              <span className="text-[0.8125rem] text-ink-subtle">Por categoría</span>
              {categories.map(({ category, amount, share }) => (
                <div key={category} className="flex flex-col gap-1.25">
                  <div className="flex justify-between text-[0.8125rem]">
                    <span className="font-medium">{CATEGORY_LABELS[category]}</span>
                    <span className="tabular-nums text-ink-subtle">{formatARS(amount, { decimals: false })}</span>
                  </div>
                  <ProgressBar
                    value={share}
                    tone={category}
                    size="sm"
                    track="card"
                    aria-label={CATEGORY_LABELS[category]}
                    aria-valuetext={formatARS(amount, { decimals: false })}
                  />
                </div>
              ))}
            </div>
          </div>

          <ul className="m-0 list-none rounded-lg bg-surface-000 px-5 py-2">
            {recent.map((expense) => (
              <ExpenseRow key={expense.description} {...expense} />
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
