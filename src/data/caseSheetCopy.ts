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
        "Запустили рекламу в Meta, лид в среднем обходился в $3,2. Американцы покупают на сайте, а украино- и русскоязычные клиенты пишут в директ, поэтому кампании разделили.",
        "Launched Meta ads at about $3.20 per lead. Americans buy on the site, while Ukrainian- and Russian-speaking buyers message the shop, so the campaigns are split.",
        "Запустили рекламу в Meta, лід у середньому коштував $3,2. Американці купують на сайті, а україно- й російськомовні клієнти пишуть у директ, тому кампанії розділили.",
      ),
      l(
        "Открыли магазин на Etsy как ещё один канал, заказы там пошли уже в первый месяц.",
        "Opened an Etsy shop as one more channel, and orders came in from its first month.",
        "Відкрили магазин на Etsy як ще один канал, замовлення там пішли вже в перший місяць.",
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
        label: l("заказов с лета 2026", "orders since summer 2026", "замовлень з літа 2026"),
      },
      {
        value: l("~$30.9K", "~$30.9K", "~$30.9K"),
        label: l("выручки со всех каналов", "revenue across all channels", "виручки з усіх каналів"),
      },
      {
        value: l("×5,2", "5.2×", "×5,2"),
        label: l("ROAS: выручка к рекламному бюджету", "ROAS: revenue to ad spend", "ROAS: виручка до рекламного бюджету"),
      },
      {
        value: l("~$3,2", "~$3.20", "~$3,2"),
        label: l("за лид из рекламы в Meta", "per lead from Meta ads", "за лід із реклами в Meta"),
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
        "Дима давно занимается перетяжкой, но клиенты приходили только по рекомендациям. Ни сайта, ни карточки в Google у него не было.",
        "Dima has done upholstery for years, but clients only came through referrals. He had no website and no Google profile.",
        "Діма давно займається перетяжкою, але клієнти приходили лише за рекомендаціями. Ні сайту, ні картки в Google у нього не було.",
      ),
      l(
        "На консультации мы отговорили его от рекламы. Средний заказ у него $4–5K, а сам он берёт 2–3 заказа в месяц. Ему нужны не сотни заявок, а стабильный поток из поиска.",
        "On the consultation we talked him out of ads. His average job is $4–5K and he takes 2–3 a month himself. He needs a steady flow from search, not hundreds of leads.",
        "На консультації ми відмовили його від реклами. Середнє замовлення в нього $4–5K, а сам він бере 2–3 замовлення на місяць. Йому потрібні не сотні заявок, а стабільний потік із пошуку.",
      ),
      l(
        "Сделали быстрый сайт: 99 из 100 в Lighthouse.",
        "Built a fast site: 99 out of 100 in Lighthouse.",
        "Зробили швидкий сайт: 99 зі 100 у Lighthouse.",
      ),
      l(
        "Под каждую услугу и каждый город своя страница, всего 18. Плюс 8 статей от имени Димы на вопросы, которые люди гуглят перед перетяжкой.",
        "Every service and every city got its own page, 18 in total. Plus 8 articles in Dima's name on what people google before reupholstering.",
        "Під кожну послугу й кожне місто своя сторінка, усього 18. Плюс 8 статей від імені Діми на питання, які люди гуглять перед перетяжкою.",
      ),
      l(
        "Привели в порядок карточку в Google: связали с сайтом, расширили зону обслуживания с одного города до 15 и расписали все 12 услуг.",
        "Sorted out the Google profile: linked it to the site, widened the service area from one city to 15 and listed all 12 services.",
        "Впорядкували картку в Google: зв'язали із сайтом, розширили зону обслуговування з одного міста до 15 і розписали всі 12 послуг.",
      ),
      l(
        "Сейчас у Димы работы на два месяца вперёд. Рекламу подключим, когда он захочет расти.",
        "Dima is now booked two months ahead. We'll add ads when he wants to grow.",
        "Зараз у Діми роботи на два місяці вперед. Рекламу підключимо, коли він захоче рости.",
      ),
    ],
    metrics: [
      {
        value: l("Топ-1", "Top 1", "Топ-1"),
        label: l("в Google Картах по «upholstery Lantana FL»", "in Google Maps for “upholstery Lantana FL”", "у Google Картах за «upholstery Lantana FL»"),
      },
      {
        value: l("Топ-2", "Top 2", "Топ-2"),
        label: l("в органическом поиске по тому же запросу", "in organic search for the same query", "в органічному пошуку за тим самим запитом"),
      },
      {
        value: l("+1\u00a0500%", "+1,500%", "+1\u00a0500%"),
        label: l("взаимодействий с карточкой в Google за год", "Google profile interactions, year over year", "взаємодій з карткою в Google за рік"),
      },
      {
        value: same("99/100"),
        label: l("скорость сайта в Lighthouse", "site speed in Lighthouse", "швидкість сайту в Lighthouse"),
      },
      {
        value: l("2 мес.", "2 mo", "2 міс."),
        label: l("загрузки вперёд без рекламы", "booked ahead, no ads", "завантаження наперед без реклами"),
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
