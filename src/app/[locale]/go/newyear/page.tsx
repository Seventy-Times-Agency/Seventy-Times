import type { Metadata } from "next";
import { redirect } from "next/navigation";
import OfferLanding from "@/components/landing/OfferLanding";
import { OFFERS, isNewYearOfferLive } from "@/data/offers";
import { isLocale, DEFAULT_LOCALE, LOCALES } from "@/i18n/config";

// Seasonal ad landing: outside the navigation and the sitemap, noindexed.
// Re-rendered every 10 minutes so that it hands over to /go/brief by itself
// once the offer ends.
export const revalidate = 600;

type Props = { params: Promise<{ locale: string }> };

const resolveLocale = async (params: Props["params"]) => {
  const { locale } = await params;
  return isLocale(locale) ? locale : DEFAULT_LOCALE;
};

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return {
    title: OFFERS.newyear.title[locale],
    description: OFFERS.newyear.sub[locale],
    robots: { index: false, follow: false },
  };
}

export default async function Page({ params }: Props) {
  if (!isNewYearOfferLive()) {
    redirect(`/${await resolveLocale(params)}/go/brief`);
  }
  return <OfferLanding variant="newyear" />;
}
