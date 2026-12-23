import { CategoryIcon, cn, formatARS, type CategoryKey } from "@expense-bot/ui";
import { categoryKey, formatAmount } from "@/features/dashboard/format";
import type { CategoryTotal } from "@/features/dashboard/types";
import { countLabel } from "../summary";

const fills: Record<CategoryKey, string> = {
  food: "bg-cat-food-fg",
  housing: "bg-cat-housing-fg",
  transport: "bg-cat-transport-fg",
  health: "bg-cat-health-fg",
  leisure: "bg-cat-leisure-fg",
  services: "bg-cat-services-fg",
  other: "bg-cat-other-fg",
};

/** A card per category on desktop; rows of a single card on phones. */
export function CategoryCards({ categories }: { categories: CategoryTotal[] }) {
  return (
    <section className="flex flex-col gap-2 min-[820px]:gap-3.5">
      <h2 className="m-0 px-1 font-display text-body font-bold tracking-[-0.02em] min-[820px]:px-2 min-[820px]:text-body-l">
        Por categoría
      </h2>
      {categories.length === 0 ? (
        <p className="m-0 px-1 text-body text-ink-muted min-[820px]:px-2">No hay gastos en este mes.</p>
      ) : (
        <ul className="m-0 flex list-none flex-col overflow-hidden rounded-lg border border-border bg-surface-000 p-0 min-[820px]:grid min-[820px]:grid-cols-[repeat(auto-fill,minmax(250px,1fr))] min-[820px]:gap-5 min-[820px]:overflow-visible min-[820px]:border-0 min-[820px]:bg-transparent">
          {categories.map((category) => (
            <CategoryCard key={category.categoryId} category={category} />
          ))}
        </ul>
      )}
    </section>
  );
}

function CategoryCard({ category }: { category: CategoryTotal }) {
  const key = categoryKey(category.name);
  const share = `${Math.max(1, Math.round(category.share))}%`;
  const count = countLabel(category.count);
  const amount = formatAmount(category.total);

  return (
    <li className="flex flex-col gap-2 border-border px-3.5 py-3 not-first:border-t min-[820px]:gap-3 min-[820px]:rounded-lg min-[820px]:border min-[820px]:bg-surface-000 min-[820px]:p-5">
      <div className="flex items-center gap-3">
        <CategoryIcon category={key} size="sm" />
        <div className="flex min-w-0 flex-1 flex-col gap-0.5">
          {/* 15px from the design. */}
          <span className="text-chat font-semibold">{category.name}</span>
          <span className="text-caption font-normal text-ink-subtle min-[820px]:hidden">
            {count} · {share}
          </span>
        </div>
        <span className="font-display text-body font-extrabold tracking-[-0.02em] tabular-nums min-[820px]:hidden">
          {amount}
        </span>
        <span className="hidden text-caption tabular-nums text-ink-subtle min-[820px]:inline">{share}</span>
      </div>
      <p className="m-0 hidden font-display text-title font-extrabold tabular-nums min-[820px]:block">{amount}</p>
      <div aria-hidden="true" className="h-1.5 overflow-hidden rounded-pill bg-surface-200">
        <div className={cn("h-full rounded-pill", fills[key])} style={{ width: share }} />
      </div>
      <p className="m-0 hidden text-caption font-normal text-ink-subtle min-[820px]:block">
        {count} · promedio {formatARS(category.total / category.count, { decimals: false })}
      </p>
    </li>
  );
}
