"use client";

import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { Button, buttonClasses, cn } from "@expense-bot/ui";
import { ensureSession, signOut } from "./session";

type Status = "checking" | "ready" | "failed";

/**
 * Shows its children only with a session. This is UX, not security: the code and static
 * markup of these pages are public, and the API is what protects the data.
 */
export function RequireSession({ children }: { children: ReactNode }) {
  const [status, setStatus] = useState<Status>("checking");
  const [signOutFailed, setSignOutFailed] = useState(false);

  useEffect(() => {
    let active = true;
    ensureSession().then(
      (hasSession) => active && hasSession && setStatus("ready"),
      () => active && setStatus("failed"),
    );
    return () => {
      active = false;
    };
  }, []);

  if (status === "checking") {
    return (
      <main role="status" className="flex flex-1 items-center justify-center p-8 text-body text-ink-muted">
        Verificando tu sesión…
      </main>
    );
  }

  if (status === "failed") {
    return (
      <main className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
        <h1 className="m-0 font-display text-title">No pudimos iniciar tu sesión</h1>
        <p className="m-0 text-body text-ink-muted">Revisá tu conexión y probá de nuevo.</p>
        <div className="flex flex-wrap justify-center gap-3">
          <Button onClick={() => window.location.reload()}>Reintentar</Button>
          <Link href="/" className={cn(buttonClasses({ variant: "secondary" }), "no-underline")}>
            Volver al inicio
          </Link>
        </div>
      </main>
    );
  }

  return (
    <>
      <header className="flex items-center justify-end gap-4 px-8 pt-4">
        {signOutFailed && (
          <p role="alert" className="m-0 text-label text-ink-muted">
            No pudimos cerrar tu sesión. Probá de nuevo.
          </p>
        )}
        <Button variant="secondary" onClick={() => signOut().catch(() => setSignOutFailed(true))}>
          Cerrar sesión
        </Button>
      </header>
      {children}
    </>
  );
}
