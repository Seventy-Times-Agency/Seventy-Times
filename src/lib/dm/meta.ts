/**
 * Meta side of Vanessa's DMs: webhook signature, event parsing and the
 * Send API for Instagram Direct (Instagram Login) and Messenger.
 */
import { createHash, createHmac, timingSafeEqual } from "node:crypto";
import { fetchWithTimeout } from "@/lib/fetchWithTimeout";
import type { DmStore } from "./store";

export type DmChannel = "instagram" | "messenger";

const GRAPH_VERSION = process.env.META_GRAPH_VERSION ?? "v26.0";
const HOSTS: Record<DmChannel, string> = {
  instagram: "https://graph.instagram.com",
  messenger: "https://graph.facebook.com",
};
const TIMEOUT_MS = 7000;
const DAY_MS = 86_400_000;

/* ── webhook ─────────────────────────────────────────────────────────── */

const safeEqual = (a: string, b: string) => {
  const [x, y] = [Buffer.from(a), Buffer.from(b)];
  return x.length === y.length && timingSafeEqual(x, y);
};

/**
 * Meta's docs don't say which secret signs Instagram Login webhooks (the
 * app's or the Instagram product's), so either configured one is accepted.
 */
export function isSignatureValid(rawBody: string, header: string | null): boolean {
  if (!header?.startsWith("sha256=")) return false;
  return [process.env.META_APP_SECRET, process.env.INSTAGRAM_APP_SECRET]
    .map((s) => s?.trim())
    .filter((s): s is string => Boolean(s))
    .some((secret) =>
      safeEqual(
        header,
        `sha256=${createHmac("sha256", secret).update(rawBody).digest("hex")}`,
      ),
    );
}

export function isVerifyTokenValid(token: string | null): boolean {
  const expected = process.env.META_WEBHOOK_VERIFY_TOKEN?.trim();
  return Boolean(expected && token && safeEqual(token, expected));
}

export type AdReferral = { adId?: string; adTitle?: string };

export type DmEvent = {
  channel: DmChannel;
  /** The client's id in this channel (IGSID / PSID). */
  userId: string;
  mid: string;
  at: number;
} & (
  | { type: "inbound"; text: string; referral?: AdReferral }
  /** Sent from our account: by Vanessa, a teammate or a Meta auto-reply. */
  | { type: "echo"; text: string }
  | { type: "deleted" }
);

type Obj = Record<string, unknown>;
const obj = (v: unknown): Obj =>
  typeof v === "object" && v !== null ? (v as Obj) : {};
const arr = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const str = (v: unknown): string => (typeof v === "string" ? v : "");

const ATTACHMENTS: Record<string, string> = {
  image: "a photo",
  video: "a video",
  audio: "a voice message",
  file: "a file",
  ig_post: "an Instagram post",
  post: "a post",
  reel: "a reel",
  ig_reel: "a reel",
  ephemeral: "a disappearing photo or video",
};

const MAX_TEXT = 4000;

/** What Vanessa reads for this message; empty = nothing to answer. */
function messageText(message: Obj): string {
  const attachments = arr(message.attachments)
    .map((a) => ATTACHMENTS[str(obj(a).type)])
    .filter(Boolean)
    .map((name) => `[sent ${name}, you cannot open it]`);
  const story = obj(obj(message.reply_to).story);
  return [
    story.id ? "[replied to our story]" : "",
    str(message.text).slice(0, MAX_TEXT),
    ...attachments,
  ]
    .filter(Boolean)
    .join("\n");
}

function readReferral(raw: unknown): AdReferral | undefined {
  const r = obj(raw);
  const adId = str(r.ad_id) || undefined;
  const adTitle = str(obj(r.ads_context_data).ad_title).slice(0, 200) || undefined;
  return adId || adTitle ? { adId, adTitle } : undefined;
}

/** Turn a webhook body into the events Vanessa cares about. */
export function parseWebhook(body: unknown): DmEvent[] {
  const root = obj(body);
  const channel: DmChannel | null =
    root.object === "instagram"
      ? "instagram"
      : root.object === "page"
        ? "messenger"
        : null;
  if (!channel) return [];

  const events: DmEvent[] = [];
  for (const entry of arr(root.entry)) {
    for (const raw of arr(obj(entry).messaging)) {
      const item = obj(raw);
      const sender = str(obj(item.sender).id);
      const recipient = str(obj(item.recipient).id);
      const at = typeof item.timestamp === "number" ? item.timestamp : Date.now();
      const message = obj(item.message);
      const postback = obj(item.postback);
      const mid = str(message.mid) || str(postback.mid);
      if (!mid) continue;

      const isEcho = message.is_echo === true;
      const base = { channel, userId: isEcho ? recipient : sender, mid, at };
      if (!base.userId) continue;

      if (message.is_deleted === true) {
        events.push({ ...base, type: "deleted" });
      } else if (isEcho) {
        events.push({ ...base, type: "echo", text: messageText(message) });
      } else {
        // A postback is a tap on a suggested question; its title is the text.
        const text = messageText(message) || str(postback.title).slice(0, MAX_TEXT);
        if (!text) continue;
        events.push({
          ...base,
          type: "inbound",
          text,
          referral: readReferral(
            message.referral ?? postback.referral ?? item.referral,
          ),
        });
      }
    }
  }
  return events;
}

