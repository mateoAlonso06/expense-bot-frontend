import type { Metadata } from "next";
import { AnalysisView } from "@/features/analysis/AnalysisView";

export const metadata: Metadata = { title: "Análisis · resiAI" };

// RequireSession renders the page only in the browser, once there is a session, so Next
// cannot validate instant navigation here.
export const instant = false;

export default function AnalysisPage() {
  return <AnalysisView />;
}
