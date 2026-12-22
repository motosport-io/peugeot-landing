/**
 * מנגנון אירועים מרכזי. כרגע לא נשלח ולא נשמר דבר:
 * אירועים יוצאים רק אחרי שמחברים יעד באמצעות connectAnalytics,
 * בהתאם להגדרות הפרטיות וההסכמה שיאושרו.
 */
export type AnalyticsEvent =
  | { name: "model_view"; model: string }
  | { name: "model_select"; model: string }
  | { name: "color_select"; model: string; color: string }
  | { name: "whatsapp_click"; model?: string; color?: string }
  | { name: "specs_open"; model: string }
  | { name: "dlb_click"; model: string };

export type Utm = Partial<Record<(typeof UTM_KEYS)[number], string>>;
type Destination = (event: AnalyticsEvent, utm: Utm) => void;

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"] as const;
const DUPLICATE_WINDOW_MS = 500;

let destination: Destination | null = null;
let utm: Utm | null = null;
let last = { key: "", at: 0 };

export function connectAnalytics(send: Destination) {
  destination = send;
}

/** פרמטרי הקמפיין של הכניסה הנוכחית, נשמרים בזיכרון העמוד בלבד. */
export function captureUtm(search = window.location.search) {
  if (utm) return utm;
  const params = new URLSearchParams(search);
  utm = {};
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) utm[key] = value;
  }
  return utm;
}

export function track(event: AnalyticsEvent) {
  if (!destination) return;
  const key = JSON.stringify(event);
  const now = Date.now();
  if (key === last.key && now - last.at < DUPLICATE_WINDOW_MS) return;
  last = { key, at: now };
  destination(event, captureUtm());
}
