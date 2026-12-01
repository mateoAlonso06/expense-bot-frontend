import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@expense-bot/ui";

/** Page content column: 1200px max, 24px side padding. */
export function Container({ className, ...props }: HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("mx-auto w-full max-w-300 px-6", className)} {...props} />;
}

/** "resi" + "AI" wordmark. The logo glyph is pending, so the wordmark stands alone. Display tracking has no token. */
export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={cn("font-display font-extrabold tracking-[-0.02em] text-ink", className)}>
      resi<span className="text-brand">AI</span>
    </span>
  );
}

/** Uppercase label above a section title. `onDark` switches to mint for surface-inverse. */
export function Eyebrow({ children, onDark = false }: { children: ReactNode; onDark?: boolean }) {
  return <p className={cn("m-0 text-eyebrow uppercase", onDark ? "text-mint" : "text-brand")}>{children}</p>;
}

// Section titles are 48px, 34px under 820px (brand book). The small size has no token.
export const sectionTitleClasses = "font-display text-display-l max-[820px]:text-[2.125rem]";
