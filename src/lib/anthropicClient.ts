/** Anthropic client and model choice shared by Vanessa's site chat and DMs. */
import Anthropic from "@anthropic-ai/sdk";

// Reuse one SDK client across requests rather than constructing a new
// one per call. Keyed on the API key so a rotated env var still applies.
let cachedAnthropic: { key: string; client: Anthropic } | null = null;
export function getAnthropic(apiKey: string): Anthropic {
  if (!cachedAnthropic || cachedAnthropic.key !== apiKey) {
    cachedAnthropic = { key: apiKey, client: new Anthropic({ apiKey }) };
  }
  return cachedAnthropic.client;
}

// Default model + allow-list of cheap chat-tier models. A typo or an
// accidental Opus/Fable in ANTHROPIC_MODEL would silently multiply the
// per-token bill, so anything outside this set is ignored in favour of
// the default. Keep this to Sonnet/Haiku-tier ids only.
const DEFAULT_MODEL = "claude-sonnet-4-6";
const ALLOWED_MODELS = new Set(["claude-sonnet-4-6", "claude-haiku-4-5"]);

export function pickModel(): string {
  const requested = process.env.ANTHROPIC_MODEL;
  if (!requested) return DEFAULT_MODEL;
  if (ALLOWED_MODELS.has(requested)) return requested;
  console.warn(
    `[CHAT] ignoring ANTHROPIC_MODEL="${requested}" — not in the allowed ` +
      `cheap-model set; falling back to ${DEFAULT_MODEL}`,
  );
  return DEFAULT_MODEL;
}
