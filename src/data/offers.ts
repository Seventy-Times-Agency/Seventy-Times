// Entry-offer landings for ad traffic: /go/brief (evergreen free call) and
// /go/newyear (seasonal discount, live until NEW_YEAR_OFFER_ENDS). The paid
// audit offer (/go/audit) was retired in Oct 2026 and redirects to /go/brief.
//
// SINGLE SOURCE OF TRUTH for both offers: headlines, bullets, prices
// and CTA copy live here — changing the offer means editing this file,
// never digging through components. The pages themselves are thin
// shells around this config.
//
// Rules these pages live by (knowledge-base doc 12 §4.1):
//   - They sit OUTSIDE the navigation and OUTSIDE the sitemap, and are
//     noindexed — traffic arrives only from ads and from the sales team.
//   - No prices anywhere on the site (NEW_YEAR_AD_PRICES is for DMs only).
//   - Every lead from these pages is tagged (landing=brief|newyear) so the
//     source reaches Telegram with the lead.

import type { Locale } from "@/i18n/config";

type Loc = Record<Locale, string>;

export type OfferVariant = "brief" | "newyear";

/** End of 31 December 2026, Pacific time (the ad account's time zone). */
export const NEW_YEAR_OFFER_ENDS = Date.parse("2027-01-01T08:00:00Z");

export const isNewYearOfferLive = (now: number = Date.now()): boolean =>
  now < NEW_YEAR_OFFER_ENDS;

/**
 * Prices printed on our own December 2026 Meta ads (owner's decision).
 * Vanessa may repeat them in Direct / Messenger, where people arrive from
 * those ads. Never shown on the site or in the site chat.
 */
export const NEW_YEAR_AD_PRICES = {
  landing: { full: "$1000", now: "$600" },
  adsFirstMonth: { full: "$750", now: "$450" },
} as const;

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

const brief: Offer = {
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
    en: "Give us 20 minutes. We'll look at your website, your ads and how fast you answer enquiries, then tell you what we'd fix first. If you don't need us, you'll hear that too.",
    ru: "Созвонимся на 20 минут, посмотрим ваш сайт, рекламу и то, как быстро вы отвечаете на заявки. Скажем, что чинили бы первым. Если мы вам не нужны, тоже скажем.",
    uk: "Поговоримо 20 хвилин, подивимося ваш сайт, рекламу й те, як швидко ви відповідаєте на заявки. Скажемо, що лагодили б першим. Якщо ми вам не потрібні, теж скажемо.",
  },
  price: null,
  priceNote: {
    en: "free · 20 minutes · no obligations",
    ru: "бесплатно · 20 минут · без обязательств",
    uk: "безплатно · 20 хвилин · без зобов'язань",
  },
  bullets: [
    {
      en: "Where enquiries get lost right now: the website, the ads or the phone nobody picks up",
      ru: "Где сейчас теряются заявки: на сайте, в рекламе или на телефоне, который никто не берёт",
      uk: "Де зараз губляться заявки: на сайті, у рекламі чи на телефоні, який ніхто не бере",
    },
    {
      en: "What we'd do first in your place, and what we wouldn't spend money on yet",
      ru: "Что мы бы сделали первым на вашем месте и на что пока не тратили бы деньги",
      uk: "Що ми зробили б першим на вашому місці й на що поки не витрачали б гроші",
    },
    {
      en: "If you want to work with us, we'll send a plan with timelines and a price",
      ru: "Если захотите работать с нами, пришлём план со сроками и ценой",
      uk: "Якщо захочете працювати з нами, надішлемо план із термінами й ціною",
    },
    {
      en: "Nobody will chase you with calls afterwards",
      ru: "Названивать после разговора никто не будет",
      uk: "Надзвонювати після розмови ніхто не буде",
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
    en: "These are two clients' results. We can't promise you the same, your numbers will be your own.",
    ru: "Это результаты двух клиентов. Обещать вам такие же не можем, цифры у каждого свои.",
    uk: "Це результати двох клієнтів. Обіцяти вам такі самі не можемо, цифри в кожного свої.",
  },
  faq: [
    {
      q: {
        en: "Is it really free?",
        ru: "Это правда бесплатно?",
        uk: "Це справді безплатно?",
      },
      a: {
        en: "Yes. We talk for 20 minutes, and you can use whatever we suggest without us.",
        ru: "Да. Поговорим 20 минут, а всё, что мы посоветуем, можете сделать и без нас.",
        uk: "Так. Поговоримо 20 хвилин, а все, що ми порадимо, можете зробити й без нас.",
      },
    },
    {
      q: {
        en: "Who runs the call?",
        ru: "Кто проводит разбор?",
        uk: "Хто проводить розбір?",
      },
      a: {
        en: "Someone from our team. Vanessa, our AI assistant, can take your request on the site, but you'll be talking to a person.",
        ru: "Человек из нашей команды. Заявку на сайте может принять Ванесса, наш AI-ассистент, но созваниваться будете с живым человеком.",
        uk: "Людина з нашої команди. Заявку на сайті може прийняти Ванесса, наш AI-асистент, але говорити будете з живою людиною.",
      },
    },
    {
      q: {
        en: "What happens after the call?",
        ru: "Что будет после разбора?",
        uk: "Що буде після розбору?",
      },
      a: {
        en: "If you're interested, we'll put together a plan: what we do, how long it takes and what it costs. Then you take your time and decide.",
        ru: "Если вам интересно, соберём план: что делаем, за какой срок и сколько это стоит. Дальше спокойно думаете и решаете.",
        uk: "Якщо вам цікаво, складемо план: що робимо, за який термін і скільки це коштує. Далі спокійно думаєте й вирішуєте.",
      },
    },
  ],
};

