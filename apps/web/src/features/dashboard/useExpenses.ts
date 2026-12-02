import { useCallback, useEffect, useMemo, useState } from "react";
import { appendDays, fetchExpenses, fetchMonthlySummary } from "./api";
import type { ExpenseDay, ExpensePage, MonthlySummary } from "./types";

type Status = "loading" | "ready" | "failed";

/**
 * The expense history, a page at a time. Pages are kept apart, each with the cursor it
 * returned, so `showLess` can drop all but the first without asking the API again.
 * `retry` starts over after a failed first page.
 */
export function useExpenses() {
  const [pages, setPages] = useState<ExpensePage[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [more, setMore] = useState<"idle" | "loading" | "failed">("idle");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const abort = new AbortController();
    fetchExpenses(null, abort.signal).then(
      (page) => {
        if (abort.signal.aborted) return;
        setPages([page]);
        setStatus("ready");
      },
      () => !abort.signal.aborted && setStatus("failed"),
    );
    return () => abort.abort();
  }, [attempt]);

  const retry = useCallback(() => {
    setStatus("loading");
    setAttempt((n) => n + 1);
  }, []);

  const cursor = pages.at(-1)?.nextCursor ?? null;

  const loadMore = useCallback(async () => {
    if (!cursor) return;
    setMore("loading");
    try {
      const page = await fetchExpenses(cursor);
      // Ignore the page if the list changed meanwhile (a second click, or "Mostrar menos").
      setPages((loaded) => (loaded.at(-1)?.nextCursor === cursor ? [...loaded, page] : loaded));
      setMore("idle");
    } catch {
      setMore("failed");
    }
  }, [cursor]);

  /** Keeps only the first page, which still holds its own cursor for the next "Ver más". */
  const showLess = useCallback(() => {
    setPages((loaded) => loaded.slice(0, 1));
    setMore("idle");
  }, []);

  const days = useMemo(
    () => pages.reduce<ExpenseDay[]>((shown, page) => appendDays(shown, page.days), []),
    [pages],
  );

  return {
    days,
    status,
    retry,
    hasMore: cursor !== null,
    more,
    loadMore,
    canShowLess: pages.length > 1,
    showLess,
  };
}

/** The current month's totals. Independent from the list: one can fail without the other. */
export function useMonthlySummary() {
  const [summary, setSummary] = useState<MonthlySummary | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const abort = new AbortController();
    fetchMonthlySummary(abort.signal).then(
      (result) => !abort.signal.aborted && setSummary(result),
      () => !abort.signal.aborted && setFailed(true),
    );
    return () => abort.abort();
  }, []);

  return { summary, failed };
}
