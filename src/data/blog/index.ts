import type { Locale } from "@/i18n/config";
import type { Article, ArticleBody } from "./types";
import { googleAdsInYourLanguage } from "./google-ads-in-your-language";
import { metaAdsLanguageTargeting } from "./meta-ads-language-targeting";
import { multilingualWebsite } from "./multilingual-website";
import { googleBusinessProfile } from "./google-business-profile";
import { europeDiasporaClients } from "./europe-diaspora-clients";
import { aiChatbotSmallBusiness } from "./ai-chatbot-small-business";
import { truckingCompanyMarketing } from "./trucking-company-marketing";

/** Newest first. */
export const ARTICLES: readonly Article[] = [
  googleAdsInYourLanguage,
  metaAdsLanguageTargeting,
  multilingualWebsite,
  googleBusinessProfile,
  europeDiasporaClients,
  aiChatbotSmallBusiness,
  truckingCompanyMarketing,
].sort((a, b) => b.published.localeCompare(a.published));

export function getArticle(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function articleLocales(a: Article): Locale[] {
  return (Object.keys(a.body) as Locale[]).filter((l) => a.body[l]);
}

export type ArticleCard = { slug: string; published: string; body: ArticleBody };

/** Articles available in `locale`; with `city`, those linked to it come first. */
export function articlesFor(
  locale: Locale,
  opts: { city?: string; exclude?: string; limit?: number } = {},
): ArticleCard[] {
  const list = ARTICLES.filter((a) => a.body[locale] && a.slug !== opts.exclude);
  const ranked = opts.city
    ? [
        ...list.filter((a) => a.cities?.includes(opts.city!)),
        ...list.filter((a) => !a.cities?.includes(opts.city!)),
      ]
    : list;
  return ranked
    .slice(0, opts.limit ?? ranked.length)
    .map((a) => ({ slug: a.slug, published: a.published, body: a.body[locale]! }));
}

/** Rough reading time from the article text (~200 words per minute). */
export function readingMinutes(body: ArticleBody): number {
  const text = body.blocks
    .map((b) => ("h2" in b ? b.h2 : "p" in b ? b.p : "tip" in b ? b.tip : "ul" in b ? b.ul.join(" ") : b.ol.join(" ")))
    .join(" ");
  return Math.max(2, Math.round(text.split(/\s+/).length / 200));
}
