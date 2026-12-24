import { useCallback, useEffect, useState } from "react";
import { fetchCategoryTotals, fetchTotalsOverTime } from "./api";
import { addMonths, firstDay, lastDay } from "./dates";

type Load<T> = (signal: AbortSignal) => Promise<T>;

/**
 * Runs `load` again whenever it changes. A result only counts for the `load` that asked for
 * it, so a new month never shows the previous one's numbers. `null` waits.
 */
function useRequest<T>(load: Load<T> | null) {
  const [result, setResult] = useState<{ load: Load<T>; data?: T } | null>(null);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!load) return;
    const abort = new AbortController();
    load(abort.signal).then(
      (data) => !abort.signal.aborted && setResult({ load, data }),
      () => !abort.signal.aborted && setResult({ load }),
    );
    return () => abort.abort();
  }, [load, attempt]);

  const retry = useCallback(() => {
    setResult(null);
    setAttempt((n) => n + 1);
  }, []);

  const current = result && result.load === load ? result : null;
  return { data: current?.data, failed: current !== null && current.data === undefined, retry };
}

export function useCategoryTotals(month: string) {
  const load = useCallback(
    (signal: AbortSignal) => fetchCategoryTotals(firstDay(month), lastDay(month), signal),
    [month],
  );
  return useRequest(load);
}

/** Totals by day of the month. */
export function useDailyTotals(month: string) {
  const load = useCallback(
    (signal: AbortSignal) => fetchTotalsOverTime(firstDay(month), lastDay(month), "day", signal),
    [month],
  );
  return useRequest(load);
}

/** Totals of the six months ending in `month`. */
export function useSixMonthTotals(month: string) {
  const load = useCallback(
    (signal: AbortSignal) =>
      fetchTotalsOverTime(firstDay(addMonths(month, -5)), lastDay(month), "month", signal),
    [month],
  );
  return useRequest(load);
}