/* ── tokens ──────────────────────────────────────────────────────────── */

function envToken(channel: DmChannel): string | undefined {
  const token =
    channel === "instagram"
      ? process.env.INSTAGRAM_ACCESS_TOKEN
      : process.env.MESSENGER_PAGE_TOKEN;
  return token?.trim() || undefined;
}

export const isChannelConfigured = (channel: DmChannel): boolean =>
  Boolean(envToken(channel));

/**
 * An Instagram token dies after 60 days unless refreshed, so it is renewed
 * about once a week and the fresh one kept in Redis. The key carries a hash
 * of the env token: pasting a new one in Vercel takes effect at once.
 */
async function accessToken(channel: DmChannel, store: DmStore): Promise<string> {
  const initial = envToken(channel);
  if (!initial) throw new Error(`no token for ${channel}`);
  if (channel === "messenger") return initial;

  const id = createHash("sha256").update(initial).digest("hex").slice(0, 16);
  const current = (await store.get(`dm:token:${id}`)) ?? initial;
  if (await store.setIfAbsent(`dm:token-refresh:${id}`, "1", 7 * DAY_MS)) {
    try {
      const url = new URL(`${HOSTS.instagram}/refresh_access_token`);
      url.searchParams.set("grant_type", "ig_refresh_token");
      url.searchParams.set("access_token", current);
      const res = await fetchWithTimeout(url.toString(), { timeoutMs: TIMEOUT_MS });
      const fresh = str(obj(await res.json()).access_token);
      if (!res.ok || !fresh) throw new Error(`status ${res.status}`);
      await store.set(`dm:token:${id}`, fresh, 60 * DAY_MS);
      return fresh;
    } catch (err) {
      // A token younger than 24 hours can't be refreshed yet: try tomorrow.
      await store.set(`dm:token-refresh:${id}`, "1", DAY_MS);
      console.warn("[DM] Instagram token not refreshed", {
        reason: err instanceof Error ? err.message : "unknown",
      });
    }
  }
  return current;
}

/* ── Graph API ───────────────────────────────────────────────────────── */

async function graph(
  channel: DmChannel,
  store: DmStore,
  path: string,
  init: { params?: Record<string, string>; body?: unknown } = {},
): Promise<Obj> {
  const url = new URL(`${HOSTS[channel]}/${GRAPH_VERSION}/${path}`);
  for (const [k, v] of Object.entries(init.params ?? {})) {
    url.searchParams.set(k, v);
  }
  const res = await fetchWithTimeout(url.toString(), {
    method: init.body ? "POST" : "GET",
    headers: {
      Authorization: `Bearer ${await accessToken(channel, store)}`,
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
    body: init.body ? JSON.stringify(init.body) : undefined,
    timeoutMs: TIMEOUT_MS,
    cache: "no-store",
  });
  const data = obj(await res.json().catch(() => null));
  if (!res.ok) {
    const e = obj(data.error);
    throw new Error(
      `${channel} API ${res.status}, code ${e.code ?? "?"}: ${str(e.message).slice(0, 200)}`,
    );
  }
  return data;
}

/** Send one text message; returns its id. */
export async function sendText(
  channel: DmChannel,
  store: DmStore,
  userId: string,
  text: string,
): Promise<string> {
  const data = await graph(channel, store, "me/messages", {
    body: {
      recipient: { id: userId },
      ...(channel === "messenger" ? { messaging_type: "RESPONSE" } : {}),
      message: { text },
    },
  });
  return str(data.message_id);
}

/** "Typing…" for the client. Cosmetic, so a failure is ignored. */
export async function sendTyping(
  channel: DmChannel,
  store: DmStore,
  userId: string,
): Promise<void> {
  await graph(channel, store, "me/messages", {
    body: { recipient: { id: userId }, sender_action: "typing_on" },
  }).catch(() => undefined);
}

export type DmProfile = { name?: string; username?: string };

export async function fetchProfile(
  channel: DmChannel,
  store: DmStore,
  userId: string,
): Promise<DmProfile> {
  const data = await graph(channel, store, userId, {
    params: { fields: channel === "instagram" ? "name,username" : "name" },
  });
  return {
    name: str(data.name) || undefined,
    username: str(data.username) || undefined,
  };
}

export type PastMessage = { mid: string; fromUser: boolean; text: string; at: number };

/** The latest messages Meta has for this person, oldest first. */
export async function fetchPastMessages(
  channel: DmChannel,
  store: DmStore,
  userId: string,
): Promise<PastMessage[]> {
  const data = await graph(channel, store, "me/conversations", {
    params: {
      platform: channel,
      user_id: userId,
      fields: "messages.limit(20){id,created_time,from,message}",
    },
  });
  return arr(obj(obj(arr(data.data)[0]).messages).data)
    .map((raw) => {
      const m = obj(raw);
      return {
        mid: str(m.id),
        fromUser: str(obj(m.from).id) === userId,
        text: str(m.message).slice(0, MAX_TEXT) || "[sent an attachment]",
        at: Date.parse(str(m.created_time)) || 0,
      };
    })
    .filter((m) => m.mid)
    .sort((a, b) => a.at - b.at);
}
