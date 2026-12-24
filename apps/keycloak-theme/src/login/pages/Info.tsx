import { buttonClasses, cn } from "@expense-bot/ui";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { KcContext } from "../KcContext";
import type { I18n } from "../i18n";
import { useAuthPage } from "../components/useAuthPage";
import { CardLayout } from "../components/layouts";

type InfoContext = Extract<KcContext, { pageId: "info.ftl" }>;

/**
 * info.ftl: what Keycloak says between or after email steps, e.g. when the link
 * is opened in another browser than the one that asked for it.
 */
export default function Info(props: { kcContext: InfoContext; i18n: I18n }) {
    const { kcContext, i18n } = props;
    const { messageHeader, message, requiredActions, skipLink, pageRedirectUri, actionUri, client } = kcContext;
    const { advancedMsgStr } = i18n;

    const title = messageHeader ? advancedMsgStr(messageHeader) : message.summary;
    const actions = requiredActions?.map(action => advancedMsgStr(`requiredAction.${action}`)).join(", ");
    const body = [messageHeader ? message.summary.trim() : "", actions ? `<b>${actions}</b>` : ""].join(" ").trim();

    const isReady = useAuthPage({ kcContext, title: "resiAI" });

    if (!isReady) {
        return null;
    }

    // Same order as Keycloak's own page: a pending step goes before the way back to the app.
    const link = skipLink
        ? undefined
        : pageRedirectUri
          ? { href: pageRedirectUri, label: "Ir a resiAI" }
          : actionUri
            ? { href: actionUri, label: "Continuar" }
            : client.baseUrl
              ? { href: client.baseUrl, label: "Ir a resiAI" }
              : undefined;

    return (
        <CardLayout centered>
            <h1 className="font-display text-display-m" dangerouslySetInnerHTML={{ __html: kcSanitize(title) }} />
            {body && <p className="text-body text-ink-muted" dangerouslySetInnerHTML={{ __html: kcSanitize(body) }} />}
            {link && (
                <a href={link.href} className={cn(buttonClasses({ variant: "primary", size: "lg" }), "w-full")}>
                    {link.label}
                </a>
            )}
        </CardLayout>
    );
}
