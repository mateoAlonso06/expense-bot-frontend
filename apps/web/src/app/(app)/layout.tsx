import type { ReactNode } from "react";
import { PanelShell } from "@/features/panel/PanelShell";
import { RequireSession } from "@/lib/auth/RequireSession";

// Authenticated area (dashboard, Telegram linking).
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <RequireSession>
        <PanelShell>{children}</PanelShell>
      </RequireSession>
    </div>
  );
}
