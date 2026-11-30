export type AnalyticsLocation =
  | "nav"
  | "hero"
  | "plan"
  | "programmes"
  | "stories"
  | "faq"
  | "final"
  | "mobile_bar";

export type AnalyticsEventName =
  | "whatsapp_click"
  | "call_click"
  | "graphy_enrol_click"
  | "explore_programmes_click"
  | "path_selected"
  | "story_read_click"
  | "callback_form_submit"
  | "faq_open";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    dataLayer?: unknown[];
  }
}

export function trackEvent(
  eventName: AnalyticsEventName,
  params: { location: AnalyticsLocation; [key: string]: string | number | boolean | undefined }
): void {
  if (typeof window === "undefined") return;

  const utms = getStoredUtmParams();
  const payload = { ...params, ...utms };

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, payload);
  }
}

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"] as const;
const UTM_STORAGE_KEY = "r2r_utm_params";

export function captureUtmParams(): void {
  if (typeof window === "undefined") return;
  try {
    const urlParams = new URLSearchParams(window.location.search);
    const captured: Record<string, string> = {};
    for (const key of UTM_KEYS) {
      const val = urlParams.get(key);
      if (val) captured[key] = val;
    }
    if (Object.keys(captured).length > 0) {
      window.sessionStorage.setItem(UTM_STORAGE_KEY, JSON.stringify(captured));
    }
  } catch {
    // Ignore sessionStorage restrictions
  }
}

export function getStoredUtmParams(): Record<string, string> {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.sessionStorage.getItem(UTM_STORAGE_KEY);
    return raw ? (JSON.parse(raw) as Record<string, string>) : {};
  } catch {
    return {};
  }
}
