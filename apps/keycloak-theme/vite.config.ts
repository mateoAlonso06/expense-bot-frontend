import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { keycloakify } from "keycloakify/vite-plugin";

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss(),
        keycloakify({
            themeName: "expense-bot",
            accountThemeImplementation: "none",
            // Keycloak 26 only: one JAR, so the providers folder never holds two
            // themes with the same name.
            keycloakVersionTargets: {
                "22-to-25": false,
                "all-other-versions": true
            }
        })
    ]
});
