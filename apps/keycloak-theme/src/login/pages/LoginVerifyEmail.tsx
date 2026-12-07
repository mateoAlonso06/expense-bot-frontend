import { buttonClasses, cn } from "@expense-bot/ui";
import type { KcContext } from "../KcContext";
import { useAuthPage } from "../components/useAuthPage";
import { CardLayout } from "../components/layouts";
import { MessageAlert, linkClasses } from "../components/form";

/**
 * login-verify-email.ftl: tells the user to open the link Keycloak emailed.
 * "Reenviar el mail" posts back to the login action, which sends it again.
 */
export default function LoginVerifyEmail(props: { kcContext: Extract<KcContext, { pageId: "login-verify-email.ftl" }> }) {
    const { kcContext } = props;
    const { url, user, message } = kcContext;

    const isReady = useAuthPage({ kcContext, title: "Verificá tu email" });

    if (!isReady) {
        return null;
    }

    return (
        <CardLayout width="wide" centered>
            <span className="flex size-18 items-center justify-center rounded-lg bg-surface-inverse">
                <svg
                    className="size-8.5 stroke-mint"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="1.9"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <rect x="3" y="5" width="18" height="14" rx="2.5" />
                    <path d="m4 7 8 6 8-6" />
                </svg>
            </span>

            <div className="flex flex-col gap-2.5">
                <h1 className="font-display text-display-m">Revisá tu correo</h1>
                <p className="text-body text-ink-muted">
                    Te mandamos un link
                    {user?.email ? (
                        <>
                            {" a "}
                            <strong className="font-semibold text-ink">{user.email}</strong>
                        </>
                    ) : null}
                    . Abrilo para confirmar tu email y seguir con la vinculación de Telegram.
                </p>
            </div>

            {message?.type === "error" && <MessageAlert message={message} />}

            <div className="flex w-full items-start gap-3 rounded-md bg-surface-100 px-4.5 py-4 text-left">
                <svg
                    className="mt-px size-5 shrink-0 stroke-ink-subtle"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 8v5" />
                    <path d="M12 16.5v.01" />
                </svg>
                <span className="text-label font-normal text-ink-muted">¿No lo ves? Fijate en spam o promociones.</span>
            </div>

            <a href={url.loginAction} className={cn(buttonClasses({ variant: "secondary", size: "lg" }), "w-full")}>
                Reenviar el mail
            </a>
            <a href={url.loginRestartFlowUrl} className={`inline-flex min-h-11 items-center text-chat font-semibold ${linkClasses}`}>
                Usar otro email
            </a>
        </CardLayout>
    );
}
