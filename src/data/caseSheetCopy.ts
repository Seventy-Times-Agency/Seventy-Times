import type { Locale } from "@/i18n/config";

type Loc = Record<Locale, string>;

const l = (ru: string, en: string, uk: string): Loc => ({ ru, en, uk });
const same = (v: string): Loc => ({ ru: v, en: v, uk: v });

/** A picture for the sheet's gallery: a site, an ad account, a cabinet. */
export type CaseShot = {
  src: string;
  width: number;
  height: number;
  /** Short line under the thumbnail, e.g. the host or the tool. */
  caption: Loc;
  alt: Loc;
};

/**
 * What the opened case shows beyond the card: short "what we did" steps,
 * the figures and the screenshots. Written per case so the sheet reads as
 * a tight story instead of the long case-page paragraphs. Anything left
 * out falls back to the case file (see `sheetFromCase`).
 */
export type CaseSheetCopy = {
  steps?: Loc[];
  metrics?: { value: Loc; label: Loc }[];
  shots?: CaseShot[];
  stack?: string[];
};

export const CASE_SHEETS: Record<string, CaseSheetCopy> = {
  elitecarmats: {
    steps: [
      l(
        "Начало 2026: владелец только запускал своё производство и пришёл на консультацию по рекламе. Через два месяца вернулся, и мы взялись за сайт.",
        "Early 2026: the owner was just starting his own production and came for an ads consultation. Two months later he came back, and we took on the site.",
        "Початок 2026: власник лише запускав власне виробництво й прийшов на консультацію з реклами. Через два місяці повернувся, і ми взялися за сайт.",
      ),
      l(
        "Магазин под вкус владельца: страница под каждую модель авто и конфигуратор, где цвет коврика и канта меняется прямо на превью.",
        "A store built to the owner's taste: a page for every car model and a configurator where mat and edge colors change right on the preview.",
        "Магазин під смак власника: сторінка під кожну модель авто й конфігуратор, де колір килимка й канта змінюється просто на превʼю.",
      ),
      l(
        "Оплата на сайте, база данных и админка с аналитикой: заказы, статусы и источник каждого заказа.",
        "Checkout, a database and an admin with analytics: orders, statuses and where each order came from.",
        "Оплата на сайті, база даних і адмінка з аналітикою: замовлення, статуси та джерело кожного замовлення.",
      ),
      l(
        "Meta Pixel, Google-тег, SEO и каталоги товаров в Google и Meta. Заказы приходят из Google Shopping и поиска, а не только из рекламы.",
        "Meta Pixel, the Google tag, SEO and product catalogs on Google and Meta. Orders come from Google Shopping and search, not only from ads.",
        "Meta Pixel, Google-тег, SEO й каталоги товарів у Google та Meta. Замовлення приходять із Google Shopping і пошуку, а не лише з реклами.",
      ),
      l(
        "Реклама в Meta: 1 841 диалог, в среднем по $3,2, примерно каждый семнадцатый закончился покупкой. Американцы покупают на сайте, украино- и русскоязычные клиенты пишут в директ, поэтому кампании разделили.",
        "Meta ads: 1,841 conversations at about $3.20 each, roughly one in seventeen ending in a purchase. Americans buy on the site and Ukrainian- and Russian-speaking buyers message the shop, so the campaigns are split.",
        "Реклама в Meta: 1 841 діалог, у середньому по $3,2, приблизно кожен сімнадцятий закінчився покупкою. Американці купують на сайті, україно- й російськомовні клієнти пишуть у директ, тому кампанії розділили.",
      ),
      l(
        "Магазин на Etsy как ещё один канал продаж: в первый же месяц 3 заказа на $600.",
        "An Etsy shop as one more sales channel: 3 orders for $600 in its first month.",
        "Магазин на Etsy як ще один канал продажів: уже в перший місяць 3 замовлення на $600.",
      ),
      l(
        "Первые заказы, примерно на $3 000, пришли с рекламы ещё до того, как их начали вносить в CRM. Они учтены в общей выручке.",
        "The first orders, about $3,000, came from the ads before anyone logged them in the CRM. They are included in total revenue.",
        "Перші замовлення, приблизно на $3 000, прийшли з реклами ще до того, як їх почали вносити в CRM. Вони враховані в загальній виручці.",
      ),
    ],
    metrics: [
      {
        value: same("146+"),
        label: l("заказов с лета 2026: директ, сайт и Etsy", "orders since summer 2026: DMs, site and Etsy", "замовлень з літа 2026: директ, сайт і Etsy"),
      },
      {
        value: l("~$30.9K", "~$30.9K", "~$30.9K"),
        label: l("выручки: директ, сайт, Etsy и первые заказы", "revenue: DMs, site, Etsy and the first orders", "виручки: директ, сайт, Etsy і перші замовлення"),
      },
      {
        value: l("×5,2", "5.2×", "×5,2"),
        label: l("выручка ко всему бюджету Meta ($5.9K)", "revenue to the whole Meta budget ($5.9K)", "виручка до всього бюджету Meta ($5.9K)"),
      },
      {
        value: l("1 841", "1,841", "1 841"),
        label: l("диалог из рекламы в среднем по $3,2", "ad conversations at about $3.20 each", "діалог із реклами в середньому по $3,2"),
      },
      {
        value: same("$600"),
        label: l("3 заказа на Etsy в первый месяц", "3 Etsy orders in the first month", "3 замовлення на Etsy в перший місяць"),
      },
    ],
    shots: [
      {
        src: "/cases/elitecarmats/site-home.webp",
        width: 1800,
        height: 909,
        caption: same("elitecarmats.us"),
        alt: l(
          "Главная страница магазина Elite Car Mats",
          "Elite Car Mats store home page",
          "Головна сторінка магазину Elite Car Mats",
        ),
      },
      {
        src: "/cases/elitecarmats/configurator-black.webp",
        width: 1130,
        height: 710,
        caption: l("Конфигуратор", "Configurator", "Конфігуратор"),
        alt: l(
          "Конфигуратор: чёрный коврик с чёрным кантом",
          "Configurator: black mat with black edge",
          "Конфігуратор: чорний килимок із чорним кантом",
        ),
      },
      {
        src: "/cases/elitecarmats/configurator-color.webp",
        width: 1110,
        height: 674,
        caption: l("Конфигуратор: другой цвет", "Configurator: another color", "Конфігуратор: інший колір"),
        alt: l(
          "Конфигуратор: красный коврик с жёлтым кантом",
          "Configurator: red mat with yellow edge",
          "Конфігуратор: червоний килимок із жовтим кантом",
        ),
      },
      {
        src: "/cases/elitecarmats/meta-ads-total.webp",
        width: 1504,
        height: 470,
        caption: l("Кабинет Meta Ads", "Meta Ads Manager", "Кабінет Meta Ads"),
        alt: l(
          "Кампании в Meta Ads Manager: начатые диалоги и расход",
          "Meta Ads Manager campaigns: conversations started and spend",
          "Кампанії в Meta Ads Manager: розпочаті діалоги й витрати",
        ),
      },
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "Prisma + Neon",
      "Stripe",
      "Meta Pixel",
      "Google Tag",
      "Google Merchant Center",
      "Meta Catalog",
      "Meta Ads",
      "Etsy",
      "Vercel",
    ],
  },

  lantana: {
    steps: [
      l(
        "Дима много лет перетягивает мебель и работал только по знакомым: ни сайта, ни карточки в Google.",
        "Dima has upholstered furniture for years on referrals alone: no website, no Google profile.",
        "Діма багато років перетягує меблі й працював лише через знайомих: ні сайту, ні картки в Google.",
      ),
      l(
        "На консультации отговорили от рекламы. Средний заказ $4–5K, а один мастер берёт 2–3 заказа в месяц: ему нужен ровный поток из поиска, а не сотни заявок.",
        "On the consultation we talked him out of ads. An average order is $4–5K and one craftsman takes 2–3 a month: he needs a steady flow from search, not hundreds of leads.",
        "На консультації відмовили від реклами. Середнє замовлення $4–5K, а один майстер бере 2–3 замовлення на місяць: йому потрібен рівний потік із пошуку, а не сотні заявок.",
      ),
      l(
        "Сделали сайт, подключили домен и разогнали его до 99 баллов в Lighthouse.",
        "Built the site, connected the domain and pushed it to 99 in Lighthouse.",
        "Зробили сайт, підключили домен і розігнали його до 99 балів у Lighthouse.",
      ),
      l(
        "Отдельная страница под каждую услугу и город: 18 страниц вместо одной, плюс 8 статей от имени владельца на вопросы, которые люди задают в Google.",
        "A separate page for every service and city, 18 pages instead of one, plus 8 articles in the owner's name answering what people ask Google.",
        "Окрема сторінка під кожну послугу й місто, 18 сторінок замість однієї, плюс 8 статей від імені власника на питання, які люди ставлять у Google.",
      ),
      l(
        "Оптимизировали карточку Google: привязали к сайту, расширили зону с одного города до 15 и описали все 12 услуг.",
        "Optimized the Google profile: linked it to the site, widened the area from one city to 15 and described all 12 services.",
        "Оптимізували картку Google: прив'язали до сайту, розширили зону з одного міста до 15 і описали всі 12 послуг.",
      ),
      l(
        "Сейчас у Димы работа расписана на два месяца вперёд. Реклама подключится, когда он решит расти.",
        "Today Dima is booked two months ahead. Ads come in when he decides to grow.",
        "Зараз у Діми робота розписана на два місяці вперед. Реклама підключиться, коли він вирішить рости.",
      ),
    ],
    metrics: [
      {
        value: l("2 мес.", "2 mo", "2 міс."),
        label: l("работы наперёд, без рекламы", "of work booked ahead, no ads", "роботи наперед, без реклами"),
      },
      {
        value: same("#1"),
        label: l("в Google Картах по «upholstery Lantana FL»", "in Google Maps for “upholstery Lantana FL”", "у Google Картах за «upholstery Lantana FL»"),
      },
      {
        value: l("+1 500%", "+1,500%", "+1 500%"),
        label: l("действий с карточкой Google: ноябрь 2026 к ноябрю 2025", "Google profile interactions, Nov 2026 vs Nov 2025", "дій з карткою Google: листопад 2026 до листопада 2025"),
      },
      {
        value: same("$0"),
        label: l("на рекламу: всё пришло из поиска", "on ads: everything came from search", "на рекламу: все прийшло з пошуку"),
      },
    ],
    shots: [
      {
        src: "/cases/lantana/site-hero.webp",
        width: 1492,
        height: 804,
        caption: same("lantanaupholstery.com"),
        alt: l(
          "Главная страница сайта Lantana Upholstery",
          "Lantana Upholstery website home page",
          "Головна сторінка сайту Lantana Upholstery",
        ),
      },
      {
        src: "/cases/lantana/gbp-interactions.webp",
        width: 2272,
        height: 786,
        caption: l("Карточка Google: ноябрь 2026", "Google profile: November 2026", "Картка Google: листопад 2026"),
        alt: l(
          "Google Business Profile: 16 действий с карточкой, +1500% к ноябрю 2025",
          "Google Business Profile: 16 profile interactions, +1,500% vs November 2025",
          "Google Business Profile: 16 дій з карткою, +1500% до листопада 2025",
        ),
      },
      {
        src: "/cases/lantana/gbp-site-clicks.webp",
        width: 2268,
        height: 590,
        caption: l("Переходы на сайт из карточки Google", "Website visits from the Google profile", "Переходи на сайт із картки Google"),
        alt: l(
          "График переходов на сайт из карточки Google: от нуля до 13 в ноябре 2026",
          "Chart of website visits from the Google profile: from zero to 13 in November 2026",
          "Графік переходів на сайт із картки Google: від нуля до 13 у листопаді 2026",
        ),
      },
      {
        src: "/cases/lantana/gsc.webp",
        width: 1400,
        height: 580,
        caption: same("Google Search Console"),
        alt: l(
          "Google Search Console: 18 кликов, 226 показов",
          "Google Search Console: 18 clicks, 226 impressions",
          "Google Search Console: 18 кліків, 226 показів",
        ),
      },
    ],
    stack: ["Google Business Profile", "Google Search Console", "Lighthouse"],
  },

  convioo: {
    steps: [
      l(
        "Поиск компаний по нише и региону: Google Places, OpenStreetMap и Yelp в одном запуске.",
        "Company search by niche and region: Google Places, OpenStreetMap and Yelp in one run.",
        "Пошук компаній за нішею й регіоном: Google Places, OpenStreetMap і Yelp в одному запуску.",
      ),
      l(
        "AI оценивает каждую компанию: слабый сайт, мало отзывов, нет рекламы. Чем больше пробелов, тем выше балл.",
        "AI scores every company: weak site, few reviews, no ads. The more gaps, the higher the score.",
        "AI оцінює кожну компанію: слабкий сайт, мало відгуків, немає реклами. Що більше прогалин, то вищий бал.",
      ),
      l(
        "Для каждого лида ищем человека, который принимает решения: на сайте, в Apollo для США и в реестре для Украины.",
        "For every lead we look for the decision maker: on the site, in Apollo for the US and in the registry for Ukraine.",
        "Для кожного ліда шукаємо людину, яка ухвалює рішення: на сайті, в Apollo для США і в реєстрі для України.",
      ),
      l(
        "База и CRM: воронка, задачи, заметки и права доступа для шести ролей в команде.",
        "Base and CRM: pipeline, tasks, notes and access rights for six team roles.",
        "База й CRM: воронка, задачі, нотатки та права доступу для шести ролей у команді.",
      ),
      l(
        "Кабинет продажника: очередь звонков, звонок в один клик, AI расшифровывает разговор и предлагает следующий шаг.",
        "A rep cabinet: call queue, one-click calls, and AI transcribes the talk and suggests the next step.",
        "Кабінет продажника: черга дзвінків, дзвінок в один клік, AI розшифровує розмову й пропонує наступний крок.",
      ),
      l(
        "Henry, встроенный AI-ассистент: помогает с поиском и пишет письма от имени менеджера.",
        "Henry, the built-in AI assistant: helps with search and writes emails for the rep.",
        "Henry, вбудований AI-асистент: допомагає з пошуком і пише листи від імені менеджера.",
      ),
    ],
    metrics: [
      { value: same("3"), label: l("источника компаний в одном поиске", "company sources in one search", "джерела компаній в одному пошуку") },
      { value: same("2"), label: l("рынка: США и Украина", "markets: the US and Ukraine", "ринки: США та Україна") },
      { value: same("6"), label: l("ролей доступа в команде", "team access roles", "ролей доступу в команді") },
      { value: l("10 сек", "10 sec", "10 сек"), label: l("и дольше: разговор расшифровывается сам", "or longer: the call is transcribed itself", "і довше: розмова розшифровується сама") },
    ],
    stack: ["Next.js", "Python / FastAPI", "PostgreSQL", "Claude", "Google Places API", "Redis / arq", "Railway", "Vercel"],
  },

  "passenger-transport": {
    steps: [
      l(
        "2020–2021: реклама в Meta для четырёх перевозчиков. Рейсы из Украины по всей Европе и обратно.",
        "2020–2021: Meta ads for four carriers running buses from Ukraine across Europe and back.",
        "2020–2021: реклама в Meta для чотирьох перевізників. Рейси з України по всій Європі й назад.",
      ),
      l(
        "Шаблонные креативы пролистывали, поэтому делали свои, отдельно под каждую группу пассажиров.",
        "Template creatives got scrolled past, so we made our own, one set per passenger group.",
        "Шаблонні креативи гортали, тому робили власні, окремо під кожну групу пасажирів.",
      ),
      l(
        "Показывали рекламу там, где человеку удобно увидеть предложение о поездке.",
        "Showed the ads where each group was comfortable seeing a trip offer.",
        "Показували рекламу там, де людині зручно побачити пропозицію поїздки.",
      ),
      l(
        "Упаковали профиль перевозчика так, чтобы бронь оставляли прямо в нём.",
        "Set up each carrier's profile so people could book right inside it.",
        "Упакували профіль перевізника так, щоб бронювання залишали прямо в ньому.",
      ),
    ],
  },

  bukovel: {
    steps: [
      l(
        "Зима 2020–2021: два клиента в Буковеле, частная база шале и горный курорт.",
        "Winter 2020–2021: two clients in Bukovel, a private chalet base and a mountain resort.",
        "Зима 2020–2021: два клієнти в Буковелі, приватна база шале й гірський курорт.",
      ),
      l(
        "Сезонные кампании в Meta под короткое окно: люди бронируют за несколько недель до поездки.",
        "Seasonal Meta campaigns for a short window: people book a few weeks before the trip.",
        "Сезонні кампанії в Meta під коротке вікно: люди бронюють за кілька тижнів до поїздки.",
      ),
      l(
        "Креативы собирали сами из фото и видео курортов, без шаблонов.",
        "Built the creatives ourselves from the resorts' photos and videos, no templates.",
        "Креативи збирали самі з фото й відео курортів, без шаблонів.",
      ),
      l(
        "Аудитории строили под тех, кто как раз планирует зимний отдых.",
        "Built audiences around people planning a winter break right then.",
        "Аудиторії будували під тих, хто якраз планує зимовий відпочинок.",
      ),
    ],
    metrics: [
      { value: same("2"), label: l("клиента в Буковеле", "clients in Bukovel", "клієнти в Буковелі") },
      { value: same("1"), label: l("канал: Meta Ads", "channel: Meta Ads", "канал: Meta Ads") },
      { value: same("2020–21"), label: l("зимний сезон", "winter season", "зимовий сезон") },
    ],
  },
};
