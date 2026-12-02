import type { HTMLAttributes } from "react";
import { cn } from "../../lib/cn";

export type WordmarkProps = Omit<HTMLAttributes<HTMLSpanElement>, "children">;

/** "resi" + "AI" wordmark. Pass a text size in `className`. Display tracking has no token. */
export function Wordmark({ className, ...props }: WordmarkProps) {
  return (
    <span className={cn("font-display font-extrabold tracking-[-0.02em] text-ink", className)} {...props}>
      resi<span className="text-brand">AI</span>
    </span>
  );
}
