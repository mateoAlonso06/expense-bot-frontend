import type { ReactNode } from "react";
import { RequireSession } from "@/lib/auth/RequireSession";

// Authenticated area (dashboard, Telegram linking).
export default function AppLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-1 flex-col">
      <RequireSession>{children}</RequireSession>
    </div>
  );
}
