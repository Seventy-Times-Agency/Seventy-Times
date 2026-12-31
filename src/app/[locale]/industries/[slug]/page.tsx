import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isLocale, DEFAULT_LOCALE, localizedPath, LOCALE_LANG } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { languageAlternatesFor } from "@/lib/localizedMeta";
import { siteConfig } from "@/data/siteConfig";
import { INDUSTRIES, INDUSTRY_COPY, getIndustry, industryLocales, serviceLinks } from "@/data/industries";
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

// Pages exist only in the locales they were written in. The language
// switcher keeps the path, so a missing locale is rendered on demand and
// sent to the services page instead of a 404.
export const dynamicParams = true;

export function generateStaticParams() {
  return INDUSTRIES.flatMap((i) => industryLocales(i).map((locale) => ({ locale, slug: i.slug })));
}

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
  const p = await props.params;
  const locale = isLocale(p.locale) ? p.locale : DEFAULT_LOCALE;
  const industry = getIndustry(p.slug);
  const body = industry?.body[locale];
  if (!industry || !body) return {};
  const path = `/industries/${industry.slug}`;
  return {
    title: body.seoTitle,
    description: body.description,
    alternates: {
      canonical: `${siteConfig.url}/${locale}${path}`,
      languages: languageAlternatesFor(path, industryLocales(industry)),
    },
    openGraph: {
      title: `${body.seoTitle} — ${siteConfig.name}`,
      description: body.description,
      url: `${siteConfig.url}/${locale}${path}`,
    },
  };
}

export default async function IndustryPage(props: { params: Params }) {
  const p = await props.params;
  const locale = isLocale(p.locale) ? p.locale : DEFAULT_LOCALE;
  const industry = getIndustry(p.slug);
  if (!industry) notFound();
  const body = industry.body[locale];
  if (!body) redirect(localizedPath(locale, "/services"));
  const t = getDictionary(locale);
  const home = localizedPath(locale, "/");
  const path = `/${locale}/industries/${industry.slug}`;
  const hubName = INDUSTRY_COPY.hub[locale];
  const articles = industry.articles
    .map((slug) => getArticle(slug))
    .filter((a) => a?.body[locale])
    .map((a) => ({ slug: a!.slug, body: a!.body[locale]! }));
  const cities = citiesBySlug(industry.cities);
  const services = serviceLinks(industry.services, locale);
  const others = INDUSTRIES.filter((i) => i.slug !== industry.slug && i.body[locale]);

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${siteConfig.url}${path}`,
    name: body.h1,
    description: body.description,
    serviceType: body.kicker,
    inLanguage: LOCALE_LANG[locale],
    areaServed: { "@type": "Country", name: "United States" },
    audience: { "@type": "BusinessAudience", name: body.name },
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
          { name: hubName, path: `/${locale}/industries` },
          { name: body.name, path },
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
                { name: hubName, href: localizedPath(locale, "/industries") },
                { name: body.name },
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

            {services.length > 0 && (
              <section className={styles.section}>
                <h2 className={styles.h3}>{BLOG_COPY.servicesTitle[locale]}</h2>
                <div className={styles.chips}>
                  {services.map((s) => (
                    <Link key={s.href} className={styles.chip} href={s.href}>
                      {s.label}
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

            {others.length > 0 && (
              <section className={styles.section}>
                <h2 className={styles.h3}>{INDUSTRY_COPY.others[locale]}</h2>
                <div className={styles.chips}>
                  {others.map((o) => (
                    <Link key={o.slug} className={styles.chip} href={localizedPath(locale, `/industries/${o.slug}`)}>
                      {o.body[locale]!.name}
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
