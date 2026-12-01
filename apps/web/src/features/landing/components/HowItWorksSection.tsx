import { cn } from "@expense-bot/ui";
import { Container, Eyebrow, sectionTitleClasses } from "./layout";

const STEPS = [
  {
    title: "Creá tu cuenta",
    body: "Entrá al panel web con tu email o con Google. Te damos un código de un solo uso para vincular el chat.",
  },
  {
    title: "Vinculá Telegram",
    body: "Mandale el código al bot y listo: tu chat queda conectado a tu cuenta. WhatsApp llega pronto.",
  },
  {
    title: "Hablale como quieras",
    body: "resiAI extrae el monto, la descripción y la categoría. Si no está seguro de la categoría, no te pregunta: la deja en Otros.",
  },
];

/** Three steps; the last one (the AI's) sits on the dark contrast surface. */
export function HowItWorksSection() {
  return (
    <section id="como" className="border-y border-border bg-surface-000 py-24">
      <Container>
        <Eyebrow>Cómo funciona</Eyebrow>
        <h2 className={cn(sectionTitleClasses, "mt-3 mb-0 max-w-170")}>Tres pasos. El tercero lo hace la IA.</h2>
        <ol className="m-0 mt-14 flex list-none flex-wrap gap-5 p-0">
          {STEPS.map((step, i) => {
            const isLast = i === STEPS.length - 1;
            return (
              <li
                key={step.title}
                className={cn(
                  "flex flex-[1_1_300px] flex-col gap-3.5 rounded-lg p-8",
                  isLast ? "bg-surface-inverse text-ink-inverse" : "bg-surface-100",
                )}
              >
                <span
                  className={cn(
                    "font-display text-chat font-extrabold",
                    isLast ? "text-mint" : "text-brand",
                  )}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="m-0 font-display text-title">{step.title}</h3>
                <p className={cn("m-0 text-body", isLast ? "text-ink-inverse-muted" : "text-ink-muted")}>
                  {step.body}
                </p>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
