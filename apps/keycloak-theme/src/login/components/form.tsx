import type { InputHTMLAttributes, ReactNode } from "react";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import { buttonClasses, cn } from "@expense-bot/ui";
import type { KcContext } from "../KcContext";

const inputClasses = cn(
    "min-h-13 w-full rounded-sm border border-border bg-surface-100 px-4 text-body text-ink",
    "placeholder:text-ink-subtle",
    "focus:border-brand focus:bg-surface-000 focus:ring-3 focus:ring-brand-tint focus:outline-none",
    "aria-invalid:border-danger"
);

/**
 * Labelled input. `error` is a message rendered by Keycloak (it may hold HTML
 * entities), so it is sanitized before rendering.
 */
export function TextField(
    props: Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "className"> & {
        id: string;
        label: string;
        error?: string;
        hint?: string;
        /** Element on the label's row, e.g. the "forgot password" link. */
        labelAside?: ReactNode;
    }
) {
    const { id, label, error, hint, labelAside, ...inputProps } = props;

    const hintId = `${id}-hint`;
    const errorId = `${id}-error`;
    const describedBy = [error ? errorId : undefined, hint ? hintId : undefined]
        .filter(Boolean)
        .join(" ");

    return (
        <div className="flex flex-col gap-2">
            <div className="flex items-baseline justify-between gap-3">
                <label htmlFor={id} className="text-label">
                    {label}
                </label>
                {labelAside}
            </div>
            <input
                id={id}
                className={inputClasses}
                aria-invalid={error ? true : undefined}
                aria-describedby={describedBy || undefined}
                {...inputProps}
            />
            {error && (
                <span
                    id={errorId}
                    className="text-label font-normal text-danger"
                    aria-live="polite"
                    dangerouslySetInnerHTML={{ __html: kcSanitize(error) }}
                />
            )}
            {hint && (
                <span id={hintId} className="text-label font-normal text-ink-subtle">
                    {hint}
                </span>
            )}
        </div>
    );
}

/** Full-width primary submit button. */
export function SubmitButton(props: { children: ReactNode; disabled?: boolean }) {
    return (
        <button
            type="submit"
            disabled={props.disabled}
            className={cn(buttonClasses({ variant: "primary", size: "lg" }), "w-full")}
        >
            {props.children}
        </button>
    );
}

const alertClasses: Record<NonNullable<KcContext["message"]>["type"], string> = {
    error: "bg-danger-tint text-danger",
    warning: "bg-surface-200 text-ink-muted",
    info: "bg-surface-200 text-ink-muted",
    success: "bg-brand-tint text-brand-strong"
};

/** Message Keycloak sends with the page (wrong credentials, email sent, expired link). */
export function MessageAlert(props: { message: KcContext["message"] }) {
    const { message } = props;

    if (message === undefined) {
        return null;
    }

    return (
        <div
            role={message.type === "error" ? "alert" : "status"}
            className={cn("rounded-md px-4.5 py-4 text-label font-normal", alertClasses[message.type])}
            dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }}
        />
    );
}

/** "o con tu email" separator between identity providers and the form. */
export function OrDivider() {
    return (
        <div className="flex items-center gap-3 text-caption font-normal text-ink-subtle">
            <span className="h-px flex-1 bg-border" />o con tu email
            <span className="h-px flex-1 bg-border" />
        </div>
    );
}

/** Text link in brand green, as in the designs. */
export const linkClasses = "text-brand hover:text-brand-strong";
