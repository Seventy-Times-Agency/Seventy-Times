import type { MetadataRoute } from "next";
import { siteConfig } from "@/data/siteConfig";
import { LOCALES, type Locale } from "@/i18n/config";
import { languageAlternates, languageAlternatesFor } from "@/lib/localizedMeta";
import { SERVICES } from "@/data/services";
import { REGIONS } from "@/data/geo/regions";
import { CITIES } from "@/data/geo/cities";
import { ARTICLES, articleLocales } from "@/data/blog";
import { LANDINGS } from "@/data/landings";
import { INDUSTRIES, HUB_LOCALES, industryLocales } from "@/data/industries";
import { TEAM } from "@/data/team";

const PAGES = [
  { path: "", priority: 1, changeFrequency: "weekly" as const },
  { path: "/services", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/cases", priority: 0.8, changeFrequency: "monthly" as const },
  { path: "/process", priority: 0.7, changeFrequency: "monthly" as const },
  { path: "/faq", priority: 0.6, changeFrequency: "monthly" as const },
  { path: "/locations", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/blog", priority: 0.7, changeFrequency: "weekly" as const },
  { path: "/about", priority: 0.5, changeFrequency: "monthly" as const },
  ...(TEAM.length
    ? [{ path: "/team", priority: 0.5, changeFrequency: "monthly" as const }]
    : []),
  { path: "/vanessa", priority: 0.5, changeFrequency: "monthly" as const },
  { path: "/privacy", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/terms", priority: 0.3, changeFrequency: "yearly" as const },
  { path: "/imprint", priority: 0.3, changeFrequency: "yearly" as const },
];

// Frozen at build time so the sitemap doesn't claim "everything was
// updated this second" on every request — Google deprioritises feeds
// where every URL has the same always-current lastmod, treating the
// signal as noise.
const BUILD_TIME = new Date();

export default function sitemap(): MetadataRoute.Sitemap {
  const now = BUILD_TIME;
  const entries: MetadataRoute.Sitemap = [];

  const push = (
    path: string,
    priority: number,
    changeFrequency: NonNullable<
      MetadataRoute.Sitemap[number]["changeFrequency"]
    >,
  ) => {
    for (const locale of LOCALES) {
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        lastModified: now,
        changeFrequency,
        priority,
        alternates: { languages: languageAlternates(path) },
      });
    }
  };

  for (const page of PAGES) {
    push(page.path, page.priority, page.changeFrequency);
  }
  for (const service of SERVICES) {
    push(`/services/${service.slug}`, 0.7, "monthly");
  }

  for (const landing of LANDINGS) {
    push(`/services/${landing.parent}/${landing.slug}`, 0.8, "monthly");
  }

  for (const region of REGIONS) {
    push(`/locations/${region.slug}`, 0.6, "monthly");
  }
  for (const city of CITIES) {
    push(`/locations/${city.region}/${city.slug}`, 0.7, "monthly");
  }

  // Industry pages (and their hub) exist only in the locales written.
  const industryEntries: Array<{ path: string; locales: Locale[]; priority: number }> = [
    { path: "/industries", locales: HUB_LOCALES, priority: 0.7 },
    ...INDUSTRIES.map((i) => ({ path: `/industries/${i.slug}`, locales: industryLocales(i), priority: 0.8 })),
  ];
  for (const { path, locales, priority } of industryEntries) {
    for (const locale of locales) {
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        lastModified: now,
        changeFrequency: "monthly",
        priority,
        alternates: { languages: languageAlternatesFor(path, locales) },
      });
    }
  }

  // Articles exist only in the locales they were written in.
  for (const article of ARTICLES) {
    const path = `/blog/${article.slug}`;
    const locales = articleLocales(article);
    for (const locale of locales) {
      entries.push({
        url: `${siteConfig.url}/${locale}${path}`,
        lastModified: new Date(`${article.updated ?? article.published}T12:00:00Z`),
        changeFrequency: "monthly",
        priority: 0.6,
        alternates: { languages: languageAlternatesFor(path, locales) },
      });
    }
  }

  return entries;
}
