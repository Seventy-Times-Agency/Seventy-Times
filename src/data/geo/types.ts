// Geo landing pages: /<locale>/locations, /<locale>/locations/<region>
// and /<locale>/locations/<region>/<city>. The audience is first the
// Ukrainian and Russian-speaking business community in the USA and
// Europe, then local English-speaking owners. Every city carries its
// own community text, areas and niche mix, so pages are not one
// template with the name swapped.

import type { Locale } from "@/i18n/config";

export type Loc = Record<Locale, string>;

export type Market = "usa" | "europe";

/** Languages a business in the city usually needs on its site and ads,
 *  beyond Russian, Ukrainian and English (which every page offers). */
export type LocalLang = "pl" | "de" | "cs" | "es" | "pt" | "it";

export type NicheKey =
  | "trucking"
  | "construction"
  | "cleaning"
  | "beauty"
  | "auto"
  | "medical"
  | "dental"
  | "legal"
  | "realestate"
  | "restaurants"
  | "retail"
  | "it"
  | "education"
  | "insurance"
  | "tax"
  | "moving"
  | "homecare"
  | "logistics"
  | "travel";

export type GeoRegion = {
  /** URL slug, stable, English. */
  slug: string;
  market: Market;
  /** "state" for US states and DC, "country" for European countries. */
  kind: "state" | "country";
  name: Loc;
  /** Prepositional form for titles: "в Калифорнии" / "у Каліфорнії" / "in California". */
  in: Loc;
  /** 1-3 sentences about the community and the market in this region. */
  note: Loc;
};

export type GeoCity = {
  slug: string;
  region: string;
  name: Loc;
  in: Loc;
  /** The paragraph that makes this page this city's page. */
  community: Loc;
  /** Neighbourhoods / suburbs where the community and its businesses sit. */
  areas?: Loc;
  niches: NicheKey[];
  langs?: LocalLang[];
  /** Other city slugs to link from this page. */
  nearby: string[];
};
