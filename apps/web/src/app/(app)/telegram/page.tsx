// RequireSession renders the page only in the browser, once there is a session, so Next
// cannot validate instant navigation here.
export const instant = false;

export default function TelegramLinkPage() {
  return (
    <main className="p-8">
      <h1 className="font-display text-title">Link your Telegram account</h1>
    </main>
  );
}
