/** @type {import('next').NextConfig} */

// Content Security Policy.
// - 'unsafe-inline' on scripts is still needed because Next.js inlines
//   the RSC payload bootstrap on every page. Switching to nonces means
//   wiring `headers()` through a middleware which we'd rather avoid for
//   a static-first marketing site. 'unsafe-eval' is NOT needed —
//   Framer Motion 11's production build does not call eval/new Function.
// - api.anthropic.com and api.telegram.org are server-side only and do
//   not need a connect-src entry.
// - dev mode loosens script-src so HMR can still patch modules.
// Analytics / advertising tag domains. These are listed unconditionally
// — the tags themselves only load when the matching NEXT_PUBLIC_* env var
// is set (see components/system/TagManager.tsx), so allowing the domains
// here is harmless when the tags are absent and avoids a CSP edit later.
//   GTM / GA4: googletagmanager.com (script) + the GA endpoints (connect)
//   Meta Pixel: connect.facebook.net (script + connect), facebook.com (img)
const TAG_SCRIPT_SRC =
  "https://www.googletagmanager.com https://connect.facebook.net";
const TAG_CONNECT_SRC =
  "https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://www.googletagmanager.com https://connect.facebook.net";
const TAG_IMG_SRC = "https://www.facebook.com";

const isDev = process.env.NODE_ENV !== "production";
const scriptSrc = isDev
  ? `'self' 'unsafe-inline' 'unsafe-eval' https://vercel.live ${TAG_SCRIPT_SRC}`
  : `'self' 'unsafe-inline' https://vercel.live ${TAG_SCRIPT_SRC}`;
const CSP = [
  "default-src 'self'",
  `script-src ${scriptSrc}`,
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' https://fonts.gstatic.com",
  `img-src 'self' data: blob: https: ${TAG_IMG_SRC}`,
  `connect-src 'self' https://vercel.live ${TAG_CONNECT_SRC}`,
  "frame-ancestors 'none'",
  "form-action 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  // Prod only: in dev it would force LAN phone previews (http://192.168.x.x)
  // onto https and strip every stylesheet and script.
  ...(isDev ? [] : ["upgrade-insecure-requests"]),
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: CSP },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Lets a phone on the same Wi-Fi load the dev server's /_next assets.
  allowedDevOrigins: ["192.168.*.*"],
  // The made-up demo case (data/demoCase.ts) is for design review only:
  // it shows on previews and locally, never on the production site.
  env: {
    // Meta (Facebook) ads: the pixel id and the domain-verification code are
    // public values (both end up in the page HTML), so production carries
    // them in code; env still overrides. Previews/dev stay pixel-free so
    // test traffic never lands in the live dataset.
    NEXT_PUBLIC_META_PIXEL_ID:
      process.env.NEXT_PUBLIC_META_PIXEL_ID ||
      (process.env.VERCEL_ENV === "production" ? "1912597729424340" : ""),
    NEXT_PUBLIC_META_DOMAIN_VERIFICATION:
      process.env.NEXT_PUBLIC_META_DOMAIN_VERIFICATION ||
      "haqp8kklvpyc1ccyzo7uagc99hwhd4",
    NEXT_PUBLIC_SHOW_DEMO_CASE:
      process.env.VERCEL_ENV === "production" ? "" : "1",
  },
  // The paid audit offer was retired; keep old ad links alive.
  async redirects() {
    return [
      // Per-case pages were retired: a case now lives only on the shelf
      // (card + opened sheet). Old links and indexed URLs land on /cases.
      {
        source: "/:locale(en|ru|uk|ua)/cases/:slug",
        destination: "/:locale/cases",
        permanent: true,
      },
      {
        source: "/:locale(en|ru|uk|ua)/go/audit",
        destination: "/:locale/go/brief",
        permanent: false,
      },
    ];
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
