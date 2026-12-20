import Anthropic from "@anthropic-ai/sdk";
import { NextResponse } from "next/server";
import { randomUUID } from "node:crypto";
import {
  createLeakGuard,
  HOLDBACK,
  LEAK_REPLY,
} from "@/lib/vanessaGuard";
import { getSystemPrompt, VANESSA_RULES } from "@/lib/systemPrompt";
import { stripMoods } from "@/lib/vanessaMood";
import { fbcFromClickId, geoFromHeaders, parseFbCookies } from "@/lib/metaCapi";
import { sanitizeUtm } from "@/lib/utm";
import {
  checkOrigin,
  enforceBodyLimit,
  forbiddenOriginResponse,
  getClientIp,
  isFirstSeen,
  normalizeContactKey,
  rateLimit,
  rateLimitResponse,
} from "@/lib/apiGuard";
import { deliverLead, isAnyLeadChannelConfigured } from "@/lib/leadDelivery";
import { isLeadBudget, isLeadPackage } from "@/lib/leadDraft";
import { isPlausibleContact } from "@/lib/contactValidation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

// Reuse one SDK client across requests rather than constructing a new
// one per call. Keyed on the API key so a rotated env var still applies.
let cachedAnthropic: { key: string; client: Anthropic } | null = null;
function getAnthropic(apiKey: string): Anthropic {
  if (!cachedAnthropic || cachedAnthropic.key !== apiKey) {
    cachedAnthropic = { key: apiKey, client: new Anthropic({ apiKey }) };
  }
  return cachedAnthropic.client;
}

type IncomingMessage = {
  role: "user" | "assistant";
  content: string;
};

const MAX_HISTORY = 20;
const MAX_CONTENT_LENGTH = 4000;
// Cap how many tool round-trips we let Vanessa take per request, so a
// misbehaving model can't loop the lead pipeline indefinitely.
const MAX_TOOL_ROUNDS = 3;

// Default model + allow-list of cheap chat-tier models. A typo or an
// accidental Opus/Fable in ANTHROPIC_MODEL would silently multiply the
// per-token bill, so anything outside this set is ignored in favour of
// the default. Keep this to Sonnet/Haiku-tier ids only.
const DEFAULT_MODEL = "claude-sonnet-4-6";
const ALLOWED_MODELS = new Set([
  "claude-sonnet-4-6",
  "claude-haiku-4-5",
]);

function pickModel(): string {
  const requested = process.env.ANTHROPIC_MODEL;
  if (!requested) return DEFAULT_MODEL;
  if (ALLOWED_MODELS.has(requested)) return requested;
  console.warn(
    `[CHAT] ignoring ANTHROPIC_MODEL="${requested}" — not in the allowed ` +
      `cheap-model set; falling back to ${DEFAULT_MODEL}`,
  );
  return DEFAULT_MODEL;
}

// Lead spam guard for the submit_lead tool: 3/hour/IP — deliberately
// stricter than /api/lead's 5/hour form budget, since a prompt-injected
// Vanessa is the cheaper spam vector. Keeps a visitor from fanning out
// leads through the chat to bypass the form's rate limit.
const CHAT_LEAD_LIMIT = 3;
const CHAT_LEAD_WINDOW_MS = 60 * 60_000;

const LEAD_LIMITS = {
  name: 100,
  contact: 200,
  business: 500,
  request: 2000,
};

// Tools Vanessa can call to actually move a lead to the team instead of
// just telling the visitor to fill a form herself.
const TOOLS: Anthropic.Tool[] = [
  {
    name: "submit_lead",
    description:
      "Send a qualified lead straight to the Seventy Times team (Telegram + " +
      "CRM + email). Call this ONLY after the visitor has explicitly given " +
      "their name and a contact (email, @username, or phone) and agreed to " +
      "be contacted. Never invent contact details. After it succeeds, " +
      "confirm to the visitor that the team will reach out.",
    input_schema: {
      type: "object",
      properties: {
        name: {
          type: "string",
          description: "The visitor's name, as they gave it.",
        },
        contact: {
          type: "string",
          description:
            "Best way to reach them: email, @username (Telegram/Instagram), " +
            "or phone number — exactly as the visitor provided it.",
        },
        business: {
          type: "string",
          description:
            "What the visitor does — niche / company / product. Summarise " +
            "from the conversation.",
        },
        request: {
          type: "string",
          description:
            "A concise summary of what the visitor wants and any relevant " +
            "context surfaced in the chat (goals, channels, geo).",
        },
        package: {
          type: "string",
          enum: ["not_sure", "standalone", "ads", "site", "ai_bot"],
          description:
            "Which service interest fits best, if it became clear in the chat.",
        },
        budget: {
          type: "string",
          enum: ["not_sure", "under_1k", "1k_3k", "3k_10k", "10k_plus"],
          description: "Monthly budget range, if the visitor indicated one.",
        },
      },
      required: ["name", "contact", "request"],
    },
  },
  {
    name: "open_lead_form",
    description:
      "Open the full lead form on the visitor's screen. Use this when the " +
      "visitor would rather fill in a form than leave their details in the " +
      "chat. After calling it, briefly tell them the form is open.",
    input_schema: {
      type: "object",
      properties: {},
    },
  },
];

