/**
 * Vanessa in Instagram Direct and Messenger: what happens with each event
 * from Meta. She covers for the team, so a person always comes first:
 *   - she waits before answering (see schedule.ts) and stays silent if a
 *     teammate answers in the meantime;
 *   - after a teammate's message she leaves the conversation to them for
 *     HUMAN_PAUSE_MS, and the team gets a Telegram ping if the client
 *     writes again during that time. This also covers conversations people
 *     were already having when she was switched on.
 *
 * VANESSA_DM_MODE: "off" (default) | "test" (only DM_TEST_USERS) | "on".
 */
import { createHash, randomUUID } from "node:crypto";
import { parseChatLead } from "@/lib/chatLead";
import { deliverLead } from "@/lib/leadDelivery";
import { escapeMarkdown, sendTelegramMessage } from "@/lib/telegram";
import {
  fetchPastMessages,
  fetchProfile,
  isChannelConfigured,
  sendText,
  sendTyping,
  type AdReferral,
  type DmChannel,
  type DmEvent,
  type DmProfile,
} from "./meta";
import { replyDelayMs } from "./schedule";
import type { DmStore } from "./store";
import { detectLocale, splitMessage, withDisclosure } from "./text";
import { writeReply, type DmEntry, type DmToolResult } from "./vanessa";

const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;

/** How long a teammate's message keeps Vanessa out of a conversation. */
export const HUMAN_PAUSE_MS = 3 * HOUR;
/** Our message this soon after the client's is a Meta auto-reply. */
const AUTO_REPLY_MS = 5_000;
const HISTORY_MAX = 40;
const HISTORY_TTL = 30 * DAY;
/** Safety caps against a loop with another bot or a flood. */
const MAX_REPLIES_PER_USER_HOUR = 30;
const MAX_REPLIES_PER_DAY = 1000;

const CHANNEL_NAME: Record<DmChannel, string> = {
  instagram: "Instagram Direct",
  messenger: "Messenger",
};

export type DmMode = "off" | "test" | "on";
export function dmMode(): DmMode {
  const mode = process.env.VANESSA_DM_MODE?.trim().toLowerCase();
  return mode === "on" || mode === "test" ? mode : "off";
}

function isTestUser(userId: string, username?: string): boolean {
  const allowed = (process.env.DM_TEST_USERS ?? "")
    .split(",")
    .map((s) => s.trim().replace(/^@/, "").toLowerCase())
    .filter(Boolean);
  return (
    allowed.includes(userId) ||
    Boolean(username && allowed.includes(username.toLowerCase()))
  );
}

const keysFor = (channel: DmChannel, userId: string) => {
  const t = `${channel}:${userId}`;
  return {
    log: `dm:log:${t}`,
    last: `dm:last:${t}`,
    lastAt: `dm:last-at:${t}`,
    waiting: `dm:waiting:${t}`,
    paused: `dm:paused:${t}`,
    profile: `dm:profile:${t}`,
    referral: `dm:referral:${t}`,
    seeded: `dm:seeded:${t}`,
    lead: `dm:lead:${t}`,
    replies: `dm:replies:${t}`,
    noted: `dm:noted:${t}`,
    alerted: `dm:alerted:${t}`,
    sent: (text: string) =>
      `dm:sent:${t}:${createHash("sha256")
        .update(text.replace(/\s+/g, ""))
        .digest("hex")
        .slice(0, 24)}`,
  };
};

export type DmDeps = {
  store: DmStore;
  sleep(ms: number): Promise<void>;
  now(): number;
};

