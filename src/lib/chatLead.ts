/**
 * The submit_lead tool: its schema and input checks, shared by Vanessa's
 * site chat (/api/chat) and her Instagram / Messenger replies (lib/dm).
 */
import type Anthropic from "@anthropic-ai/sdk";
import { isPlausibleContact } from "@/lib/contactValidation";
import {
  isLeadBudget,
  isLeadPackage,
  type LeadBudget,
  type LeadPackage,
} from "@/lib/leadDraft";

const LEAD_LIMITS = {
  name: 100,
  contact: 200,
  business: 500,
  request: 2000,
};

export const SUBMIT_LEAD_TOOL: Anthropic.Tool = {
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
};

export type ChatLead = {
  name: string;
  contact: string;
  business: string;
  request: string;
  package?: LeadPackage;
  budget?: LeadBudget;
};

/** Checks the model's tool input; `error` is text for the model to act on. */
export function parseChatLead(
  input: unknown,
): { lead: ChatLead } | { error: string } {
  const inp = (input ?? {}) as Record<string, unknown>;
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");
  const lead: ChatLead = {
    name: str(inp.name),
    contact: str(inp.contact),
    business: str(inp.business),
    request: str(inp.request),
    package: isLeadPackage(inp.package) ? inp.package : undefined,
    budget: isLeadBudget(inp.budget) ? inp.budget : undefined,
  };

  if (!lead.name || !lead.contact) {
    return {
      error:
        "Cannot submit: the name or contact is missing. Ask the visitor " +
        "for the missing detail — do not make it up.",
    };
  }
  if (!isPlausibleContact(lead.contact)) {
    return {
      error:
        "The contact doesn't look valid (need an email, an @username, or a " +
        "phone with at least 5 digits). Ask the visitor to confirm it.",
    };
  }
  if (
    lead.name.length > LEAD_LIMITS.name ||
    lead.contact.length > LEAD_LIMITS.contact ||
    lead.business.length > LEAD_LIMITS.business ||
    lead.request.length > LEAD_LIMITS.request
  ) {
    return {
      error: "One of the fields is too long — shorten the summary and retry.",
    };
  }
  return { lead };
}
