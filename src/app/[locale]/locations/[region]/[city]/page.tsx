import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, DEFAULT_LOCALE, localizedPath, LOCALE_LANG } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { languageAlternates } from "@/lib/localizedMeta";
import { siteConfig } from "@/data/siteConfig";
import { getRegion } from "@/data/geo/regions";
import { CITIES, getCity, citiesBySlug } from "@/data/geo/cities";
import { NICHES } from "@/data/geo/niches";
import { industryForNiche } from "@/data/industries";
import { GEO_COPY, SERVICE_PITCH, channels, cityFaq, clip } from "@/data/geo/copy";
import { SERVICES } from "@/data/services";
import { articlesFor } from "@/data/blog";
import Nav from "@/components/chrome/Nav";
import Footer from "@/components/chrome/Footer";
import Crumbs, { breadcrumbSchema } from "@/components/seo/Crumbs";
import JsonLd from "@/components/seo/JsonLd";
import styles from "@/components/seo/SeoPage.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    CITIES.map((c) => ({ locale, region: c.region, city: c.slug })),
  );
}

type Params = Promise<{ locale: string; region: string; city: string }>;

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
  const p = await props.params;
  const locale = isLocale(p.locale) ? p.locale : DEFAULT_LOCALE;
  const city = getCity(p.region, p.city);
  if (!city) return {};
  const path = `/locations/${city.region}/${city.slug}`;
  const title = GEO_COPY.cityMetaTitle[locale](city.in[locale]);
  const description = clip(GEO_COPY.cityMetaDesc[locale](city.in[locale]));
  return {
    title,
    description,
    alternates: { canonical: `${siteConfig.url}/${locale}${path}`, languages: languageAlternates(path) },
    openGraph: { title: `${title} — ${siteConfig.name}`, description, url: `${siteConfig.url}/${locale}${path}` },
  };
}

export default async function CityPage(props: { params: Params }) {
  const p = await props.params;
  const city = getCity(p.region, p.city);
  const region = getRegion(p.region);
  if (!city || !region) notFound();
  const locale = isLocale(p.locale) ? p.locale : DEFAULT_LOCALE;
  const t = getDictionary(locale);
  const home = localizedPath(locale, "/");
  const cityIn = city.in[locale];
  const path = `/${locale}/locations/${region.slug}/${city.slug}`;
  const faq = cityFaq(locale, cityIn, city.langs);
  const nearby = citiesBySlug(city.nearby);
  const articles = articlesFor(locale, { city: city.slug, limit: 3 });

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.url}${path}#service`,
    name: GEO_COPY.cityTitle[locale](cityIn),
    serviceType: "Marketing agency",
    inLanguage: LOCALE_LANG[locale],
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    areaServed: {
      "@type": "City",
      name: city.name.en,
      containedInPlace: { "@type": region.kind === "state" ? "State" : "Country", name: region.name.en },
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: GEO_COPY.servicesTitle[locale](cityIn),
      itemListElement: SERVICES.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: SERVICE_PITCH[s.key].title[locale] },
      })),
    },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: siteConfig.name, path: `/${locale}` },
          { name: GEO_COPY.locations[locale], path: `/${locale}/locations` },
          { name: region.name[locale], path: `/${locale}/locations/${region.slug}` },
          { name: city.name[locale], path },
        ])}
      />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <Nav />
      <main id="main-content" className={styles.main}>
        <div className={styles.inner}>
          <Crumbs
            label={t.casesBreadcrumbs}
            items={[
              { name: siteConfig.shortName, href: home },
              { name: GEO_COPY.locations[locale], href: localizedPath(locale, "/locations") },
              { name: region.name[locale], href: localizedPath(locale, `/locations/${region.slug}`) },
              { name: city.name[locale] },
            ]}
          />

          <header className={styles.hero}>
            <span className={styles.kicker}>{GEO_COPY.cityKicker[locale]}</span>
            <h1 className={styles.title}>{GEO_COPY.cityTitle[locale](cityIn)}</h1>
            <p className={styles.lead}>{GEO_COPY.cityLead[locale](cityIn)}</p>
            <Link href={`${home}#lead`} className={styles.cta}>
              {GEO_COPY.ctaButton[locale]}
              <i aria-hidden="true">↗</i>
            </Link>
          </header>

          <section className={styles.section}>
            <h2 className={styles.h2}>{GEO_COPY.communityTitle[locale]}</h2>
            <p className={styles.text}>{city.community[locale]}</p>
            {city.areas && (
              <p className={styles.areas}>
                <b>{GEO_COPY.areasLabel[locale]}:</b> {city.areas[locale]}
              </p>
            )}
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>{GEO_COPY.servicesTitle[locale](cityIn)}</h2>
            <div className={`${styles.grid} ${styles.four}`}>
              {SERVICES.map((s) => (
                <Link key={s.slug} href={localizedPath(locale, `/services/${s.slug}`)} className={styles.card}>
                  <h3>{SERVICE_PITCH[s.key].title[locale]}</h3>
                  <p>{SERVICE_PITCH[s.key].text[locale](cityIn)}</p>
                  <span className={styles.cardLink}>{GEO_COPY.more[locale]} →</span>
                </Link>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>{GEO_COPY.nichesTitle[locale]}</h2>
            <div className={`${styles.grid} ${styles.three}`}>
              {city.niches.map((n) => {
                const industry = industryForNiche(n, locale);
                return industry ? (
                  <Link key={n} href={localizedPath(locale, `/industries/${industry.slug}`)} className={styles.card}>
                    <h3>{NICHES[n].name[locale]}</h3>
                    <p>{NICHES[n].angle[locale]}</p>
                    <span className={styles.cardLink}>{GEO_COPY.more[locale]} →</span>
                  </Link>
                ) : (
                  <div key={n} className={styles.card}>
                    <h3>{NICHES[n].name[locale]}</h3>
                    <p>{NICHES[n].angle[locale]}</p>
                  </div>
                );
              })}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>{GEO_COPY.channelsTitle[locale]}</h2>
            <div className={`${styles.grid} ${styles.four}`}>
              {channels(locale, cityIn, city.langs).map((c) => (
                <div key={c.t} className={styles.card}>
                  <h3>{c.t}</h3>
                  <p>{c.d}</p>
                </div>
              ))}
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.h2}>{GEO_COPY.faqTitle[locale]}</h2>
            <div className={styles.faq}>
              {faq.map((f) => (
                <details key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </section>

          {articles.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.h2}>{GEO_COPY.articlesTitle[locale]}</h2>
              <div className={`${styles.grid} ${styles.three}`}>
                {articles.map((a) => (
                  <Link key={a.slug} href={localizedPath(locale, `/blog/${a.slug}`)} className={styles.card}>
                    <h3>{a.body.title}</h3>
                    <p>{a.body.description}</p>
                  </Link>
                ))}
              </div>
            </section>
          )}

          {nearby.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.h3}>{GEO_COPY.nearbyTitle[locale]}</h2>
              <div className={styles.chips}>
                {nearby.map((c) => (
                  <Link
                    key={c.slug}
                    className={styles.chip}
                    href={localizedPath(locale, `/locations/${c.region}/${c.slug}`)}
                  >
                    {c.name[locale]}
                  </Link>
                ))}
                <Link className={styles.chip} href={localizedPath(locale, `/locations/${region.slug}`)}>
                  {region.name[locale]}
                </Link>
              </div>
            </section>
          )}

          <div className={styles.ctaBox}>
            <h2>{GEO_COPY.ctaTitle[locale](cityIn)}</h2>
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
