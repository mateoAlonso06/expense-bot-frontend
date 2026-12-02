import { useCallback, useEffect, useState } from "react";
import { appendDays, fetchExpenses, fetchMonthlySummary } from "./api";
import type { ExpenseDay, MonthlySummary } from "./types";

type Status = "loading" | "ready" | "failed";

/** The expense history, a page at a time. `retry` starts over after a failed first page. */
export function useExpenses() {
  const [days, setDays] = useState<ExpenseDay[]>([]);
  const [cursor, setCursor] = useState<string | null>(null);
  const [status, setStatus] = useState<Status>("loading");
  const [more, setMore] = useState<"idle" | "loading" | "failed">("idle");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const abort = new AbortController();
    fetchExpenses(null, abort.signal).then(
      (page) => {
        if (abort.signal.aborted) return;
        setDays(page.days);
        setCursor(page.nextCursor);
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

  const loadMore = useCallback(async () => {
    if (!cursor) return;
    setMore("loading");
    try {
      const page = await fetchExpenses(cursor);
      setDays((shown) => appendDays(shown, page.days));
      setCursor(page.nextCursor);
      setMore("idle");
    } catch {
      setMore("failed");
    }
  }, [cursor]);

  return { days, status, retry, hasMore: cursor !== null, more, loadMore };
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
