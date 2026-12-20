import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, DEFAULT_LOCALE, localizedPath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { languageAlternates } from "@/lib/localizedMeta";
import { siteConfig } from "@/data/siteConfig";
import { REGIONS, getRegion } from "@/data/geo/regions";
import { citiesIn } from "@/data/geo/cities";
import { GEO_COPY, SERVICE_PITCH, clip } from "@/data/geo/copy";
import { SERVICES } from "@/data/services";
import Nav from "@/components/chrome/Nav";
import Footer from "@/components/chrome/Footer";
import Crumbs, { breadcrumbSchema } from "@/components/seo/Crumbs";
import JsonLd from "@/components/seo/JsonLd";
import styles from "@/components/seo/SeoPage.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) => REGIONS.map((r) => ({ locale, region: r.slug })));
}

type Params = Promise<{ locale: string; region: string }>;

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
  const p = await props.params;
  const locale = isLocale(p.locale) ? p.locale : DEFAULT_LOCALE;
  const region = getRegion(p.region);
  if (!region) return {};
  const path = `/locations/${region.slug}`;
  const title = GEO_COPY.regionMetaTitle[locale](region.in[locale]);
  const description = clip(region.note[locale]);
  return {
    title,
    description,
    alternates: { canonical: `${siteConfig.url}/${locale}${path}`, languages: languageAlternates(path) },
    openGraph: { title: `${title} — ${siteConfig.name}`, description, url: `${siteConfig.url}/${locale}${path}` },
  };
}

export default async function RegionPage(props: { params: Params }) {
  const p = await props.params;
  const region = getRegion(p.region);
  if (!region) notFound();
  const locale = isLocale(p.locale) ? p.locale : DEFAULT_LOCALE;
  const t = getDictionary(locale);
  const home = localizedPath(locale, "/");
  const hub = localizedPath(locale, "/locations");
  const cities = citiesIn(region.slug);
  const regionIn = region.in[locale];

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: siteConfig.name, path: `/${locale}` },
          { name: GEO_COPY.locations[locale], path: `/${locale}/locations` },
          { name: region.name[locale], path: `/${locale}/locations/${region.slug}` },
        ])}
      />
      <Nav />
      <main id="main-content" className={styles.main}>
        <div className={styles.inner}>
          <Crumbs
            label={t.casesBreadcrumbs}
            items={[
              { name: siteConfig.shortName, href: home },
              { name: GEO_COPY.locations[locale], href: hub },
              { name: region.name[locale] },
            ]}
          />
          <header className={styles.hero}>
            <span className={styles.kicker}>{GEO_COPY.cityKicker[locale]}</span>
            <h1 className={styles.title}>{GEO_COPY.regionTitle[locale](regionIn)}</h1>
            <p className={styles.lead}>{region.note[locale]}</p>
            <Link href={`${home}#lead`} className={styles.cta}>
              {GEO_COPY.ctaButton[locale]}
              <i aria-hidden="true">↗</i>
            </Link>
          </header>

          <section className={styles.section}>
            <h2 className={styles.h2}>{GEO_COPY.regionCities[locale](regionIn)}</h2>
            <div className={`${styles.grid} ${styles.three}`}>
              {cities.map((c) => (
                <Link
                  key={c.slug}
                  href={localizedPath(locale, `/locations/${region.slug}/${c.slug}`)}
                  className={styles.card}
                >
                  <h3>{c.name[locale]}</h3>
                  <p>{c.community[locale].split(/(?<=[.!?])\s/)[0]}</p>
                  <span className={styles.cardLink}>{GEO_COPY.more[locale]} →</span>
                </Link>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>{GEO_COPY.servicesTitle[locale](regionIn)}</h2>
            <div className={`${styles.grid} ${styles.four}`}>
              {SERVICES.map((s) => (
                <Link key={s.slug} href={localizedPath(locale, `/services/${s.slug}`)} className={styles.card}>
                  <h3>{SERVICE_PITCH[s.key].title[locale]}</h3>
                  <p>{SERVICE_PITCH[s.key].text[locale](regionIn)}</p>
                </Link>
              ))}
            </div>
          </section>

          <div className={styles.ctaBox}>
            <h2>{GEO_COPY.ctaTitle[locale](regionIn)}</h2>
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