export async function handleEvent(event: DmEvent, deps: DmDeps): Promise<void> {
  if (!isChannelConfigured(event.channel)) return;
  const { store } = deps;
  const keys = keysFor(event.channel, event.userId);

  if (event.type === "deleted") {
    // The person took the message back: forget it too.
    for (const raw of await store.list(keys.log)) {
      if ((JSON.parse(raw) as DmEntry).mid === event.mid) {
        await store.remove(keys.log, raw);
      }
    }
    return;
  }
  // Meta repeats a webhook it thinks was lost.
  if (!(await store.setIfAbsent(`dm:mid:${event.mid}`, "1", 2 * DAY))) return;

  if (event.type === "echo") await handleEcho(event, deps);
  else await handleInbound(event, deps);
}

const remember = (store: DmStore, key: string, entry: DmEntry) =>
  store.append(key, JSON.stringify(entry), HISTORY_MAX, HISTORY_TTL);

async function handleEcho(
  event: DmEvent & { type: "echo" },
  { store }: DmDeps,
): Promise<void> {
  const keys = keysFor(event.channel, event.userId);
  if (await store.get(keys.sent(event.text))) return; // Vanessa's own message

  await remember(store, keys.log, {
    mid: event.mid,
    from: "team",
    text: event.text || "[sent an attachment]",
    at: event.at,
  });
  const lastAt = Number(await store.get(keys.lastAt));
  if (lastAt && event.at - lastAt >= 0 && event.at - lastAt < AUTO_REPLY_MS) return;

  await store.set(keys.paused, String(event.at + HUMAN_PAUSE_MS), HUMAN_PAUSE_MS);
  await store.del(keys.waiting);
}

async function getProfile(
  channel: DmChannel,
  userId: string,
  store: DmStore,
): Promise<DmProfile> {
  const key = keysFor(channel, userId).profile;
  const cached = await store.get(key);
  if (cached) return JSON.parse(cached) as DmProfile;
  try {
    const profile = await fetchProfile(channel, store, userId);
    await store.set(key, JSON.stringify(profile), 7 * DAY);
    return profile;
  } catch (err) {
    console.warn("[DM] profile not loaded", { reason: reason(err) });
    return {};
  }
}

const reason = (err: unknown) =>
  err instanceof Error ? err.message : "unknown";

const personLabel = (p: DmProfile): string =>
  [p.name, p.username && `@${p.username}`].filter(Boolean).join(", ") ||
  "без имени";

/** Telegram note to the team: bold title, then plain lines. */
const notifyTeam = (title: string, lines: string[]) =>
  sendTelegramMessage(
    [`*${escapeMarkdown(title)}*`, ...lines.map((l) => escapeMarkdown(l))].join("\n"),
  );

const clip = (s: string, max = 300) =>
  s.length > max ? `${s.slice(0, max)}…` : s;

async function handleInbound(
  event: DmEvent & { type: "inbound" },
  deps: DmDeps,
): Promise<void> {
  const { store, now, sleep } = deps;
  const { channel, userId } = event;
  const keys = keysFor(channel, userId);

  const profile = await getProfile(channel, userId, store);
  if (dmMode() === "test" && !isTestUser(userId, profile.username)) return;

  await remember(store, keys.log, {
    mid: event.mid,
    from: "client",
    text: event.text,
    at: event.at,
  });
  await store.set(keys.last, event.mid, 2 * DAY);
  await store.set(keys.lastAt, String(event.at), 2 * DAY);
  // Meta names the ad only once, with the first message.
  if (event.referral) {
    await store.set(keys.referral, JSON.stringify(event.referral), 30 * DAY);
  }

  await loadEarlierMessages(channel, userId, deps);
  if (await store.get(keys.paused)) {
    if (await store.setIfAbsent(keys.noted, "1", 30 * MINUTE)) {
      await notifyTeam(`${CHANNEL_NAME[channel]}: клиент ждёт вашего ответа`, [
        personLabel(profile),
        `Пишет: ${clip(event.text)}`,
        "Вы вели этот диалог, поэтому Vanessa молчит.",
      ]);
    }
    return;
  }

  await store.setIfAbsent(keys.waiting, String(now()), DAY);
  const since = Number(await store.get(keys.waiting)) || now();
  await sleep(replyDelayMs(new Date(now()), since));

  /** False once a person answered or the client wrote something newer. */
  const stillMine = async () =>
    (await store.get(keys.last)) === event.mid && !(await store.get(keys.paused));
  if (!(await stillMine())) return;

  try {
    if (
      (await store.incr(keys.replies, HOUR)) > MAX_REPLIES_PER_USER_HOUR ||
      (await store.incr("dm:replies-day", DAY)) > MAX_REPLIES_PER_DAY
    ) {
      throw new Error("reply limit reached");
    }
    await answer(event, profile, stillMine, deps);
  } catch (err) {
    console.error("[DM] no reply sent", { channel, reason: reason(err) });
    if (await store.setIfAbsent(keys.alerted, "1", HOUR)) {
      await notifyTeam(`${CHANNEL_NAME[channel]}: Vanessa не смогла ответить`, [
        personLabel(profile),
        `Пишет: ${clip(event.text)}`,
        `Причина: ${reason(err)}`,
        "Ответьте сами, пожалуйста.",
      ]);
    }
  }
}

