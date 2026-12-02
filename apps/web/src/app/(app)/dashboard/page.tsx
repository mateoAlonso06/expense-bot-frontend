import type { Metadata } from "next";
import { MovimientosView } from "@/features/dashboard/MovimientosView";

export const metadata: Metadata = { title: "Movimientos · resiAI" };

// RequireSession renders the page only in the browser, once there is a session, so Next
// cannot validate instant navigation here.
export const instant = false;

export default function DashboardPage() {
  return <MovimientosView />;
}
