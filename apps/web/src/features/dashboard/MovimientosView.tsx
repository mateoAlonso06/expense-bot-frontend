"use client";

import { Button } from "@expense-bot/ui";
import { useEffect, useRef, useState } from "react";
import { DaySection } from "./components/DaySection";
import { LimitsTeaser } from "./components/LimitsTeaser";
import { MonthSummary } from "./components/MonthSummary";
import { useExpenses, useMonthlySummary } from "./useExpenses";

/** Expenses by day next to the month summary, from design/screens/dashboard/Movimientos.dc.html. */
export function MovimientosView() {
  const { days, status, retry, hasMore, more, loadMore, canShowLess, showLess } = useExpenses();
  const { summary, failed: summaryFailed } = useMonthlySummary();
  const loadMoreButton = useRef<HTMLButtonElement>(null);
  const [collapsed, setCollapsed] = useState(0);

  // After "Mostrar menos" the list gets shorter under the reader. Take them to where it now
  // ends: "Ver más" sits right after page 1, and keeps keyboard focus from being lost.
  useEffect(() => {
    const button = loadMoreButton.current;
    if (!collapsed || !button) return;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    button.focus({ preventScroll: true });
    button.scrollIntoView({ block: "center", behavior: still ? "auto" : "smooth" });
  }, [collapsed]);

  function handleShowLess() {
    showLess();
    setCollapsed((n) => n + 1);
  }

  return (
    <div className="mx-auto flex w-full max-w-300 flex-col gap-4 p-4 min-[820px]:flex-row min-[820px]:items-start min-[820px]:gap-7 min-[820px]:px-6 min-[820px]:pt-8 min-[820px]:pb-14">
      <h1 className="sr-only">Movimientos</h1>
      {/* First on phones, as in the mobile design. */}
      <aside className="flex min-w-0 flex-col gap-5 min-[820px]:order-last min-[820px]:w-80 min-[820px]:shrink-0">
        <MonthSummary summary={summary} failed={summaryFailed} />
        <LimitsTeaser />
      </aside>

      <main className="flex min-w-0 flex-1 flex-col gap-4 min-[820px]:gap-6" aria-busy={status === "loading"}>
        {status === "loading" && (
          <p role="status" className="m-0 py-8 text-center text-body text-ink-muted">
            Cargando tus gastos…
          </p>
        )}

        {status === "failed" && (
          <div role="alert" className="flex flex-col items-center gap-4 py-8 text-center">
            <p className="m-0 text-body text-ink-muted">No pudimos cargar tus gastos.</p>
            <Button onClick={retry}>Reintentar</Button>
          </div>
        )}

        {status === "ready" && days.length === 0 && (
          <div className="flex flex-col gap-2 rounded-lg border border-border bg-surface-000 p-8 text-center">
            <h2 className="m-0 font-display text-title">Todavía no anotaste gastos</h2>
            <p className="m-0 text-body text-ink-muted">
              Mandale un mensaje a resiAI por Telegram y lo vas a ver acá.
            </p>
          </div>
        )}

        {days.map((day) => (
          <DaySection key={day.date} day={day} />
        ))}

        {status === "ready" && hasMore && (
          <div className="flex flex-col items-center gap-3">
            {more === "failed" && (
              <p role="alert" className="m-0 text-label font-normal text-ink-muted">
                No pudimos cargar más gastos. Probá de nuevo.
              </p>
            )}
            <Button
              ref={loadMoreButton}
              variant="secondary"
              onClick={loadMore}
              disabled={more === "loading"}
            >
              {more === "loading" ? "Cargando…" : "Ver más"}
            </Button>
          </div>
        )}

        {status === "ready" && canShowLess && (
          <div className="flex justify-center">
            <Button variant="secondary" onClick={handleShowLess} disabled={more === "loading"}>
              Mostrar menos
            </Button>
          </div>
        )}
      </main>
    </div>
  );
}
