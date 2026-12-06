import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "register.ftl" });

const meta = {
    title: "login/register.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

const google = {
    alias: "google",
    providerId: "google",
    displayName: "Google",
    loginUrl: "#"
};

/** As the resiAI realm is configured: email as username and Google. */
export const Default: Story = {
    args: {
        kcContext: {
            realm: { registrationEmailAsUsername: true },
            passwordPolicies: { length: 8 },
            // Not in Keycloakify's register type, but Keycloak sends it.
            ...({ social: { displayInfo: true, providers: [google] } } as object)
        }
    }
};

export const WithFieldErrors: Story = {
    args: {
        kcContext: {
            realm: { registrationEmailAsUsername: true },
            messagesPerField: {
                existsError: (field: string) => field === "email" || field === "password-confirm",
                get: (field: string) =>
                    field === "email" ? "Ya existe una cuenta con este email." : field === "password-confirm" ? "Las contraseñas no coinciden." : ""
            }
        }
    }
};
