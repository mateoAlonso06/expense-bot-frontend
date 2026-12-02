import { Wordmark } from "@expense-bot/ui";
import { Container } from "./layout";

export function SiteFooter() {
  return (
    <footer className="border-t border-border py-8">
      <Container className="flex flex-wrap items-center justify-between gap-4 text-label font-normal text-ink-subtle">
        {/* 18px from the design; no token. */}
        <Wordmark className="text-[1.125rem]" />
        <span>Gastos por chat, con inteligencia artificial.</span>
        <nav aria-label="Pie de página" className="flex gap-5">
          <a href="#faq" className="text-ink-subtle hover:text-ink">
            Preguntas
          </a>
          <a href="#panel" className="text-ink-subtle hover:text-ink">
            Panel
          </a>
        </nav>
      </Container>
    </footer>
  );
}
