# Seventy Times — developer & AI guide

Marketing landing for **Seventy Times**, a US-based AI + performance-marketing
agency. A short landing plus section pages (/services, /cases, /process,
/faq, /about), with a lead form, a callback form, a review form, and a
live Claude-powered chat assistant named Vanessa. Three languages
(en / ru / uk).

This file is the short orientation map. Read it first when opening the repo.

---

## Tech stack

| | |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript (strict) |
| Styling | CSS Modules + `src/app/globals.css` design tokens |
| Animation | Framer Motion + Lenis smooth scroll |
| AI chat | `@anthropic-ai/sdk` (server-side only, streaming) |
| Lead fan-out | Telegram Bot API (requests channel) + Resend email |
| Hosting | Vercel |

---

## File tree (what lives where)

```
src/
├── app/                          Next.js App Router
│   ├── api/
│   │   ├── chat/route.ts         /api/chat — streaming Anthropic proxy for
│   │   │                         Vanessa + tool use (submit_lead /
│   │   │                         open_lead_form) so she can close & hand off
│   │   ├── dm/webhook/route.ts   /api/dm/webhook — Meta webhook: Vanessa in
│   │   │                         Instagram Direct / Messenger (lib/dm/)
│   │   ├── lead/route.ts         /api/lead — lead + callback form → Telegram
│   │   │                         + email
│   │   ├── lead/details/route.ts /api/lead/details — optional quiz answers,
│   │   │                         sent as an addendum to request #ID
│   │   ├── track/route.ts        /api/track — first-party visitor events
│   │   │                         (lib/coreBeacon.ts) → the core's «Сайт» tab
│   │   ├── review/route.ts       /api/review — review form → core + Telegram
│   │   └── error/route.ts        /api/error — sink for client-side errors
│   ├── [locale]/                 Every public URL is locale-prefixed
│   │   │                         (/en, /ru, /uk + their subpages)
│   │   ├── layout.tsx            THE root layout (there is no app/layout.tsx):
│   │   │                         <html lang>, fonts, JSON-LD, metadata,
│   │   │                         I18nProvider + decor + overlays
│   │   ├── page.tsx              Landing: hero, tape, how we start, service
│   │   │                         teaser, cases, stack builder, CTA
│   │   ├── services/             /<locale>/services — full service overview
│   │   ├── cases/                /<locale>/cases — the case shelf
│   │   ├── process/              /<locale>/process — timeline, comparison,
│   │   │                         Vanessa, CTA
│   │   ├── faq/                  /<locale>/faq (FaqStructuredData here)
│   │   ├── [...rest]/            Catch-all → notFound() for unknown URLs
│   │   ├── not-found.tsx         Branded localized 404
│   │   ├── about/                /<locale>/about
│   │   ├── team/                 /<locale>/team
│   │   ├── vanessa/              /<locale>/vanessa — Vanessa's own page
│   │   │                         (hero, passport, moods, "Vanessa's day"
│   │   │                         story, AI-bot bridge, prompts into the
│   │   │                         chat). Linked from /about and the footer,
│   │   │                         NOT from the landing (owner's decision)
│   │   │                         /<locale>/cases/<id> 308s to /cases
│   │   │                         (next.config redirects): no per-case pages
│   │   ├── services/[slug]/      /<locale>/services/<id> — per-service page
│   │   ├── go/{brief,newyear}/   /<locale>/go/<variant> — entry-offer
│   │   │                         landings for ad traffic. Outside the nav
│   │   │                         and the sitemap, `robots: index:false`.
│   │   │                         Copy + prices live in data/offers.ts
│   │   ├── locations/            /<locale>/locations (hub), /<region> (US
│   │   │                         state or EU country), /<region>/<city>.
│   │   │                         Data in data/geo/, server-rendered
│   │   ├── blog/                 /<locale>/blog + /<slug>. Articles in
│   │   │                         data/blog/, each only in the locales it
│   │   │                         was written in (others 307 to /blog)
│   │   ├── privacy/              /<locale>/privacy
│   │   ├── terms/                /<locale>/terms
│   │   ├── imprint/              /<locale>/imprint — legal notice rendered
│   │   │                         from data/legalEntity.ts
│   │   └── opengraph-image.tsx   Localized OG card at
│   │                             /<locale>/opengraph-image/og
│   ├── globals.css               Design tokens + reset + skip-link
│   ├── global-error.tsx          Last-resort React error boundary
│   │                             (renders its own <html>)
│   ├── feed.xml/route.ts         RSS feed (cases now, blog later)
│   ├── manifest.webmanifest/     PWA manifest, localized by the lang
│   │   route.ts                  cookie (linked via metadata.manifest)
│   ├── robots.ts                 /robots.txt
│   ├── sitemap.ts                /sitemap.xml — every locale × page × case × service
│   └── sw.js/route.ts            Serves the service worker with a per-deploy
│                                 cache version (VERCEL_GIT_COMMIT_SHA)
│
├── components/
│   ├── chrome/                   Always-visible page chrome
│   │   ├── Nav.tsx               Top bar, language switcher, CTA, mobile menu
│   │   └── Footer.tsx            Footer columns, contact links, disclaimer
│   ├── overlays/                 Anything that pops up over the page
│   │   ├── ClientOverlays.tsx    next/dynamic({ ssr: false }) wrapper for
│   │   │                         all the overlays below — keeps them out of
│   │   │                         the SSR'd HTML
│   │   ├── chat/ChatWidget.tsx   Floating Vanessa chat (token streaming)
│   │   ├── forms/LeadForm.tsx    Lead modal (#lead): contact step sends the
│   │   │                         lead, then an optional 2-question quiz
│   │   ├── forms/CallbackForm.tsx Compact "request a call" modal (#callback),
│   │   │                         posts to /api/lead with kind="callback"
│   │   ├── forms/ReviewForm.tsx  Review modal (#review hash); open to anyone,
│   │   │                         reviews are moderated by hand
│   │   ├── forms/useHashModal.ts Shared modal lifecycle: hash trigger,
│   │   │                         scroll lock, Escape, post-close reset
│   │   ├── CookieConsent.tsx     Cookie banner (gates analytics)
│   │   ├── MobileStickyCta.tsx   Sticky "Get a quote" pill on phones
│   │   └── ExitIntent.tsx        Desktop exit-intent prompt (once / session)
│   ├── system/                   Headless utilities, no UI
│   │   ├── ServiceWorkerRegister Registers /sw.js for offline + cache
│   │   └── ErrorReporter         window.error / unhandledrejection → /api/error
│   ├── sections/                 Landing sections in scroll order:
│   │   │                         Hero, MarqueeStack, HowWeStart, Services,
│   │   │                         ChatDemo, Comparison, Cases, Testimonials
│   │   │                         (only rendered when approved reviews exist —
│   │   │                         page.tsx gates it), Process,
│   │   │                         StackBuilder (replaced the ROI simulator: no
│   │   │                         promised figures), FAQ, CTA
│   │   ├── cases/                Sub-components used by Cases + case pages
│   │   │   ├── CaseCard.tsx        Landing card (status pill + region badge)
│   │   │   └── PlaceholderCard.tsx
│   │   └── services/
│   │       ├── ServiceVisual.tsx Live drawings; unfold on card hover
│   │       └── flow.ts           Module order and role/pitch keys
│   ├── decor/                    Non-content visuals: AnimatedBackground,
│   │                             FloatingGlyphs, ScrollProgress, SmoothScroll,
│   │                             SectionDivider, SectionWatermark
│   ├── ui/                       Reusable primitives: Reveal, Magnetic,
│   │                             AnimatedText, RingCounter,
│   │                             ContactIcons, ServiceIcons, Logo
│   ├── legal/                    Shared shell for /privacy + /terms
│   ├── seo/StructuredData.tsx    Client-rendered Service JSON-LD (landing)
│   └── seo/FaqStructuredData.tsx Client-rendered FAQPage JSON-LD (/faq)
│
├── data/                         Static content (single source of truth)
│   ├── siteConfig.ts             Brand name, URL, contacts, hero stats
│   ├── team.ts                   Team members (name + localized role/bio +
│   │                             optional photo/LinkedIn). Empty until real
│   │                             bios exist; drives /team + Person JSON-LD.
│   ├── legalEntity.ts            Impressum details (name/address/VAT/…), one
│   │                             source of truth. Empty → /imprint shows a
│   │                             placeholder; fill it to publish the notice.
│   ├── cases/                    Portfolio cases — one file per case
│   │   ├── types.ts              CaseItem/CaseStudy types + caseCardContent()
│   │   ├── index.ts              Assembles CASES (display/source order)
│   │   └── <slug>.ts             Each case: status, region, url + an inline-
│   │                             localized `study` (stats, sections, chat…)
│   ├── reviews.ts                Published client reviews (REVIEWS). Empty →
│   │                             the landing hides the Testimonials section.
│   │                             /api/review only notifies the team; the
│   │                             notification email carries a ready-to-paste
│   │                             entry for this file (publish = paste + deploy)
│   ├── services.ts               Service catalogue (key + slug + i18n keys)
│   └── offers.ts                 Entry-offer config for the /go/ landings —
│                                 headlines, bullets, CTA copy. /go/newyear
│                                 ends itself at NEW_YEAR_OFFER_ENDS
│
├── i18n/
│   ├── config.ts                 Locale list + isLocale + localizedPath() +
│   │                             LOCALE_LANG (URL slug → ISO 639-1 code)
│   ├── context.tsx               I18nProvider + useT() (locale, t, setLocale,
│   │                             localePath)
│   ├── dictionary.ts             Aggregates the three locale files,
│   │                             infers the Dictionary type from ru.ts
│   └── locales/{en,ru,uk}.ts  Translation tables (must stay in sync — TS
│                                 will complain if a key is missing)
│
├── lib/                          Server-side / pure utilities
│   ├── apiGuard.ts               Origin check, rate limit, honeypot, dedup
│   ├── fetchWithTimeout.ts       fetch() with an enforced timeout
│   ├── telegram.ts               Telegram MarkdownV2 escape + sendMessage
│   ├── email.ts                  Resend email fallback for leads/reviews
│   ├── core.ts                   Seventy Times core (crm-core) client: leads,
│   │                             reviews, events, published reviews (ISR)
│   ├── coreBeacon.ts             Browser queue → /api/track (no cookie)
│   ├── dm/                       Vanessa in DMs: conversation.ts (flow),
│   │                             meta.ts (webhook + Send API), store.ts
│   │                             (Redis), schedule.ts, vanessa.ts (Claude)
│   ├── leadDelivery.ts           Shared deliverLead() fan-out (core +
│   │                             Telegram + email) used by /api/lead and the
│   │                             /api/chat submit_lead tool
│   ├── localizedMeta.ts          Per-locale metadata getters +
│   │                             languageAlternates() hreflang helper
│   ├── jsonLd.ts                 jsonLd() — JSON.stringify + escape `</script>`
│   │                             for safe inline JSON-LD <script> blocks
│   ├── systemPrompt.ts           Vanessa's Claude system prompt (consultant
│   │                             + soft-closer sales playbook)
│   ├── contactValidation.ts      isPlausibleContact() shared by forms
│   ├── leadDraft.ts              localStorage helpers + LeadPackage/LeadBudget
│   │                             types & validators (also used by /api/lead)
│   └── reviewDraft.ts            Same, for the review form
│
└── middleware.ts                 Locale-prefix detection + redirect of /
                                  always to /en, ?lang= → 308 to /<locale>,
                                  sets x-locale header (read by not-found),
                                  refreshes cookie, blocks scanner UAs.
public/
├── vanessa/day/, vanessa/poses/  Office scenes (3:4) and transparent
│                                 full-height poses, AVIF + WebP sizes;
│                                 rendered by components/vanessa/
│                                 VanessaPicture.tsx. Copy in data/vanessa.ts
├── vanessa/                      Vanessa character assets: avatar.webp,
│                                 avatar-smile.webp, avatar-header.webp, wave +
│                                 blink clips (webm/mp4). Rendered by
│                                 components/ui/VanessaAvatar.tsx
├── sw.js                         Static fallback service worker
└── favicon.svg
```

