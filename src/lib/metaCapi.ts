/**
 * Meta Conversions API (server-side). Sends a `Lead` event straight from
 * our server to Meta, complementing the browser Pixel:
 *   - Server events aren't lost to ad-blockers / iOS / early tab-closes.
 *   - We already hold the lead's real email/phone, so we hash and send them
 *     for high match quality (the "+match rate" the CAPI gateway upsells —
 *     here without any third party).
 *   - Deduplicated against the browser Pixel via a shared `event_id`.
 *
 * Dormant until `META_CAPI_ACCESS_TOKEN` is set (the dataset id defaults to
 * the public pixel id). Like the other side channels it never throws and
 * reports success/failure through its return value.
 */

import { createHash } from "node:crypto";
import { fetchWithTimeout } from "@/lib/fetchWithTimeout";

// Meta Graph API version. Bump when Meta deprecates it (override per env
// with META_GRAPH_VERSION without a deploy of new code).
const GRAPH_VERSION = process.env.META_GRAPH_VERSION || "v26.0";

/** The dataset (a.k.a. pixel) events are attributed to. */
function datasetId(): string | undefined {
  return process.env.META_DATASET_ID || process.env.NEXT_PUBLIC_META_PIXEL_ID;
}

export function isMetaCapiConfigured(): boolean {
  return Boolean(process.env.META_CAPI_ACCESS_TOKEN && datasetId());
}

const sha256 = (v: string): string =>
  createHash("sha256").update(v).digest("hex");

/** SHA-256 of a normalised email — only if the value actually is one. */
function hashEmail(raw: string): string | undefined {
  const e = raw.trim().toLowerCase();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e) ? sha256(e) : undefined;
}

/**
 * SHA-256 of a phone's digits. Only accepts phone-shaped input (digits
 * plus +()-. and spaces) with 7+ digits — otherwise an email or @handle
 * that merely CONTAINS digits ("shop2024_8912345") would produce a hash
 * of a non-existent phone and drag down Meta's match quality.
 */
function hashPhone(raw: string, country?: string): string | undefined {
  const v = raw.trim();
  if (!/^[+()\d][\d\s().-]{5,}$/.test(v)) return undefined;
  let digits = v.replace(/\D/g, "");
  // Meta wants the country code. A bare 10-digit number from a US/CA
  // visitor ("(555) 123-4567") is the common case: prefix the NANP "1".
  if (!v.startsWith("+") && digits.length === 10 && (country === "us" || country === "ca")) {
    digits = `1${digits}`;
  }
  return digits.length >= 7 ? sha256(digits) : undefined;
}

/** Lowercase, strip punctuation/spaces — Meta's rule for names and geo. */
const normText = (v: string): string =>
  v
    .normalize("NFKC")
    .toLowerCase()
    .replace(/[\s\p{P}\p{S}]/gu, "");

const hashText = (v: string | undefined): string | undefined => {
  if (!v) return undefined;
  const n = normText(v);
  return n ? sha256(n) : undefined;
};

/** Split a free-text name into first / last (both optional). */
function splitName(raw: string): { fn?: string; ln?: string } {
  const parts = raw.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return {};
  return {
    fn: hashText(parts[0]),
    ln: parts.length > 1 ? hashText(parts[parts.length - 1]) : undefined,
  };
}

export type MetaGeo = {
  country?: string;
  region?: string;
  city?: string;
  zip?: string;
};

/**
 * Visitor geo from Vercel's edge headers (no lookup, no third party).
 * Country/city/region/zip each add a little to Event Match Quality.
 */
export function geoFromHeaders(h: Headers): MetaGeo {
  const read = (name: string): string | undefined => {
    const v = h.get(name);
    if (!v) return undefined;
    try {
      return decodeURIComponent(v).trim() || undefined;
    } catch {
      return v.trim() || undefined;
    }
  };
  return {
    country: read("x-vercel-ip-country")?.toLowerCase(),
    region: read("x-vercel-ip-country-region")?.toLowerCase(),
    city: read("x-vercel-ip-city"),
    zip: read("x-vercel-ip-postal-code"),
  };
}

/**
 * Build an `fbc` value from a captured `fbclid` when the `_fbc` cookie is
 * missing (the Pixel only writes it after consent, and ad-blockers drop
 * it). Format per Meta: fb.1.<ms timestamp>.<fbclid>.
 */
export function fbcFromClickId(fbclid: string | undefined): string | undefined {
  if (!fbclid || !/^[\w-]{10,500}$/.test(fbclid)) return undefined;
  return `fb.1.${Date.now()}.${fbclid}`;
}

