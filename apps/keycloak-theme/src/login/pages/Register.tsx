import { useState } from "react";
import { cn } from "@expense-bot/ui";
import type { KcContext } from "../KcContext";
import { useAuthPage } from "../components/useAuthPage";
import { AuthHeading, SplitLayout } from "../components/layouts";
import { IdentityProviders, type IdentityProvider } from "../components/IdentityProviders";
import { MessageAlert, OrDivider, SubmitButton, TextField, linkClasses } from "../components/form";

type RegisterContext = Extract<KcContext, { pageId: "register.ftl" }>;

const steps = ["Creá tu cuenta", "Vinculá Telegram con un código", "Mandá tu primer gasto"];

/**
 * register.ftl: Keycloak's default user profile (first name, last name, email,
 * password and confirmation). With "email as username" the email is the username;
 * otherwise a username field is added.
 */
export default function Register(props: { kcContext: RegisterContext }) {
    const { kcContext } = props;
    const { realm, url, profile, messagesPerField, message, passwordRequired, passwordPolicies, termsAcceptanceRequired } = kcContext;
    const { recaptchaRequired, recaptchaSiteKey, recaptchaAction } = kcContext;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const isReady = useAuthPage({ kcContext, title: "Crear cuenta en resiAI" });

    if (!isReady) {
        return null;
    }

    // Keycloak sends identity providers to the register page too, but Keycloakify's type omits them.
    const providers = (kcContext as { social?: { providers?: IdentityProvider[] } }).social?.providers;

    const fieldError = (name: string) => (messagesPerField.existsError(name) ? messagesPerField.get(name) : undefined);
    const valueOf = (name: string) => profile.attributesByName[name]?.value ?? "";
    const hasUsernameField = !realm.registrationEmailAsUsername && profile.attributesByName.username !== undefined;
    const minLength = passwordPolicies?.length;

    return (
        <SplitLayout
            formWidth="wide"
            panel={
                <>
                    <h2 className="font-display text-display-l">
                        En un minuto ya
                        <br />
                        estás anotando.
                    </h2>
                    <ol className="flex flex-col gap-4">
                        {steps.map((step, index) => (
                            <li key={step} className={cn("flex items-center gap-3.5 text-body", index === 0 ? "text-ink" : "text-ink-muted")}>
                                <span
                                    className={cn(
                                        "flex size-9 shrink-0 items-center justify-center rounded-sm font-display text-chat font-extrabold",
                                        index === 0 ? "bg-surface-inverse text-mint" : "border border-border bg-surface-000 text-ink"
                                    )}
                                >
                                    {index + 1}
                                </span>
                                {step}
                            </li>
                        ))}
                    </ol>
                </>
            }
        >
            <AuthHeading title="Creá tu cuenta">Es gratis. Después vinculás Telegram y listo.</AuthHeading>

            {messagesPerField.exists("global") && <MessageAlert message={message} />}

            {providers !== undefined && providers.length > 0 && (
                <>
                    <IdentityProviders providers={providers} verb="Registrarme con" />
                    <OrDivider />
                </>
            )}

            <form
                id="kc-register-form"
                className="flex flex-col gap-4.5"
                action={url.registrationAction}
                method="post"
                onSubmit={() => setIsSubmitting(true)}
            >
                <div className="flex flex-wrap gap-3.5">
                    <div className="min-w-40 flex-1">
                        <TextField
                            id="firstName"
                            name="firstName"
                            label="Nombre"
                            autoComplete="given-name"
                            placeholder="Juana"
                            defaultValue={valueOf("firstName")}
                            error={fieldError("firstName")}
                        />
                    </div>
                    <div className="min-w-40 flex-1">
                        <TextField
                            id="lastName"
                            name="lastName"
                            label="Apellido"
                            autoComplete="family-name"
                            placeholder="Pérez"
                            defaultValue={valueOf("lastName")}
                            error={fieldError("lastName")}
                        />
                    </div>
                </div>
                {hasUsernameField && (
                    <TextField
                        id="username"
                        name="username"
                        label="Usuario"
                        autoComplete="username"
                        defaultValue={valueOf("username")}
                        error={fieldError("username")}
                    />
                )}
                <TextField
                    id="email"
                    name="email"
                    label="Email"
                    type="email"
                    autoComplete="email"
                    placeholder="tu@email.com"
                    defaultValue={valueOf("email")}
                    error={fieldError("email")}
                />
                {passwordRequired && (
                    <>
                        <TextField
                            id="password"
                            name="password"
                            label="Contraseña"
                            type="password"
                            autoComplete="new-password"
                            placeholder="••••••••"
                            hint={minLength !== undefined ? `Mínimo ${minLength} caracteres.` : undefined}
                            error={fieldError("password")}
                        />
                        <TextField
                            id="password-confirm"
                            name="password-confirm"
                            label="Repetí la contraseña"
                            type="password"
                            autoComplete="new-password"
                            placeholder="••••••••"
                            error={fieldError("password-confirm")}
                        />
                    </>
                )}
                {termsAcceptanceRequired && (
                    <div className="flex flex-col gap-2">
                        <label htmlFor="termsAccepted" className="flex min-h-11 cursor-pointer items-center gap-2.5 text-label font-normal text-ink-muted">
                            <input id="termsAccepted" name="termsAccepted" type="checkbox" className="size-4.5" required />
                            Acepto los términos y condiciones
                        </label>
                        {fieldError("termsAccepted") && <span className="text-label font-normal text-danger">{fieldError("termsAccepted")}</span>}
                    </div>
                )}
                {recaptchaRequired && <div className="g-recaptcha" data-size="compact" data-sitekey={recaptchaSiteKey} data-action={recaptchaAction} />}
                <div className="mt-1">
                    <SubmitButton disabled={isSubmitting}>Crear cuenta</SubmitButton>
                </div>
            </form>

            <p className="text-center text-chat text-ink-muted">
                ¿Ya tenés cuenta?{" "}
                <a href={url.loginUrl} className={`font-semibold ${linkClasses}`}>
                    Ingresá
                </a>
            </p>
        </SplitLayout>
    );
}