Repository root: `CLAUDE.md`, `README.md`, `package.json`, `tsconfig.json`,
`next.config.mjs`, `next-env.d.ts`, `.env.example`, `.gitignore` — and
nothing else.

---

## Key concepts

### Routing & i18n
- Three locales: `en` (default), `ru`, `uk`. Defined in
  `src/i18n/config.ts`. Slugs match ISO 639-1 codes; `LOCALE_LANG`
  in `i18n/config.ts` keeps the slug→code mapping for `<html lang>`,
  hreflang and JSON-LD in case they ever diverge again.
- **Legacy `/ua` URLs** (the Ukrainian locale was originally named
  after the country code) 301-redirect to `/uk` in middleware; the
  `lang=ua` cookie/query/body value is accepted everywhere as an alias
  for `uk` because cookies persist for a year. The switcher still
  *displays* "UA" (`LOCALE_LABELS`) — that's what Ukrainians expect to
  see, and a "UK" label would read as United Kingdom.
- **Every public URL is locale-prefixed**: `/en`, `/ru/about`, `/uk/cases/X`.
  Each `(locale × page)` is statically pre-rendered at build time via
  `generateStaticParams`.
- Bare `/` always 307s to `/en`. Browser `Accept-Language` is intentionally
  ignored — the agency operates in English first; ru / de / uk are opt-in.
