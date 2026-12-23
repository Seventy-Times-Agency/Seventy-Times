/** Text helpers for Instagram Direct / Messenger, which show plain text only. */

export type DmLocale = "en" | "ru" | "uk";

export function detectLocale(text: string): DmLocale {
  if (/[іїєґ]/i.test(text)) return "uk";
  return /[а-яё]/i.test(text) ? "ru" : "en";
}

/** Markdown would show up as literal asterisks and brackets. */
export function toPlainText(text: string): string {
  return text
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, (_, label: string, url: string) =>
      label === url ? url : `${label}: ${url}`,
    )
    .replace(/\*\*([^*]+)\*\*/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/^\s*[*-]\s+/gm, "• ")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

/** Instagram refuses a message over 1000 bytes (about 500 Cyrillic letters). */
export const MAX_MESSAGE_BYTES = 1000;

const bytes = (s: string) => Buffer.byteLength(s, "utf8");

/** Cut a long reply at paragraph, sentence or word ends. */
export function splitMessage(text: string, max = MAX_MESSAGE_BYTES): string[] {
  const out: string[] = [];
  let rest = text.trim();
  while (bytes(rest) > max) {
    // The longest prefix that fits, without cutting a character in half.
    let fit = "";
    let size = 0;
    for (const ch of rest) {
      size += bytes(ch);
      if (size > max) break;
      fit += ch;
    }
    const ends = [
      fit.lastIndexOf("\n"),
      Math.max(...[". ", "! ", "? "].map((e) => fit.lastIndexOf(e))) + 1,
      fit.lastIndexOf(" "),
    ];
    const cut = ends.find((i) => i > fit.length / 3) ?? fit.length;
    out.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) out.push(rest);
  return out;
}

const INTRO: Record<DmLocale, string> = {
  en: "Hi! I'm Vanessa, the AI assistant at Seventy Times.",
  ru: "Здравствуйте! Я Vanessa, AI-ассистент Seventy Times.",
  uk: "Вітаю! Я Vanessa, AI-асистентка Seventy Times.",
};

/**
 * Meta requires a bot to say it is one at the start of a conversation and
 * when it takes over from a person. The prompt asks for it; this makes sure.
 */
export function withDisclosure(text: string, locale: DmLocale): string {
  const says = /vanessa/i.test(text) && /(^|[^\p{L}])(AI|ИИ|ШІ)(?=[^\p{L}]|$)/iu.test(text);
  return says ? text : `${INTRO[locale]}\n\n${text}`;
}
