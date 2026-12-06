import type { Metadata } from "next";
import { TelegramLinkView } from "@/features/telegram-link/TelegramLinkView";

export const metadata: Metadata = { title: "Vincular Telegram · resiAI" };

// RequireSession renders the page only in the browser, once there is a session, so Next
// cannot validate instant navigation here.
export const instant = false;

export default function TelegramLinkPage() {
  return <TelegramLinkView />;
}
