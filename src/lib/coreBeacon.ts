/**
 * First-party visitor analytics for the core's «Сайт» tab. Page views and
 * funnel events (`track()` in analytics.ts) are queued here and flushed to
 * our own `/api/track` (which forwards them to the core with the server
 * key). No third-party script, no cookie, no IP stored.
 *
 * Ids:
 *  - session id — random, sessionStorage (one tab until it closes);
 *  - visitor id — random, kept in localStorage only if the visitor
 *    accepted the cookie banner; otherwise it equals the session id, so
 *    without consent nothing outlives the tab.
 * The first referrer + UTM of the session ride along with every event, so
 * the core can attribute a session to its source.
 *
 * SSR-safe and never throws.
 */

import { readConsent } from "@/lib/consent";

const SESSION_KEY = "st-sid-v1";
const SOURCE_KEY = "st-src-v1";
const VISITOR_KEY = "st-vid-v1";
const UTM_PARAMS = ["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content", "gclid", "fbclid"];
const BOT_RE = /bot|crawl|spider|slurp|lighthouse|headless|preview|facebookexternalhit/i;

type QueuedEvent = {
  name: string;
  visitor_id: string;
  session_id: string;
  path: string;
  referrer?: string;
  utm?: Record<string, string>;
  device: string;
  locale?: string;
  props?: Record<string, string | number | boolean>;
};

let queue: QueuedEvent[] = [];
let timer: ReturnType<typeof setTimeout> | null = null;
let listening = false;

function randomId(): string {
  try {
    if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  } catch {
    // fall through
  }
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 12)}`;
}

function sessionId(): string {
  try {
    let id = window.sessionStorage.getItem(SESSION_KEY);
    if (!id) {
      id = randomId();
      window.sessionStorage.setItem(SESSION_KEY, id);
    }
    return id;
  } catch {
    return "nostorage";
  }
}

function visitorId(session: string): string {
  try {
    if (readConsent() !== "accepted") {
      window.localStorage.removeItem(VISITOR_KEY);
      return session;
    }
    let id = window.localStorage.getItem(VISITOR_KEY);
    if (!id) {
      id = randomId();
      window.localStorage.setItem(VISITOR_KEY, id);
    }
    return id;
  } catch {
    return session;
  }
}

/** First-touch source of this session: external referrer + UTM. */
function sessionSource(): { referrer?: string; utm?: Record<string, string> } {
  try {
    const saved = window.sessionStorage.getItem(SOURCE_KEY);
    if (saved) return JSON.parse(saved) as { referrer?: string; utm?: Record<string, string> };
    const params = new URLSearchParams(window.location.search);
    const utm: Record<string, string> = {};
    for (const key of UTM_PARAMS) {
      const v = params.get(key);
      if (v) utm[key] = v.slice(0, 200);
    }
    let referrer: string | undefined;
    if (document.referrer) {
      const ref = new URL(document.referrer);
      if (ref.hostname !== window.location.hostname) referrer = `${ref.protocol}//${ref.hostname}/`;
    }
    const source = { referrer, utm: Object.keys(utm).length ? utm : undefined };
    window.sessionStorage.setItem(SOURCE_KEY, JSON.stringify(source));
    return source;
  } catch {
    return {};
  }
}

function device(): string {
  const w = window.innerWidth || 1024;
  if (/Mobi|Android|iPhone/i.test(navigator.userAgent) || w < 640) return "mobile";
  if (w < 1024) return "tablet";
  return "desktop";
}

function flush(): void {
  if (timer) {
    clearTimeout(timer);
    timer = null;
  }
  if (queue.length === 0) return;
  const batch = queue.slice(0, 50);
  queue = queue.slice(50);
  const body = JSON.stringify({ events: batch });
  try {
    if (navigator.sendBeacon?.("/api/track", new Blob([body], { type: "application/json" }))) return;
  } catch {
    // fall back to fetch
  }
  void fetch("/api/track", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => undefined);
}

/** Queue one event for the core. Flushed in ~2 s or when the tab hides. */
export function queueCoreEvent(
  name: string,
  props?: Record<string, string | number | boolean>,
): void {
  if (typeof window === "undefined") return;
  try {
    if (BOT_RE.test(navigator.userAgent) || (navigator as Navigator & { webdriver?: boolean }).webdriver) return;
    const session = sessionId();
    const source = sessionSource();
    const locale = window.location.pathname.split("/")[1];
    queue.push({
      name,
      visitor_id: visitorId(session),
      session_id: session,
      path: window.location.pathname,
      referrer: source.referrer,
      utm: source.utm,
      device: device(),
      locale: ["en", "ru", "uk"].includes(locale) ? locale : undefined,
      props,
    });
    if (!listening) {
      listening = true;
      window.addEventListener("pagehide", flush);
      document.addEventListener("visibilitychange", () => {
        if (document.visibilityState === "hidden") flush();
      });
    }
    if (queue.length >= 20) flush();
    else if (!timer) timer = setTimeout(flush, 2000);
  } catch {
    // never break the page
  }
}