// Maksym's offer, 23 Dec 2026: 10 clients, 40% off website and ads, order
// before the New Year, work may start in January.
const newyear: Offer = {
  ...brief,
  id: "newyear",
  eyebrow: {
    en: "— New Year offer",
    ru: "— Новогоднее предложение",
    uk: "— Новорічна пропозиція",
  },
  title: {
    en: "40% off a website and ads for the first 10 clients",
    ru: "−40% на сайт и рекламу первым 10 клиентам",
    uk: "−40% на сайт і рекламу першим 10 клієнтам",
  },
  sub: {
    en: "Order by December 31 and we start in January, once the holidays are over. Before that we talk for 20 minutes, free. Sometimes it turns out you don't need ads yet, and we'll say so.",
    ru: "Заказать нужно до 31 декабря, а работать начнём в январе, когда все отойдут от праздников. Сначала созвонимся на 20 минут, это бесплатно. Бывает, что реклама вам пока не нужна, тогда так и скажем.",
    uk: "Замовити треба до 31 грудня, а працювати почнемо в січні, коли всі відійдуть від свят. Спершу поговоримо 20 хвилин, це безплатно. Буває, що реклама вам поки не потрібна, тоді так і скажемо.",
  },
  priceNote: {
    en: "10 places · until December 31",
    ru: "10 мест · до 31 декабря",
    uk: "10 місць · до 31 грудня",
  },
  bullets: [
    {
      en: "We build your website for 40% less",
      ru: "Сайт делаем на 40% дешевле",
      uk: "Сайт робимо на 40% дешевше",
    },
    {
      en: "The first month of running your ads is 40% off too. What you pay Meta or Google goes to them, so there's no discount on that",
      ru: "Первый месяц ведения рекламы тоже минус 40%. Бюджет, который вы платите Meta или Google, идёт им, на него скидки нет",
      uk: "Перший місяць ведення реклами теж мінус 40%. Бюджет, який ви платите Meta чи Google, іде їм, на нього знижки немає",
    },
    {
      en: "The discount goes into the contract now, even though we start in January",
      ru: "Скидку записываем в договор сейчас, хотя начинаем в январе",
      uk: "Знижку записуємо в договір зараз, хоча починаємо в січні",
    },
    {
      en: "If you don't need ads, we'll talk you out of them. We've done it before, see Lantana below",
      ru: "Если реклама вам не нужна, отговорим. Одного клиента уже отговорили, его история ниже",
      uk: "Якщо реклама вам не потрібна, відмовимо від неї. Одного клієнта вже відмовили, його історія нижче",
    },
  ],
  cta: {
    en: "Get the 40% discount",
    ru: "Получить скидку 40%",
    uk: "Отримати знижку 40%",
  },
  faq: [
    {
      q: {
        en: "What does the discount cover?",
        ru: "На что действует скидка?",
        uk: "На що діє знижка?",
      },
      a: {
        en: "On what we do ourselves: building the website and the first month of running your ads. Take both or just one. From the second month, ad management is at the regular price. There's no discount on the budget that goes to Meta or Google.",
        ru: "На то, что делаем мы: сайт и первый месяц ведения рекламы. Можно взять всё сразу или что-то одно. Со второго месяца реклама идёт по обычной цене. На бюджет, который уходит в Meta или Google, скидки нет.",
        uk: "На те, що робимо ми: сайт і перший місяць ведення реклами. Можна взяти все одразу або щось одне. З другого місяця реклама йде за звичайною ціною. На бюджет, який іде в Meta чи Google, знижки немає.",
      },
    },
    {
      q: {
        en: "What do I need to do by December 31?",
        ru: "Что нужно успеть до 31 декабря?",
        uk: "Що треба встигнути до 31 грудня?",
      },
      a: {
        en: "Leave a request, talk to us and sign the contract. That's all, the work itself is in January.",
        ru: "Оставить заявку, созвониться с нами и подписать договор. Больше ничего, вся работа уже в январе.",
        uk: "Залишити заявку, поговорити з нами й підписати договір. Більше нічого, вся робота вже в січні.",
      },
    },
    {
      q: {
        en: "What if all ten places go earlier?",
        ru: "А если десять мест займут раньше?",
        uk: "А якщо десять місць займуть раніше?",
      },
      a: {
        en: "Then the discount is over. We'll tell you at the start of the call whether there's still a place, so you don't waste your time.",
        ru: "Тогда скидка закончится. Есть ли ещё место, скажем в начале созвона, чтобы вы не тратили время.",
        uk: "Тоді знижка закінчиться. Чи є ще місце, скажемо на початку дзвінка, щоб ви не витрачали час.",
      },
    },
    {
      q: {
        en: "How much will it cost?",
        ru: "Сколько это будет стоить?",
        uk: "Скільки це коштуватиме?",
      },
      a: {
        en: "Depends on what you need: a one-page site and an online store are very different jobs. We'll work it out after the call, and you'll see the discount as a separate line.",
        ru: "Зависит от того, что вам нужно: одна страница и интернет-магазин стоят по-разному. Посчитаем после созвона, скидку покажем отдельной строкой.",
        uk: "Залежить від того, що вам потрібно: одна сторінка й інтернет-магазин коштують по-різному. Порахуємо після дзвінка, знижку покажемо окремим рядком.",
      },
    },
  ],
};

export const OFFERS: Record<OfferVariant, Offer> = { brief, newyear };
