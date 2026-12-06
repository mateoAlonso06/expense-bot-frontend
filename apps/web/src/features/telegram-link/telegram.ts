// Public value, inlined at build time. The default is only a placeholder for local work.
// Accepts the username with or without the leading "@".
const BOT = (process.env.NEXT_PUBLIC_TELEGRAM_BOT ?? "resiai_bot").replace(/^@/, "");

/** The bot's handle as users see it, e.g. "@resiai_bot". */
export const botHandle = `@${BOT}`;

/** Opens the bot's chat. */
export const chatUrl = `https://t.me/${BOT}`;

/** Opens the bot's chat; tapping "Iniciar" sends `/start <code>`, which links the account. */
export function deepLink(code: string) {
  return `${chatUrl}?start=${encodeURIComponent(code)}`;
}
