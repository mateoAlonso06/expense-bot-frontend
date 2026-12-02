import type { ComponentType, SVGProps } from "react";
import { cn } from "@expense-bot/ui";
import { CameraIcon, ChatIcon, MicIcon } from "./Icons";
import { Container, Eyebrow, sectionTitleClasses } from "./layout";

interface InputMode {
  title: string;
  body: string;
  example: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
  /** Icon tile: a *-bg fill with the matching *-fg stroke. */
  tile: string;
}

const MODES: InputMode[] = [
  {
    title: "Lenguaje natural",
    body: "“uber al centro 3200”, “pagué la luz 18 lucas”. Entiende cómo hablás de verdad.",
    example: "uber al centro 3200 → Transporte",
    Icon: ChatIcon,
    tile: "bg-brand-tint text-brand",
  },
  {
    title: "Foto del ticket",
    body: "Sacale una foto a la factura o al ticket. La IA lee el total y el comercio por vos.",
    example: "ticket.jpg → $ 23.890,00",
    Icon: CameraIcon,
    tile: "bg-cat-food-bg text-cat-food-fg",
  },
  {
    title: "Nota de voz",
    body: "¿Manejando o con las manos ocupadas? Grabá un audio y resiAI lo transcribe y lo registra.",
    example: "audio 0:06 → $ 18.000,00",
    Icon: MicIcon,
    tile: "bg-cat-transport-bg text-cat-transport-fg",
  },
];

export function InputModesSection() {
  return (
    <section id="formas" className="py-28">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-160">
            <Eyebrow>Texto, foto o audio</Eyebrow>
            <h2 className={cn(sectionTitleClasses, "mt-3 mb-0")}>Como te salga en el momento.</h2>
          </div>
          <p className="m-0 max-w-105 text-body-l text-ink-muted">
            Sin comandos raros ni campos obligatorios. Lo único que necesita es el monto.
          </p>
        </div>
        <div className="mt-14 grid grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {MODES.map(({ title, body, example, Icon, tile }) => (
            <article
              key={title}
              className="flex flex-col gap-4.5 rounded-xl border border-border bg-surface-000 p-8"
            >
              <span className={cn("flex size-14 items-center justify-center rounded-md", tile)}>
                <Icon className="size-6.5" />
              </span>
              <h3 className="m-0 font-display text-title">{title}</h3>
              <p className="m-0 text-body text-ink-muted">{body}</p>
              <p className="m-0 mt-auto rounded-sm bg-surface-100 px-3.5 py-3 font-mono text-label font-normal text-ink">
                {example}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
