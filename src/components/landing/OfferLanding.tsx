"use client";

import { useEffect } from "react";
import Nav from "@/components/chrome/Nav";
import Footer from "@/components/chrome/Footer";
import Reveal from "@/components/ui/Reveal";
import { OFFERS, type OfferVariant } from "@/data/offers";
import { markLanding } from "@/lib/utm";
import { useT } from "@/i18n/context";
import { siteConfig } from "@/data/siteConfig";
import styles from "@/components/landing/OfferLanding.module.css";

/**
 * Shell for the entry-offer landings (/go/brief, /go/newyear). All copy and offer values come from `data/offers.ts` —
 * this component only lays them out. On mount it tags the visitor
 * (landing=<variant>) so every lead they submit afterwards carries
 * the source into Telegram / email.
 */
export default function OfferLanding({ variant }: { variant: OfferVariant }) {
  const { locale } = useT();
  const offer = OFFERS[variant];

  useEffect(() => {
    markLanding(variant);
  }, [variant]);

  return (
    <>
      <Nav />
      <main id="main-content" className={styles.main}>
        <div className={styles.inner}>
          {/* Hero */}
          <section className={styles.hero}>
            <Reveal>
              <span className={styles.role}>
                <b>{siteConfig.shortName}</b> {offer.eyebrow[locale]}
              </span>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className={styles.title}>{offer.title[locale]}</h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className={styles.sub}>{offer.sub[locale]}</p>
            </Reveal>
            <Reveal delay={0.24}>
              <div className={styles.ctas}>
                <a href="#lead" className={styles.primary}>
                  {offer.cta[locale]}
                  <i aria-hidden="true">↗</i>
                </a>
                <span className={styles.note}>
                  {offer.price && <b>{offer.price}</b>}
                  {offer.priceNote[locale]}
                </span>
              </div>
            </Reveal>
          </section>

          {/* What you get */}
          <section className={styles.bullets}>
            {offer.bullets.map((b, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className={styles.bullet}>
                  <span className={styles.bulletMark} aria-hidden="true">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className={styles.bulletText}>{b[locale]}</p>
                </div>
              </Reveal>
            ))}
          </section>

          {/* Proof: published client results */}
          <section className={styles.proof}>
            <Reveal>
              <h2 className={styles.proofTitle}>{offer.proofTitle[locale]}</h2>
            </Reveal>
            <div className={styles.proofGrid}>
              {offer.proof.map((p, i) => (
                <Reveal key={p.client} delay={i * 0.06}>
                  <div className={styles.proofCard}>
                    <span className={styles.proofClient}>{p.client}</span>
                    <b className={styles.proofValue}>{p.value[locale]}</b>
                    <p className={styles.bulletText}>{p.text[locale]}</p>
                  </div>
                </Reveal>
              ))}
            </div>
            <p className={styles.proofNote}>{offer.proofNote[locale]}</p>
          </section>

          {/* CTA: price (or "free") + the form trigger */}
          <Reveal>
            <section className={styles.ctaBlock}>
              <div className={styles.priceRow}>
                {offer.price && (
                  <span className={styles.price}>{offer.price}</span>
                )}
                <span className={styles.priceNote}>
                  {offer.priceNote[locale]}
                </span>
              </div>
              <div className={styles.ctaSide}>
                <a href="#lead" className={styles.cta}>
                  {offer.cta[locale]}
                  <span aria-hidden="true"> →</span>
                </a>
                <span className={styles.ctaHint}>{offer.ctaHint[locale]}</span>
              </div>
            </section>
          </Reveal>

          {/* Short FAQ */}
          <section className={styles.faq}>
            {offer.faq.map((item, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className={styles.faqItem}>
                  <h2 className={styles.faqQ}>{item.q[locale]}</h2>
                  <p className={styles.faqA}>{item.a[locale]}</p>
                </div>
              </Reveal>
            ))}
          </section>
        </div>
      </main>
      <Footer />
    </>
  );
}
