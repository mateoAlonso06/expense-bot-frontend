import type { Metadata } from "next";
import { LandingView } from "@/features/landing/LandingView";

export const metadata: Metadata = {
  title: "resiAI · Anotá tus gastos por chat",
  description:
    "Mandá un mensaje, una foto del ticket o un audio. resiAI entiende el monto, lo categoriza y lo guarda.",
};

// Statically rendered; only the hero chat demo hydrates on the client.
export default function LandingPage() {
  return <LandingView />;
}
