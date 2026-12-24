import { useState } from "react";
import type { KcContext } from "../KcContext";
import { useAuthPage } from "../components/useAuthPage";
import { AuthHeading, CardLayout } from "../components/layouts";
import { MessageAlert, SubmitButton, TextField, linkClasses } from "../components/form";

type UpdatePasswordContext = Extract<KcContext, { pageId: "login-update-password.ftl" }>;

/**
 * login-update-password.ftl: sets a password. Keycloak uses it after the email
 * of a new account is verified, after a password reset and when the app asks to
 * change it.
 */
export default function LoginUpdatePassword(props: { kcContext: UpdatePasswordContext }) {
    const { kcContext } = props;
    const { url, messagesPerField, message, isAppInitiatedAction } = kcContext;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const isReady = useAuthPage({ kcContext, title: "Elegí tu contraseña" });

    if (!isReady) {
        return null;
    }

    const fieldError = (name: string) => (messagesPerField.existsError(name) ? messagesPerField.get(name) : undefined);
    const hasFieldError = messagesPerField.existsError("password", "password-confirm");

    return (
        <CardLayout>
            <AuthHeading title="Elegí tu contraseña">La vas a usar junto con tu email para ingresar.</AuthHeading>

            {/* Keycloak warns that the password must change, which the heading already says. */}
            {!hasFieldError && message?.type !== "warning" && <MessageAlert message={message} />}

            <form
                id="kc-passwd-update-form"
                className="flex flex-col gap-5"
                action={url.loginAction}
                method="post"
                onSubmit={() => setIsSubmitting(true)}
            >
                <TextField
                    id="password-new"
                    name="password-new"
                    label="Contraseña nueva"
                    type="password"
                    autoComplete="new-password"
                    placeholder="••••••••"
                    autoFocus
                    required
                    error={fieldError("password")}
                />
                <TextField
                    id="password-confirm"
                    name="password-confirm"
                    label="Repetí la contraseña"
                    type="password"
                    autoComplete="new-password"
                    placeholder="••••••••"
                    required
                    error={fieldError("password-confirm")}
                />
                <label htmlFor="logout-sessions" className="flex min-h-11 cursor-pointer items-center gap-2.5 text-label font-normal text-ink-muted">
                    <input id="logout-sessions" name="logout-sessions" type="checkbox" value="on" className="size-4.5" defaultChecked />
                    Cerrar sesión en otros dispositivos
                </label>
                <SubmitButton disabled={isSubmitting}>Guardar contraseña</SubmitButton>
                {/* Only when the app asked for the change: the user may go back without doing it. */}
                {isAppInitiatedAction && (
                    <button type="submit" name="cancel-aia" value="true" formNoValidate className={`min-h-11 text-chat font-semibold ${linkClasses}`}>
                        Cancelar
                    </button>
                )}
            </form>
        </CardLayout>
    );
}
