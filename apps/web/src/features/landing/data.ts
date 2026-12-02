import type { CategoryKey, Expense, InputFormat } from "@expense-bot/ui";

/** One expense sent to the bot in the hero chat demo. */
export interface ChatScenario {
  format: InputFormat;
  /** What the user typed or said. Unused for photos. */
  text?: string;
  /** Store name printed on the receipt (photos only). */
  store?: string;
  /** Voice note length, e.g. "0:05" (audio only). */
  duration?: string;
  amount: number;
  category: CategoryKey;
  description: string;
  /** resiAI's working status while it processes the message. */
  working: string;
}

export const CHAT_SCENARIOS: ChatScenario[] = [
  {
    format: "text",
    text: "uber al centro 3200",
    amount: 3200,
    category: "transport",
    description: "Viaje en Uber al centro",
    working: "Interpretando el mensaje…",
  },
  {
    format: "photo",
    store: "SUPERMERCADO",
    amount: 23890,
    category: "food",
    description: "Compra en supermercado",
    working: "Leyendo el ticket…",
  },
  {
    format: "audio",
    text: "pagué la luz, dieciocho mil",
    duration: "0:05",
    amount: 18000,
    category: "services",
    description: "Factura de luz",
    working: "Transcribiendo el audio…",
  },
  {
    format: "text",
    text: "cine con sofi 9800",
    amount: 9800,
    category: "leisure",
    description: "Cine con Sofi",
    working: "Interpretando el mensaje…",
  },
  {
    format: "photo",
    store: "FARMACIA",
    amount: 7450,
    category: "health",
    description: "Compra en farmacia",
    working: "Leyendo el ticket…",
  },
  {
    format: "audio",
    text: "alquiler de noviembre, trescientos cincuenta mil",
    duration: "0:07",
    amount: 350000,
    category: "housing",
    description: "Alquiler de noviembre",
    working: "Transcribiendo el audio…",
  },
];

/**
 * Steps per scenario: 0 user message, 1 resiAI working, 2–4 expense recorded.
 * One step every CHAT_STEP_MS.
 */
export const CHAT_PHASES = 5;
export const CHAT_STEP_MS = 1500;

/** Waveform bar heights in px for the voice note bubble. */
export const WAVE_HEIGHTS = [10, 18, 26, 14, 22, 28, 16, 8, 20, 26, 12, 18, 24, 10, 16, 22, 14, 8, 18, 12, 20, 10];

export const FORMAT_LABELS: Record<InputFormat, string> = {
  text: "Texto",
  photo: "Foto",
  audio: "Audio",
};

/** Sample data for the web panel preview. Labelled "Datos de ejemplo" on the page. */
export const PANEL_SAMPLE = {
  month: "Noviembre",
  spent: 412380,
  limit: 550000,
  // `share` is the bar width from the design, not the share of `spent`: never announce it.
  categories: [
    { category: "food", amount: 168200, share: 82 },
    { category: "housing", amount: 120000, share: 58 },
    { category: "transport", amount: 64500, share: 32 },
    { category: "leisure", amount: 38900, share: 19 },
  ] satisfies { category: CategoryKey; amount: number; share: number }[],
  recent: [
    { format: "text", amount: 3200, category: "transport", description: "Viaje en Uber al centro", dateLabel: "Hoy" },
    { format: "photo", amount: 23890, category: "food", description: "Compra en supermercado", dateLabel: "Hoy" },
    { format: "audio", amount: 18000, category: "services", description: "Factura de luz", dateLabel: "Ayer" },
  ] satisfies Expense[],
};

export const FAQS = [
  {
    question: "¿Tengo que elegir la categoría?",
    answer:
      "No. resiAI la infiere del mensaje. Si no está seguro, guarda el gasto en Otros y después lo podés cambiar desde el panel.",
  },
  {
    question: "¿Qué pasa si me equivoco en un monto?",
    answer:
      "Podés editar el monto, la descripción y la categoría desde el panel web. La fecha y el mensaje original quedan como registro.",
  },
  {
    question: "¿Funciona con WhatsApp?",
    answer: "Hoy funciona con Telegram. WhatsApp está en camino y vas a poder vincular ambos a la misma cuenta.",
  },
  {
    question: "¿En qué moneda registra los gastos?",
    answer: "En pesos argentinos (ARS), con el monto exacto que mandás.",
  },
];
