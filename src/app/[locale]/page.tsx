import dynamic from "next/dynamic";
import Nav from "@/components/chrome/Nav";
import Hero from "@/components/sections/Hero";
import MarqueeStack from "@/components/sections/MarqueeStack";
import HowWeStart from "@/components/sections/HowWeStart";
import Services from "@/components/sections/Services";
import Footer from "@/components/chrome/Footer";
import SectionDivider from "@/components/decor/SectionDivider";
import StructuredData from "@/components/seo/StructuredData";
import { REVIEWS, type ApprovedReview } from "@/data/reviews";
import { fetchPublishedReviews } from "@/lib/core";

// Below-fold sections — code-split so the initial route bundle stays
// lean. Still SSR'd (no `ssr: false`) so search engines and the first
// paint keep the content; only the client JS for hydration is deferred.
const Cases = dynamic(() => import("@/components/sections/Cases"));
const Testimonials = dynamic(() => import("@/components/sections/Testimonials"));
const StackBuilder = dynamic(() => import("@/components/sections/StackBuilder"));
const CTA = dynamic(() => import("@/components/sections/CTA"));

// Reviews published in the core (tab «Сайт» → «Отзывы») show up without a
// deploy: the core fetch is cached for 10 minutes (ISR), the page stays
// static. Core reviews first, then any hand-added ones in data/reviews.ts.
async function loadReviews(): Promise<ApprovedReview[]> {
  const fromCore = (await fetchPublishedReviews()) ?? [];
  const seen = new Set(fromCore.map((r) => r.id));
  return [
    ...fromCore.map((r) => ({
      id: r.id,
      name: r.name,
      role: r.role ?? undefined,
      location: r.location ?? undefined,
      content: r.content,
    })),
    ...REVIEWS.filter((r) => !seen.has(r.id)),
  ];
}

export default async function HomePage() {
  const reviews = await loadReviews();
  return (
    <>
      <StructuredData />
      <Nav />
      <main id="main-content">
        <Hero />
        <MarqueeStack />
        <SectionDivider labelKey="divStart" />
        <HowWeStart />
        <Services teaser />
        <SectionDivider labelKey="divCases" />
        <Cases />
        {/* Client reviews appear once one is published (core or data/reviews.ts). */}
        {reviews.length > 0 && (
          <>
            <SectionDivider labelKey="divReviews" />
            <Testimonials reviews={reviews} />
          </>
        )}
        <SectionDivider labelKey="divSimulator" />
        <StackBuilder />
        <SectionDivider labelKey="divTalk" />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