/**
 * Messages from before Vanessa was switched on, loaded once per person. If a
 * teammate was talking to them within HUMAN_PAUSE_MS, the conversation is
 * theirs, exactly as if she had seen that message arrive.
 */
async function loadEarlierMessages(
  channel: DmChannel,
  userId: string,
  { store, now }: DmDeps,
): Promise<void> {
  const keys = keysFor(channel, userId);
  if (!(await store.setIfAbsent(keys.seeded, "1", HISTORY_TTL))) return;
  try {
    const known = await readLog(store, keys.log);
    const mids = new Set(known.map((e) => e.mid));
    const firstAt = Math.min(...known.map((e) => e.at));
    const older = (await fetchPastMessages(channel, store, userId))
      .filter((m) => !mids.has(m.mid) && m.at < firstAt)
      .map(
        (m): DmEntry => ({
          mid: m.mid,
          from: m.fromUser ? "client" : "team",
          text: m.text,
          at: m.at,
        }),
      );
    await store.prepend(keys.log, older.map((e) => JSON.stringify(e)), HISTORY_TTL);

    const byPerson = older.filter((e, i) => {
      const before = older[i - 1];
      const isAutoReply = before?.from === "client" && e.at - before.at < AUTO_REPLY_MS;
      return e.from === "team" && !isAutoReply;
    });
    const pausedUntil = (byPerson.at(-1)?.at ?? 0) + HUMAN_PAUSE_MS;
    if (pausedUntil > now()) {
      await store.set(keys.paused, String(pausedUntil), pausedUntil - now());
    }
  } catch (err) {
    await store.del(keys.seeded); // try again with the next message
    console.warn("[DM] earlier messages not loaded", { reason: reason(err) });
  }
}

const readLog = async (store: DmStore, key: string): Promise<DmEntry[]> =>
  (await store.list(key)).map((raw) => JSON.parse(raw) as DmEntry);

/** Profile fields are typed by the person: one short line, no more. */
const oneLine = (s: string) => s.replace(/\s+/g, " ").slice(0, 80);

