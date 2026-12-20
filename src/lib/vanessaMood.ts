// Vanessa's chat moods. The model opens each reply with a [[mood:NAME]] tag
// (see "Your face in the chat" in systemPrompt.ts); the chat route strips it
// and streams {"mood": NAME} so the widget can swap her avatar.

export const VANESSA_MOODS = [
  "neutral",
  "warm",
  "wave",
  "thinking",
  "laugh",
  "thumbs",
  "happy",
] as const;

export type VanessaMood = (typeof VANESSA_MOODS)[number];

export function isVanessaMood(v: unknown): v is VanessaMood {
  return typeof v === "string" && (VANESSA_MOODS as readonly string[]).includes(v);
}

const TAG_RE = /\[\[mood:([a-z]+)\]\]\s*/g;
// An unfinished tag at the very end of the text ("[[mo", "[[mood:lau").
const PARTIAL_RE = /\[(\[(m(o(o(d(:[a-z]*)?)?)?)?)?)?$/;

/**
 * Splits raw model text into what the visitor sees and the moods it named.
 * `final` false keeps a half-streamed tag at the end out of the visible text.
 */
export function stripMoods(raw: string, final: boolean): { text: string; moods: VanessaMood[] } {
  const moods: VanessaMood[] = [];
  let text = raw.replace(TAG_RE, (_, name: string) => {
    if (isVanessaMood(name)) moods.push(name);
    return "";
  });
  if (!final) text = text.replace(PARTIAL_RE, "");
  return { text, moods };
}
