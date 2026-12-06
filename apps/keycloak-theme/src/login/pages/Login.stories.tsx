import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "login.ftl" });

const meta = {
    title: "login/login.ftl",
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
            realm: { registrationEmailAsUsername: true, resetPasswordAllowed: true, rememberMe: true },
            social: { displayInfo: true, providers: [google] }
        }
    }
};

export const InvalidCredentials: Story = {
    args: {
        kcContext: {
            realm: { registrationEmailAsUsername: true, resetPasswordAllowed: true },
            social: { displayInfo: true, providers: [google] },
            login: { username: "juana@ejemplo.com" },
            messagesPerField: {
                existsError: (field: string, ...others: string[]) => [field, ...others].includes("username"),
                getFirstError: () => "Email o contraseña incorrectos."
            }
        }
    }
};

/** After requesting a reset link, Keycloak returns to login with an info message. */
export const WithInfoMessage: Story = {
    args: {
        kcContext: {
            realm: { registrationEmailAsUsername: true, resetPasswordAllowed: true },
            message: { type: "info", summary: "Te mandamos un mail con las instrucciones." }
        }
    }
};

export const WithoutIdentityProviders: Story = {
    args: {
        kcContext: {
            realm: { registrationEmailAsUsername: true },
            social: { displayInfo: true, providers: [] }
        }
    }
};
