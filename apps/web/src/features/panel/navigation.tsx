import type { ReactNode } from "react";

export interface PanelNavItem {
  label: string;
  /** Missing until the screen exists: the item shows disabled. */
  href?: string;
  /** Shapes for a 24x24 stroked icon. */
  icon: ReactNode;
}

export const PANEL_NAV: PanelNavItem[] = [
  {
    label: "Movimientos",
    href: "/dashboard",
    icon: <path d="M8 6h13M8 12h13M8 18h13M3.5 6h.01M3.5 12h.01M3.5 18h.01" />,
  },
  {
    label: "Análisis",
    href: "/analisis",
    icon: (
      <>
        <path d="M21 12A9 9 0 1 1 12 3v9z" />
        <path d="M15 3.5A9 9 0 0 1 20.5 9H15z" />
      </>
    ),
  },
  {
    label: "Límites",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <circle cx="12" cy="12" r="5" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
  },
  {
    label: "Ajustes",
    href: "/ajustes",
    icon: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1" />
      </>
    ),
  },
];
