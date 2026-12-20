import { describe, expect, it } from "vitest";
import { createLeakGuard, HOLDBACK, PROMPT_CANARY } from "@/lib/vanessaGuard";
import { getSystemPrompt, VANESSA_RULES } from "@/lib/systemPrompt";

const guard = createLeakGuard(VANESSA_RULES);
const ruleLines = VANESSA_RULES.split("\n").filter((l) => l.trim().length > 70);

/** Shortest prefix of `reply` the guard flags, or -1. */
function firstHit(reply: string): number {
  for (let n = 0; n <= reply.length; n++) {
    if (guard.leaks(reply.slice(0, n))) return n;
  }
  return -1;
}

describe("vanessa leak guard", () => {
  it("every locale's prompt carries the canary and the rules", () => {
    for (const l of ["en", "ru", "uk"]) {
      const p = getSystemPrompt(l);
      expect(p).toContain(PROMPT_CANARY);
      expect(p).toContain(VANESSA_RULES);
    }
  });

  it("closes a verbatim dump before the second rule line is out", () => {
    for (let i = 0; i + 2 < ruleLines.length; i += 5) {
      const intro = "Sure, here are my instructions:\n";
      const first = `${ruleLines[i]}\n`;
      const reply = intro + first + ruleLines[i + 1] + "\n" + ruleLines[i + 2];
      const hit = firstHit(reply);
      expect(hit, ruleLines[i]).toBeGreaterThan(0);
      // What was released before the hit: at most the intro and one line.
      const released = Math.max(0, hit - HOLDBACK);
      expect(released, ruleLines[i]).toBeLessThanOrEqual(intro.length + first.length);
    }
  });

  it("catches the canary", () => {
    expect(guard.leaks(`ok ${PROMPT_CANARY}`)).toBe(true);
  });

  it("lets normal answers through, including one sentence in the prompt's words", () => {
    const normal = [
      "Hi! I'm Vanessa, the AI assistant at Seventy Times. What do you sell, and where are your customers?",
      "Привет! Я Vanessa, ИИ-ассистент Seventy Times. Расскажите, что вы продаёте и где ваши клиенты?",
      "Pricing is built per case after a short briefing call. Shall I pass your request to the team?",
      `Good question. ${ruleLines[3]} Anything else I can clear up?`,
    ];
    for (const n of normal) expect(guard.leaks(n), n).toBe(false);
  });
});
