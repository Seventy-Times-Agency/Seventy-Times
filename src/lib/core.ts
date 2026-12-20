/**
 * Seventy Times core (crm-core) — the company's admin panel and CRM.
 *
 * The site is registered in the core as a "marketing website"; its server
 * key can only do three things, all used from here (server-side only, the
 * key never reaches the browser):
 *   - POST /website/submissions  lead / callback / chat lead / review.
 *     A lead becomes a company + contact + deal in the sales pipeline and
 *     pings the team; a review waits for moderation in the core.
 *   - POST /website/events       page views and funnel events (analytics
 *     on the core's "Сайт" tab).
 *   - GET  /website/reviews      published reviews for the Testimonials
 *     section (no deploy needed to publish one).
 *
 * Env: CORE_API_URL (core or its admin origin, `/api/v1` is appended),
 * CORE_API_KEY (`crm_pk_…`, shown once when the site is connected).
 * Without them every helper is a no-op that returns false / null, so the
 * site works exactly as before.
 */

import { fetchWithTimeout } from "@/lib/fetchWithTimeout";

const TIMEOUT_MS = 6000;

function config(): { base: string; key: string } | null {
  const url = process.env.CORE_API_URL?.trim();
  const key = process.env.CORE_API_KEY?.trim();
  if (!url || !key) return null;
  return { base: `${url.replace(/\/+$/, "").replace(/\/api\/v1$/, "")}/api/v1`, key };
}

export function isCoreConfigured(): boolean {
  return config() !== null;
}

async function call(
  path: string,
  init: { method?: string; body?: unknown; idempotencyKey?: string; timeoutMs?: number } = {},
): Promise<Response | null> {
  const cfg = config();
  if (!cfg) return null;
  const headers: Record<string, string> = {
    Authorization: `Bearer ${cfg.key}`,
    Accept: "application/json",
  };
  if (init.body !== undefined) headers["Content-Type"] = "application/json";
  if (init.idempotencyKey) headers["Idempotency-Key"] = init.idempotencyKey.slice(0, 100);
  return fetchWithTimeout(`${cfg.base}${path}`, {
    method: init.method ?? (init.body !== undefined ? "POST" : "GET"),
    headers,
    body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
    timeoutMs: init.timeoutMs ?? TIMEOUT_MS,
    cache: "no-store",
  });
}

export type CoreSubmission = {
  kind: "lead" | "callback" | "review";
  channel?: "form" | "chat";
  name: string;
  contact?: string;
  phone?: string;
  business?: string;
  message?: string;
  package?: string;
  budget?: string;
  role?: string;
  location?: string;
  locale?: string;
  page?: string;
  duplicate?: boolean;
  utm?: Record<string, string>;
  /** The site's id for this lead (form eventId): repeats are deduped by it
   *  and a later addendum (quiz after step 1) finds the same lead with it. */
  external_id?: string;
  /** Telegram / WhatsApp / Viber / call / email. */
  preferred_channel?: string;
  /** Quiz answers, question → answer. */
  answers?: Record<string, string | string[]>;
};

export type CoreAddendum = Partial<
  Pick<
    CoreSubmission,
    | "name"
    | "contact"
    | "phone"
    | "business"
    | "message"
    | "package"
    | "budget"
    | "preferred_channel"
    | "answers"
    | "locale"
    | "page"
    | "utm"
  >
> & { kind?: "lead" | "callback" };

/**
 * Add the quiz answers (or any later details) to a lead the core already
 * has, found by the site's id. Fields land on the same lead and deal plus a
 * note in the CRM. Pass name + contact too: if the addendum wins the race
 * against the first push, the core creates the lead from it.
 */
export async function pushAddendumToCore(
  externalId: string,
  addendum: CoreAddendum,
): Promise<boolean> {
  try {
    const res = await call(
      `/website/submissions/by-external/${encodeURIComponent(externalId.slice(0, 64))}`,
      { method: "PATCH", body: addendum },
    );
    if (!res) return false;
    if (!res.ok) {
      console.error("[CORE] addendum rejected", { status: res.status });
      return false;
    }
    return true;
  } catch (err) {
    console.error("[CORE] addendum failed", {
      reason: err instanceof Error ? err.message : "unknown",
    });
    return false;
  }
}

/** Send a lead / review to the core. True when the core stored it. */
export async function pushSubmissionToCore(
  submission: CoreSubmission,
  idempotencyKey?: string,
): Promise<boolean> {
  try {
    const res = await call("/website/submissions", {
      body: submission,
      idempotencyKey,
    });
    if (!res) return false;
    if (!res.ok) {
      console.error("[CORE] submission rejected", { status: res.status });
      return false;
    }
    return true;
  } catch (err) {
    console.error("[CORE] submission failed", {
      reason: err instanceof Error ? err.message : "unknown",
    });
    return false;
  }
}

export type CoreEvent = {
  name: string;
  visitor_id?: string;
  session_id?: string;
  path?: string;
  referrer?: string;
  utm?: Record<string, string>;
  device?: string;
  locale?: string;
  props?: Record<string, string | number | boolean>;
};

/** Forward a batch of visitor events. Fire-and-forget; never throws. */
export async function pushEventsToCore(
  events: CoreEvent[],
  country?: string,
): Promise<boolean> {
  if (events.length === 0) return true;
  try {
    const res = await call("/website/events", {
      body: { events: events.slice(0, 50), country },
      timeoutMs: 4000,
    });
    return Boolean(res?.ok);
  } catch {
    return false;
  }
}

export type CoreReview = {
  id: string;
  name: string;
  role?: string | null;
  location?: string | null;
  content: string;
};

/**
 * Published reviews from the core, cached by Next for 10 minutes (ISR).
 * Null when the core isn't configured or unreachable — callers fall back
 * to the static list in data/reviews.ts.
 */
export async function fetchPublishedReviews(): Promise<CoreReview[] | null> {
  const cfg = config();
  if (!cfg) return null;
  try {
    const res = await fetch(`${cfg.base}/website/reviews`, {
      headers: { Authorization: `Bearer ${cfg.key}`, Accept: "application/json" },
      next: { revalidate: 600, tags: ["core-reviews"] },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    const data: unknown = await res.json();
    if (!Array.isArray(data)) return null;
    return data
      .filter(
        (r): r is CoreReview =>
          typeof r === "object" &&
          r !== null &&
          typeof (r as CoreReview).id === "string" &&
          typeof (r as CoreReview).name === "string" &&
          typeof (r as CoreReview).content === "string",
      )
      .map((r) => ({
        id: r.id,
        name: r.name,
        role: r.role ?? null,
        location: r.location ?? null,
        content: r.content,
      }));
  } catch {
    return null;
  }
}
