import { CATEGORY_LABELS, formatARS, type CategoryKey } from "@expense-bot/ui";

const keysByName = new Map(Object.entries(CATEGORY_LABELS).map(([key, name]) => [name, key as CategoryKey]));

/** The design-system category for an API one. Only "Otros" has a fixed id, so it goes by name. */
export function categoryKey(name: string): CategoryKey {
  return keysByName.get(name) ?? "other";
}

/** Whole pesos as in the design, with cents only when there are any. */
export function formatAmount(amount: number) {
  return formatARS(amount, { decimals: !Number.isInteger(amount) });
}

// API dates have no time: they are read and printed as UTC so no time zone can move the day.
const toDate = (date: string) => new Date(`${date}T00:00:00Z`);
const weekday = new Intl.DateTimeFormat("es-AR", { weekday: "long", timeZone: "UTC" });
const monthName = new Intl.DateTimeFormat("es-AR", { month: "long", timeZone: "UTC" });
const shortMonth = new Intl.DateTimeFormat("es-AR", { month: "short", timeZone: "UTC" });
// The API decides what "today" is in Buenos Aires; en-CA prints YYYY-MM-DD.
const buenosAiresDay = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires" });

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** "Hoy", "Ayer", "Domingo 15 nov", or "Domingo 15 nov 2025" in another year. */
export function dayLabel(date: string, now = new Date()) {
  const today = buenosAiresDay.format(now);
  if (date === today) return "Hoy";
  const yesterday = toDate(today);
  yesterday.setUTCDate(yesterday.getUTCDate() - 1);
  if (date === yesterday.toISOString().slice(0, 10)) return "Ayer";

  const day = toDate(date);
  const label = `${capitalize(weekday.format(day))} ${day.getUTCDate()} ${shortMonth.format(day).replace(".", "")}`;
  return date.slice(0, 4) === today.slice(0, 4) ? label : `${label} ${date.slice(0, 4)}`;
}

/** "2026-11" → "Noviembre" */
export function monthLabel(month: string) {
  return capitalize(monthName.format(toDate(`${month}-01`)));
}
