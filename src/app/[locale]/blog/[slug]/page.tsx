import type { Metadata } from "next";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { isLocale, DEFAULT_LOCALE, localizedPath, LOCALE_LANG } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { languageAlternatesFor } from "@/lib/localizedMeta";
import { siteConfig } from "@/data/siteConfig";
import { ARTICLES, getArticle, articleLocales, articlesFor, readingMinutes } from "@/data/blog";
import { BLOG_COPY, formatDate } from "@/data/blog/copy";
import { SERVICES } from "@/data/services";
import { SERVICE_PITCH } from "@/data/geo/copy";
import { citiesBySlug } from "@/data/geo/cities";
import Nav from "@/components/chrome/Nav";
import Footer from "@/components/chrome/Footer";
import Crumbs, { breadcrumbSchema } from "@/components/seo/Crumbs";
import JsonLd from "@/components/seo/JsonLd";
import RichText from "@/components/seo/RichText";
import styles from "@/components/seo/SeoPage.module.css";

// Articles exist only in some locales. The language switcher keeps the
// path, so /en/blog/<ru-only article> is rendered on demand and sent to
// the English blog index instead of a 404.
export const dynamicParams = true;

export function generateStaticParams() {
  return ARTICLES.flatMap((a) => articleLocales(a).map((locale) => ({ locale, slug: a.slug })));
}

type Params = Promise<{ locale: string; slug: string }>;

export async function generateMetadata(props: { params: Params }): Promise<Metadata> {
  const p = await props.params;
  const locale = isLocale(p.locale) ? p.locale : DEFAULT_LOCALE;
  const article = getArticle(p.slug);
  const body = article?.body[locale];
  if (!article || !body) return {};
  const path = `/blog/${article.slug}`;
  return {
    title: body.title,
    description: body.description,
    alternates: {
      canonical: `${siteConfig.url}/${locale}${path}`,
      languages: languageAlternatesFor(path, articleLocales(article)),
    },
    openGraph: {
      type: "article",
      title: body.title,
      description: body.description,
      url: `${siteConfig.url}/${locale}${path}`,
      publishedTime: article.published,
      modifiedTime: article.updated ?? article.published,
    },
  };
}

export default async function ArticlePage(props: { params: Params }) {
  const p = await props.params;
  const locale = isLocale(p.locale) ? p.locale : DEFAULT_LOCALE;
  const article = getArticle(p.slug);
  if (!article) notFound();
  const body = article.body[locale];
  if (!body) redirect(localizedPath(locale, "/blog"));
  const t = getDictionary(locale);
  const home = localizedPath(locale, "/");
  const path = `/${locale}/blog/${article.slug}`;
  const related = articlesFor(locale, { exclude: article.slug, limit: 3 });
  const services = SERVICES.filter((s) => article.services.includes(s.key));
  const cities = citiesBySlug(article.cities ?? []);

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${siteConfig.url}${path}`,
    headline: body.title,
    description: body.description,
    inLanguage: LOCALE_LANG[locale],
    datePublished: article.published,
    dateModified: article.updated ?? article.published,
    mainEntityOfPage: `${siteConfig.url}${path}`,
    author: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
    publisher: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: siteConfig.name, path: `/${locale}` },
          { name: BLOG_COPY.blog[locale], path: `/${locale}/blog` },
          { name: body.title, path },
        ])}
      />
      <JsonLd data={articleSchema} />
      <Nav />
      <main id="main-content" className={styles.main}>
        <article className={styles.inner}>
          <div className={styles.narrow}>
            <Crumbs
              label={t.casesBreadcrumbs}
              items={[
                { name: siteConfig.shortName, href: home },
                { name: BLOG_COPY.blog[locale], href: localizedPath(locale, "/blog") },
                { name: body.title },
              ]}
            />
            <header className={styles.hero}>
              <span className={styles.meta}>
                {BLOG_COPY.published[locale]} {formatDate(article.published, locale)}
                {article.updated && ` · ${BLOG_COPY.updated[locale]} ${formatDate(article.updated, locale)}`}
                {` · ${readingMinutes(body)} ${BLOG_COPY.minutes[locale]}`}
              </span>
              <h1 className={styles.title}>{body.title}</h1>
              <p className={styles.lead}>{body.lead}</p>
            </header>
            <RichText blocks={body.blocks} locale={locale} />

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
                    <Link key={s.slug} className={styles.chip} href={localizedPath(locale, `/services/${s.slug}`)}>
                      {SERVICE_PITCH[s.key].title[locale]}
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
                    <Link key={c.slug} className={styles.chip} href={localizedPath(locale, `/locations/${c.region}/${c.slug}`)}>
                      {c.name[locale]}
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </div>

          {related.length > 0 && (
            <section className={styles.section}>
              <h2 className={styles.h2}>{BLOG_COPY.related[locale]}</h2>
              <div className={`${styles.grid} ${styles.three}`}>
                {related.map((a) => (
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
