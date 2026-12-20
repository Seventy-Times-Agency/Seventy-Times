import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, DEFAULT_LOCALE, localizedPath, type Locale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { languageAlternates } from "@/lib/localizedMeta";
import { siteConfig } from "@/data/siteConfig";
import { REGIONS } from "@/data/geo/regions";
import { citiesIn } from "@/data/geo/cities";
import { GEO_COPY } from "@/data/geo/copy";
import type { Market } from "@/data/geo/types";
import Nav from "@/components/chrome/Nav";
import Footer from "@/components/chrome/Footer";
import Crumbs, { breadcrumbSchema } from "@/components/seo/Crumbs";
import JsonLd from "@/components/seo/JsonLd";
import styles from "@/components/seo/SeoPage.module.css";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale: raw } = await props.params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const title = GEO_COPY.hubMetaTitle[locale];
  const description = GEO_COPY.hubMetaDesc[locale];
  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/${locale}/locations`,
      languages: languageAlternates("/locations"),
    },
    openGraph: {
      title: `${title} — ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}/${locale}/locations`,
    },
  };
}

function MarketBlock({ market, locale }: { market: Market; locale: Locale }) {
  const regions = REGIONS.filter((r) => r.market === market);
  return (
    <section className={styles.section}>
      <h2 className={styles.h2}>{GEO_COPY[market][locale]}</h2>
      <div className={styles.regionList}>
        {regions.map((r) => {
          const cities = citiesIn(r.slug);
          return (
            <div key={r.slug} className={styles.regionBlock}>
              <h3>
                <Link href={localizedPath(locale, `/locations/${r.slug}`)}>{r.name[locale]}</Link>
              </h3>
              <div className={styles.chips}>
                {cities.map((c) => (
                  <Link
                    key={c.slug}
                    className={styles.chip}
                    href={localizedPath(locale, `/locations/${r.slug}/${c.slug}`)}
                  >
                    {c.name[locale]}
                  </Link>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default async function LocationsPage(props: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await props.params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = getDictionary(locale);
  const home = localizedPath(locale, "/");
  const name = GEO_COPY.locations[locale];

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: siteConfig.name, path: `/${locale}` },
          { name, path: `/${locale}/locations` },
        ])}
      />
      <Nav />
      <main id="main-content" className={styles.main}>
        <div className={styles.inner}>
          <Crumbs label={t.casesBreadcrumbs} items={[{ name: siteConfig.shortName, href: home }, { name }]} />
          <header className={styles.hero}>
            <span className={styles.kicker}>{GEO_COPY.cityKicker[locale]}</span>
            <h1 className={styles.title}>{GEO_COPY.hubTitle[locale]}</h1>
            <p className={styles.lead}>{GEO_COPY.hubLead[locale]}</p>
          </header>
          <MarketBlock market="usa" locale={locale} />
          <MarketBlock market="europe" locale={locale} />
          <div className={styles.ctaBox}>
            <h2>{GEO_COPY.ctaButton[locale]}</h2>
            <p>{GEO_COPY.ctaText[locale]}</p>
            <Link href={`${home}#lead`} className={styles.cta}>
              {GEO_COPY.ctaButton[locale]}
              <i aria-hidden="true">↗</i>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
