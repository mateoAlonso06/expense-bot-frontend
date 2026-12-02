import { cn } from "@expense-bot/ui";
import { FAQS } from "../data";
import { Container, sectionTitleClasses } from "./layout";

/**
 * FAQ accordion on native <details>. A shared `name` makes them exclusive (one open
 * at a time) with no JavaScript; the first one starts open, as in the design.
 */
export function FaqSection() {
  return (
    <section id="faq" className="pt-20 pb-28">
      <Container className="flex flex-wrap gap-14">
        <h2 className={cn(sectionTitleClasses, "m-0 flex-[1_1_300px]")}>Preguntas frecuentes</h2>
        <div className="flex min-w-0 flex-[2_1_520px] flex-col">
          {FAQS.map((faq, i) => (
            <details key={faq.question} name="faq" open={i === 0} className="group border-b border-border">
              {/* 18px question from the design; no token. */}
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-6 text-[1.125rem] font-semibold text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand [&::-webkit-details-marker]:hidden">
                {faq.question}
                <span aria-hidden="true" className="font-normal text-title text-brand">
                  <span className="group-open:hidden">+</span>
                  <span className="hidden group-open:inline">−</span>
                </span>
              </summary>
              <p className="m-0 max-w-160 pb-6 text-body text-ink-muted">{faq.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
