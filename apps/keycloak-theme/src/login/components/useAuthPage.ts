import { useEffect } from "react";
import { useInitialize } from "keycloakify/login/Template.useInitialize";
import type { KcContext } from "../KcContext";

/**
 * What Keycloakify's default Template does besides markup: sets the document
 * title and language, and loads the scripts Keycloak injects (session checks in
 * other tabs, reCAPTCHA). Returns false until those scripts are ready.
 */
export function useAuthPage(params: { kcContext: KcContext; title: string }) {
    const { kcContext, title } = params;

    useEffect(() => {
        document.title = title;
        document.documentElement.lang = "es";
    }, [title]);

    const { isReadyToRender } = useInitialize({ kcContext, doUseDefaultCss: false });

    return isReadyToRender;
}