/** Extract Meta's `_fbp` / `_fbc` cookies from a Cookie header (better
 *  match quality when present). */
export function parseFbCookies(cookieHeader: string | null): {
  fbp?: string;
  fbc?: string;
} {
  if (!cookieHeader) return {};
  const grab = (name: string): string | undefined => {
    const m = cookieHeader.match(new RegExp(`(?:^|;\\s*)${name}=([^;]+)`));
    return m ? decodeURIComponent(m[1]) : undefined;
  };
  return { fbp: grab("_fbp"), fbc: grab("_fbc") };
}

export type MetaLeadEvent = {
  /** Shared with the browser Pixel's Lead event so Meta can dedupe. */
  eventId: string;
  /** Raw contact strings — hashed here, only if usable as email/phone. */
  email?: string;
  phone?: string;
  /** Visitor's free-text name; split into first/last and hashed. */
  name?: string;
  geo?: MetaGeo;
  /** Raw stable id of the person (normalised contact) — hashed here. */
  externalId?: string;
  /** Which surface produced the lead: form / callback / chat. */
  leadType?: string;
  clientIp?: string;
  userAgent?: string;
  fbp?: string;
  fbc?: string;
  sourceUrl?: string;
  /** Unix seconds; defaults to now. */
  eventTime?: number;
};

/**
 * Fire a server-side `Lead` conversion. Returns whether Meta accepted it.
 * A no-op (false) when CAPI isn't configured or there's no identifier to
 * match on.
 */
export async function sendMetaLeadEvent(ev: MetaLeadEvent): Promise<boolean> {
  const token = process.env.META_CAPI_ACCESS_TOKEN;
  const id = datasetId();
  if (!token || !id) return false;

  const userData: Record<string, unknown> = {};
  const em = ev.email ? hashEmail(ev.email) : undefined;
  if (em) userData.em = [em];
  const ph = ev.phone ? hashPhone(ev.phone, ev.geo?.country) : undefined;
  if (ph) userData.ph = [ph];
  if (ev.name) {
    const { fn, ln } = splitName(ev.name);
    if (fn) userData.fn = [fn];
    if (ln) userData.ln = [ln];
  }
  const geoHashes = {
    country: hashText(ev.geo?.country),
    st: hashText(ev.geo?.region),
    ct: hashText(ev.geo?.city),
    zp: hashText(ev.geo?.zip),
  };
  for (const [k, v] of Object.entries(geoHashes)) if (v) userData[k] = [v];
  const xid = ev.externalId ? hashText(ev.externalId) : undefined;
  if (xid) userData.external_id = [xid];
  if (ev.clientIp) userData.client_ip_address = ev.clientIp;
  if (ev.userAgent) userData.client_user_agent = ev.userAgent;
  if (ev.fbp) userData.fbp = ev.fbp;
  if (ev.fbc) userData.fbc = ev.fbc;

  // Meta needs a real identifier to attribute the event (geo alone is not
  // one) — skip what we can't match instead of wasting a round-trip.
  const identifiers = ["em", "ph", "external_id", "client_ip_address", "fbp", "fbc"];
  if (!identifiers.some((k) => k in userData)) return false;

  // Events Manager → Test events: set META_CAPI_TEST_EVENT_CODE while
  // verifying, remove it for live traffic.
  const testCode = process.env.META_CAPI_TEST_EVENT_CODE?.trim();

  const payload = {
    data: [
      {
        event_name: "Lead",
        event_time: ev.eventTime ?? Math.floor(Date.now() / 1000),
        event_id: ev.eventId,
        action_source: "website",
        ...(ev.sourceUrl ? { event_source_url: ev.sourceUrl } : {}),
        user_data: userData,
        ...(ev.leadType ? { custom_data: { lead_type: ev.leadType } } : {}),
      },
    ],
    ...(testCode ? { test_event_code: testCode } : {}),
    access_token: token,
  };

  try {
    const res = await fetchWithTimeout(
      `https://graph.facebook.com/${GRAPH_VERSION}/${id}/events`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        timeoutMs: 5000,
      },
    );
    if (!res.ok) {
      // Meta's error object carries no PII (code + message), and it is the
      // only way to tell an expired token (190) from a bad field (100).
      let detail: unknown;
      try {
        const j = (await res.json()) as { error?: { code?: number; message?: string } };
        detail = j.error ? { code: j.error.code, message: j.error.message } : undefined;
      } catch {
        detail = undefined;
      }
      console.error("[CAPI] Meta rejected the event", { status: res.status, detail });
      return false;
    }
    return true;
  } catch (err) {
    console.error("[CAPI] request error", {
      message: err instanceof Error ? err.message : "unknown",
    });
    return false;
  }
}
