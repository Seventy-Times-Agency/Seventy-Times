import type { Metadata } from "next";
import Link from "next/link";
import { isLocale, DEFAULT_LOCALE, localizedPath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { languageAlternates } from "@/lib/localizedMeta";
import { siteConfig } from "@/data/siteConfig";
import { articlesFor, readingMinutes } from "@/data/blog";
import { BLOG_COPY, formatDate } from "@/data/blog/copy";
import Nav from "@/components/chrome/Nav";
import Footer from "@/components/chrome/Footer";
import Crumbs, { breadcrumbSchema } from "@/components/seo/Crumbs";
import JsonLd from "@/components/seo/JsonLd";
import styles from "@/components/seo/SeoPage.module.css";

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await props.params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const title = BLOG_COPY.metaTitle[locale];
  const description = BLOG_COPY.lead[locale];
  return {
    title,
    description,
    alternates: { canonical: `${siteConfig.url}/${locale}/blog`, languages: languageAlternates("/blog") },
    openGraph: { title: `${title} — ${siteConfig.name}`, description, url: `${siteConfig.url}/${locale}/blog` },
  };
}

export default async function BlogPage(props: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await props.params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  const t = getDictionary(locale);
  const home = localizedPath(locale, "/");
  const articles = articlesFor(locale);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: siteConfig.name, path: `/${locale}` },
          { name: BLOG_COPY.blog[locale], path: `/${locale}/blog` },
        ])}
      />
      <Nav />
      <main id="main-content" className={styles.main}>
        <div className={styles.inner}>
          <Crumbs label={t.casesBreadcrumbs} items={[{ name: siteConfig.shortName, href: home }, { name: BLOG_COPY.blog[locale] }]} />
          <header className={styles.hero}>
            <h1 className={styles.title}>{BLOG_COPY.title[locale]}</h1>
            <p className={styles.lead}>{BLOG_COPY.lead[locale]}</p>
          </header>
          <section className={styles.section}>
            <div className={`${styles.grid} ${styles.three}`}>
              {articles.map((a) => (
                <Link key={a.slug} href={localizedPath(locale, `/blog/${a.slug}`)} className={styles.card}>
                  <span className={styles.meta}>
                    {formatDate(a.published, locale)} · {readingMinutes(a.body)} {BLOG_COPY.minutes[locale]}
                  </span>
                  <h3>{a.body.title}</h3>
                  <p>{a.body.description}</p>
                  <span className={styles.cardLink}>{BLOG_COPY.read[locale]} →</span>
                </Link>
              ))}
            </div>
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
