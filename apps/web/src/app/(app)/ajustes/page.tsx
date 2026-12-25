import type { Metadata } from "next";
import { SettingsView } from "@/features/settings/SettingsView";

export const metadata: Metadata = { title: "Ajustes · resiAI" };

// RequireSession renders the page only in the browser, once there is a session, so Next
// cannot validate instant navigation here.
export const instant = false;

export default function SettingsPage() {
  return <SettingsView />;
}
