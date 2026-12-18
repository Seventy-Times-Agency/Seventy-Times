import type { Locale } from "@/i18n/config";

type Loc = Record<Locale, string>;

export type CaseCardCopy = {
  /** What was done, in a couple of words. */
  kind: Loc;
  /** The niche, not the client: the name stays on the case page. */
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
    kind: { ru: "Разработка", en: "Development", uk: "Розробка" },
    title: { ru: "Магазин автоковриков", en: "Car mat store", uk: "Магазин автокилимків" },
    task: {
      ru: "Витрина и конфигуратор под сотни моделей авто, оплата через Stripe.",
      en: "A storefront and configurator for hundreds of car models, with Stripe checkout.",
      uk: "Вітрина й конфігуратор під сотні моделей авто, оплата через Stripe.",
    },
    problem: {
      ru: "Производитель EVA-ковриков из Рочестера всё делал сам и не знал, как продвигаться: ни сайта, ни рекламы, ни продаж.",
      en: "An EVA mat maker in Rochester, NY did everything himself and didn't know how to get found: no site, no ads, no sales.",
      uk: "Виробник EVA-килимків із Рочестера все робив сам і не знав, як просуватися: ні сайту, ні реклами, ні продажів.",
    },
    solution: {
      ru: "Всё под ключ: магазин с конфигуратором, админка с аналитикой, оплата, каталоги в Google и Meta, SEO и реклама.",
      en: "The whole setup: a store with a configurator, an admin with analytics, checkout, Google and Meta catalogs, SEO and ads.",
      uk: "Усе під ключ: магазин із конфігуратором, адмінка з аналітикою, оплата, каталоги в Google і Meta, SEO та реклама.",
    },
    outcome: {
      ru: "Продажи идут каждый месяц: больше 140 заказов с лета, директ, сайт и Etsy продают вместе.",
      en: "Sales come in every month: over 140 orders since summer, with DMs, the site and Etsy selling side by side.",
      uk: "Продажі йдуть щомісяця: понад 140 замовлень з літа, директ, сайт і Etsy продають разом.",
    },
    result: {
      value: { ru: "146", en: "146", uk: "146" },
      label: {
        ru: "заказов с июля по декабрь 2026",
        en: "orders from July to December 2026",
        uk: "замовлень з липня по грудень 2026",
      },
    },
  },
  lantana: {
    kind: { ru: "Сайт · SEO", en: "Website · SEO", uk: "Сайт · SEO" },
    title: { ru: "Мастерская перетяжки", en: "Upholstery shop", uk: "Майстерня перетяжки" },
    task: {
      ru: "Сайт, страницы услуг, блог и карточка Google для бизнеса на сарафане.",
      en: "A website, service pages, a blog and a Google profile for a referral-only business.",
      uk: "Сайт, сторінки послуг, блог і картка Google для бізнесу на сарафанному радіо.",
    },
    problem: {
      ru: "20 лет опыта и клиенты только по сарафану: пустой профиль Google и сайт, которого нет в поиске.",
      en: "20 years of craft, referrals only: an empty Google profile and a site Google couldn't find.",
      uk: "20 років досвіду й клієнти лише за рекомендаціями: порожній профіль Google і сайт, якого немає в пошуку.",
    },
    solution: {
      ru: "Сайт со скоростью 99, страница под каждую услугу и город, 8 статей и настроенный профиль Google.",
      en: "A site scoring 99 on speed, a page for every service and city, 8 articles and a set-up Google profile.",
      uk: "Сайт зі швидкістю 99, сторінка під кожну послугу й місто, 8 статей і налаштований профіль Google.",
    },
    outcome: {
      ru: "Мастерскую теперь находят в Google сами: первое место в Картах по своему запросу.",
      en: "People now find the shop on Google: first place in Maps for its own search.",
      uk: "Майстерню тепер знаходять у Google самі: перше місце в Картах за своїм запитом.",
    },
    result: {
      value: { ru: "#1", en: "#1", uk: "#1" },
      label: {
        ru: "в Google Maps по «upholstery Lantana FL», октябрь 2026",
        en: "in Google Maps for “upholstery Lantana FL”, Oct 2026",
        uk: "у Google Maps за «upholstery Lantana FL», жовтень 2026",
      },
    },
  },
  convioo: {
    kind: { ru: "Продукт", en: "Product", uk: "Продукт" },
    title: { ru: "Платформа лидогенерации", en: "Lead generation platform", uk: "Платформа лідогенерації" },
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
