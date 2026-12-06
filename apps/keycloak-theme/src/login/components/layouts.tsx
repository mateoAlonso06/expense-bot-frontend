import type { ReactNode } from "react";
import { Wordmark, cn } from "@expense-bot/ui";
import { Banknote } from "./Banknote";

// Glow geometry comes from the designs; there are no gradient tokens.
const panelGlows = {
    backgroundImage: [
        "radial-gradient(700px 480px at 90% 5%, var(--color-sky), transparent 70%)",
        "radial-gradient(600px 460px at 0% 100%, var(--color-brand-tint), transparent 70%)",
        "radial-gradient(500px 360px at 50% 55%, var(--color-lilac), transparent 70%)"
    ].join(", ")
};

const pageGlows = {
    backgroundImage: [
        "radial-gradient(800px 500px at 85% 0%, var(--color-sky), transparent 70%)",
        "radial-gradient(700px 500px at 10% 100%, var(--color-brand-tint), transparent 70%)"
    ].join(", ")
};

/**
 * Two columns: a brand panel on the left (hidden under 900px) and the form on
 * the right. Used by login and register.
 */
export function SplitLayout(props: {
    /** Brand panel content between the wordmark and the footer line. */
    panel: ReactNode;
    /** Form column max width, from the designs. */
    formWidth?: "narrow" | "wide";
    children: ReactNode;
}) {
    const { panel, formWidth = "narrow", children } = props;

    return (
        <div className="flex min-h-dvh bg-surface-000 font-sans text-ink">
            <aside
                className="relative flex min-w-0 flex-1 flex-col justify-between gap-10 overflow-hidden bg-surface-100 px-14 py-12 max-[900px]:hidden"
                style={panelGlows}
            >
                <Banknote className="pointer-events-none absolute top-22.5 -right-27.5 w-115 opacity-50 motion-safe:animate-float-a" />
                <Wordmark className="relative text-title" />
                <div className="relative flex max-w-110 flex-col gap-7">{panel}</div>
                <p className="relative text-label font-normal text-ink-subtle">
                    Telegram hoy · WhatsApp muy pronto
                </p>
            </aside>
            <main className="flex min-w-0 flex-1 items-center justify-center px-6 py-12">
                <div
                    className={
                        formWidth === "narrow"
                            ? "flex w-full max-w-100 flex-col gap-7"
                            : "flex w-full max-w-105 flex-col gap-6"
                    }
                >
                    <Wordmark className="hidden text-title max-[900px]:block" />
                    {children}
                </div>
            </main>
        </div>
    );
}

/** A centered card on the glow background. Used by reset password and verify email. */
export function CardLayout(props: {
    /** Card max width, from the designs. */
    width?: "narrow" | "wide";
    /** Centers the card content (verify email). */
    centered?: boolean;
    /** Line under the card. */
    footer?: ReactNode;
    children: ReactNode;
}) {
    const { width = "narrow", centered = false, footer, children } = props;

    return (
        <div
            className="flex min-h-dvh flex-col items-center gap-10 bg-surface-100 px-6 py-12 font-sans text-ink"
            style={pageGlows}
        >
            <Wordmark className="text-title" />
            <main
                className={cn(
                    "my-auto flex w-full flex-col gap-6 rounded-xl border border-border bg-surface-000 px-9 py-10 max-[480px]:px-6",
                    width === "narrow" ? "max-w-110" : "max-w-115",
                    centered && "items-center text-center"
                )}
            >
                {children}
            </main>
            {footer}
        </div>
    );
}

/** Page heading and lead paragraph. */
export function AuthHeading(props: { title: string; children: ReactNode }) {
    return (
        <div className="flex flex-col gap-2.5">
            <h1 className="font-display text-display-m">{props.title}</h1>
            <p className="text-body text-ink-muted">{props.children}</p>
        </div>
    );
}