function isValidMessage(m: unknown): m is IncomingMessage {
  return (
    typeof m === "object" &&
    m !== null &&
    "role" in m &&
    "content" in m &&
    ((m as IncomingMessage).role === "user" ||
      (m as IncomingMessage).role === "assistant") &&
    typeof (m as IncomingMessage).content === "string"
  );
}

type ToolOutcome = {
  /** Text fed back to Claude as the tool_result content. */
  text: string;
  /** Marks the tool_result as an error so Claude recovers gracefully. */
  isError?: boolean;
  /** Optional signal forwarded to the widget (e.g. open the form). */
  action?: "open_form" | "lead_captured";
  /** Shared Lead event id — the widget fires the browser Pixel with it so
   *  Meta dedupes the browser and server (CAPI) events. */
  eventId?: string;
};

export async function POST(req: Request) {
  if (!checkOrigin(req)) return forbiddenOriginResponse();

  const tooBig = enforceBodyLimit(req, 64 * 1024);
  if (tooBig) return tooBig;

  const ip = getClientIp(req);
  const rl = await rateLimit(`chat:${ip}`, 20, 60_000);
  if (!rl.ok) return rateLimitResponse(rl);

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return NextResponse.json(
      { error: "NOT_CONFIGURED" },
      { status: 500 }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "INVALID_JSON" }, { status: 400 });
  }

  const rawMessages =
    body && typeof body === "object" && "messages" in body
      ? (body as { messages: unknown }).messages
      : null;

  if (!Array.isArray(rawMessages) || rawMessages.length === 0) {
    return NextResponse.json(
      { error: "MISSING_MESSAGES" },
      { status: 400 }
    );
  }

  const messages: IncomingMessage[] = rawMessages
    .filter(isValidMessage)
    .slice(-MAX_HISTORY)
    .map((m) => ({
      role: m.role,
      content: m.content.slice(0, MAX_CONTENT_LENGTH),
    }));

  if (messages.length === 0) {
    return NextResponse.json(
      { error: "MISSING_MESSAGES" },
      { status: 400 }
    );
  }

  // Body wins over cookie — the chat widget sends the active locale
  // explicitly so a mid-session language switch is reflected in Vanessa's
  // very next reply, even if the cookie hasn't been refreshed yet.
  const rawLocale =
    body && typeof body === "object" && "locale" in body
      ? (body as { locale: unknown }).locale
      : null;
  // "ua" is the legacy Ukrainian value (pre-/uk slug); accept and
  // normalize it — cookies live for a year.
  const cookieMatch = req.headers
    .get("cookie")
    ?.match(/(?:^|;\s*)lang=(en|ru|uk|ua)/);
  const picked =
    typeof rawLocale === "string" && /^(en|ru|uk|ua)$/.test(rawLocale)
      ? rawLocale
      : (cookieMatch?.[1] ?? "en");
  const locale = picked === "ua" ? "uk" : picked;

  // Campaign attribution + cookie-banner marketing consent, sent by the
  // chat widget alongside the messages. utm sources a Vanessa-captured
  // lead in Telegram/Notion; adConsent gates the server-side CAPI event
  // (mirrors /api/lead — no consent, no server event).
  const chatUtm = sanitizeUtm(
    body && typeof body === "object" && "utm" in body
      ? (body as { utm: unknown }).utm
      : undefined,
  );
  const adConsent =
    body !== null &&
    typeof body === "object" &&
    (body as Record<string, unknown>).adConsent === true;

  const client = getAnthropic(apiKey);
  const model = pickModel();

  // The system prompt (~7k tokens) is stable across every round and
  // every request, so cache it. Sent as a single text block with
  // cache_control so the agent loop's repeated tool-use rounds (and
  // subsequent requests within the cache TTL) read it from cache
  // instead of re-paying full input price each time.
  //
  // This pinned SDK (0.32.1) only types cache_control under the beta
  // prompt-caching namespace; the GA messages.stream() request type
  // doesn't carry the field. We attach it to a plain text block and
  // send the prompt-caching beta header on the request so the server
  // honours it. The extra property is inert if the server ignores it.
  const systemBlocks: Anthropic.TextBlockParam[] = [
    {
      type: "text",
      text: getSystemPrompt(locale),
      cache_control: { type: "ephemeral" },
    } as Anthropic.TextBlockParam,
  ];

  // Execute one of Vanessa's tool calls. Captures leads through the same
  // fan-out the website forms use, validating the same way `/api/lead`
  // does so a chat lead is held to the same bar as a form lead.
  async function runTool(name: string, input: unknown): Promise<ToolOutcome> {
    if (name === "open_lead_form") {
      return {
        text:
          "The lead form is now open on the visitor's screen. Tell them it's " +
          "ready and the team will get it once they submit.",
        action: "open_form",
      };
    }

    if (name !== "submit_lead") {
      return { text: "Unknown tool.", isError: true };
    }

    const inp = (input ?? {}) as Record<string, unknown>;
    const leadName = typeof inp.name === "string" ? inp.name.trim() : "";
    const contact = typeof inp.contact === "string" ? inp.contact.trim() : "";
    const business =
      typeof inp.business === "string" ? inp.business.trim() : "";
    const request = typeof inp.request === "string" ? inp.request.trim() : "";
    const leadPackage = isLeadPackage(inp.package) ? inp.package : undefined;
    const leadBudget = isLeadBudget(inp.budget) ? inp.budget : undefined;

    if (!leadName || !contact) {
      return {
        text:
          "Cannot submit: the name or contact is missing. Ask the visitor " +
          "for the missing detail — do not make it up.",
        isError: true,
      };
    }
    if (!isPlausibleContact(contact)) {
      return {
        text:
          "The contact doesn't look valid (need an email, an @username, or a " +
          "phone with at least 5 digits). Ask the visitor to confirm it.",
        isError: true,
      };
    }
    if (
      leadName.length > LEAD_LIMITS.name ||
      contact.length > LEAD_LIMITS.contact ||
      business.length > LEAD_LIMITS.business ||
      request.length > LEAD_LIMITS.request
    ) {
      return {
        text: "One of the fields is too long — shorten the summary and retry.",
        isError: true,
      };
    }
    if (!isAnyLeadChannelConfigured()) {
      return {
        text:
          "Lead delivery isn't configured server-side. Apologise and give the " +
          "direct contacts: Telegram @SeventyTimesAgencyBot or email " +
          "info@seventy-times.com.",
        isError: true,
      };
    }

    // Hard cap on leads submitted through the chat tool, mirroring
    // a strict 3/hour/IP budget. Without this a visitor could ask
    // Vanessa to fire lead after lead and bypass the form's own limit.
    const leadRl = await rateLimit(
      `chatlead:${ip}`,
      CHAT_LEAD_LIMIT,
      CHAT_LEAD_WINDOW_MS,
    );
    if (!leadRl.ok) {
      return {
        text:
          "Too many lead submissions from this visitor recently. Do NOT submit " +
          "another lead now. Apologise warmly, say the team already has their " +
          "earlier request and will be in touch, and suggest they reach out " +
          "directly via Telegram @SeventyTimesAgencyBot or email info@seventy-times.com " +
          "if it's urgent.",
        isError: true,
      };
    }

    const dedupKey = `lead-dedup:${normalizeContactKey(contact)}`;
    const isDuplicate = !(await isFirstSeen(dedupKey, 60 * 60_000));

    // Server-generated Lead event id — echoed to the widget below so the
    // browser Pixel fires with the same id and Meta dedupes browser+server.
    const eventId = randomUUID();
    const { fbp, fbc } = parseFbCookies(req.headers.get("cookie"));

    // CAPI context only with cookie-banner consent (mirrors /api/lead).
    const meta = adConsent
      ? {
          eventId,
          email: contact,
          phone: contact,
          name: leadName,
          geo: geoFromHeaders(req.headers),
          externalId: contact.trim().toLowerCase(),
          leadType: "chat",
          clientIp: ip,
          userAgent: req.headers.get("user-agent") ?? undefined,
          fbp,
          fbc: fbc ?? fbcFromClickId(chatUtm?.fbclid),
          sourceUrl: req.headers.get("referer") ?? undefined,
        }
      : undefined;

    const delivered = await deliverLead(
      {
        name: leadName,
        contact,
        business: business || "—",
        request: request || "—",
        package: leadPackage,
        budget: leadBudget,
        utm: chatUtm,
      },
      {
        duplicate: isDuplicate,
        kind: "lead",
        locale,
        source: "chat",
        meta,
      },
    );

    if (!delivered) {
      return {
        text:
          "Delivery failed on every channel. Apologise and give the direct " +
          "contacts: Telegram @SeventyTimesAgencyBot or email info@seventy-times.com.",
        isError: true,
      };
    }

    console.log("[CHAT] lead captured", {
      at: new Date().toISOString(),
      duplicate: isDuplicate,
    });

    return {
      text:
        "Lead delivered to the Seventy Times team. Warmly confirm to the " +
        "visitor that the team has their request and will reach out shortly " +
        "with the pricelist and next steps. Keep it short.",
      action: "lead_captured",
      eventId,
    };
  }

  // Stream Claude's response token-by-token. We forward each text delta
  // as a JSON line ({"text":"..."} or {"done":true} or {"error":"..."}
  // or {"action":"..."}) separated by newlines — simpler than SSE on the
  // client and gives the chat widget the same `read line, act` loop.
  const encoder = new TextEncoder();

  const stream = new ReadableStream({
    async start(controller) {
      // If the client disconnects mid-stream we tear the upstream
      // request down too, so we don't keep paying Anthropic to
      // generate tokens nobody will read.
      const upstreamController = new AbortController();
      const onClientAbort = () => upstreamController.abort();
      req.signal.addEventListener("abort", onClientAbort);

      const send = (payload: unknown) => {
        if (req.signal.aborted) return;
        controller.enqueue(
          encoder.encode(JSON.stringify(payload) + "\n"),
        );
      };

      // The running conversation. Tool round-trips append the assistant's
      // tool_use turn and our tool_result turn here, then we re-stream.
      const convo: Anthropic.MessageParam[] = messages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      let fullReply = "";
      let success = false;

      // Leak guard: the last HOLDBACK characters stay on the server until
      // the reply so far has been checked against the prompt, so a
      // prompt dump is cut before it reaches the browser.
      const guard = createLeakGuard(VANESSA_RULES);
      let released = 0;
      let leaked = false;
      // Mood tags ([[mood:NAME]]) are cut out of the visible text and sent
      // as {"mood"} events; `released` counts visible characters.
      let moodsSent = 0;
      const release = (all: boolean) => {
        const { text, moods } = stripMoods(fullReply, all);
        if (moods.length > moodsSent) {
          send({ mood: moods[moods.length - 1] });
          moodsSent = moods.length;
        }
        const upTo = all ? text.length : text.length - HOLDBACK;
        if (upTo > released) {
          send({ text: text.slice(released, upTo) });
          released = upTo;
        }
      };

      try {
        for (let round = 0; ; round++) {
          const upstream = client.messages.stream(
            {
              model,
              max_tokens: 1500,
              temperature: 0.7,
              system: systemBlocks,
              messages: convo,
              tools: TOOLS,
            },
            {
              signal: upstreamController.signal,
              // Required on this SDK version for the system block's
              // cache_control to take effect server-side.
              headers: { "anthropic-beta": "prompt-caching-2024-07-31" },
            },
          );

          for await (const event of upstream) {
            if (req.signal.aborted) break;
            if (
              event.type === "content_block_delta" &&
              event.delta.type === "text_delta"
            ) {
              fullReply += event.delta.text;
              if (guard.leaks(fullReply)) {
                leaked = true;
                break;
              }
              release(false);
            }
          }

          if (leaked) {
            upstream.abort();
            console.warn("[CHAT] prompt leak blocked");
            send({ replace: LEAK_REPLY[locale as keyof typeof LEAK_REPLY] ?? LEAK_REPLY.en });
            success = true;
            send({ done: true });
            break;
          }
          if (req.signal.aborted) break;
          release(true);

          const finalMsg = await upstream.finalMessage();

          // No tool call (or we've hit the round cap) — we're done.
          if (
            finalMsg.stop_reason !== "tool_use" ||
            round >= MAX_TOOL_ROUNDS
          ) {
            success = true;
            send({ done: true });
            break;
          }

          // Run every tool the model asked for, collect the results, and
          // feed them back so it can produce the follow-up message.
          convo.push({ role: "assistant", content: finalMsg.content });
          const toolResults: Anthropic.ToolResultBlockParam[] = [];
          for (const block of finalMsg.content) {
            if (block.type !== "tool_use") continue;
            const outcome = await runTool(block.name, block.input);
            if (outcome.action) {
              send({
                action: outcome.action,
                ...(outcome.eventId ? { eventId: outcome.eventId } : {}),
              });
            }
            toolResults.push({
              type: "tool_result",
              tool_use_id: block.id,
              content: outcome.text,
              is_error: outcome.isError,
            });
          }
          convo.push({ role: "user", content: toolResults });
        }
      } catch (error) {
        // A client-disconnect abort surfaces here as well — that's
        // expected, not an "upstream error", so don't log it noisily.
        if (req.signal.aborted) {
          // user closed the tab / left the page — silent
        } else {
          const status =
            error instanceof Anthropic.APIError ? error.status : "network";
          console.error("[CHAT] upstream error", { status });
          send({ error: "UPSTREAM_ERROR" });
        }
      } finally {
        req.signal.removeEventListener("abort", onClientAbort);
        try {
          controller.close();
        } catch {
          // controller may already be closed if the client aborted
        }

      }
    },
  });

  return new Response(stream, {
    status: 200,
    headers: {
      "Content-Type": "application/x-ndjson; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Accel-Buffering": "no",
    },
  });
}
