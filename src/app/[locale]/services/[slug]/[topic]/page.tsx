import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, DEFAULT_LOCALE, localizedPath, LOCALE_LANG } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { languageAlternates } from "@/lib/localizedMeta";
import { siteConfig } from "@/data/siteConfig";
import { SERVICES } from "@/data/services";
import { LANDINGS, getLanding } from "@/data/landings";
import { getArticle } from "@/data/blog";
import { BLOG_COPY } from "@/data/blog/copy";
import { GEO_COPY } from "@/data/geo/copy";
import { citiesBySlug } from "@/data/geo/cities";
import Nav from "@/components/chrome/Nav";
import Footer from "@/components/chrome/Footer";
import Crumbs, { breadcrumbSchema } from "@/components/seo/Crumbs";
import JsonLd from "@/components/seo/JsonLd";
import RichText from "@/components/seo/RichText";
import styles from "@/components/seo/SeoPage.module.css";

export const dynamicParams = false;

export function generateStaticParams() {
  return LOCALES.flatMap((locale) =>
    LANDINGS.map((l) => ({ locale, slug: l.parent, topic: l.slug })),
  );
}

type Params = Promise<{ locale: string; slug: string; topic: string }>;

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
  const p = await props.params;
  const locale = isLocale(p.locale) ? p.locale : DEFAULT_LOCALE;
  const landing = getLanding(p.slug, p.topic);
  if (!landing) return {};
  const body = landing.body[locale];
  const path = `/services/${landing.parent}/${landing.slug}`;
  return {
    title: body.seoTitle,
    description: body.description,
    alternates: {
      canonical: `${siteConfig.url}/${locale}${path}`,
      languages: languageAlternates(path),
    },
    openGraph: {
      title: `${body.seoTitle} — ${siteConfig.name}`,
      description: body.description,
      url: `${siteConfig.url}/${locale}${path}`,
    },
  };
}

export default async function LandingPage(props: { params: Params }) {
  const p = await props.params;
  const locale = isLocale(p.locale) ? p.locale : DEFAULT_LOCALE;
  const landing = getLanding(p.slug, p.topic);
  const service = SERVICES.find((s) => s.slug === p.slug);
  if (!landing || !service) notFound();
  const body = landing.body[locale];
  const t = getDictionary(locale);
  const home = localizedPath(locale, "/");
  const serviceTitle = t[service.i18n.title];
  const path = `/${locale}/services/${landing.parent}/${landing.slug}`;
  const articles = landing.articles
    .map((slug) => getArticle(slug))
    .filter((a) => a?.body[locale])
    .map((a) => ({ slug: a!.slug, body: a!.body[locale]! }));
  const cities = citiesBySlug(landing.cities);
  const siblings = LANDINGS.filter((l) => l.parent === landing.parent && l.slug !== landing.slug);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.url}${path}`,
    name: body.h1,
    description: body.description,
    serviceType: body.kicker,
    inLanguage: LOCALE_LANG[locale],
    areaServed: { "@type": "Country", name: "United States" },
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: body.faq.map((f) => ({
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
          { name: t.navServices, path: `/${locale}/services` },
          { name: serviceTitle, path: `/${locale}/services/${service.slug}` },
          { name: body.h1, path },
        ])}
      />
      <JsonLd data={serviceSchema} />
      <JsonLd data={faqSchema} />
      <Nav />
      <main id="main-content" className={styles.main}>
        <article className={styles.inner}>
          <div className={styles.narrow}>
            <Crumbs
              label={t.casesBreadcrumbs}
              items={[
                { name: siteConfig.shortName, href: home },
                { name: t.navServices, href: localizedPath(locale, "/services") },
                { name: serviceTitle, href: localizedPath(locale, `/services/${service.slug}`) },
                { name: body.kicker },
              ]}
            />
            <header className={styles.hero}>
              <span className={styles.kicker}>{body.kicker}</span>
              <h1 className={styles.title}>{body.h1}</h1>
              <p className={styles.lead}>{body.lead}</p>
              <Link href={`${home}#lead`} className={styles.cta}>
                {BLOG_COPY.ctaButton[locale]}
                <i aria-hidden="true">↗</i>
              </Link>
            </header>

            <RichText blocks={body.blocks} locale={locale} />

            <section className={styles.section}>
              <h2 className={styles.h2}>{GEO_COPY.faqTitle[locale]}</h2>
              <div className={styles.faq}>
                {body.faq.map((f) => (
                  <details key={f.q}>
                    <summary>{f.q}</summary>
                    <p>{f.a}</p>
                  </details>
                ))}
              </div>
            </section>

            <div className={styles.ctaBox}>
              <h2>{BLOG_COPY.ctaTitle[locale]}</h2>
              <p>{BLOG_COPY.ctaText[locale]}</p>
              <Link href={`${home}#lead`} className={styles.cta}>
                {BLOG_COPY.ctaButton[locale]}
                <i aria-hidden="true">↗</i>
              </Link>
            </div>

            {siblings.length > 0 && (
              <section className={styles.section}>
                <h2 className={styles.h3}>{BLOG_COPY.servicesTitle[locale]}</h2>
                <div className={styles.chips}>
                  {siblings.map((s) => (
                    <Link
                      key={s.slug}
                      className={styles.chip}
                      href={localizedPath(locale, `/services/${s.parent}/${s.slug}`)}
                    >
                      {s.body[locale].h1}
                    </Link>
                  ))}
                </div>
              </section>
            )}

            {cities.length > 0 && (
              <section className={styles.section}>
                <h2 className={styles.h3}>{BLOG_COPY.citiesTitle[locale]}</h2>
                <div className={styles.chips}>
                  {cities.map((c) => (
                    <Link
                      key={c.slug}
                      className={styles.chip}
                      href={localizedPath(locale, `/locations/${c.region}/${c.slug}`)}
                    >
                      {c.name[locale]}
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {articles.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.h2}>{BLOG_COPY.related[locale]}</h2>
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
        </article>
      </main>
      <Footer />
    </>
  );
}
