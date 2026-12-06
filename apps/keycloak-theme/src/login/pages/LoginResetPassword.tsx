import type { KcContext } from "../KcContext";
import { useAuthPage } from "../components/useAuthPage";
import { AuthHeading, CardLayout } from "../components/layouts";
import { MessageAlert, SubmitButton, TextField, linkClasses } from "../components/form";

/** login-reset-password.ftl: asks for the account email and sends a reset link. */
export default function LoginResetPassword(props: { kcContext: Extract<KcContext, { pageId: "login-reset-password.ftl" }> }) {
    const { kcContext } = props;
    const { realm, url, auth, messagesPerField, message } = kcContext;

    const isReady = useAuthPage({ kcContext, title: "Recuperar contraseña" });

    if (!isReady) {
        return null;
    }

    const usernameError = messagesPerField.existsError("username") ? messagesPerField.get("username") : undefined;
    const usesEmail = realm.loginWithEmailAllowed && realm.registrationEmailAsUsername;

    return (
        <CardLayout
            footer={
                <p className="text-center text-caption font-normal text-ink-subtle">¿Entrás con Google? Tu contraseña la maneja Google, no resiAI.</p>
            }
        >
            <span className="flex size-14 items-center justify-center rounded-md bg-brand-tint">
                <svg
                    className="size-6.5 stroke-brand"
                    viewBox="0 0 24 24"
                    fill="none"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <rect x="4" y="10" width="16" height="11" rx="2.5" />
                    <path d="M8 10V7a4 4 0 0 1 8 0v3" />
                    <circle cx="12" cy="15.5" r="1.4" />
                </svg>
            </span>

            <AuthHeading title="Recuperá tu contraseña">
                Escribí el email de tu cuenta y te mandamos un link para crear una contraseña nueva.
            </AuthHeading>

            {usernameError === undefined && <MessageAlert message={message} />}

            <form id="kc-reset-password-form" className="flex flex-col gap-5" action={url.loginAction} method="post">
                <TextField
                    id="username"
                    name="username"
                    label={usesEmail ? "Email" : "Email o usuario"}
                    type={usesEmail ? "email" : "text"}
                    autoComplete={usesEmail ? "email" : "username"}
                    placeholder={usesEmail ? "tu@email.com" : undefined}
                    defaultValue={auth.attemptedUsername ?? ""}
                    autoFocus
                    error={usernameError}
                />
                <SubmitButton>Enviar link</SubmitButton>
            </form>

            <a href={url.loginUrl} className={`inline-flex min-h-11 items-center gap-2 self-center text-chat font-semibold ${linkClasses}`}>
                <svg
                    className="size-4.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                >
                    <path d="M15 6l-6 6 6 6" />
                </svg>
                Volver a ingresar
            </a>
        </CardLayout>
    );
}
