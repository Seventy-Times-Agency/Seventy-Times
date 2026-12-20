import { NextResponse, after } from "next/server";
import {
  checkOrigin,
  enforceBodyLimit,
  forbiddenOriginResponse,
  getClientIp,
  isHoneypotTripped,
  rateLimit,
  rateLimitResponse,
  silentSuccessResponse,
} from "@/lib/apiGuard";
import { deliverLeadDetails } from "@/lib/leadDelivery";
import { isLeadBudget, isLeadPackage } from "@/lib/leadDraft";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * POST /api/lead/details — the optional quiz that follows the website
 * lead form. The lead itself (name + contact) was already delivered and
 * counted by /api/lead, which returned `leadId`; this only sends the
 * answers to the team as an addendum quoting that id. No conversion
 * event fires here.
 */

const LIMITS = { name: 100, contact: 200, business: 500, request: 2000 };
const LEAD_ID = /^[A-HJ-NP-Z2-9]{6}$/;

export async function POST(req: Request) {
  if (!checkOrigin(req)) return forbiddenOriginResponse();

  const tooBig = enforceBodyLimit(req, 16 * 1024);
  if (tooBig) return tooBig;

  const ip = getClientIp(req);
  const rl = await rateLimit(`lead-details:${ip}`, 5, 60 * 60_000);
  if (!rl.ok) return rateLimitResponse(rl);

  let body: Record<string, unknown>;
  try {
    const parsed: unknown = await req.json();
    if (typeof parsed !== "object" || parsed === null) throw new Error();
    body = parsed as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  if (isHoneypotTripped(body.website)) return silentSuccessResponse();

  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const leadId = str(body.leadId);
  const eventId = str(body.eventId).slice(0, 100) || undefined;
  const name = str(body.name);
  const contact = str(body.contact);
  const business = str(body.business);
  const request = str(body.request);
  const leadPackage = isLeadPackage(body.package) ? body.package : undefined;
  const leadBudget = isLeadBudget(body.budget) ? body.budget : undefined;

  if (!LEAD_ID.test(leadId) || !name || !contact) {
    return NextResponse.json({ error: "MISSING_FIELDS" }, { status: 400 });
  }
  // Nothing answered: nothing to forward.
  if (
    !business &&
    !request &&
    (!leadPackage || leadPackage === "not_sure") &&
    (!leadBudget || leadBudget === "not_sure")
  ) {
    return NextResponse.json({ ok: true });
  }
  if (
    name.length > LIMITS.name ||
    contact.length > LIMITS.contact ||
    business.length > LIMITS.business ||
    request.length > LIMITS.request
  ) {
    return NextResponse.json({ error: "TOO_LONG" }, { status: 400 });
  }

  after(() =>
    deliverLeadDetails({
      leadId,
      eventId,
      name,
      contact,
      business,
      request,
      package: leadPackage,
      budget: leadBudget,
    }),
  );

  return NextResponse.json({ ok: true });
}
