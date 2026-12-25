import { useState } from "react";
import type { KcContext } from "../KcContext";
import { useAuthPage } from "../components/useAuthPage";
import { AuthHeading, CardLayout } from "../components/layouts";
import { MessageAlert, SubmitButton, TextField, linkClasses } from "../components/form";

type UpdateProfileContext = Extract<KcContext, { pageId: "login-update-profile.ftl" }>;

const fields = [
    { name: "username", label: "Usuario", type: "text", autoComplete: "username" },
    { name: "firstName", label: "Nombre", type: "text", autoComplete: "given-name" },
    { name: "lastName", label: "Apellido", type: "text", autoComplete: "family-name" },
    { name: "email", label: "Email", type: "email", autoComplete: "email" }
];

/**
 * login-update-profile.ftl: edits the default user profile. Keycloak uses it when
 * the app asks for it and when a required attribute is missing.
 */
export default function LoginUpdateProfile(props: { kcContext: UpdateProfileContext }) {
    const { kcContext } = props;
    const { url, profile, messagesPerField, message, isAppInitiatedAction } = kcContext;

    const [isSubmitting, setIsSubmitting] = useState(false);
    const isReady = useAuthPage({ kcContext, title: "Editá tus datos" });

    if (!isReady) {
        return null;
    }

    const hasFieldError = fields.some(field => messagesPerField.existsError(field.name));

    return (
        <CardLayout>
            <AuthHeading title="Editá tus datos">Así te vas a ver en tu panel.</AuthHeading>

            {/* Keycloak warns that the profile must be updated, which the heading already says. */}
            {!hasFieldError && message?.type !== "warning" && <MessageAlert message={message} />}

            <form
                id="kc-update-profile-form"
                className="flex flex-col gap-5"
                action={url.loginAction}
                method="post"
                onSubmit={() => setIsSubmitting(true)}
            >
                {fields.map(({ name, label, type, autoComplete }) => {
                    const attribute = profile.attributesByName[name];

                    // The realm decides which attributes exist: with "email as username" there is no username to edit.
                    if (attribute === undefined || (name === "username" && attribute.readOnly)) {
                        return null;
                    }

                    return (
                        <TextField
                            key={name}
                            id={name}
                            name={name}
                            label={label}
                            type={type}
                            autoComplete={autoComplete}
                            defaultValue={attribute.value ?? ""}
                            readOnly={attribute.readOnly}
                            error={messagesPerField.existsError(name) ? messagesPerField.get(name) : undefined}
                        />
                    );
                })}
                <SubmitButton disabled={isSubmitting}>Guardar cambios</SubmitButton>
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
