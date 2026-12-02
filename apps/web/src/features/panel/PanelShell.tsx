"use client";

import { useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button, Wordmark, cn } from "@expense-bot/ui";
import { signOut } from "@/lib/auth/session";
import { PANEL_NAV, type PanelNavItem } from "./navigation";

const focusRing = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand";

/** Header, footer and phone tab bar around every authenticated screen. */
export function PanelShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [signOutFailed, setSignOutFailed] = useState(false);

  return (
    <div className="flex flex-1 flex-col bg-surface-100 text-ink">
      <header className="border-b border-border bg-surface-000">
        <div className="mx-auto flex w-full max-w-300 items-center gap-6 px-4 py-2.5 min-[820px]:px-6 min-[820px]:py-3.5">
          {/* 22px on phones, 24px on desktop, from the design; 22px has no token. */}
          <Link href="/dashboard" className={cn("flex-1 no-underline min-[820px]:flex-none", focusRing)}>
            <Wordmark className="text-[1.375rem] min-[820px]:text-title" />
          </Link>
          <nav aria-label="Principal" className="hidden flex-1 gap-1 min-[820px]:flex">
            {PANEL_NAV.map((item) => (
              <NavItem key={item.label} item={item} current={item.href === pathname} layout="header" />
            ))}
          </nav>
          <Button variant="secondary" onClick={() => signOut().catch(() => setSignOutFailed(true))}>
            Cerrar sesión
          </Button>
        </div>
        {signOutFailed && (
          <p role="alert" className="m-0 px-4 pb-2.5 text-center text-label text-ink-muted">
            No pudimos cerrar tu sesión. Probá de nuevo.
          </p>
        )}
      </header>

      <div className="flex flex-1 flex-col">{children}</div>

      <footer className="hidden border-t border-border min-[820px]:block">
        <div className="mx-auto flex w-full max-w-300 flex-wrap items-baseline gap-4 px-6 py-7 text-label font-normal text-ink-subtle">
          {/* 18px from the design; no token. */}
          <Wordmark className="text-[1.125rem]" />
          <span>Gastos por chat, con inteligencia artificial.</span>
        </div>
      </footer>

      <nav
        aria-label="Principal"
        className="sticky bottom-0 grid grid-cols-4 border-t border-border bg-surface-000 px-2 pt-2 pb-3 min-[820px]:hidden"
      >
        {PANEL_NAV.map((item) => (
          <NavItem key={item.label} item={item} current={item.href === pathname} layout="tabs" />
        ))}
      </nav>
    </div>
  );
}

interface NavItemProps {
  item: PanelNavItem;
  current: boolean;
  layout: "header" | "tabs";
}

const navItemClasses = {
  header: "flex min-h-11 items-center rounded-pill px-4 text-label no-underline",
  tabs: "flex min-h-13 flex-col items-center justify-center gap-1 text-caption no-underline",
};

function NavItem({ item, current, layout }: NavItemProps) {
  const content =
    layout === "header" ? (
      item.label
    ) : (
      <>
        <span
          className={cn("flex h-7.5 w-14 items-center justify-center rounded-pill", current && "bg-brand-tint")}
        >
          <svg
            className="size-5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {item.icon}
          </svg>
        </span>
        {item.label}
      </>
    );

  if (!item.href) {
    return (
      <span className={cn(navItemClasses[layout], "text-ink-subtle opacity-50")}>
        {content}
        <span className="sr-only"> (próximamente)</span>
      </span>
    );
  }

  return (
    <Link
      href={item.href}
      aria-current={current ? "page" : undefined}
      className={cn(
        navItemClasses[layout],
        focusRing,
        current ? "text-brand-strong" : "text-ink-muted",
        current && layout === "header" && "bg-brand-tint",
      )}
    >
      {content}
    </Link>
  );
}
