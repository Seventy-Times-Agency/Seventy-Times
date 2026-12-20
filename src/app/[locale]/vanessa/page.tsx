import type { Metadata } from "next";
import { languageAlternates } from "@/lib/localizedMeta";
import { isLocale, DEFAULT_LOCALE } from "@/i18n/config";
import { siteConfig } from "@/data/siteConfig";
import { VANESSA_PAGE } from "@/data/vanessa";
import Nav from "@/components/chrome/Nav";
import Footer from "@/components/chrome/Footer";
import VanessaClient from "./VanessaClient";

export async function generateMetadata(props: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const params = await props.params;
  const locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
  const title = VANESSA_PAGE.metaTitle[locale];
  const description = VANESSA_PAGE.metaDescription[locale];
  return {
    title,
    description,
    alternates: {
      canonical: `/${locale}/vanessa`,
      languages: languageAlternates("/vanessa"),
    },
    openGraph: {
      title: `${title} — ${siteConfig.name}`,
      description,
      url: `${siteConfig.url}/${locale}/vanessa`,
      images: [{ url: "/vanessa/day/morning-1080.webp", width: 1080, height: 1440 }],
    },
  };
}

export default function Page() {
  return (
    <>
      <Nav />
      <VanessaClient />
      <Footer />
    </>
  );
}
