import { buttonClasses, cn } from "@expense-bot/ui";
import { kcSanitize } from "keycloakify/lib/kcSanitize";
import type { KcContext } from "../KcContext";
import { useAuthPage } from "../components/useAuthPage";
import { AuthHeading, CardLayout } from "../components/layouts";

type ErrorContext = Extract<KcContext, { pageId: "error.ftl" }>;

/** error.ftl: a request Keycloak cannot continue, e.g. a link that is no longer valid. */
export default function ErrorPage(props: { kcContext: ErrorContext }) {
    const { kcContext } = props;
    const { message, client, skipLink } = kcContext;

    const isReady = useAuthPage({ kcContext, title: "resiAI" });

    if (!isReady) {
        return null;
    }

    return (
        <CardLayout centered>
            <AuthHeading title="No pudimos seguir">
                <span dangerouslySetInnerHTML={{ __html: kcSanitize(message.summary) }} />
            </AuthHeading>
            {!skipLink && client?.baseUrl && (
                <a href={client.baseUrl} className={cn(buttonClasses({ variant: "primary", size: "lg" }), "w-full")}>
                    Ir a resiAI
                </a>
            )}
        </CardLayout>
    );
}