- `?lang=ru|en|uk` 308-redirects to `/<locale>` and sets the cookie
  (`?lang=ua` is a legacy alias for `uk`). Lets
  shared / hreflang links land on the right language without a query string.
- **`app/[locale]/layout.tsx` is the root layout** (there is no
  `app/layout.tsx`). It renders `<html lang>` from the URL's locale
  param, so every statically generated page ships the right `lang`
  without client-side patching. Unknown paths fall through middleware's
  redirect into `app/[locale]/[...rest]` → the branded 404.
- Client components call `useT()` → `{ locale, t, setLocale, localePath }`.
  Use `localePath("/about")` to build any internal URL — never hard-code
  `/about` because it'll lose the locale prefix.

### Dictionary shape
- `Dictionary` type is inferred from `locales/ru.ts`.
- `dictionary.ts` types the locale map as `Record<Locale, Dictionary>`
  **without casts** — that annotation is the safety net. Adding a new key
  or renaming an existing one **must be done in all four files**;
  TypeScript errors out otherwise. Don't reintroduce `as Dictionary`,
  it silences exactly the mismatch this is meant to catch.

### API routes
All four routes (`/api/chat`, `/api/lead`, `/api/review`, `/api/error`)
share a guard stack from `lib/apiGuard.ts`, applied in this order:
1. `checkOrigin(req)` — must come from an allowed host (env `ALLOWED_ORIGINS`,
   this project's own Vercel deployment URLs via `VERCEL_URL` /
   `VERCEL_BRANCH_URL` / `VERCEL_PROJECT_PRODUCTION_URL`, and www/non-www
   tolerance). Arbitrary `*.vercel.app` hosts are NOT trusted.
