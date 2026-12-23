// Months are "2026-11" and API dates "2026-11-15". Both are read and printed as UTC so no
// time zone can move the day; only "what month is it" depends on Buenos Aires.
const buenosAiresDay = new Intl.DateTimeFormat("en-CA", { timeZone: "America/Argentina/Buenos_Aires" });
const longMonth = new Intl.DateTimeFormat("es-AR", { month: "long", timeZone: "UTC" });
const shortMonth = new Intl.DateTimeFormat("es-AR", { month: "short", timeZone: "UTC" });

const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);

/** The month (0-based index, may overflow into other years) as a UTC date. */
function monthDate(month: string, offset = 0, day = 1) {
  const [year, number] = month.split("-").map(Number);
  return new Date(Date.UTC(year, number - 1 + offset, day));
}

export function currentMonth(now = new Date()) {
  return buenosAiresDay.format(now).slice(0, 7);
}

export function addMonths(month: string, offset: number) {
  return monthDate(month, offset).toISOString().slice(0, 7);
}

export const firstDay = (month: string) => `${month}-01`;

export const lastDay = (month: string) => monthDate(month, 1, 0).toISOString().slice(0, 10);

export const daysInMonth = (month: string) => monthDate(month, 1, 0).getUTCDate();

export const dayOfMonth = (date: string) => Number(date.slice(8, 10));

/** "noviembre" */
export const monthName = (month: string) => longMonth.format(monthDate(month));

/** "nov" */
export const monthAbbreviation = (month: string) => shortMonth.format(monthDate(month)).slice(0, 3);

/** "Noviembre 2026" */
export const monthTitle = (month: string) => `${capitalize(monthName(month))} ${month.slice(0, 4)}`;

/** "Nov" */
export const monthShortTitle = (month: string) => capitalize(monthAbbreviation(month));
