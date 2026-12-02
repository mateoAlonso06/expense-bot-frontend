import { Chip, cn } from "@expense-bot/ui";
import { Container } from "./layout";

const CHANNELS = [
  {
    name: "Telegram",
    available: true,
    body: "Vinculá tu chat con un código y empezá a registrar al instante.",
  },
  {
    name: "WhatsApp",
    available: false,
    body: "La misma experiencia en la app que ya usás todo el día. Tus gastos, en una sola cuenta.",
  },
];

/** Available vs. upcoming chat channels. Upcoming ones get a dashed border. */
export function ChannelsSection() {
  return (
    <section className="pt-28 pb-10">
      <Container className="flex flex-wrap gap-5">
        {CHANNELS.map((channel) => (
          <div
            key={channel.name}
            className={cn(
              "flex flex-[1_1_340px] flex-col gap-3.5 rounded-xl border bg-surface-000 p-9",
              channel.available ? "border-border" : "border-dashed border-border-strong",
            )}
          >
            <Chip variant={channel.available ? "status" : "neutral"} className="self-start">
              {channel.available ? "Disponible" : "Próximamente"}
            </Chip>
            <h3 className="m-0 font-display text-display-m">{channel.name}</h3>
            <p className="m-0 text-body text-ink-muted">{channel.body}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
