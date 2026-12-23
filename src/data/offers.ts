// Entry-offer landing page for ad traffic (/go/brief). The paid audit
// offer (/go/audit) was retired in Oct 2026 — that URL now redirects here.
//
// SINGLE SOURCE OF TRUTH for both offers: headlines, bullets, prices
// and CTA copy live here — changing the offer means editing this file,
// never digging through components. The pages themselves are thin
// shells around this config.
//
// Rules these pages live by (knowledge-base doc 12 §4.1):
//   - They sit OUTSIDE the navigation and OUTSIDE the sitemap, and are
//     noindexed — traffic arrives only from ads and from the sales team.
//   - No prices anywhere on the site.
//   - Every lead from these pages is tagged (landing=audit|brief) so the
//     source reaches Telegram with the lead.

import type { Locale } from "@/i18n/config";

type Loc = Record<Locale, string>;

export type OfferVariant = "brief";

export type Offer = {
  /** Tag stored with the lead (utm-style `landing` key). */
  id: OfferVariant;
  /** Small eyebrow above the headline. */
  eyebrow: Loc;
  /** Landing hero headline. */
  title: Loc;
  /** Hero sub-line — what this offer is in one sentence. */
  sub: Loc;
  /**
   * Price chip next to the CTA. `null` = free (the brief variant).
   * NOTE: this is the only place on the whole site where a price for
   * our work may appear.
   */
  price: string | null;
  /** Label rendered with the price chip ("one-off" / "free"). */
  priceNote: Loc;
  /** "What you get" bullets. */
  bullets: Loc[];
  /** Primary CTA button text (opens the lead form). */
  cta: Loc;
  /** Line under the CTA button. */
  ctaHint: Loc;
  /** Heading above the proof cards. */
  proofTitle: Loc;
  /** Client results — only figures already published in caseSheetCopy.ts. */
  proof: { client: string; value: Loc; text: Loc }[];
  /** Disclaimer under the proof cards. */
  proofNote: Loc;
  /** Short landing-local FAQ. */
  faq: { q: Loc; a: Loc }[];
};