2. `rateLimit(key, limit, windowMs)` — in-memory sliding window.
3. Body parse + validation.
4. Honeypot check (`isHoneypotTripped`) for form routes — if tripped,
   return a fake `{ ok: true }` and silently drop the payload.
5. Business logic.

### Error responses
On non-2xx, every route returns `{ error: "<CODE>" }` with one of:
`INVALID_JSON`, `MISSING_FIELDS`, `TOO_LONG`, `RATE_LIMITED`,
`FORBIDDEN`, `NOT_CONFIGURED`, `MISSING_MESSAGES`, `EMPTY_REPLY`,
`UPSTREAM_ERROR`. Codes are English and stable; the client maps them to
localized strings via the dictionary (e.g. `429 → t.leadTooMany`,
`TOO_LONG → t.leadTooLong`). Server text is never displayed directly to the user.

### Lead / review fan-out
`POST /api/lead` and `POST /api/review` fan out to Telegram and
email (Resend) in parallel via `Promise.allSettled`, **after** the
response is sent (`after()` from `next/server`). A failing channel never
blocks the user's success response; each helper returns a boolean and
the route logs per-channel failures plus a loud
`ALL channels failed` error when nothing got through. All upstream
calls go through `fetchWithTimeout` with a 7s ceiling.

### The core is the site's admin
There is no admin inside this repo. The company's core (repo
`crm-core`, tab «Сайт») is the admin: every lead / callback / chat lead
becomes a company + contact + deal there (`lib/core.ts`, called from
`deliverLead` as one more delivery channel, idempotent by the form's
eventId), reviews wait for moderation there and published ones come back
through `fetchPublishedReviews()` (cached 10 min, landing page stays static,
`data/reviews.ts` is only a fallback), and page views + `track()` events go
through `lib/coreBeacon.ts` → `/api/track` → the core's analytics. Without
`CORE_*` env everything above is a no-op.

