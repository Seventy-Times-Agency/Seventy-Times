/**
 * Shared lead fan-out. One lead can arrive from several places:
 *   - the website forms (`/api/lead`), or
 *   - Vanessa capturing a contact mid-conversation (`/api/chat` tool use,
 *     or `/api/dm/webhook` in Instagram Direct / Messenger).
 *
 * All funnel through `deliverLead`, so the team gets identical Telegram /
 * email notifications no matter where the lead came from — the
 * only difference is the `source` tag, which lets you see at a glance that
 * Vanessa closed it.
 *
 * Every channel is best-effort: `deliverLead` never throws and returns
 * whether *at least one* channel accepted the lead, so the chat tool can
 * tell Vanessa to either confirm the hand-off or fall back to the direct
 * contacts.
 */

import {
  escapeMarkdown,
  isTelegramConfigured,
  sendTelegramMessage,
} from "@/lib/telegram";
import { isEmailConfigured, sendEmail } from "@/lib/email";
import {
  isCoreConfigured,
  pushAddendumToCore,
  pushSubmissionToCore,
} from "@/lib/core";
import {
  isMetaCapiConfigured,
  sendMetaLeadEvent,
  type MetaLeadEvent,
} from "@/lib/metaCapi";
import {
  BUDGET_LABELS,
  CHANNEL_LABELS,
  PACKAGE_LABELS,
  type LeadBudget,
  type LeadChannel,
  type LeadPackage,
} from "@/lib/leadDraft";

export type LeadKind = "lead" | "callback";
export type LeadSource = "website" | "chat" | "instagram" | "messenger";

/** Everything except the website forms is a lead Vanessa took in a chat. */
const VANESSA_SOURCES: Partial<Record<LeadSource, { ru: string; en: string }>> = {
  chat: { ru: "чата с Венессой", en: "Vanessa chat" },
  instagram: { ru: "Instagram Direct, вела Vanessa", en: "Vanessa, Instagram" },
  messenger: { ru: "Messenger, вела Vanessa", en: "Vanessa, Messenger" },
};

export type DeliverableLead = {
  name: string;
  contact: string;
  /** Empty when the visitor sent only a contact (website form step 1). */
  business: string;
  /** Empty when the visitor sent only a contact (website form step 1). */
  request: string;
  /** Short id shown in Telegram; the optional quiz addendum quotes it. */
  leadId?: string;
  /** Preferred channel for our reply. */
  channel?: LeadChannel;
  /** "Messages only, please don't call." */
  noCalls?: boolean;
  package?: LeadPackage;
  budget?: LeadBudget;
  phone?: string;
  /** Campaign attribution captured at first touch (utm_*, gclid, fbclid). */
  utm?: Record<string, string>;
};

export type DeliverOptions = {
  duplicate: boolean;
  kind: LeadKind;
  locale: string;
  source: LeadSource;
  /** Optional Meta Conversions API context. When present (and CAPI is
   *  configured) a server-side `Lead` event is fired alongside the
   *  delivery channels, deduped with the browser Pixel via `eventId`. */
  meta?: MetaLeadEvent;
  /** Page the lead came from (path only) — shown on the lead in the core. */
  page?: string;
  /** Stable id of this submission (the form's eventId). Sent to the core
   *  as Idempotency-Key so a retried delivery never creates two deals. */
  submissionId?: string;
};

/** Russian-labelled, human-readable package/budget for Telegram + email. */
const PACKAGE_LABEL_RU = (p: LeadPackage): string => PACKAGE_LABELS[p].ru;
const BUDGET_LABEL_RU = (b: LeadBudget): string => BUDGET_LABELS[b].ru;

/**
 * Flatten captured attribution into a single readable line, e.g.
 * "utm_source=google, utm_campaign=spring, gclid=abc". Empty string when
 * there's nothing to show, so callers can skip the line entirely.
 */
function formatUtm(utm: Record<string, string> | undefined): string {
  if (!utm) return "";
  const parts = Object.entries(utm)
    .filter(([, v]) => typeof v === "string" && v.length > 0)
    .map(([k, v]) => `${k}=${v}`);
  return parts.join(", ");
}

/** Are any outbound channels configured at all? */
export function isAnyLeadChannelConfigured(): boolean {
  return (
    isTelegramConfigured() || isEmailConfigured() || isCoreConfigured()
  );
}

function telegramHeader(source: LeadSource, kind: LeadKind): string {
  const vanessa = VANESSA_SOURCES[source];
  if (vanessa) return `🤖 *Лид из ${escapeMarkdown(vanessa.ru)}*`;
  return kind === "callback"
    ? "📞 *Заявка на звонок*"
    : "📩 *Новая заявка с сайта Seventy Times*";
}

