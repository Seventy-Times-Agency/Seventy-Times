/**
 * Lightweight, privacy-friendly event tracking. Pushes events onto
 * `window.dataLayer` — the GTM / GA4 convention — so a tag manager (or
 * any listener) can pick them up without us bundling a vendor SDK.
 *
 * Third-party tags only fire under consent: the dataLayer is an in-page
 * array, and GA / the Meta Pixel obey their consent modes. The one
 * network call made regardless of consent is our own first-party beacon to
 * /api/track (the core's «Сайт» analytics): no cookie, no IP forwarded,
 * and without consent its ids live only as long as the tab.
 *
 * SSR-safe: a no-op when there's no `window` (server render / build).
 */

import { queueCoreEvent } from "@/lib/coreBeacon";

declare global {
  interface Window {
    dataLayer?: Record<string, unknown>[];
  }
}

// Events that mean "a lead was captured". These are forwarded to the Meta
// Pixel as the standard `Lead` conversion so ad campaigns can optimize for
// real enquiries instead of raw page views. Consent-wise: the pixel loads
// in a `consent revoke` state (see TagManager), so a Lead fired before
// acceptance is only QUEUED in-page and transmits solely if the visitor
// later grants consent — nothing leaves the browser before that.
const LEAD_EVENTS = new Set([
  "lead_submit",
  "callback_submit",
  "chat_lead_captured",
]);

// Funnel steps forwarded to the Pixel as custom events — they build
// retargeting audiences ("opened the form but didn't submit") and show
// where the funnel leaks, without competing with `Lead` for optimisation.
const PIXEL_CUSTOM_EVENTS: Record<string, string> = {
  lead_form_open: "OpenLeadForm",
  callback_open: "OpenCallbackForm",
  chat_open: "OpenChat",
};

// dataLayer event -> GA4 event name.
const GA_EVENTS: Record<string, string> = {
  lead_submit: "generate_lead",
  callback_submit: "generate_lead",
  chat_lead_captured: "generate_lead",
  lead_form_open: "open_lead_form",
  callback_open: "open_callback_form",
  chat_open: "open_chat",
};

/**
 * Generate an id shared between a browser Pixel event and its server-side
 * CAPI twin (Meta dedupes on it). `crypto.randomUUID` is only available in
 * secure contexts + newer browsers, and throwing here would strand a form
 * mid-submit — so fall back to a random hex id rather than ever throwing.
 */
export function newEventId(): string {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
      return crypto.randomUUID();
    }
  } catch {
    // fall through to the manual id
  }
  return `ev-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

export function track(
  event: string,
  props?: Record<string, string | number | boolean>,
  // Shared with the server-side CAPI event so Meta dedupes the two. Pass
  // the same id that goes to /api/lead (forms) or arrives on the chat's
  // `lead_captured` action.
  eventId?: string,
): void {
  if (typeof window === "undefined") return;
  try {
    const layer = (window.dataLayer ??= []);
    layer.push({ event, ...props });

    // First-party funnel analytics for the core's «Сайт» tab (no cookie,
    // no third party; see lib/coreBeacon.ts).
    queueCoreEvent(event, props);

    // GA4 / Google Ads via the Google tag. `gtag` exists only when a Google
    // tag is configured (TagManager), and it obeys Consent Mode, so this is
    // a no-op for visitors who didn't accept. Leads go out as the
    // recommended `generate_lead` (marked as a key event in GA4 and
    // imported into Google Ads as the conversion).
    const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
    if (typeof g === "function") {
      const ga = GA_EVENTS[event];
      if (ga) g("event", ga, { lead_source: event, ...props });
    }

    // Forward lead conversions to the Meta Pixel when it's present. Typed
    // via a local cast — `fbq` is declared globally in TagManager.tsx, and
    // re-declaring it here would clash on interface merge.
    if (LEAD_EVENTS.has(event)) {
      const w = window as unknown as {
        fbq?: (...args: unknown[]) => void;
      };
      if (typeof w.fbq === "function") {
        const params = { content_category: event };
        if (eventId) w.fbq("track", "Lead", params, { eventID: eventId });
        else w.fbq("track", "Lead", params);
      }
    } else if (PIXEL_CUSTOM_EVENTS[event]) {
      const w = window as unknown as {
        fbq?: (...args: unknown[]) => void;
      };
      if (typeof w.fbq === "function") {
        w.fbq("trackCustom", PIXEL_CUSTOM_EVENTS[event]);
      }
    }
  } catch {
    // Never let analytics break the page.
  }
}