### Streaming chat
`POST /api/chat` returns `application/x-ndjson`: one JSON object per
newline (`{"text":"..."}` per token, `{"done":true}` at the end,
`{"error":"UPSTREAM_ERROR"}` on failure, or `{"action":"open_form"}` /
`{"action":"lead_captured"}` for tool side-effects). The widget reads the
body via a `ReadableStream` reader and appends each text delta to the live
assistant bubble.

**Vanessa is a closer, not just a consultant.** The chat route gives
Claude two tools and runs an agent loop (stream → if `stop_reason` is
`tool_use`, run the tool, feed the `tool_result` back, re-stream; capped
at `MAX_TOOL_ROUNDS`):
- `submit_lead` — captures a contact mid-conversation and fans it out
  through the **same** `deliverLead()` pipeline the forms use (so chat
  leads land in Telegram/email, tagged `source: "chat"` /
  "Vanessa chat"). Validated like `/api/lead` (plausible contact, length
  caps, dedup); the widget reflects `{"action":"lead_captured"}`.
- `open_lead_form` — emits `{"action":"open_form"}`; the widget sets
  `location.hash = "#lead"` to open the existing modal for visitors who'd
  rather use a form.
Vanessa's sales behaviour (qualify → pain → result → soft hand-off, never
quote a price) lives in `lib/systemPrompt.ts`.

### Vanessa in Instagram Direct / Messenger
`/api/dm/webhook` answers DMs when the team doesn't; behaviour, setup and
switches are in `docs/VANESSA-DM.md`. It has no origin check (Meta calls it):
the HMAC signature is the guard. Off unless `VANESSA_DM_MODE` is set, silent
without Redis. A teammate's message always wins and pauses her for 3 hours.

### Lead delivery (shared fan-out)
`lib/leadDelivery.ts` owns the Telegram + email fan-out via
`deliverLead(lead, { duplicate, kind, locale, source })`. Both `/api/lead`
(`source: "website"`, fired in `after()`) and the `/api/chat` `submit_lead`
tool (`source: "chat"`, awaited so Vanessa can confirm or fall back) call
it. Telegram + email always fire (duplicates are tagged). Returns
whether any channel succeeded.

### Form draft persistence
`LeadForm` autosaves every keystroke (everything except the honeypot) to
`localStorage` under `st-lead-draft-v1`. `ReviewForm` does the same under
`st-review-draft-v1`. Both keys are wiped on a successful submit. Helpers
live in `lib/leadDraft.ts` and `lib/reviewDraft.ts`.

### Hero ring animation
`components/ui/RingCounter.tsx` drives the four hero stats. It writes to
the SVG circle's `stroke-dashoffset` and the number's `textContent`
**directly via refs** — React state is not used in the animation loop, so
every rAF tick paints a frame.

### Security headers
`next.config.mjs → headers()` returns CSP, HSTS, X-Frame-Options,
Referrer-Policy, Permissions-Policy, and X-Content-Type-Options for all
routes. `script-src` allows `unsafe-inline` (Next.js inlines its
bootstrap; nonces would force every page dynamic and kill SSG) but
`unsafe-eval` only in dev (HMR needs it — production does not).

---

## SEO playbook (what the site does and why)

The whole point of the locale-prefixed routing + per-service
pages is to give Google distinct, indexable URLs for every meaningful
concept on the site.

| Surface | URL pattern | What gets indexed |
|---|---|---|
| Landing | `/<locale>` | Brand + all four service tags |
| Services | `/<locale>/services` | Service overview |
| Cases | `/<locale>/cases` | Case shelf |
| Process | `/<locale>/process` | How we work, comparison |
| FAQ | `/<locale>/faq` | Questions and answers |
| About | `/<locale>/about` | Team / mission |
| Team | `/<locale>/team` | Team bios |
| Service | `/<locale>/services/<slug>` | Each service offering |
| Service landing | `/<locale>/services/<slug>/<topic>` | One commercial query each (Meta Ads, Google Ads in the US); data in `data/landings/`, listed on the parent service page and in the sitemap |
| Legal | `/<locale>/{privacy,terms}` | Trust signals |
| Industry | `/<locale>/industries/<slug>` + hub `/industries` | One niche each (trucking, remodeling, roofing, cleaning, home care, clinics, dental, auto repair, nails, barbershops, e-commerce, local business); data in `data/industries/`, ru + uk only (en redirects to /services), linked from city niche cards and the footer |
| Locations | `/<locale>/locations/<region>/<city>` | City / state / country pages for the Ukrainian and Russian-speaking business community (US + EU) |
| Blog | `/<locale>/blog/<slug>` | Articles; hreflang only for written locales |

