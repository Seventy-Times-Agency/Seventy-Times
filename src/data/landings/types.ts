// Service landings: /<locale>/services/<parent>/<slug>. One page per
// commercial query the audience types ("реклама в Instagram в США",
// "настройка Google Ads в США"), under the service it belongs to.
// Copy is written per locale, never translated by template, and never
// quotes a price (only data/offers.ts holds one).

import type { Locale } from "@/i18n/config";
import type { Block } from "@/data/blog/types";

export type LandingFaq = { q: string; a: string };

export type LandingBody = {
  /** <title> without the brand suffix, ~60 characters. */
  seoTitle: string;
  /** Meta description, 120-160 characters. */
  description: string;
  kicker: string;
  h1: string;
  lead: string;
  blocks: Block[];
  faq: LandingFaq[];
};

export type Landing = {
  slug: string;
  /** Slug of the parent service in data/services.ts. */
  parent: string;
  /** Blog articles shown as further reading. */
  articles: string[];
  /** City pages linked from the landing. */
  cities: string[];
  body: Record<Locale, LandingBody>;
};
