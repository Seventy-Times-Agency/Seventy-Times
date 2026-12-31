import { LOCALES, localizedPath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { SERVICES } from "@/data/services";
import { LANDINGS } from "@/data/landings";
import type { NicheKey } from "@/data/geo/types";
import type { Industry, IndustryBody } from "./types";
import { roofing } from "./roofing";
import { cleaning } from "./cleaning";
import { ecommerce } from "./ecommerce";
import { localBusiness } from "./local-business";
import { nailSalons } from "./nail-salons";
import { barbershops } from "./barbershops";
import { trucking } from "./trucking";
import { homeCare } from "./home-care";
import { dental } from "./dental";
import { medicalClinics } from "./medical-clinics";
import { autoRepair } from "./auto-repair";
import { remodeling } from "./remodeling";

export type { Industry, IndustryBody } from "./types";

type Loc = Record<Locale, string>;

// Order = order on the hub: the niches our audience opens most first.
export const INDUSTRIES: Industry[] = [
  trucking,
  remodeling,
  roofing,
  cleaning,
  homeCare,
  medicalClinics,
  dental,
  autoRepair,
  nailSalons,
  barbershops,
  ecommerce,
  localBusiness,
];

export function getIndustry(slug: string): Industry | undefined {
  return INDUSTRIES.find((i) => i.slug === slug);
}

export function industryLocales(industry: Industry): Locale[] {
  return LOCALES.filter((l) => industry.body[l]);
}

export function industriesFor(locale: Locale): { slug: string; body: IndustryBody }[] {
  return INDUSTRIES.filter((i) => i.body[locale]).map((i) => ({ slug: i.slug, body: i.body[locale]! }));
}

/** Locales the hub exists in: those with at least one industry page. */
export const HUB_LOCALES: Locale[] = LOCALES.filter((l) => INDUSTRIES.some((i) => i.body[l]));

/** Industry page for a city-page niche, if written in this locale. */
export function industryForNiche(niche: NicheKey, locale: Locale): Industry | undefined {
  return INDUSTRIES.find((i) => i.niche === niche && i.body[locale]);
}

/** Labels + localized hrefs for the service paths an industry links to. */
export function serviceLinks(paths: string[], locale: Locale): { href: string; label: string }[] {
  const t = getDictionary(locale);
  return paths.flatMap((path) => {
    const [, , parent, topic] = path.split("/");
    if (topic) {
      const landing = LANDINGS.find((l) => l.parent === parent && l.slug === topic);
      return landing ? [{ href: localizedPath(locale, path), label: landing.body[locale].h1 }] : [];
    }
    const service = SERVICES.find((s) => s.slug === parent);
    return service ? [{ href: localizedPath(locale, path), label: t[service.i18n.title] }] : [];
  });
}

export const INDUSTRY_COPY = {
  hub: { ru: "Ниши", uk: "Ніші", en: "Industries" } satisfies Loc,
  title: {
    ru: "Маркетинг для вашей ниши в США",
    uk: "Маркетинг для вашої ніші в США",
    en: "Marketing by industry in the US",
  } satisfies Loc,
  metaTitle: {
    ru: "Маркетинг по нишам: траки, ремонт, клининг, салоны, клиники в США",
    uk: "Маркетинг за нішами: траки, ремонт, клінінг, салони, клініки в США",
    en: "Marketing by industry for small businesses in the US",
  } satisfies Loc,
  lead: {
    ru: "У траковой компании и у ногтевого салона клиенты ищут по-разному. Здесь собрано, как мы приводим заявки в те ниши, где чаще всего работают украинцы и русскоязычные предприниматели в США.",
    uk: "У тракової компанії і в манікюрного салону клієнти шукають по-різному. Тут зібрано, як ми приводимо заявки в ті ніші, де найчастіше працюють українці та російськомовні підприємці в США.",
    en: "Clients of a trucking company and of a nail salon search in different ways. Here is how we bring leads in each niche.",
  } satisfies Loc,
  others: { ru: "Другие ниши", uk: "Інші ніші", en: "Other industries" } satisfies Loc,
  notListed: {
    ru: "Вашей ниши нет в списке?",
    uk: "Вашої ніші немає у списку?",
    en: "Your industry isn't listed?",
  } satisfies Loc,
};
