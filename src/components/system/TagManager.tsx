"use client";

/**
 * Headless loader for analytics / advertising tags. Mounted once in the
 * root layout. Everything is gated behind public env vars:
 *
 *   NEXT_PUBLIC_GTM_ID        — Google Tag Manager (GTM-XXXX)
 *   NEXT_PUBLIC_GA_ID         — GA4 direct gtag.js (G-XXXX)
 *   NEXT_PUBLIC_META_PIXEL_ID — Meta (Facebook) Pixel
 *
 * If NONE of them are set this component renders `null` — a full no-op,
 * zero scripts, zero network requests. The owner just drops IDs into env
 * and the tags light up.
 *
 * Privacy model:
 * - GA / GTM use Consent Mode v2: a `consent default` of all-denied is
 *   installed BEFORE GTM/GA load, then upgraded to `granted` only once
 *   the visitor accepts in the cookie banner. So the tags can load but
 *   stay storage-less until consent.
 * - Meta Pixel uses its own Consent Mode: the pixel loads immediately but
 *   in a `consent revoke` state, so Meta can detect the install (and you
 *   can finish setup) while it transmits NOTHING — PageView / Lead stay
 *   queued. On acceptance we call `consent grant` and the queued events
 *   fire. No events leave the browser before consent.
 */

import { useEffect } from "react";
import Script from "next/script";
import { onConsent, readConsent } from "@/lib/consent";

type Gtag = (...args: unknown[]) => void;
type Fbq = ((...args: unknown[]) => void) & {
  callMethod?: (...args: unknown[]) => void;
  queue?: unknown[];
  loaded?: boolean;
  version?: string;
  push?: (...args: unknown[]) => void;
};

declare global {
  interface Window {
    // `dataLayer` is also declared (more narrowly) in lib/analytics.ts;
    // the two declarations merge, so keep them compatible.
    dataLayer?: Record<string, unknown>[];
    gtag?: Gtag;
    fbq?: Fbq;
    _fbq?: Fbq;
  }
}

const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID;
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
const META_PIXEL_ID = process.env.NEXT_PUBLIC_META_PIXEL_ID;

const GRANTED = {
  ad_storage: "granted",
  ad_user_data: "granted",
  ad_personalization: "granted",
  analytics_storage: "granted",
} as const;

/**
 * Inject and initialise the Meta Pixel in Consent Mode. Idempotent: the
 * standard Meta snippet guards against double-init via `window.fbq`.
 *
 * Without consent the pixel starts *revoked*: it is present and detectable
 * by Meta but holds `init`/`PageView` until `grant`. With consent it starts
 * granted and fires at once.
 *
 * A `consent` call must never sit in the stub queue behind a `revoke`:
 * fbevents.js stops draining the queue while consent is locked, so a queued
 * `grant` is never reached and nothing is ever sent. A grant that arrives
 * before fbevents.js has loaded is therefore held here and applied through
 * the live `callMethod` once the script is ready (see grantMetaConsent).
 */
let metaConsentPending = false;

function grantMetaConsent(): void {
  const fbq = window.fbq;
  if (typeof fbq !== "function") return;
  if (fbq.callMethod) {
    fbq("consent", "grant");
  } else {
    metaConsentPending = true;
  }
}

function loadMetaPixel(pixelId: string, granted: boolean): void {
  if (typeof window === "undefined") return;
  if (window.fbq) {
    // Already initialised — just reflect the current consent state.
    if (granted) grantMetaConsent();
    return;
  }
  const w = window as unknown as { fbq?: Fbq; _fbq?: Fbq };
  const fbq = function (this: unknown, ...args: unknown[]) {
    const f = fbq as Fbq;
    if (f.callMethod) {
      f.callMethod(...args);
    } else {
      (f.queue ??= []).push(args);
    }
  } as Fbq;
  fbq.queue = [];
  fbq.loaded = true;
  fbq.version = "2.0";
  w.fbq = fbq;
  w._fbq = w._fbq ?? fbq;

  const s = document.createElement("script");
  s.async = true;
  s.src = "https://connect.facebook.net/en_US/fbevents.js";
  s.onload = () => {
    if (metaConsentPending) {
      metaConsentPending = false;
      grantMetaConsent();
    }
  };
  document.head.appendChild(s);

  // Consent first, then init/track. Revoked: Meta can detect the install
  // but every event waits for `grant`.
  fbq("consent", granted ? "grant" : "revoke");
  fbq("init", pixelId);
  fbq("track", "PageView");
}

