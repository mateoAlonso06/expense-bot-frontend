import { useState } from "react";
import { ChatBubble, ExpenseCard } from "@expense-bot/ui";
import type { KcContext } from "../KcContext";
import { useAuthPage } from "../components/useAuthPage";
import { AuthHeading, SplitLayout } from "../components/layouts";
import { IdentityProviders } from "../components/IdentityProviders";
import { MessageAlert, OrDivider, SubmitButton, TextField, linkClasses } from "../components/form";

/** login.ftl: email and password, Google, and links to register and reset password. */
export default function Login(props: { kcContext: Extract<KcContext, { pageId: "login.ftl" }> }) {
    const { kcContext } = props;
    const { realm, url, login, auth, social, usernameHidden, registrationDisabled, messagesPerField, message } = kcContext;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const isReady = useAuthPage({ kcContext, title: "Ingresar a resiAI" });

    if (!isReady) {
        return null;
    }

    const hasCredentialError = messagesPerField.existsError("username", "password");
    const credentialError = hasCredentialError ? messagesPerField.getFirstError("username", "password") : undefined;
    const usernameLabel = !realm.loginWithEmailAllowed ? "Usuario" : realm.registrationEmailAsUsername ? "Email" : "Email o usuario";

    return (
        <SplitLayout
            panel={
                <>
                    <h2 className="font-display text-display-l">
                        Tus gastos,
                        <br />
                        en un mensaje.
                    </h2>
                    <div className="flex max-w-85 flex-col gap-3">
                        <ChatBubble from="user">cine con sofi 9800</ChatBubble>
                        <ExpenseCard amount={9800} category="leisure" description="Cine" dateLabel="Hoy" format="text" />
                    </div>
                </>
            }
        >
            <AuthHeading title="Hola de nuevo">Ingresá para ver tus gastos y tus límites.</AuthHeading>

            {!hasCredentialError && <MessageAlert message={message} />}

            {realm.password && social?.providers !== undefined && social.providers.length > 0 && (
                <>
                    <IdentityProviders providers={social.providers} verb="Continuar con" />
                    <OrDivider />
                </>
            )}

            {realm.password && (
                <form
                    id="kc-form-login"
                    className="flex flex-col gap-5"
                    action={url.loginAction}
                    method="post"
                    onSubmit={() => setIsSubmitting(true)}
                >
                    {!usernameHidden && (
                        <TextField
                            id="username"
                            name="username"
                            label={usernameLabel}
                            type={realm.registrationEmailAsUsername ? "email" : "text"}
                            autoComplete={realm.registrationEmailAsUsername ? "email" : "username"}
                            placeholder={realm.registrationEmailAsUsername ? "tu@email.com" : undefined}
                            defaultValue={login.username ?? ""}
                            autoFocus
                            error={credentialError}
                        />
                    )}
                    <TextField
                        id="password"
                        name="password"
                        label="Contraseña"
                        type="password"
                        autoComplete="current-password"
                        placeholder="••••••••"
                        error={usernameHidden ? credentialError : undefined}
                        aria-invalid={hasCredentialError || undefined}
                        labelAside={
                            realm.resetPasswordAllowed && (
                                <a href={url.loginResetCredentialsUrl} className={`text-label ${linkClasses}`}>
                                    ¿Olvidaste tu contraseña?
                                </a>
                            )
                        }
                    />
                    {realm.rememberMe && !usernameHidden && (
                        <label htmlFor="rememberMe" className="flex min-h-11 cursor-pointer items-center gap-2.5 text-label font-normal text-ink-muted">
                            <input id="rememberMe" name="rememberMe" type="checkbox" className="size-4.5" defaultChecked={!!login.rememberMe} />
                            Recordarme en este dispositivo
                        </label>
                    )}
                    <input type="hidden" id="id-hidden-input" name="credentialId" value={auth.selectedCredential} />
                    <SubmitButton disabled={isSubmitting}>Ingresar</SubmitButton>
                </form>
            )}

            {realm.password && realm.registrationAllowed && !registrationDisabled && (
                <p className="text-center text-chat text-ink-muted">
                    ¿No tenés cuenta?{" "}
                    <a href={url.registrationUrl} className={`font-semibold ${linkClasses}`}>
                        Creá una gratis
                    </a>
                </p>
            )}
        </SplitLayout>
    );
}
