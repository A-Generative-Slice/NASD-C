export type AnalyticsEventName =
  | 'ref_keyword_landed'
  | 'lead_form_submit_start'
  | 'lead_form_submit_success'
  | 'lead_form_submit_error'
  | 'whatsapp_click'
  | 'phone_click'
  | 'email_click'
  | 'discipline_select'
  | 'cad_lab_interact'
  | 'dossier_open'
  | 'stage_select'
  | 'faq_toggle'
  | 'privacy_policy_click';

type EventParams = Record<string, string | number | boolean | undefined>;

const REF_STORAGE_KEY = 'nas_ref_keyword';

declare global {
  interface Window {
    dataLayer?: Array<Record<string, unknown>>;
    gtag?: (command: string, target: string, params?: EventParams) => void;
    fbq?: (command: string, eventName: string, params?: EventParams) => void;
    clarity?: (command: string, keyOrEvent: string, value?: string) => void;
  }
}

const META_STANDARD_EVENTS: Partial<Record<AnalyticsEventName, string>> = {
  lead_form_submit_success: 'Lead',
  whatsapp_click: 'Contact',
  phone_click: 'Contact',
};

/**
 * Provider-agnostic conversion & engagement tracker.
 * Emits GA4's recommended standard `generate_lead` event on form success so
 * conversion reporting works out of the box once GA4 (gtag), GTM (dataLayer),
 * Meta Pixel (fbq), or Clarity tags are enabled in index.html.
 */
export function trackEvent(name: AnalyticsEventName, params: EventParams = {}): void {
  if (typeof window === 'undefined') return;

  const isLeadSuccess = name === 'lead_form_submit_success';
  const gaEventName = isLeadSuccess ? 'generate_lead' : name;
  const payload: EventParams = isLeadSuccess
    ? { currency: 'INR', ...params }
    : params;

  try {
    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({ event: gaEventName, custom_event: name, ...payload });
    }
    if (typeof window.gtag === 'function') {
      window.gtag('event', gaEventName, payload);
    }
    if (typeof window.fbq === 'function') {
      const metaEvent = META_STANDARD_EVENTS[name];
      if (metaEvent) {
        window.fbq('track', metaEvent, { ...payload, custom_name: name });
      } else {
        window.fbq('trackCustom', name, payload);
      }
    }
    if (typeof window.clarity === 'function') {
      window.clarity('event', gaEventName);
    }
  } catch {
    // Never interrupt user flows if a blocker or tag throws.
  }
}

/**
 * Tags session recordings (Clarity) and GA4 user properties so Reel attribution
 * keywords and project scopes can be filtered in heatmaps and funnels.
 */
export function setAttributionTag(key: string, value: string): void {
  if (typeof window === 'undefined' || !key || !value) return;

  try {
    if (typeof window.clarity === 'function') {
      window.clarity('set', key, value);
    }
    if (typeof window.gtag === 'function') {
      window.gtag('set', 'user_properties', { [key]: value });
    }
  } catch {
    // Silent no-op when unconfigured or blocked.
  }
}

export function persistRefKeyword(keyword: string): void {
  if (typeof window === 'undefined') return;
  const clean = keyword.trim().toUpperCase();
  if (!clean) return;
  try {
    window.sessionStorage.setItem(REF_STORAGE_KEY, clean);
  } catch {
    // Ignore storage access restrictions.
  }
}

export function readPersistedRefKeyword(): string {
  if (typeof window === 'undefined') return '';
  try {
    return (window.sessionStorage.getItem(REF_STORAGE_KEY) || '').trim().toUpperCase();
  } catch {
    return '';
  }
}
