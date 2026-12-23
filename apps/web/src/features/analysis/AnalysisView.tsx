"use client";

import { useState } from "react";
import { CategoryCards } from "./components/CategoryCards";
import { DailyChart } from "./components/DailyChart";
import { MonthSelector } from "./components/MonthSelector";
import { RequestState } from "./components/RequestState";
import { SixMonthChart } from "./components/SixMonthChart";
import { SummaryCards } from "./components/SummaryCards";
import { currentMonth } from "./dates";
import { summarize } from "./summary";
import { useCategoryTotals, useDailyTotals, useSixMonthTotals } from "./useAnalysis";

/** A month's spending, from design/screens/dashboard/Analisis(Mobile).dc.html. */
export function AnalysisView() {
  const [today] = useState(() => currentMonth());
  const [month, setMonth] = useState(today);
  const [withHousing, setWithHousing] = useState(false);
  const isCurrent = month === today;

  const totals = useCategoryTotals(month);
  const summary = totals.data && summarize(totals.data, month);
  const daily = useDailyTotals(month, summary !== undefined, withHousing ? undefined : summary?.housingId);
  const sixMonths = useSixMonthTotals(month);

  return (
    <main className="mx-auto flex w-full max-w-300 flex-col gap-4 p-4 min-[820px]:gap-6 min-[820px]:px-6 min-[820px]:pt-8 min-[820px]:pb-14">
      <MonthSelector month={month} isCurrent={isCurrent} onChange={setMonth} />

      {totals.data && summary ? (
        <>
          <SummaryCards totals={totals.data} summary={summary} isCurrent={isCurrent} />
          <DailyChart
            month={month}
            isCurrent={isCurrent}
            daily={daily}
            withHousing={withHousing}
            onToggleHousing={() => setWithHousing((value) => !value)}
          />
          <CategoryCards categories={totals.data.byCategory} />
          <SixMonthChart month={month} projection={isCurrent ? summary.projection : null} totals={sixMonths} />
        </>
      ) : (
        <RequestState failed={totals.failed} onRetry={totals.retry} />
      )}
    </main>
  );
}
