// Blog articles: /<locale>/blog/<slug>. An article exists only in the
// locales it was written for (most are Russian + Ukrainian, a few also
// English); hreflang and the sitemap list only those versions.
//
// Inline links inside paragraphs and list items use markdown syntax:
// [text](/services/ads). Internal paths are written without the locale
// prefix and get the reader's locale added when rendered.

import type { Locale } from "@/i18n/config";
import type { ServiceKey } from "@/data/services";

export type Block =
  | { h2: string }
  | { p: string }
  | { ul: string[] }
  | { ol: string[] }
  | { tip: string };

export type ArticleBody = {
  title: string;
  /** Meta description, ~150 characters. */
  description: string;
  lead: string;
  blocks: Block[];
};

export type Article = {
  slug: string;
  /** ISO date (YYYY-MM-DD). */
  published: string;
  updated?: string;
  services: ServiceKey[];
  /** City slugs this article is linked from (and links back to). */
  cities?: string[];
  body: Partial<Record<Locale, ArticleBody>>;
};
