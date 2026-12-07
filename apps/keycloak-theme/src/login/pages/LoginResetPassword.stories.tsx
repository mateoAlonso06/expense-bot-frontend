import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "login-reset-password.ftl" });

const meta = {
    title: "login/login-reset-password.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Default: Story = {
    args: {
        kcContext: {
            realm: { loginWithEmailAllowed: true, registrationEmailAsUsername: true }
        }
    }
};

export const WithError: Story = {
    args: {
        kcContext: {
            realm: { loginWithEmailAllowed: true, registrationEmailAsUsername: true },
            messagesPerField: {
                existsError: (field: string) => field === "username",
                get: () => "Escribí tu email."
            }
        }
    }
};
