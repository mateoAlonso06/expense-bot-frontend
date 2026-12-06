import type { Preview } from "@storybook/react";
// Same styles and fonts as the theme entry (src/main.tsx).
import "@fontsource-variable/inter";
import "@fontsource-variable/plus-jakarta-sans";
import "../src/index.css";

const preview: Preview = {
    parameters: {
        layout: "fullscreen",
        controls: {
            matchers: {
                color: /(background|color)$/i,
                date: /Date$/i
            }
        }
    }
};

export default preview;