/**
 * Direct contact clicks (phone, email, Telegram, WhatsApp) are leads too —
 * a visitor who taps the phone number never fills a form. Report them as
 * the standard `Contact` event. One delegated listener, so every current
 * and future link is covered without touching components.
 */
const CONTACT_HREF = /^(tel:|mailto:|https?:\/\/(t\.me|telegram\.me|wa\.me|api\.whatsapp\.com)\/)/i;

function onContactClick(e: MouseEvent): void {
  const target = e.target as Element | null;
  const a = target?.closest?.("a[href]") as HTMLAnchorElement | null;
  if (!a) return;
  const href = a.getAttribute("href") ?? "";
  if (!CONTACT_HREF.test(href)) return;
  const channel = href.startsWith("tel:")
    ? "phone"
    : href.startsWith("mailto:")
      ? "email"
      : /wa\.me|whatsapp/i.test(href)
        ? "whatsapp"
        : "telegram";
  window.dataLayer?.push({ event: "contact_click", channel });
  if (typeof window.gtag === "function") {
    window.gtag("event", "contact", { channel });
  }
  if (typeof window.fbq === "function") {
    window.fbq("track", "Contact", { content_category: channel });
  }
}

export default function TagManager() {
  const usesGtag = Boolean(GTM_ID || GA_ID);

  // Load the Meta Pixel (in a revoked state) on mount so Meta can detect
  // the install, then grant/upgrade consent once the visitor accepts —
  // also handling the case where consent was accepted on a previous visit.
  useEffect(() => {
    const acceptedOnLoad = readConsent() === "accepted";
    if (META_PIXEL_ID) {
      loadMetaPixel(META_PIXEL_ID, acceptedOnLoad);
    }

    const apply = (granted: boolean) => {
      if (!granted) return;
      if (usesGtag && typeof window.gtag === "function") {
        window.gtag("consent", "update", GRANTED);
      }
      // Flip the pixel revoked → granted; the queued PageView and any
      // subsequent Lead events now transmit.
      if (META_PIXEL_ID) grantMetaConsent();
    };

    if (readConsent() === "accepted") apply(true);

    const unsubscribe = onConsent((choice) => apply(choice === "accepted"));
    document.addEventListener("click", onContactClick, { capture: true });
    return () => {
      unsubscribe();
      document.removeEventListener("click", onContactClick, { capture: true });
    };
  }, [usesGtag]);

  // Full no-op when no tag IDs are configured.
  if (!GTM_ID && !GA_ID && !META_PIXEL_ID) return null;

  // Consent Mode v2 default. If consent was already granted in a prior
  // visit, start granted so the very first GTM/GA load isn't storage-less.
  const defaultGranted = readConsent() === "accepted";
  const consentDefault = defaultGranted ? "'granted'" : "'denied'";

  return (
    <>
      {usesGtag && (
        // afterInteractive (not beforeInteractive) so it stays a valid
        // App Router strategy; scripts of the same strategy execute in
        // document order, so this consent default still runs before the
        // GTM / GA scripts that follow it below.
        <Script id="st-consent-default" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){window.dataLayer.push(arguments);}
            window.gtag = gtag;
            gtag('consent', 'default', {
              ad_storage: ${consentDefault},
              ad_user_data: ${consentDefault},
              ad_personalization: ${consentDefault},
              analytics_storage: ${consentDefault},
              wait_for_update: 500
            });
          `}
        </Script>
      )}

      {GTM_ID && (
        <Script id="st-gtm" strategy="afterInteractive">
          {`
            (function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
            new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
            j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
            'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
            })(window,document,'script','dataLayer','${GTM_ID}');
          `}
        </Script>
      )}

      {GA_ID && (
        <>
          <Script
            id="st-ga-src"
            strategy="afterInteractive"
            src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
          />
          <Script id="st-ga-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){window.dataLayer.push(arguments);}
              window.gtag = window.gtag || gtag;
              window.gtag('js', new Date());
              window.gtag('config', '${GA_ID}');
            `}
          </Script>
        </>
      )}

    </>
  );
}