async function notifyTelegram(
  lead: DeliverableLead,
  { duplicate, kind, source }: DeliverOptions,
): Promise<boolean> {
  if (!isTelegramConfigured()) return false;

  const headerBase = lead.leadId
    ? `${telegramHeader(source, kind)} \\#${lead.leadId}`
    : telegramHeader(source, kind);
  const header = duplicate
    ? `${headerBase}\n_⚠️ Возможный дубликат — этот контакт уже писал в последний час_`
    : headerBase;

  const packageLine = lead.package
    ? `🧩 *Интерес:* ${escapeMarkdown(PACKAGE_LABEL_RU(lead.package))}`
    : null;
  const budgetLine = lead.budget
    ? `💰 *Бюджет:* ${escapeMarkdown(BUDGET_LABEL_RU(lead.budget))}`
    : null;
  const phoneLine = lead.phone
    ? `📱 *Телефон:* ${escapeMarkdown(lead.phone)}`
    : null;
  const utmText = formatUtm(lead.utm);
  const utmLine = utmText
    ? `🎯 *Источник:* ${escapeMarkdown(utmText)}`
    : null;
  const channelLine = lead.channel
    ? `✉️ *Куда писать:* ${escapeMarkdown(CHANNEL_LABELS[lead.channel].ru)}`
    : null;
  const noCallsLine = lead.noCalls
    ? `🔕 *Не звонить, только сообщения*`
    : null;
  const businessLine = lead.business
    ? `🏢 *Бизнес:* ${escapeMarkdown(lead.business)}`
    : null;
  const requestLines = lead.request
    ? ["", `💬 *Запрос:*`, escapeMarkdown(lead.request)]
    : [];

  const text = [
    header,
    "",
    `👤 *Имя:* ${escapeMarkdown(lead.name)}`,
    `📞 *Контакт:* ${escapeMarkdown(lead.contact)}`,
    ...(phoneLine ? [phoneLine] : []),
    ...(channelLine ? [channelLine] : []),
    ...(noCallsLine ? [noCallsLine] : []),
    ...(businessLine ? [businessLine] : []),
    ...(packageLine ? [packageLine] : []),
    ...(budgetLine ? [budgetLine] : []),
    ...(utmLine ? [utmLine] : []),
    ...requestLines,
  ].join("\n");

  return sendTelegramMessage(text);
}

function buildEmailText(lead: DeliverableLead, duplicate: boolean): string {
  const lines = [
    duplicate ? "[POSSIBLE DUPLICATE]" : null,
    lead.leadId ? `Request #${lead.leadId}` : null,
    `Name: ${lead.name}`,
    `Contact: ${lead.contact}`,
    lead.phone ? `Phone: ${lead.phone}` : null,
    lead.channel ? `Reach via: ${CHANNEL_LABELS[lead.channel].en}` : null,
    lead.noCalls ? "Messages only, do not call" : null,
    lead.business ? `Business: ${lead.business}` : null,
    lead.package ? `Interest: ${PACKAGE_LABEL_RU(lead.package)}` : null,
    lead.budget ? `Budget: ${BUDGET_LABEL_RU(lead.budget)}` : null,
    formatUtm(lead.utm) ? `Source: ${formatUtm(lead.utm)}` : null,
    lead.request ? "" : null,
    lead.request ? "Request:" : null,
    lead.request || null,
  ];
  return lines.filter(Boolean).join("\n");
}

/**
 * Fan a lead out to Telegram + email in parallel (Telegram is the
 * team's primary intake channel — a dedicated requests channel/chat;
 * email is the fallback). Returns true if any channel reported success.
 */
