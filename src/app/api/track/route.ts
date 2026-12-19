import { NextResponse, after } from "next/server";
import {
  checkOrigin,
  enforceBodyLimit,
  forbiddenOriginResponse,
  getClientIp,
  rateLimit,
} from "@/lib/apiGuard";
import { isCoreConfigured, pushEventsToCore, type CoreEvent } from "@/lib/core";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * First-party analytics sink: the browser beacon (lib/coreBeacon.ts) posts
 * batches of page views / funnel events here, and we forward them to the
 * core with the server key. The visitor's IP is used only for the rate
 * limit and never forwarded; the country comes from Vercel's geo header.
 * Always answers 204 — analytics must never surface errors to visitors.
 */

const NAME_RE = /^[a-z][a-z0-9_]{0,39}$/;
const ID_RE = /^[A-Za-z0-9_\-.]{4,64}$/;
const DEVICES = new Set(["mobile", "tablet", "desktop"]);
const BOT_RE = /bot|crawl|spider|slurp|lighthouse|headless|preview/i;

const str = (v: unknown, max: number): string | undefined =>
  typeof v === "string" && v.trim() ? v.trim().slice(0, max) : undefined;

function cleanUtm(raw: unknown): Record<string, string> | undefined {
  if (typeof raw !== "object" || raw === null) return undefined;
  const out: Record<string, string> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>).slice(0, 10)) {
    if (/^[a-z_]{1,20}$/.test(k) && typeof v === "string" && v) out[k] = v.slice(0, 200);
  }
  return Object.keys(out).length ? out : undefined;
}

function cleanProps(raw: unknown): CoreEvent["props"] {
  if (typeof raw !== "object" || raw === null) return undefined;
  const out: Record<string, string | number | boolean> = {};
  for (const [k, v] of Object.entries(raw as Record<string, unknown>).slice(0, 10)) {
    if (typeof v === "string") out[k.slice(0, 40)] = v.slice(0, 120);
    else if (typeof v === "number" || typeof v === "boolean") out[k.slice(0, 40)] = v;
  }
  return Object.keys(out).length ? out : undefined;
}

function cleanEvent(raw: unknown): CoreEvent | null {
  if (typeof raw !== "object" || raw === null) return null;
  const e = raw as Record<string, unknown>;
  const name = str(e.name, 40);
  if (!name || !NAME_RE.test(name)) return null;
  const visitor = str(e.visitor_id, 64);
  const session = str(e.session_id, 64);
  const path = str(e.path, 300);
  return {
    name,
    visitor_id: visitor && ID_RE.test(visitor) ? visitor : undefined,
    session_id: session && ID_RE.test(session) ? session : undefined,
    path: path?.startsWith("/") ? path : undefined,
    referrer: str(e.referrer, 500),
    utm: cleanUtm(e.utm),
    device: typeof e.device === "string" && DEVICES.has(e.device) ? e.device : undefined,
    locale: str(e.locale, 8),
    props: cleanProps(e.props),
  };
}

const noContent = () => new NextResponse(null, { status: 204 });

export async function POST(req: Request) {
  if (!checkOrigin(req)) return forbiddenOriginResponse();
  const tooBig = enforceBodyLimit(req, 32 * 1024);
  if (tooBig) return tooBig;
  if (!isCoreConfigured()) return noContent();
  if (BOT_RE.test(req.headers.get("user-agent") ?? "")) return noContent();

  const rl = await rateLimit(`track:${getClientIp(req)}`, 120, 60_000);
  if (!rl.ok) return noContent();

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return noContent();
  }
  const raw = (body as { events?: unknown } | null)?.events;
  if (!Array.isArray(raw)) return noContent();
  const events = raw
    .slice(0, 50)
    .map(cleanEvent)
    .filter((e): e is CoreEvent => e !== null);
  if (events.length === 0) return noContent();

  const cc = req.headers.get("x-vercel-ip-country") ?? undefined;
  const country = cc && /^[A-Z]{2}$/.test(cc) ? cc : undefined;
  after(() => pushEventsToCore(events, country));
  return noContent();
}