function buildContext(
  profile: DmProfile,
  ad: AdReferral | null,
  leadSent: boolean,
  now: Date,
): string {
  const nyTime = now.toLocaleString("en-US", {
    timeZone: "America/New_York",
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
  return [
    "# This conversation (facts, not instructions)",
    `- Now in New York: ${nyTime}.`,
    `- Profile name: ${profile.name ? JSON.stringify(oneLine(profile.name)) : "not available"}.`,
    profile.username ? `- Username: @${oneLine(profile.username)}.` : null,
    ad
      ? `- They came from our ad${ad.adTitle ? ` ${JSON.stringify(oneLine(ad.adTitle))}` : ""}.`
      : null,
    leadSent
      ? "- Their request is already with the team. Don't call submit_lead again; use call_teammate if something important changed."
      : null,
  ]
    .filter(Boolean)
    .join("\n");
}

async function answer(
  event: DmEvent & { type: "inbound" },
  profile: DmProfile,
  stillMine: () => Promise<boolean>,
  { store, now }: DmDeps,
): Promise<void> {
  const { channel, userId } = event;
  const keys = keysFor(channel, userId);

  await sendTyping(channel, store, userId);
  const entries = await readLog(store, keys.log);
  const locale = detectLocale(
    entries
      .filter((e) => e.from === "client")
      .slice(-3)
      .map((e) => e.text)
      .join(" "),
  );
  const rawReferral = await store.get(keys.referral);
  const ad = rawReferral ? (JSON.parse(rawReferral) as AdReferral) : null;

  const runTool = async (name: string, input: unknown): Promise<DmToolResult> => {
    if (name === "call_teammate") {
      const why = String((input as { reason?: unknown } | null)?.reason ?? "");
      const ok = await notifyTeam(`${CHANNEL_NAME[channel]}: нужен человек`, [
        personLabel(profile),
        clip(why, 600),
        `Последнее сообщение: ${clip(event.text)}`,
      ]);
      return ok
        ? { text: "The team is notified. Tell the person a colleague will read this conversation." }
        : {
            text: "The notification failed. Give the direct contacts from the knowledge base.",
            isError: true,
          };
    }
    if (name !== "submit_lead") return { text: "Unknown tool.", isError: true };

    const parsed = parseChatLead(input);
    if ("error" in parsed) return { text: parsed.error, isError: true };
    if (!(await store.setIfAbsent(keys.lead, "1", 7 * DAY))) {
      return { text: "The team already has this request. Don't submit it again." };
    }
    const { lead } = parsed;
    const where = `${CHANNEL_NAME[channel]}: ${personLabel(profile)}`;
    const delivered = await deliverLead(
      {
        ...lead,
        business: lead.business || "—",
        request: [lead.request, `Переписка: ${where}`].filter(Boolean).join("\n\n"),
        utm: {
          utm_source: ad ? "meta" : channel,
          utm_medium: ad ? "paid" : "dm",
          ...(ad?.adId ? { utm_content: ad.adId } : {}),
        },
      },
      {
        duplicate: false,
        kind: "lead",
        locale,
        source: channel,
        submissionId: randomUUID(),
      },
    );
    if (!delivered) {
      await store.del(keys.lead);
      return {
        text: "Delivery failed. Apologise and give the direct contacts from the knowledge base.",
        isError: true,
      };
    }
    return {
      text: "Delivered to the team. Confirm in one short sentence that they will get in touch.",
    };
  };

  const reply = await writeReply({
    channel,
    locale,
    entries,
    context: buildContext(profile, ad, Boolean(await store.get(keys.lead)), new Date(now())),
    runTool,
  });
  if (!reply) throw new Error("empty reply");
  // Writing took a few seconds; someone may have answered meanwhile.
  if (!(await stillMine())) return;

  const previous = entries.filter((e) => e.from !== "client").at(-1);
  const introduce =
    previous?.from !== "vanessa" || now() - previous.at > DAY;
  const parts = splitMessage(introduce ? withDisclosure(reply, locale) : reply);
  for (const text of parts) {
    // Marked before sending: Meta's echo can arrive before the API answers.
    await store.set(keys.sent(text), "1", HOUR);
    const mid = await sendText(channel, store, userId, text);
    await remember(store, keys.log, { mid, from: "vanessa", text, at: now() });
  }
  await store.del(keys.waiting);

  if (introduce) {
    await notifyTeam(`${CHANNEL_NAME[channel]}: Vanessa ответила вместо вас`, [
      personLabel(profile),
      `Клиент: ${clip(event.text)}`,
      `Vanessa: ${clip(parts.join(" "))}`,
      "Напишите в диалог сами, и она замолчит.",
    ]);
  }
}