export async function deliverLead(
  lead: DeliverableLead,
  opts: DeliverOptions,
): Promise<boolean> {
  const { duplicate, kind, locale, source } = opts;
  const subjectKind = kind === "callback" ? "Callback" : "Lead";
  const subjectSource = VANESSA_SOURCES[source]
    ? ` (${VANESSA_SOURCES[source].en})`
    : "";

  // Delivery channels — these are what actually get the lead to the team.
  // The core (crm-core) turns the lead into a company + contact + deal in
  // the sales pipeline; Telegram and email stay as instant pings.
  const deliveryTasks: Promise<boolean>[] = [
    pushSubmissionToCore(
      {
        kind,
        channel: VANESSA_SOURCES[source] ? "chat" : "form",
        name: lead.name,
        contact: lead.contact,
        phone: lead.phone,
        business: lead.business && lead.business !== "—" ? lead.business : undefined,
        message: lead.request && lead.request !== "—" ? lead.request : undefined,
        package: lead.package,
        budget: lead.budget,
        locale,
        page: opts.page,
        duplicate,
        utm: lead.utm,
        external_id: (opts.submissionId ?? opts.meta?.eventId)?.slice(0, 64),
        preferred_channel: lead.channel,
        answers: lead.noCalls
          ? { "Как связаться": "Только сообщения, без звонков" }
          : undefined,
      },
      opts.submissionId ?? opts.meta?.eventId,
    ),
    notifyTelegram(lead, opts),
    sendEmail({
      subject: `${duplicate ? "[duplicate] " : ""}${subjectKind}${subjectSource}: ${lead.name}`,
      text: buildEmailText(lead, duplicate),
      // Only set Reply-To for a real email address — an @handle also
      // "includes('@')" but is not a valid header value (and a raw
      // contact string must not be injected into a header unchecked).
      replyTo: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.contact)
        ? lead.contact
        : undefined,
    }),
  ];

  // Meta CAPI is analytics, not a delivery channel — run it concurrently
  // but keep it OUT of the `delivered` decision (a lead is "delivered"
  // when the team was notified, regardless of ad-pixel reporting).
  const capiEnabled = Boolean(opts.meta && isMetaCapiConfigured());
  const capiTask: Promise<boolean> = capiEnabled
    ? sendMetaLeadEvent(opts.meta as MetaLeadEvent)
    : Promise.resolve(false);

  const [results, capiResult] = await Promise.all([
    Promise.allSettled(deliveryTasks),
    capiEnabled ? capiTask.catch(() => false) : Promise.resolve(false),
  ]);

  const channels = ["core", "telegram", "email"] as const;
  results.forEach((r, i) => {
    if (r.status === "rejected") {
      console.error(`[LEAD] channel ${channels[i]} threw`, {
        reason: r.reason instanceof Error ? r.reason.message : "unknown",
      });
    } else if (r.value === false) {
      console.warn(`[LEAD] channel ${channels[i]} reported failure`);
    }
  });

  if (capiEnabled && capiResult === false) {
    console.warn("[LEAD] Meta CAPI server event not sent");
  }

  const delivered = results.some(
    (r) => r.status === "fulfilled" && r.value === true,
  );

  if (!delivered) {
    console.error("[LEAD] ALL channels failed — lead not delivered", {
      at: new Date().toISOString(),
      kind,
      source,
    });
  }

  return delivered;
}

/** Quiz answers sent after the contact (website form, optional step). */
export type LeadDetails = {
  leadId: string;
  /** The step-1 conversion id, so a CRM sync can attach the answers
   *  to the same submission. Not used by Telegram/email. */
  eventId?: string;
  name: string;
  contact: string;
  business: string;
  request: string;
  package?: LeadPackage;
  budget?: LeadBudget;
};

/**
 * Deliver the optional quiz answers as an addendum to an already
 * delivered lead. Telegram + email, best-effort, no conversion event:
 * the lead itself was counted when the contact was sent.
 */
export async function deliverLeadDetails(d: LeadDetails): Promise<boolean> {
  const tgLines = [
    `📝 *Дополнение к заявке* \\#${d.leadId}`,
    "",
    `👤 *Имя:* ${escapeMarkdown(d.name)}`,
    `📞 *Контакт:* ${escapeMarkdown(d.contact)}`,
    ...(d.business ? [`🏢 *Бизнес:* ${escapeMarkdown(d.business)}`] : []),
    ...(d.package
      ? [`🧩 *Интерес:* ${escapeMarkdown(PACKAGE_LABEL_RU(d.package))}`]
      : []),
    ...(d.budget
      ? [`💰 *Бюджет:* ${escapeMarkdown(BUDGET_LABEL_RU(d.budget))}`]
      : []),
    ...(d.request ? ["", `💬 *Задача:*`, escapeMarkdown(d.request)] : []),
  ];
  const emailLines = [
    `Addendum to request #${d.leadId}`,
    `Name: ${d.name}`,
    `Contact: ${d.contact}`,
    d.business ? `Business: ${d.business}` : null,
    d.package ? `Interest: ${PACKAGE_LABEL_RU(d.package)}` : null,
    d.budget ? `Budget: ${BUDGET_LABEL_RU(d.budget)}` : null,
    d.request ? "" : null,
    d.request ? "Task:" : null,
    d.request || null,
  ];

  const results = await Promise.allSettled([
    // Same lead and deal in the core, found by the step-1 event id.
    d.eventId
      ? pushAddendumToCore(d.eventId, {
          kind: "lead",
          name: d.name,
          contact: d.contact,
          business: d.business || undefined,
          package: d.package,
          budget: d.budget,
          message: d.request || undefined,
        })
      : Promise.resolve(false),
    isTelegramConfigured()
      ? sendTelegramMessage(tgLines.join("\n"))
      : Promise.resolve(false),
    sendEmail({
      subject: `Lead #${d.leadId} details: ${d.name}`,
      text: emailLines.filter((l) => l !== null).join("\n"),
    }),
  ]);
  const delivered = results.some(
    (r) => r.status === "fulfilled" && r.value === true,
  );
  if (!delivered) {
    console.error("[LEAD] details: all channels failed", { leadId: d.leadId });
  }
  return delivered;
}
