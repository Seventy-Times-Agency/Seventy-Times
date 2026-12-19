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
      ru: "Виталий сам делает EVA-коврики в Рочестере. Товар хороший, а продавать было негде: ни сайта, ни рекламы.",
      en: "Vitaliy makes EVA car mats himself in Rochester, NY. Great product, but nowhere to sell it: no website, no ads.",
      uk: "Віталій сам робить EVA-килимки в Рочестері. Товар добрий, а продавати було ніде: ні сайту, ні реклами.",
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
      ru: "Дмитрий годами перетягивал мебель для знакомых и знакомых знакомых. В интернете его просто не было.",
      en: "For years Dmitry reupholstered furniture for friends and friends of friends. Online, he simply didn't exist.",
      uk: "Дмитро роками перетягував меблі для знайомих і знайомих знайомих. В інтернеті його просто не було.",
    },
    solution: {
      ru: "От рекламы мы его отговорили: сотни заявок ему не нужны, хватает пары крупных заказов в месяц. Вместо этого сделали сайт под поиск и привели в порядок карточку в Google.",
      en: "We talked him out of ads: he doesn't need hundreds of leads, a couple of big jobs a month is plenty. Instead we built a site for search and sorted out his Google profile.",
      uk: "Від реклами ми його відмовили: сотні заявок йому не потрібні, вистачає пари великих замовлень на місяць. Натомість зробили сайт під пошук і впорядкували картку в Google.",
    },
    outcome: {
      ru: "Теперь его находят в Google сами, и работы у Дмитрия на два месяца вперёд.",
      en: "Now people find him on Google on their own, and Dmitry is booked two months out.",
      uk: "Тепер його знаходять у Google самі, і роботи в Дмитра на два місяці вперед.",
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
  pureloom: {
    kind: { ru: "Чистка мебели · сайт и автоматизация", en: "Upholstery cleaning · website & automation", uk: "Чистка меблів · сайт і автоматизація" },
    title: { ru: "PureLoom Cleaning", en: "PureLoom Cleaning", uk: "PureLoom Cleaning" },
    task: {
      ru: "Сайт с калькулятором и квизом, админка и страницы под локальный поиск.",
      en: "A site with a price calculator and a quote quiz, an admin panel and local search pages.",
      uk: "Сайт із калькулятором і квізом, адмінка та сторінки під локальний пошук.",
    },
    problem: {
      ru: "Орест сам чистит диваны и матрасы под Рочестером. Старый сайт был просто визиткой: зашли, посмотрели, ушли.",
      en: "Orest cleans couches and mattresses near Rochester himself. His old site was just a business card: people looked and left.",
      uk: "Орест сам чистить дивани й матраци під Рочестером. Старий сайт був просто візиткою: зайшли, подивилися, пішли.",
    },
    solution: {
      ru: "Сделали сайт, где клиент сразу видит цену и за минуту отправляет фото дивана. Заявка сразу приходит Оресту в Telegram, а цены и отзывы он правит сам.",
      en: "We built a site where customers see the price right away and send photos of the couch in a minute. The request lands in Orest's Telegram, and he edits prices and reviews himself.",
      uk: "Зробили сайт, де клієнт одразу бачить ціну й за хвилину надсилає фото дивана. Заявка одразу приходить Оресту в Telegram, а ціни й відгуки він змінює сам.",
    },
    outcome: {
      ru: "Сайт теперь сам собирает заявки. С января подключаем рекламу.",
      en: "The site now collects requests on its own. Ads start in January.",
      uk: "Сайт тепер сам збирає заявки. З січня підключаємо рекламу.",
    },
    result: {
      value: { ru: "~1 мин", en: "~1 min", uk: "~1 хв" },
      label: {
        ru: "на заявку с фото и ценой",
        en: "to send a request with photos",
        uk: "на заявку з фото й ціною",
      },
    },
  },
  everwood: {
    kind: { ru: "Слэбы из капа · магазин и система продаж", en: "Burl slabs · shop & sales system", uk: "Слеби з капу · магазин і система продажів" },
    title: { ru: "Everwood Supply", en: "Everwood Supply", uk: "Everwood Supply" },
    task: {
      ru: "Магазин, закрытый портал для партнёров и одна админка на все продажи.",
      en: "A shop, a closed portal for trade partners and one admin panel for all sales.",
      uk: "Магазин, закритий портал для партнерів і одна адмінка на всі продажі.",
    },
    problem: {
      ru: "Everwood продаёт в США слэбы из капа тополя. Каждый один такой и стоит как машина, а в один клик такое не покупают.",
      en: "Everwood sells mappa burl slabs in the US. Each one is one of a kind and costs as much as a car, and nobody buys that in one click.",
      uk: "Everwood продає в США слеби з капу тополі. Кожен один такий і коштує як машина, а в один клік таке не купують.",
    },
    solution: {
      ru: "Сделали магазин, где у каждого слэба свой паспорт и бронь с возвратным депозитом. Для дизайнеров и мастерских открыли закрытый портал, а всё ведётся из одной админки.",
      en: "We built a shop where every slab has its own passport and a refundable hold. Designers and workshops got a closed trade portal, and everything runs from one admin panel.",
      uk: "Зробили магазин, де кожен слеб має свій паспорт і бронювання з поверненням депозиту. Для дизайнерів і майстерень відкрили закритий портал, а все ведеться з однієї адмінки.",
    },
    outcome: {
      ru: "Вся продажа теперь в одной системе: от заявки на сайте до брони и партнёра.",
      en: "The whole sale now lives in one system, from a request on the site to a hold and a partner.",
      uk: "Увесь продаж тепер в одній системі: від заявки на сайті до броні й партнера.",
    },
    result: {
      value: { ru: "3 в 1", en: "3 in 1", uk: "3 в 1" },
      label: {
        ru: "магазин, портал и админка на одной базе",
        en: "shop, portal and admin on one base",
        uk: "магазин, портал і адмінка на одній базі",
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
    kind: { ru: "Перевозки Украина ⇄ Европа · реклама в Meta", en: "Bus travel Ukraine ⇄ Europe · Meta ads", uk: "Перевезення Україна ⇄ Європа · реклама в Meta" },
    title: { ru: "4 автобусных перевозчика", en: "4 bus carriers", uk: "4 автобусні перевізники" },
    task: {
      ru: "Реклама в Meta для заявок на бронь, девять месяцев подряд. 2020–2021.",
      en: "Meta ads for booking requests, nine months running. 2020–2021.",
      uk: "Реклама в Meta для заявок на бронювання, дев'ять місяців поспіль. 2020–2021.",
    },
    problem: {
      ru: "Четыре перевозчика возили людей из Украины по Европе. Места в автобусах надо было продавать каждую неделю, а бюджет на рекламу был совсем маленький.",
      en: "Four carriers ran buses from Ukraine across Europe. Seats had to sell every week, and the ad budget was tiny.",
      uk: "Чотири перевізники возили людей з України Європою. Місця в автобусах треба було продавати щотижня, а бюджет на рекламу був зовсім маленький.",
    },
    solution: {
      ru: "Шаблонную рекламу люди пролистывали, поэтому мы делали свою, под каждую группу пассажиров. Место можно было забронировать прямо в профиле перевозчика.",
      en: "People scrolled past template ads, so we made our own for each group of passengers. A seat could be booked right in the carrier's profile.",
      uk: "Шаблонну рекламу люди гортали, тож ми робили свою, під кожну групу пасажирів. Місце можна було забронювати прямо в профілі перевізника.",
    },
    outcome: {
      ru: "У каждого перевозчика около 10 заявок в день по доллару, и две-три из них превращались в бронь.",
      en: "Each carrier got about 10 requests a day at a dollar each, and two or three turned into bookings.",
      uk: "У кожного перевізника близько 10 заявок на день по долару, і дві-три з них ставали бронюванням.",
    },
    result: {
      value: { ru: "~$1", en: "~$1", uk: "~$1" },
      label: {
        ru: "за заявку на бронь",
        en: "per booking request",
        uk: "за заявку на бронювання",
      },
    },
  },
  bukovel: {
    kind: { ru: "Буковель · сезонная реклама в Meta", en: "Bukovel · seasonal Meta ads", uk: "Буковель · сезонна реклама в Meta" },
    title: { ru: "Шале и курорт в Буковеле", en: "A chalet base and a resort in Bukovel", uk: "Шале й курорт у Буковелі" },
    task: {
      ru: "Сезонные кампании в Meta для двух курортов. 2020–2021.",
      en: "Seasonal Meta campaigns for two resorts. 2020–2021.",
      uk: "Сезонні кампанії в Meta для двох курортів. 2020–2021.",
    },
    problem: {
      ru: "Зимний сезон в Буковеле короткий. Базе шале и горному курорту нужно было заполнить номера, пока лежит снег.",
      en: "Winter in Bukovel is short. A chalet base and a mountain resort had to fill their rooms while the snow lasted.",
      uk: "Зимовий сезон у Буковелі короткий. Базі шале й гірському курорту треба було заповнити номери, поки лежить сніг.",
    },
    solution: {
      ru: "Весь сезон вели рекламу в Meta. Креативы собирали из их собственных фото и видео и показывали тем, кто как раз выбирал, куда поехать зимой.",
      en: "We ran Meta ads all season, built from their own photos and videos and shown to people choosing where to go that winter.",
      uk: "Увесь сезон вели рекламу в Meta. Креативи збирали з їхніх власних фото й відео та показували тим, хто якраз обирав, куди поїхати взимку.",
    },
    outcome: {
      ru: "Оба клиента прошли с нами весь сезон 2020–2021 и продавали номера через свою рекламу, а не через агрегаторы.",
      en: "Both clients stayed with us for the whole 2020–2021 season, selling rooms through their own ads rather than aggregators.",
      uk: "Обидва клієнти пройшли з нами весь сезон 2020–2021 і продавали номери через свою рекламу, а не через агрегатори.",
    },
  },
};
