// Industry pages: /<locale>/industries/<slug>. One page per kind of
// business we bring clients to ("маркетинг для кровельной компании в
// США"). Written per locale by hand, mostly Russian + Ukrainian: a page
// exists only in the locales it has a body for, hreflang and the sitemap
// follow. Each page must carry facts that fit only its niche (Google
// drops name-swapped templates), and never quotes a price.

import type { Locale } from "@/i18n/config";
import type { NicheKey } from "@/data/geo/types";
import type { LandingBody } from "@/data/landings/types";

export type IndustryBody = LandingBody & {
  /** Short name for chips and the hub ("Кровельные компании"). */
  name: string;
  /** One sentence for the hub card. */
  card: string;
};

export type Industry = {
  slug: string;
  /** City pages list niches by this key and link here. */
  niche?: NicheKey;
  /** Service landings / service pages linked from the page (no locale). */
  services: string[];
  articles: string[];
  cities: string[];
  body: Partial<Record<Locale, IndustryBody>>;
};
