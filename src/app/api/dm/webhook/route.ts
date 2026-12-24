/**
 * /api/dm/webhook — Meta webhook for Instagram Direct and Messenger, where
 * Vanessa answers when the team doesn't. Setup: docs/VANESSA-DM.md.
 *
 * Called by Meta, not by our pages, so instead of the origin check it
 * verifies the HMAC signature. Meta wants a fast 200; the wait for a human
 * and the reply itself run in `after()`.
 */
import { after, NextResponse } from "next/server";
import { enforceBodyLimit } from "@/lib/apiGuard";
import { dmMode, handleEvent } from "@/lib/dm/conversation";
import { isSignatureValid, isVerifyTokenValid, parseWebhook } from "@/lib/dm/meta";
import { getDmStore } from "@/lib/dm/store";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
// Up to 3 minutes of head start for the team plus writing the reply.
export const maxDuration = 300;

/** Meta's handshake when the webhook URL is saved in the app dashboard. */
export function GET(req: Request) {
  const params = new URL(req.url).searchParams;
  if (
    params.get("hub.mode") !== "subscribe" ||
    !isVerifyTokenValid(params.get("hub.verify_token"))
  ) {
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  return new Response(params.get("hub.challenge") ?? "", {
    headers: { "Content-Type": "text/plain" },
  });
}

export async function POST(req: Request) {
  const tooBig = enforceBodyLimit(req, 256 * 1024);
  if (tooBig) return tooBig;

  const raw = await req.text();
  if (!isSignatureValid(raw, req.headers.get("x-hub-signature-256"))) {
    console.warn("[DM] webhook with a bad signature");
    return NextResponse.json({ error: "FORBIDDEN" }, { status: 403 });
  }
  if (dmMode() === "off") return NextResponse.json({ ok: true });

  let body: unknown;
  try {
    body = JSON.parse(raw);
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  const store = getDmStore();
  if (!store) {
    console.error("[DM] Redis is not configured, Vanessa stays silent");
    return NextResponse.json({ ok: true });
  }

  const deps = {
    store,
    now: Date.now,
    sleep: (ms: number) => new Promise<void>((done) => setTimeout(done, ms)),
  };
  for (const event of parseWebhook(body)) {
    after(() =>
      handleEvent(event, deps).catch((err) =>
        console.error("[DM] event failed", {
          type: event.type,
          reason: err instanceof Error ? err.message : "unknown",
        }),
      ),
    );
  }
  return NextResponse.json({ ok: true });
}