**Geo pages** (`src/data/geo/`): `regions.ts` (only regions with cities),
`cities.ts` (each city carries its own `community` text, `areas`, `niches`,
`langs`, `nearby` — never add a city with copy that would fit any other
city, Google drops templated doorway pages), `niches.ts`, `copy.ts`.
**Blog** (`src/data/blog/`): one file per article, register in `index.ts`;
inline links `[text](/path)` without locale, `**bold**`. No prices in
articles (only `offers.ts` holds a price).

**Canonical + hreflang rules:**
- Canonical always carries the locale prefix (`https://…/en`, never the
  bare domain — that's a redirect).
- hreflang maps come from `languageAlternates()` in `lib/localizedMeta.ts`
  so every surface (layout metadata, per-page metadata, sitemap) emits
  the same set, keyed by ISO codes (`en`, `ru`, `uk`) with
  `x-default` → the English URL.

**JSON-LD already wired:**
- `Organization` + `ProfessionalService` + `WebSite` graph
  (`[locale]/layout.tsx`, server-rendered)
- `FAQPage` (`FaqStructuredData.tsx`, client-rendered, on /faq)
- `Service` on the landing + per-page `Service` on each `/services/<slug>`
- `BreadcrumbList` on every service page

**Sitemap (`app/sitemap.ts`):** every (locale × page)
and (locale × service) URL with `hreflang` alternates and `x-default`
pointing to the English version.

**Robots (`app/robots.ts`):** allow everything, point to the sitemap,
disallow `/api/*` (no value to crawlers).

**Open Graph + Twitter cards:** the card is generated per locale by
`app/[locale]/opengraph-image.tsx` (file convention → og:image with
explicit width/height + localized alt via `generateImageMetadata`);
`[locale]/layout.tsx` points `twitter:image` at the same
`/<locale>/opengraph-image/og` URL.

**RSS:** `/feed.xml` ships the cases as items so feed aggregators have
something today; once we add a blog, prepend posts.

**`Accept-Language`** is deliberately *not* used for redirects (would
fragment the canonical and confuse analytics). Locale always comes from
the URL prefix.

**When you add a new page or section**, update three places:
1. The page itself (under `app/[locale]/...`).
2. `app/sitemap.ts` so search engines discover it.
3. If it has a CTA into `#lead`, `#callback`, `#review` or the chat,
   the anchor pattern still works — the overlays listen to hash changes
   + the `open-chat` event globally.

---

## Environment variables

All optional except `ANTHROPIC_API_KEY`. See `.env.example` for full setup.

| Variable | Purpose |
|---|---|
| `ANTHROPIC_API_KEY` | Claude Sonnet 4.6 for Vanessa (required) |
| `ANTHROPIC_MODEL` | Override model id (default: `claude-sonnet-4-6`) |
| `ALLOWED_ORIGINS` | Comma-separated origins allowed to call /api/* |
| `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` | Forward leads/reviews to Telegram |
| `RESEND_API_KEY` + `LEAD_NOTIFY_EMAIL` (+ `RESEND_FROM`) | Email fallback channel |
| `CORE_API_URL` + `CORE_API_KEY` (+ `CORE_WORKSPACE_ID`) | Seventy Times core = the site's admin: leads → CRM deals, review moderation, visitor analytics («Сайт» tab) |
| `VANESSA_DM_MODE` + `META_*` / `INSTAGRAM_*` / `MESSENGER_PAGE_TOKEN` / `DM_*` | Vanessa in DMs, see `docs/VANESSA-DM.md` |
| `VERCEL_URL` / `VERCEL_BRANCH_URL` / `VERCEL_PROJECT_PRODUCTION_URL` | Auto-set by Vercel; origin checks trust these hostnames |
| `VERCEL_GIT_COMMIT_SHA` / `NEXT_PUBLIC_BUILD_ID` | Auto-set / optional; versions the service-worker cache |

---

## Common tasks

### Add a new FAQ question
1. Add `faqNq` and `faqNa` keys (same N across all three locale files).
2. Append one more entry to the `items` array in
   `components/sections/FAQ.tsx`.
3. Extend `faqItems` in `components/seo/FaqStructuredData.tsx` so the
   FAQPage JSON-LD picks up the new entry.

### Add a new section to the landing
1. Create `components/sections/NewSection.tsx` with its CSS module.
2. Add any new i18n keys to all three locale files.
3. Import it in `app/[locale]/page.tsx`, place it in scroll order, and
   add a `<SectionDivider labelKey="divNew" />` above it.

### Add a new case
1. Create `data/cases/<slug>.ts` exporting one `CaseItem`: `id`, `status`
   (`live` / `progress` / `soon`), `region` (`usa` / `europe`), optional
   `url`, and an inline-localized `study`. Add its card to `data/caseCards.ts`. Translate every `Loc` field
   across en/ru/uk; wrap non-translatable tokens in `u("…")`.
   The opened sheet on the landing (`CaseSheetModal`) reads its short
   "what we did" steps, figures and screenshot gallery from
   `data/caseSheetCopy.ts` (`CASE_SHEETS[id]`); anything missing there
   falls back to the case file. Screenshots go in `public/cases/<slug>/`.
2. Register it in `data/cases/index.ts` (import + add to `CASES` in the
   order you want — the landing grid re-sorts by status anyway).
3. RSS picks it up automatically (items link to `/cases`). There are no
   per-case pages: `/<locale>/cases/<slug>` redirects to the shelf, and
   cases stay out of the sitemap.

### Add a new service
1. Append to `SERVICES` in `data/services.ts` with key + slug + i18n
   bindings.
2. Add `svcNTitle / svcNTag / svcNNote / svcNInc / svcNAdd` keys in
   all three locale files.
3. Sitemap, the per-service route, and the landing card grid pick it
   up automatically.

### Add a new language (e.g. French)
1. Add `"fr"` to `Locale` and `LOCALES` in `i18n/config.ts`. Add a
   label in `LOCALE_LABELS` and the ISO 639-1 code in `LOCALE_LANG`
   (slug and code should match; the map exists in case they diverge).
2. Copy `locales/en.ts` to `locales/fr.ts` and translate.
3. Register it in `i18n/dictionary.ts`.
4. Add metadata getters in `lib/localizedMeta.ts`.
5. Add the locale to the cookie-regex in `app/api/lead/route.ts` and
   `app/api/chat/route.ts`, and a `LOCALE_INSTRUCTION` entry in
   `lib/systemPrompt.ts` so Vanessa answers in it.
6. Sitemap + middleware + layout pick it up automatically because they
   all read from `LOCALES`.

### Tune rate limits
`app/api/*/route.ts` — each route calls `rateLimit('lead:<ip>', 5, 60 *
60_000)` style. Bump the 2nd (limit) or 3rd (window ms) argument. The
in-memory store lives in `lib/apiGuard.ts` and is per-Vercel-instance —
switch to Upstash Redis if you need global counters.

---

## Styling — mobile-first convention

CSS modules are written **mobile-first**. The rules outside of any
`@media` query describe the layout at the smallest supported viewport
(~375 px). Larger layouts are layered on with `@media (min-width: ...)`
queries.

```css
/* Base — mobile (no media query). */
.grid { grid-template-columns: 1fr; gap: 12px; }

/* Tablet and up. */
@media (min-width: 768px) { .grid { gap: 18px; } }

/* Desktop and up. */
@media (min-width: 1024px) { .grid { grid-template-columns: repeat(4, 1fr); } }
```

Breakpoint constants live in `globals.css` as `--bp-tablet (768)`,
`--bp-desktop (1024)`, `--bp-wide (1280)` — copy the px value into the
query directly (CSS custom properties can't be used inside `@media`).
Every module is mobile-first now (the only remaining `max-width` query
is the intentional `(max-width: 900px) and (prefers-reduced-motion)`
a11y override in Principles). In converted files, blocks commented
"formerly @media (max-width: N)" hold the mobile values and the
`@media (min-width: N+1)` blocks at the bottom restore desktop — when
touching one, prefer folding your change into that structure rather
than adding a new `max-width` block.

---

## Gotchas

- **Chat history persists** to `localStorage` under `st-chat-history-v1`,
  last 50 messages. Clear that key to wipe Vanessa's session memory.
- **Text never appears from nothing**: `Reveal` and `AnimatedText` render it
  dim (`.dimText`) and brighten it on reaching the screen (`useLit`, one shared
  observer). No slide-ins, so a block is never blank.
- **Language switch is a full page load**: the locale param is in the root
  layout. `i18n/localeSwitch.ts` stores the on-screen section and restores it
  from an inline script at the end of `<body>`, before hydration.
- **Case cards carry the brand**: the shelf reads `data/caseCards.ts`; `title`
  is the client's brand (Elite Car Mats, Lantana Upholstery), `kind` holds the
  niche and the work. A new case needs an entry there to show on the shelf.
- **Moved landing anchors**: `#process`, `#comparison`, `#chat`, `#faq` redirect
  to their pages (`LegacyAnchors`), so old shared links and ads keep working.
- **Chat nudge** (proactive teaser bubble) shows once per browser session
  after ~18s on the page while the chat is closed; the spent flag lives in
  `sessionStorage` under `st-chat-nudge-v1`.
- **CookieConsent** stores the user's choice in `localStorage` under
  `st-cookie-consent-v1` (`"accepted"` or `"essential"`). Gate any new
  analytics scripts on this value.
- **LeadForm draft** persists in `localStorage` under `st-lead-draft-v1`
  (everything except the honeypot). Wiped on a successful submit.
- **Lead form = contact first, quiz optional**: step 1 (name, contact,
  preferred channel, "messages only") posts to `/api/lead` on "Send" — that is
  the one conversion (Pixel `Lead` + CAPI + GA `generate_lead`). The quiz that
  follows (business, interest, budget, task) is skippable and posts to
  `/api/lead/details` with the `leadId` returned by `/api/lead`; it lands in
  Telegram as "addendum to request #ID" and fires no conversion.
- **Honeypot field**: every form has an invisible `website` input. Bots
  fill it → server returns 200 and silently drops, one warn line in
  logs. Don't add a visible field named `website` without renaming the
  honeypot.
- **Vanessa avatar** (`components/ui/VanessaAvatar.tsx`): the chat button
  uses `animated` (blink every 4-6 s, wave clip once every 60 s,
  smile + slight drop on hover, nod when the chat opens; held while the panel is
  open, off under prefers-reduced-motion). Header and the landing band use
  the still portrait. Vanessa is an AI assistant: keep her an illustrated
  character, never a human photo (honesty principle). Source pack with poses
  for social content is outside the repo (Seventy times Hub). In the chat
  she shows a cropped "thinking" pose while typing and a "happy" pose after
  `lead_captured`. `open-chat` takes an optional `detail.prompt` (see
  `openVanessaChat()` in data/vanessa.ts) that is sent as the first message.
- **Vanessa's mood face** in the chat header (`components/vanessa/VanessaMoodFace.tsx`,
  images `public/vanessa/moods/*.webp`): the model starts each reply with a
  `[[mood:NAME]]` tag (rules in `lib/systemPrompt.ts`, "Your face in the
  chat"); `/api/chat` strips it (`lib/vanessaMood.ts`) and emits
  `{"mood":"..."}` before the text. Moods: neutral, warm, wave, thinking,
  laugh, thumbs, happy. The widget shows `thinking` while waiting, `happy`
  after `lead_captured`, `neutral` on errors.
- **Chat streaming is paced on the client** (`overlays/chat/streamPacer.ts`):
  text chunks go into a buffer and are revealed on animation frames at a
  steady speed that rises with the backlog, so bursts (and the leak guard's
  held-back tail) don't make the bubble jump. The reply bubble opens with
  its first characters; the list glides to the bottom unless the visitor
  scrolled up (then a "jump down" button shows).
- **Voice messages** (`overlays/chat/useDictation.ts`): the browser's own
  speech recognition (Chrome, Edge, Safari) turns speech into text and it is
  sent as a normal message marked `voice`. No audio reaches our server; the
  browser vendor does the recognition. Firefox has no API, so no mic button.
  Needs `microphone=(self)` in the Permissions-Policy header (next.config).
- **Middleware** runs on every page route (locale routing) and `/api/*`.
  Static assets and the file-based prerender outputs are excluded by
  the `matcher`.
- **`overrides` in `package.json`** pin `glob ≥ 10.5.0` and
  `postcss ≥ 8.5.10` to patch transitive CVEs. Keep them unless the
  upstream versions ship newer fixes — `npm audit` flags regressions.
- **Service worker** caches same-origin GETs.
  Pages are network-first (new deploys show on the next visit), assets stale-while-revalidate.
  Local dev is intentionally skipped (skipped on `localhost`) so
  hot-reload isn't cached into oblivion.
