import type { Meta, StoryObj } from "@storybook/react";
import { createKcPageStory } from "../KcPageStory";

const { KcPageStory } = createKcPageStory({ pageId: "info.ftl" });

const meta = {
    title: "login/info.ftl",
    component: KcPageStory
} satisfies Meta<typeof KcPageStory>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Done: Story = {
    args: {
        kcContext: {
            messageHeader: "Cuenta actualizada",
            message: { type: "success", summary: "Tu cuenta se ha actualizado." },
            client: { baseUrl: "http://localhost:5173/" }
        }
    }
};

export const PendingStep: Story = {
    args: {
        kcContext: {
            messageHeader: "Confirmá tu email",
            message: { type: "info", summary: "Confirmá que este email es tuyo." },
            actionUri: "#"
        }
    }
};
