import Link from "next/link";
import { cn } from "@expense-bot/ui";
import { Container, sectionTitleClasses } from "./layout";

// Pills on the brand band: the shared Button variants assume a light ground.
const onBrandPill =
  "inline-flex min-h-13 items-center rounded-pill px-7 text-body font-semibold no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-brand";

/** Closing call to action on a brand band with two decorative rings. */
export function CtaSection() {
  return (
    <section id="empezar" className="pb-24">
      <Container>
        <div className="relative flex flex-col items-center gap-5 overflow-hidden rounded-2xl bg-brand px-12 py-18 text-center text-on-brand max-[820px]:px-6">
          <div
            aria-hidden="true"
            className="absolute -top-50 -left-30 size-105 rounded-pill border-60 border-on-brand/8"
          />
          <div
            aria-hidden="true"
            className="absolute -right-15 -bottom-40 size-75 rounded-pill border-44 border-on-brand/8"
          />
          <h2 className={cn(sectionTitleClasses, "relative m-0 max-w-180")}>
            Tu próximo gasto ya puede quedar anotado.
          </h2>
          <p className="relative m-0 max-w-130 text-body-l text-on-brand/90">
            Creá tu cuenta, vinculá Telegram y mandá tu primer mensaje. Menos de un minuto.
          </p>
          <div className="relative mt-3 flex flex-wrap justify-center gap-3">
            {/* Protected route: without a session it starts the login. */}
            <Link href="/dashboard" className={cn(onBrandPill, "bg-surface-000 text-ink hover:bg-surface-200")}>
              Crear cuenta
            </Link>
            {/* 1.5px border from the design; no token. */}
            <a href="#top" className={cn(onBrandPill, "border-[1.5px] border-on-brand/60 text-on-brand hover:bg-on-brand/10")}>
              Abrir en Telegram
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
