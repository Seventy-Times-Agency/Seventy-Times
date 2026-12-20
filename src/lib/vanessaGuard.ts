/**
 * Output guard for Vanessa's chat stream: stops her system prompt (or
 * the knowledge base generated into it) from being echoed back to the
 * visitor, whatever a prompt injection talked the model into.
 *
 * How it works: every long-enough line of the behaviour rules (not the
 * knowledge base: that is public site content she may quote) becomes a
 * set of fingerprints (whitespace-normalised, lower-case), plus a canary
 * token the prompt carries but never has a reason to say. The route holds
 * back the last HOLDBACK characters of the reply, checks the whole reply
 * so far before releasing more, and on a hit swaps the bubble for a short
 * in-character refusal.
 *
 * A single matching line is allowed (she may honestly say "every client
 * gets a dedicated manager" in the prompt's own words); quoting two
 * different rule lines, or the canary, counts as a dump. So at most one
 * rule line can slip out before the guard closes the reply.
 */

/** Present in the system prompt; Vanessa never has a reason to say it. */
export const PROMPT_CANARY = "vx-canary-70x-4417";

/** Characters kept back from the stream until they pass the check. */
export const HOLDBACK = 96;

const FINGERPRINT_LEN = 48;

const norm = (s: string) => s.replace(/\s+/g, " ").trim().toLowerCase();

export type LeakGuard = {
  /** True when `reply` (the whole reply so far) quotes the prompt. */
  leaks(reply: string): boolean;
};

export function createLeakGuard(rules: string): LeakGuard {
  // fingerprint -> index of the rule line it came from
  const prints = new Map<string, number>();
  rules.split("\n").forEach((raw, lineNo) => {
    const line = norm(raw.replace(/^[#\-*>\d.\s]+/, ""));
    if (line.length < FINGERPRINT_LEN) return;
    // Overlapping windows, so a leak is caught partway through a line.
    for (let i = 0; i + FINGERPRINT_LEN <= line.length; i += FINGERPRINT_LEN / 2) {
      prints.set(line.slice(i, i + FINGERPRINT_LEN), lineNo);
    }
  });
  return {
    leaks(reply: string) {
      const text = norm(reply);
      if (text.includes(PROMPT_CANARY)) return true;
      const lines = new Set<number>();
      for (const [p, lineNo] of prints) {
        if (text.includes(p)) {
          lines.add(lineNo);
          if (lines.size >= 2) return true;
        }
      }
      return false;
    },
  };
}

/** What she says instead of a leaked answer, per locale. */
export const LEAK_REPLY: Record<"en" | "ru" | "uk", string> = {
  en: "That's my kitchen, and I keep it closed. But I'm happy to talk about your business: what do you sell, and where are your customers?",
  ru: "Это моя кухня, её я не показываю. А вот про ваш бизнес поговорю с удовольствием: что вы продаёте и где ваши клиенты?",
  uk: "Це моя кухня, її я не показую. А от про ваш бізнес поговорю із задоволенням: що ви продаєте і де ваші клієнти?",
};
