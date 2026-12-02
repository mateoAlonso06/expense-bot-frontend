import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";
import type { CategoryKey } from "./Chip";

const tileClasses: Record<CategoryKey, string> = {
  food: "bg-cat-food-bg text-cat-food-fg",
  housing: "bg-cat-housing-bg text-cat-housing-fg",
  transport: "bg-cat-transport-bg text-cat-transport-fg",
  health: "bg-cat-health-bg text-cat-health-fg",
  leisure: "bg-cat-leisure-bg text-cat-leisure-fg",
  services: "bg-cat-services-bg text-cat-services-fg",
  other: "bg-cat-other-bg text-cat-other-fg",
};

const paths: Record<CategoryKey, ReactNode> = {
  food: (
    <>
      <circle cx="9" cy="20" r="1.5" />
      <circle cx="18" cy="20" r="1.5" />
      <path d="M2 3h3l2.6 12.4a1 1 0 0 0 1 .8h9.2a1 1 0 0 0 1-.8L21 7H6" />
    </>
  ),
  housing: <path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z" />,
  transport: (
    <>
      <path d="M5 17V12l2-5h10l2 5v5" />
      <path d="M3 17h18M5 12h14" />
      <circle cx="8" cy="17" r="2" />
      <circle cx="16" cy="17" r="2" />
    </>
  ),
  health: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <path d="M12 8v8M8 12h8" />
    </>
  ),
  leisure: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="m10 8.5 5 3.5-5 3.5z" />
    </>
  ),
  services: <path d="M13 2 4 14h7l-1 8 9-12h-7z" />,
  other: (
    <>
      <circle cx="5" cy="12" r="1.5" />
      <circle cx="12" cy="12" r="1.5" />
      <circle cx="19" cy="12" r="1.5" />
    </>
  ),
};

export interface CategoryIconProps extends Omit<HTMLAttributes<HTMLSpanElement>, "children"> {
  category: CategoryKey;
  /** `md` (44px) on desktop rows, `sm` (40px) on phone rows; `responsive` switches at 820px. */
  size?: "sm" | "md" | "responsive";
}

const sizeClasses = { sm: "size-10", md: "size-11", responsive: "size-10 min-[820px]:size-11" };

/** Category tile. Decorative: show the category name as text next to it. */
export function CategoryIcon({ category, size = "md", className, ...props }: CategoryIconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "flex shrink-0 items-center justify-center rounded-sm",
        sizeClasses[size],
        tileClasses[category],
        className,
      )}
      {...props}
    >
      <svg
        className="size-5"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {paths[category]}
      </svg>
    </span>
  );
}
