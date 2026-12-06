/** The bot users link with. Built only from a configured username, never a guessed one. */
export interface TelegramBot {
  /** The bot's handle as users see it, e.g. "@my_bot". */
  handle: string;
  /** Opens the bot's chat. */
  chatUrl: string;
  /** Opens the bot's chat; tapping "Iniciar" sends `/start <code>`, which links the account. */
  deepLink: (code: string) => string;
}

// Public value, inlined at build time. Accepts the username with or without the leading "@".
// There is no default on purpose: a wrong bot would receive the user's link code, and whoever
// runs it could link their own Telegram to this account.
const username = process.env.NEXT_PUBLIC_TELEGRAM_BOT?.trim().replace(/^@/, "") ?? "";

/** The configured bot, or null when NEXT_PUBLIC_TELEGRAM_BOT is missing or blank. */
export const telegramBot: TelegramBot | null = username
  ? {
      handle: `@${username}`,
      chatUrl: `https://t.me/${username}`,
      deepLink: (code) => `https://t.me/${username}?start=${encodeURIComponent(code)}`,
    }
  : null;
