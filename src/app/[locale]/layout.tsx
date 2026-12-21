import { jsonLd } from "@/lib/jsonLd";
import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import { notFound } from "next/navigation";
import { siteConfig } from "@/data/siteConfig";
import { getLocaleMeta, languageAlternates } from "@/lib/localizedMeta";
import {
  DEFAULT_LOCALE,
  LOCALES,
  LOCALE_LANG,
  isLocale,
  type Locale,
} from "@/i18n/config";
import { I18nProvider } from "@/i18n/context";
import { RESTORE_SCRIPT } from "@/i18n/localeSwitch";
import { getDictionary } from "@/i18n/dictionary";
import AnimatedBackground from "@/components/decor/AnimatedBackground";
import FloatingGlyphs from "@/components/decor/FloatingGlyphs";
import ScrollProgress from "@/components/decor/ScrollProgress";
import SmoothScroll from "@/components/decor/SmoothScroll";
import ClientOverlays from "@/components/overlays/ClientOverlays";
import TagManager from "@/components/system/TagManager";
import CoreAnalytics from "@/components/system/CoreAnalytics";
import LegacyAnchors from "@/components/system/LegacyAnchors";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "../globals.css";

const manrope = Manrope({
  subsets: ["latin", "cyrillic"],
  weight: ["400", "600", "700", "800"],
  variable: "--font-manrope",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#0a0b10",
  width: "device-width",
  initialScale: 1,
};

// Schema.org graph. Declaring ourselves as Organization + the more
// specific ProfessionalService surface gives Google extra hooks for
// service-type rich results without contradicting the broader entity.
// Both share an @id so search engines see them as one node, with a
// WebSite node tied to the same publisher.
const ORG_ID = `${siteConfig.url}/#organization`;

const SITE_LANGUAGES = LOCALES.map((l) => LOCALE_LANG[l]);

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Organization", "ProfessionalService"],
      "@id": ORG_ID,
      name: siteConfig.name,
      alternateName: siteConfig.shortName,
      legalName: siteConfig.legalName,
      address: {
        "@type": "PostalAddress",
        streetAddress: "95 Morgan St, Apt 1P",
        addressLocality: "Stamford",
        addressRegion: "CT",
        postalCode: "06905",
        addressCountry: "US",
      },
      url: siteConfig.url,
      logo: `${siteConfig.url}/favicon.svg`,
      image: `${siteConfig.url}/${DEFAULT_LOCALE}/opengraph-image`,
      description: siteConfig.description,
      email: siteConfig.contacts.email.address,
      telephone: siteConfig.contacts.phone.raw,
      priceRange: "$$",
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Place", name: "Europe" },
      ],
      knowsLanguage: SITE_LANGUAGES,
      audience: {
        "@type": "BusinessAudience",
        audienceType:
          "Ukrainian and Russian-speaking small business owners in the US and Europe",
      },
      sameAs: [
        siteConfig.contacts.telegram.url,
        siteConfig.contacts.instagram.url,
        siteConfig.contacts.facebook.url,
        siteConfig.contacts.whatsapp.url,
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          contactType: "customer support",
          email: siteConfig.contacts.email.address,
          telephone: siteConfig.contacts.phone.raw,
          availableLanguage: SITE_LANGUAGES,
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      url: siteConfig.url,
      name: siteConfig.name,
      publisher: { "@id": ORG_ID },
      inLanguage: SITE_LANGUAGES,
    },
  ],
};

// Statically pre-render every supported locale at build time.
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata(
  props: {
    params: Promise<{ locale: string }>;
  }
): Promise<Metadata> {
  const params = await props.params;
  const locale = isLocale(params.locale) ? params.locale : DEFAULT_LOCALE;
  const meta = getLocaleMeta(locale);
  const alternateLocales = LOCALES.filter((l) => l !== locale).map(
    (l) => getLocaleMeta(l).ogLocale,
  );

  // Canonical always carries the locale prefix — the bare site URL is a
  // redirect to /en, and pointing canonical at a redirect wastes crawl
  // signals.
  const canonical = `${siteConfig.url}/${locale}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: meta.title,
      template: `%s — ${siteConfig.name}`,
    },
    description: meta.description,
    keywords: meta.keywords,
    authors: [{ name: siteConfig.name }],
    alternates: {
      canonical,
      languages: languageAlternates(""),
    },
    openGraph: {
      type: "website",
      locale: meta.ogLocale,
      alternateLocale: alternateLocales,
      url: canonical,
      title: meta.title,
      description: meta.description,
      siteName: siteConfig.name,
      // og:image itself comes from the [locale]/opengraph-image.tsx
      // file convention — localized card + localized alt, and Next
      // appends the width/height/type from its exports.
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      images: [
        {
          url: `/${locale}/opengraph-image/og`,
          alt: meta.ogImageAlt,
        },
      ],
    },
    icons: { icon: "/favicon.svg" },
    manifest: "/manifest.webmanifest",
    robots: { index: true, follow: true },
    // Google Search Console, HTML-tag method (URL-prefix property).
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? {
          verification: {
            google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
          },
        }
      : {}),
    // Meta Business → Brand safety → Domains → "Meta-tag" method. Set the
    // code in env to verify seventy-times.com for the business portfolio.
    ...(process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION
      ? {
          other: {
            "facebook-domain-verification":
              process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION,
          },
        }
      : {}),
  };
}

export default async function LocaleLayout(
  props: {
    children: React.ReactNode;
    params: Promise<{ locale: string }>;
  }
) {
  const params = await props.params;

  const {
    children
  } = props;

  if (!isLocale(params.locale)) notFound();
  const locale = params.locale as Locale;
  const t = getDictionary(locale);

  return (
    <html lang={LOCALE_LANG[locale]} className={manrope.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: jsonLd(organizationJsonLd),
          }}
        />
        <link
          rel="alternate"
          type="application/rss+xml"
          title={`${siteConfig.name} RSS`}
          href="/feed.xml"
        />
      </head>
      <body>
        <a href="#main-content" className="skipLink">
          {t.skipToContent}
        </a>
        <I18nProvider locale={locale}>
          <SmoothScroll />
          <AnimatedBackground />
          <FloatingGlyphs />
          <ScrollProgress />
          {children}
          <ClientOverlays />
          <LegacyAnchors />
        </I18nProvider>
        {/* Before hydration on purpose: see i18n/localeSwitch.ts. */}
        <script dangerouslySetInnerHTML={{ __html: RESTORE_SCRIPT }} />
        {/* Privacy-friendly product analytics + Core Web Vitals. Both
            are cookieless, so they need no consent gate. */}
        <Analytics />
        <SpeedInsights />
        {/* GTM / GA4 / Meta Pixel loader. Renders nothing unless the
            corresponding NEXT_PUBLIC_* env vars are set; honours the
            cookie-consent gate (Consent Mode v2 for GA, accept-only for
            Meta). */}
        <TagManager />
        <CoreAnalytics />
      </body>
    </html>
  );
}
