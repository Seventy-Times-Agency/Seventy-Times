import type { Locale } from "@/i18n/config";

type Loc = Record<Locale, string>;

export type CaseCardCopy = {
  /** What was done, in a couple of words. */
  kind: Loc;
  /** The brand name. The niche goes into `kind`. */
  title: Loc;
  /** One line about the task. Figures with their qualifiers live on the case page. */
  task: Loc;
  /** Where the client was before us — the first thing the card says. */
  problem: Loc;
  /** What we built or ran to fix it. */
  solution: Loc;
  /** The pain gone: what changed for the client, one line. */
  outcome: Loc;
  /** Client video testimonial, when there is one (file in /public). */
  video?: { src: string; poster?: string; author: Loc; quote?: Loc };
  /** One accent figure for the card; the qualifier sits in the label. */
  result?: { value: Loc; label: Loc };
};

/** Cards on the shelf, in display order. The shelf closes with "your project". */
export const CASE_CARDS: Record<string, CaseCardCopy> = {
  elitecarmats: {
    kind: { ru: "Автоковрики · магазин и реклама", en: "Car mats · store & ads", uk: "Автокилимки · магазин і реклама" },
    title: { ru: "Elite Car Mats", en: "Elite Car Mats", uk: "Elite Car Mats" },
    task: {
      ru: "Витрина и конфигуратор под сотни моделей авто, оплата через Stripe.",
      en: "A storefront and configurator for hundreds of car models, with Stripe checkout.",
      uk: "Вітрина й конфігуратор під сотні моделей авто, оплата через Stripe.",
    },
    problem: {
      ru: "Виталик сам делает EVA-коврики в Рочестере. Товар хороший, а продавать было негде: ни сайта, ни рекламы.",
      en: "Vitalik makes EVA car mats himself in Rochester, NY. Great product, but nowhere to sell it: no website, no ads.",
      uk: "Віталік сам робить EVA-килимки в Рочестері. Товар добрий, а продавати було ніде: ні сайту, ні реклами.",
    },
    solution: {
      ru: "Сделали магазин, где коврик собираешь под свою машину и сразу видишь, как он будет выглядеть. Потом запустили рекламу и вывели товары в Google.",
      en: "We built a store where you pick your car and see the mat in your colors before you buy. Then we launched ads and got the products into Google.",
      uk: "Зробили магазин, де килимок збираєш під своє авто й одразу бачиш, який він буде. Потім запустили рекламу й вивели товари в Google.",
    },
    outcome: {
      ru: "С лета больше 140 заказов. Покупают на сайте, в директе и на Etsy.",
      en: "Over 140 orders since summer, through the site, DMs and Etsy.",
      uk: "З літа понад 140 замовлень. Купують на сайті, в директі й на Etsy.",
    },
    result: {
      value: { ru: "146+", en: "146+", uk: "146+" },
      label: {
        ru: "заказов с лета 2026",
        en: "orders since summer 2026",
        uk: "замовлень з літа 2026",
      },
    },
  },
  lantana: {
    kind: { ru: "Перетяжка мебели · сайт и SEO", en: "Upholstery · website & SEO", uk: "Перетяжка меблів · сайт і SEO" },
    title: { ru: "Lantana Upholstery", en: "Lantana Upholstery", uk: "Lantana Upholstery" },
    task: {
      ru: "Сайт, страницы услуг, блог и карточка Google для бизнеса на сарафане.",
      en: "A website, service pages, a blog and a Google profile for a referral-only business.",
      uk: "Сайт, сторінки послуг, блог і картка Google для бізнесу на сарафанному радіо.",
    },
    problem: {
      ru: "Дима годами перетягивал мебель для знакомых и знакомых знакомых. В интернете его просто не было.",
      en: "For years Dima reupholstered furniture for friends and friends of friends. Online, he simply didn't exist.",
      uk: "Діма роками перетягував меблі для знайомих і знайомих знайомих. В інтернеті його просто не було.",
    },
    solution: {
      ru: "От рекламы мы его отговорили: сотни заявок ему не нужны, хватает пары крупных заказов в месяц. Вместо этого сделали сайт под поиск и привели в порядок карточку в Google.",
      en: "We talked him out of ads: he doesn't need hundreds of leads, a couple of big jobs a month is plenty. Instead we built a site for search and sorted out his Google profile.",
      uk: "Від реклами ми його відмовили: сотні заявок йому не потрібні, вистачає пари великих замовлень на місяць. Натомість зробили сайт під пошук і впорядкували картку в Google.",
    },
    outcome: {
      ru: "Теперь его находят в Google сами, и работы у Димы на два месяца вперёд.",
      en: "Now people find him on Google on their own, and Dima is booked two months out.",
      uk: "Тепер його знаходять у Google самі, і роботи в Діми на два місяці вперед.",
    },
    result: {
      value: { ru: "2 мес.", en: "2 mo", uk: "2 міс." },
      label: {
        ru: "работы наперёд, без рекламы",
        en: "of work booked ahead, no ads",
        uk: "роботи наперед, без реклами",
      },
    },
  },
  convioo: {
    kind: { ru: "Продукт · лидогенерация", en: "Product · lead generation", uk: "Продукт · лідогенерація" },
    title: { ru: "Convioo", en: "Convioo", uk: "Convioo" },
    task: {
      ru: "Наш продукт для агентств: поиск компаний, AI-скоринг и лёгкая CRM.",
      en: "Our own product for agencies: company search, AI scoring and a light CRM.",
      uk: "Наш продукт для агенцій: пошук компаній, AI-скоринг і легка CRM.",
    },
    problem: {
      ru: "Агентству нужен поток B2B-клиентов, а искать и квалифицировать их вручную долго.",
      en: "An agency needs a steady flow of B2B clients, and finding and qualifying them by hand is slow.",
      uk: "Агенції потрібен потік B2B-клієнтів, а шукати й кваліфікувати їх вручну довго.",
    },
    solution: {
      ru: "Свой продукт: поиск компаний в Google, OSM и Yelp, AI-скоринг, поиск ЛПР, CRM и звонки в одном окне.",
      en: "Our own product: company search on Google, OSM and Yelp, AI scoring, decision makers, a CRM and calls in one place.",
      uk: "Власний продукт: пошук компаній у Google, OSM і Yelp, AI-скоринг, пошук ОПР, CRM і дзвінки в одному вікні.",
    },
    outcome: {
      ru: "Поиск и квалификация лидов идут сами, команде остаётся связаться с клиентом.",
      en: "Finding and qualifying leads runs on its own; the team only has to reach out.",
      uk: "Пошук і кваліфікація лідів ідуть самі, команді лишається зв'язатися з клієнтом.",
    },
    result: {
      value: { ru: "3", en: "3", uk: "3" },
      label: {
        ru: "источника компаний в одном поиске",
        en: "company sources in one search",
        uk: "джерела компаній в одному пошуку",
      },
    },
  },
  "passenger-transport": {
    kind: { ru: "Реклама", en: "Ads", uk: "Реклама" },
    title: { ru: "Пассажирские перевозки", en: "Passenger transport", uk: "Пасажирські перевезення" },
    task: {
      ru: "Реклама в Meta для заявок на бронь, девять месяцев подряд. 2020–2021.",
      en: "Meta ads for booking requests, nine months running. 2020–2021.",
      uk: "Реклама в Meta для заявок на бронювання, дев'ять місяців поспіль. 2020–2021.",
    },
    problem: {
      ru: "Автобусные рейсы из Украины по Европе: места нужно продавать каждую неделю на маленьком бюджете.",
      en: "Bus routes from Ukraine across Europe: seats have to sell every week on a small budget.",
      uk: "Автобусні рейси з України Європою: місця треба продавати щотижня на малому бюджеті.",
    },
    solution: {
      ru: "Свои креативы в Meta под каждую группу пассажиров и бронь прямо в профиле.",
      en: "Our own Meta creatives for each group of passengers, with booking right in the profile.",
      uk: "Власні креативи в Meta під кожну групу пасажирів і бронювання прямо в профілі.",
    },
    outcome: {
      ru: "Места продаются каждый день: 2–3 заявки из 10 становятся бронью.",
      en: "Seats sell every day: 2–3 requests in 10 become a booking.",
      uk: "Місця продаються щодня: 2–3 заявки з 10 стають бронюванням.",
    },
    result: {
      value: { ru: "~$1", en: "~$1", uk: "~$1" },
      label: {
        ru: "за заявку, ~10 заявок в день на перевозчика",
        en: "per request, ~10 requests a day per carrier",
        uk: "за заявку, ~10 заявок на день на перевізника",
      },
    },
  },
  bukovel: {
    kind: { ru: "Реклама", en: "Ads", uk: "Реклама" },
    title: { ru: "Зимние курорты", en: "Winter resorts", uk: "Зимові курорти" },
    task: {
      ru: "Сезонные кампании в Meta для двух курортов. 2020–2021.",
      en: "Seasonal Meta campaigns for two resorts. 2020–2021.",
      uk: "Сезонні кампанії в Meta для двох курортів. 2020–2021.",
    },
    problem: {
      ru: "Короткий зимний сезон: номера двух курортов нужно продать до весны.",
      en: "A short winter season: two resorts have to sell their rooms before spring.",
      uk: "Короткий зимовий сезон: номери двох курортів треба продати до весни.",
    },
    solution: {
      ru: "Сезонные кампании в Meta с креативами из собственных съёмок курортов.",
      en: "Seasonal Meta campaigns with creatives made from the resorts' own footage.",
      uk: "Сезонні кампанії в Meta з креативами з власних зйомок курортів.",
    },
    outcome: {
      ru: "Оба курорта вели сезон на своей рекламе, без шаблонных креативов.",
      en: "Both resorts ran the season on their own ads, with no template creatives.",
      uk: "Обидва курорти вели сезон на власній рекламі, без шаблонних креативів.",
    },
  },
};
