import type { Metadata } from "next";
import Link from "next/link";
import { redirect } from "next/navigation";
import { isLocale, DEFAULT_LOCALE, localizedPath } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionary";
import { languageAlternatesFor } from "@/lib/localizedMeta";
import { siteConfig } from "@/data/siteConfig";
import { INDUSTRY_COPY, HUB_LOCALES, industriesFor } from "@/data/industries";
import { BLOG_COPY } from "@/data/blog/copy";
import Nav from "@/components/chrome/Nav";
import Footer from "@/components/chrome/Footer";
import Crumbs, { breadcrumbSchema } from "@/components/seo/Crumbs";
import JsonLd from "@/components/seo/JsonLd";
import styles from "@/components/seo/SeoPage.module.css";

export async function generateMetadata(props: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale: raw } = await props.params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  if (!HUB_LOCALES.includes(locale)) return {};
  const title = INDUSTRY_COPY.metaTitle[locale];
  const description = INDUSTRY_COPY.lead[locale];
  return {
    title,
    description,
    alternates: {
      canonical: `${siteConfig.url}/${locale}/industries`,
      languages: languageAlternatesFor("/industries", HUB_LOCALES),
    },
    openGraph: { title: `${title} — ${siteConfig.name}`, description, url: `${siteConfig.url}/${locale}/industries` },
  };
}

export default async function IndustriesPage(props: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await props.params;
  const locale = isLocale(raw) ? raw : DEFAULT_LOCALE;
  if (!HUB_LOCALES.includes(locale)) redirect(localizedPath(locale, "/services"));
  const t = getDictionary(locale);
  const home = localizedPath(locale, "/");
  const items = industriesFor(locale);

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: siteConfig.name, path: `/${locale}` },
          { name: INDUSTRY_COPY.hub[locale], path: `/${locale}/industries` },
        ])}
      />
      <Nav />
      <main id="main-content" className={styles.main}>
        <div className={styles.inner}>
          <Crumbs label={t.casesBreadcrumbs} items={[{ name: siteConfig.shortName, href: home }, { name: INDUSTRY_COPY.hub[locale] }]} />
          <header className={styles.hero}>
            <h1 className={styles.title}>{INDUSTRY_COPY.title[locale]}</h1>
            <p className={styles.lead}>{INDUSTRY_COPY.lead[locale]}</p>
          </header>
          <section className={styles.section}>
            <div className={`${styles.grid} ${styles.three}`}>
              {items.map(({ slug, body }) => (
                <Link key={slug} href={localizedPath(locale, `/industries/${slug}`)} className={styles.card}>
                  <h3>{body.name}</h3>
                  <p>{body.card}</p>
                  <span className={styles.cardLink}>{BLOG_COPY.read[locale]} →</span>
                </Link>
              ))}
            </div>
          </section>
          <div className={styles.ctaBox}>
            <h2>{INDUSTRY_COPY.notListed[locale]}</h2>
            <p>{BLOG_COPY.ctaText[locale]}</p>
            <Link href={`${home}#lead`} className={styles.cta}>
              {BLOG_COPY.ctaButton[locale]}
              <i aria-hidden="true">↗</i>
            </Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
