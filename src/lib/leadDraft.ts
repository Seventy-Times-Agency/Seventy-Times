/**
 * localStorage-backed draft persistence for the lead form. Saves
 * everything except the honeypot on every keystroke so a visitor
 * who closes the modal — or the tab — comes back to a partly-filled
 * form. Draft is wiped on a successful submit.
 */

export const LEAD_DRAFT_KEY = "st-lead-draft-v1";

export type LeadPackage =
  | "not_sure"
  | "standalone"
  | "ads"
  | "site"
  | "ai_bot";

export type LeadBudget =
  | "not_sure"
  | "under_1k"
  | "1k_3k"
  | "3k_10k"
  | "10k_plus";

/** Where the visitor wants us to reach them. */
export type LeadChannel = "telegram" | "whatsapp" | "viber" | "call" | "email";

export type LeadDraft = {
  name: string;
  contact: string;
  channel: LeadChannel | "";
  /** "Messages only, please don't call." */
  noCalls: boolean;
  business: string;
  request: string;
  package: LeadPackage;
  budget: LeadBudget;
};

/**
 * Single source of truth for how each interest / budget enum renders in
 * the two downstream surfaces:
 *   - `ru` — the Russian-labelled Telegram/email notification the team reads
 *   - `en` — the English label (kept for any future English-facing surface)
 *
 * Keeping both maps here (next to the types) means every consumer
 * imports one definition instead of drifting copies, and the
 * type-guard key lists are derived from these same objects.
 */
export const PACKAGE_LABELS: Record<
  LeadPackage,
  { ru: string; en: string }
> = {
  not_sure: { ru: "Пока не уверен", en: "Not sure" },
  standalone: { ru: "Одна услуга", en: "Single service" },
  ads: { ru: "Реклама", en: "Ads" },
  site: { ru: "Сайт / лендинг", en: "Website" },
  ai_bot: { ru: "AI-бот / автоматизация", en: "AI bot / automation" },
};

export const BUDGET_LABELS: Record<
  LeadBudget,
  { ru: string; en: string }
> = {
  not_sure: { ru: "Не уверен", en: "Not sure" },
  under_1k: { ru: "до $1 000 / мес", en: "<$1k/mo" },
  "1k_3k": { ru: "$1 000–3 000 / мес", en: "$1k–3k/mo" },
  "3k_10k": { ru: "$3 000–10 000 / мес", en: "$3k–10k/mo" },
  "10k_plus": { ru: "$10 000+ / мес", en: "$10k+/mo" },
};

export const CHANNEL_LABELS: Record<LeadChannel, { ru: string; en: string }> =
  {
    telegram: { ru: "Telegram", en: "Telegram" },
    whatsapp: { ru: "WhatsApp", en: "WhatsApp" },
    viber: { ru: "Viber", en: "Viber" },
    call: { ru: "Звонок", en: "Phone call" },
    email: { ru: "Email", en: "Email" },
  };

// hasOwnProperty, not `in`: `in` walks the prototype chain, so hostile
// input like "toString" would pass the guard and index an undefined label.
export function isLeadPackage(v: unknown): v is LeadPackage {
  return (
    typeof v === "string" &&
    Object.prototype.hasOwnProperty.call(PACKAGE_LABELS, v)
  );
}

export function isLeadChannel(v: unknown): v is LeadChannel {
  return (
    typeof v === "string" &&
    Object.prototype.hasOwnProperty.call(CHANNEL_LABELS, v)
  );
}

export function isLeadBudget(v: unknown): v is LeadBudget {
  return (
    typeof v === "string" &&
    Object.prototype.hasOwnProperty.call(BUDGET_LABELS, v)
  );
}

export function readLeadDraft(): LeadDraft | null {
  try {
    const raw = window.localStorage.getItem(LEAD_DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<LeadDraft>;
    if (typeof parsed !== "object" || parsed === null) return null;
    return {
      name: typeof parsed.name === "string" ? parsed.name : "",
      contact: typeof parsed.contact === "string" ? parsed.contact : "",
      channel: isLeadChannel(parsed.channel) ? parsed.channel : "",
      noCalls: parsed.noCalls === true,
      business: typeof parsed.business === "string" ? parsed.business : "",
      request: typeof parsed.request === "string" ? parsed.request : "",
      package: isLeadPackage(parsed.package) ? parsed.package : "not_sure",
      budget: isLeadBudget(parsed.budget) ? parsed.budget : "not_sure",
    };
  } catch {
    return null;
  }
}

export function writeLeadDraft(draft: LeadDraft): void {
  try {
    const empty =
      !draft.name &&
      !draft.contact &&
      !draft.channel &&
      !draft.noCalls &&
      !draft.business &&
      !draft.request &&
      draft.package === "not_sure" &&
      draft.budget === "not_sure";
    if (empty) {
      window.localStorage.removeItem(LEAD_DRAFT_KEY);
    } else {
      window.localStorage.setItem(LEAD_DRAFT_KEY, JSON.stringify(draft));
    }
  } catch {
    // localStorage may be blocked / full — ignore.
  }
}

export function clearLeadDraft(): void {
  try {
    window.localStorage.removeItem(LEAD_DRAFT_KEY);
  } catch {
    // ignore
  }
}

/** Fired to prefill the open lead form's request field. */
export const LEAD_PREFILL_EVENT = "st-lead-prefill";

export function requestLeadPrefill(request: string) {
  window.dispatchEvent(new CustomEvent<string>(LEAD_PREFILL_EVENT, { detail: request }));
}