export const OFFERS: Record<OfferVariant, Offer> = {
  brief: {
    id: "brief",
    eyebrow: {
      en: "— Free briefing call",
      ru: "— Бесплатный разбор",
      uk: "— Безплатний розбір",
    },
    title: {
      en: "Where your business loses leads",
      ru: "Где ваш бизнес теряет заявки",
      uk: "Де ваш бізнес губить заявки",
    },
    sub: {
      en: "In 20 minutes we'll look at your website, your ads and how you answer enquiries, and tell you what to fix first. If you don't need us, we'll say that too.",
      ru: "За 20 минут посмотрим на ваш сайт, рекламу и то, как вы отвечаете на заявки, и скажем, что чинить первым. Если мы вам не нужны, тоже скажем.",
      uk: "За 20 хвилин подивимося на ваш сайт, рекламу й те, як ви відповідаєте на заявки, і скажемо, що лагодити першим. Якщо ми вам не потрібні, теж скажемо.",
    },
    price: null,
    priceNote: {
      en: "free · 20 minutes · no obligations",
      ru: "бесплатно · 20 минут · без обязательств",
      uk: "безплатно · 20 хвилин · без зобов'язань",
    },
    bullets: [
      {
        en: "A straight answer on where your quickest growth lever is",
        ru: "Прямой ответ, где ваш самый быстрый рычаг роста",
        uk: "Пряма відповідь, де ваш найшвидший важіль зростання",
      },
      {
        en: "What we would launch first in your case — and what we wouldn't",
        ru: "Что мы запускали бы первым в вашем случае — и что не стали бы",
        uk: "Що ми запускали б першим у вашому випадку — і чого не стали б",
      },
      {
        en: "A clear next step: a plan with numbers if the fit is right",
        ru: "Понятный следующий шаг: план с цифрами, если совпадаем",
        uk: "Зрозумілий наступний крок: план із цифрами, якщо збігаємося",
      },
      {
        en: "Zero pressure — if we're not the right fit, we say so",
        ru: "Ноль давления: если мы не подходим — так и скажем",
        uk: "Нуль тиску: якщо ми не підходимо — так і скажемо",
      },
    ],
    cta: {
      en: "Book a free call",
      ru: "Записаться на разбор",
      uk: "Записатися на розбір",
    },
    ctaHint: {
      en: "We reply within an hour on weekdays",
      ru: "Отвечаем в течение часа по будням",
      uk: "Відповідаємо протягом години в будні",
    },
    proofTitle: {
      en: "How it went for our clients",
      ru: "Как это было у наших клиентов",
      uk: "Як це було в наших клієнтів",
    },
    proof: [
      {
        client: "Lantana Upholstery",
        value: { en: "2 months ahead", ru: "2 месяца вперёд", uk: "2 місяці вперед" },
        text: {
          en: "Dmitry came for ads and we talked him out of them. We built a website and sorted out his Google profile. He is booked two months ahead without ads.",
          ru: "Дмитрий пришёл за рекламой, мы его отговорили. Сделали сайт и привели в порядок карточку в Google. Работа расписана на два месяца вперёд, без рекламы.",
          uk: "Дмитро прийшов по рекламу, ми його відмовили. Зробили сайт і впорядкували картку в Google. Робота розписана на два місяці вперед, без реклами.",
        },
      },
      {
        client: "Elite Car Mats",
        value: { en: "146+ orders", ru: "146+ заказов", uk: "146+ замовлень" },
        text: {
          en: "A store with a configurator, Meta ads and Google Shopping. Since summer 2026, revenue across all channels is 5.2 times the ad spend.",
          ru: "Магазин с конфигуратором, реклама в Meta и Google Shopping. С лета 2026 выручка со всех каналов в 5,2 раза больше рекламного бюджета.",
          uk: "Магазин із конфігуратором, реклама в Meta та Google Shopping. З літа 2026 виручка з усіх каналів у 5,2 раза більша за рекламний бюджет.",
        },
      },
    ],
    proofNote: {
      en: "These are two clients' results, not a promise. We'll work out your numbers from your business.",
      ru: "Это результаты двух клиентов, а не обещание. Ваши цифры посчитаем по вашему бизнесу.",
      uk: "Це результати двох клієнтів, а не обіцянка. Ваші цифри порахуємо за вашим бізнесом.",
    },
    faq: [
      {
        q: {
          en: "Is it really free?",
          ru: "Это правда бесплатно?",
          uk: "Це справді безплатно?",
        },
        a: {
          en: "Yes. It's 20 minutes of conversation, not a sales webinar. If there's a fit, the next step is a concrete plan; if not, you still leave with an honest outside view.",
          ru: "Да. Это 20 минут разговора, а не продающий вебинар. Если совпадаем — следующий шаг конкретный план; если нет, у вас всё равно остаётся честный взгляд со стороны.",
          uk: "Так. Це 20 хвилин розмови, а не продажний вебінар. Якщо збігаємося — наступний крок конкретний план; якщо ні, у вас усе одно залишається чесний погляд збоку.",
        },
      },
      {
        q: {
          en: "Who runs the call?",
          ru: "Кто проводит разбор?",
          uk: "Хто проводить розбір?",
        },
        a: {
          en: "A specialist from the team — a human, not a bot. Vanessa (our AI assistant) may take your request, but the call itself is with a person.",
          ru: "Специалист команды — человек, не бот. Vanessa (наш AI-ассистент) может принять заявку, но сам разбор проводит человек.",
          uk: "Спеціаліст команди — людина, не бот. Vanessa (наш AI-асистент) може прийняти заявку, але сам розбір проводить людина.",
        },
      },
      {
        q: {
          en: "What happens after the call?",
          ru: "Что будет после разбора?",
          uk: "Що буде після розбору?",
        },
        a: {
          en: "If it makes sense to go deeper, the team prepares a plan with scope, timeline and budget for your case. No packages, no pressure — you decide with the numbers in front of you.",
          ru: "Если есть смысл идти глубже, команда готовит план с составом работ, сроками и бюджетом под ваш случай. Без пакетов и давления — вы решаете, глядя на цифры.",
          uk: "Якщо є сенс іти глибше, команда готує план зі складом робіт, термінами й бюджетом під ваш випадок. Без пакетів і тиску — ви вирішуєте, дивлячись на цифри.",
        },
      },
    ],
  },
};
