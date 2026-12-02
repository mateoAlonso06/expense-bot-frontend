import Link from "next/link";
import { Wordmark, buttonClasses, cn } from "@expense-bot/ui";
import { ChatDemo } from "./ChatDemo";
import { HeroBackdrop } from "./HeroBackdrop";
import { CheckIcon, SendIcon } from "./Icons";
import { Container } from "./layout";

const NAV_LINKS = [
  { href: "#como", label: "Cómo funciona" },
  { href: "#formas", label: "Texto, foto y audio" },
  { href: "#panel", label: "Panel web" },
  { href: "#faq", label: "Preguntas" },
];

const HIGHLIGHTS = ["Sin formularios", "Categorías automáticas", "En pesos (ARS)"];

// Soft radial glows from the brand book: sky top right, brand-tint bottom left, lilac center.
const heroGlows = {
  backgroundImage: [
    "radial-gradient(900px 520px at 85% 10%, var(--color-sky), transparent 70%)",
    "radial-gradient(700px 480px at 10% 90%, var(--color-brand-tint), transparent 70%)",
    "radial-gradient(600px 400px at 55% 45%, var(--color-lilac), transparent 70%)",
  ].join(", "),
};

/** Header, hero copy and the animated chat demo, over the banknote motif. */
export function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden bg-surface-100 pb-26" style={heroGlows}>
      <HeroBackdrop />

      <header className="relative z-2">
        <Container>
          <nav aria-label="Principal" className="flex h-19 items-center justify-between gap-4">
            <a href="#top" className="no-underline">
              {/* 22px from the design; no token. */}
              <Wordmark className="text-[1.375rem]" />
            </a>
            <div className="hidden gap-7 min-[820px]:flex">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="text-chat font-medium text-ink-muted no-underline hover:text-ink"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <Link href="/dashboard" className={cn(buttonClasses({ variant: "dark" }), "no-underline")}>
              Empezar gratis
            </Link>
          </nav>
        </Container>
      </header>

      <Container className="relative z-1 flex flex-wrap items-center gap-14 pt-10">
        <div className="min-w-0 flex-[1_1_480px]">
          <p className="m-0 inline-flex items-center gap-2 rounded-pill border border-border bg-surface-000/85 py-1.5 pr-3.5 pl-1.5 text-label font-medium text-ink-muted">
            <span className="rounded-pill bg-brand px-2.5 py-0.75 text-caption text-on-brand">Nuevo</span>
            Ya disponible en Telegram · WhatsApp muy pronto
          </p>
          {/* 44px on small screens (brand book); no token. */}
          <h1 className="mt-6 mb-0 font-display text-display-xl max-[820px]:text-[2.75rem]">
            Anotá tus gastos
            <br />
            como le escribís
            <br />a un <span className="text-brand">amigo</span>.
          </h1>
          <p className="mt-6 mb-0 max-w-130 text-body-l text-ink-muted">
            Mandá un mensaje, una foto del ticket o un audio. resiAI entiende el monto, lo categoriza y lo
            guarda. Vos seguís con tu día.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <a href="#empezar" className={cn(buttonClasses({ size: "lg" }), "no-underline")}>
              <SendIcon className="size-5" />
              Abrir en Telegram
            </a>
            <a href="#como" className={cn(buttonClasses({ variant: "secondary", size: "lg" }), "no-underline")}>
              Ver cómo funciona
            </a>
          </div>
          <ul className="mt-10 mb-0 flex list-none flex-wrap gap-6 p-0 text-label font-normal text-ink-muted">
            {HIGHLIGHTS.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <CheckIcon className="size-4.5 text-brand" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <ChatDemo />
      </Container>
    </section>
  );
}
