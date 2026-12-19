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
        "Дмитрий давно занимается перетяжкой, но клиенты приходили только по рекомендациям. Ни сайта, ни карточки в Google у него не было.",
        "Dmitry has done upholstery for years, but clients only came through referrals. He had no website and no Google profile.",
        "Дмитро давно займається перетяжкою, але клієнти приходили лише за рекомендаціями. Ні сайту, ні картки в Google у нього не було.",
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
        "Под каждую услугу и каждый город своя страница, всего 18. Плюс 8 статей от имени Дмитрия на вопросы, которые люди гуглят перед перетяжкой.",
        "Every service and every city got its own page, 18 in total. Plus 8 articles in Dmitry's name on what people google before reupholstering.",
        "Під кожну послугу й кожне місто своя сторінка, усього 18. Плюс 8 статей від імені Дмитра на питання, які люди гуглять перед перетяжкою.",
      ),
      l(
        "Привели в порядок карточку в Google: связали с сайтом, расширили зону обслуживания с одного города до 15 и расписали все 12 услуг.",
        "Sorted out the Google profile: linked it to the site, widened the service area from one city to 15 and listed all 12 services.",
        "Впорядкували картку в Google: зв'язали із сайтом, розширили зону обслуговування з одного міста до 15 і розписали всі 12 послуг.",
      ),
      l(
        "Сейчас у Дмитрия работы на два месяца вперёд. Рекламу подключим, когда он захочет расти.",
        "Dmitry is now booked two months ahead. We'll add ads when he wants to grow.",
        "Зараз у Дмитра роботи на два місяці вперед. Рекламу підключимо, коли він захоче рости.",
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

  pureloom: {
    steps: [
      l(
        "Орест чистит мягкую мебель сам: диваны, матрасы, кресла и ковры, в Каледонии и пригородах Рочестера. Старый сайт был почти пустой и заявок не приносил.",
        "Orest cleans upholstery himself: couches, mattresses, chairs and rugs, in Caledonia and the Rochester suburbs. His old site was nearly empty and brought no requests.",
        "Орест чистить м'які меблі сам: дивани, матраци, крісла й килими, у Каледонії та передмістях Рочестера. Старий сайт був майже порожній і заявок не приносив.",
      ),
      l(
        "Главная сразу показывает, зачем нужна чистка. Ползунок «до и после», бак, который наполняется грязной водой, пока листаешь, и настоящие работы Ореста, без стоковых фото.",
        "The home page shows why cleaning matters right away: a before-and-after slider, a tank that fills with dirty water as you scroll, and Orest's real jobs instead of stock photos.",
        "Головна одразу показує, навіщо чистка: повзунок «до і після», бак, що наповнюється брудною водою, поки гортаєш, і справжні роботи Ореста замість стокових фото.",
      ),
      l(
        "Цена видна ещё до звонка: клиент отмечает, что чистить, и калькулятор считает сумму. За два предмета и больше скидка ставится сама.",
        "The price is visible before any call: the customer picks what needs cleaning and the calculator adds it up. Two items or more and the discount applies by itself.",
        "Ціну видно ще до дзвінка: клієнт позначає, що чистити, і калькулятор рахує суму. За два предмети й більше знижка ставиться сама.",
      ),
      l(
        "Заявка — короткий квиз: индекс, что чистить, фото, детали, контакт. Около минуты. Она сразу приходит Оресту в Telegram с фотографиями, копия уходит в Google Таблицу и на почту.",
        "The request is a short quiz: ZIP, items, photos, details, contact. About a minute. It goes straight to Orest's Telegram with the photos, with a copy to a Google Sheet and email.",
        "Заявка — короткий квіз: індекс, що чистити, фото, деталі, контакт. Близько хвилини. Вона одразу приходить Оресту в Telegram із фотографіями, копія йде в Google Таблицю та на пошту.",
      ),
      l(
        "У Ореста своя админка: там все заявки, а цены, отзывы и фото работ он меняет сам. Новая цена сразу появляется на всём сайте.",
        "Orest has his own admin panel with every request, where he edits prices, reviews and job photos himself. A new price shows up across the whole site at once.",
        "В Ореста своя адмінка: там усі заявки, а ціни, відгуки й фото робіт він змінює сам. Нова ціна одразу з'являється на всьому сайті.",
      ),
      l(
        "Под поиск сделали 67 страниц «услуга + город» по 16 городам и 15 статей. Адреса старого сайта сохранили, чтобы не потерять позиции в Google.",
        "For search we made 67 “service + town” pages across 16 towns and 15 guides, and kept the old site's URLs so the Google rankings carry over.",
        "Під пошук зробили 67 сторінок «послуга + місто» по 16 містах і 15 статей. Адреси старого сайту зберегли, щоб не втратити позиції в Google.",
      ),
      l(
        "Первые 3 недели в поиске: 1\u00a0430 показов в Google вместо нуля. Клики уже идут на главную и на страницы городов Грис и Каледония.",
        "First 3 weeks in search: 1,430 Google impressions, up from zero. Clicks are already landing on the home page and the Greece and Caledonia town pages.",
        "Перші 3 тижні в пошуку: 1\u00a0430 показів у Google замість нуля. Кліки вже йдуть на головну та на сторінки міст Гріс і Каледонія.",
      ),
      l(
        "Подключили Meta Pixel с Conversions API и GA4. С января запускаем рекламу.",
        "We connected the Meta Pixel with the Conversions API, and GA4. Ads start in January.",
        "Підключили Meta Pixel із Conversions API та GA4. З січня запускаємо рекламу.",
      ),
    ],
    metrics: [
      {
        value: l("0 → 1\u00a0430", "0 → 1,430", "0 → 1\u00a0430"),
        label: l("показов в Google за первые 3 недели", "Google impressions in the first 3 weeks", "показів у Google за перші 3 тижні"),
      },
      {
        value: l("~1 мин", "~1 min", "~1 хв"),
        label: l("на заявку с фото", "to send a request with photos", "на заявку з фото"),
      },
      {
        value: same("67"),
        label: l("страниц «услуга + город»", "“service + town” pages", "сторінок «послуга + місто»"),
      },
      {
        value: same("16"),
        label: l("городов вокруг Рочестера", "towns around Rochester", "міст навколо Рочестера"),
      },
      {
        value: same("15"),
        label: l("статей под вопросы из Google", "guides on what people google", "статей під питання з Google"),
      },
    ],
    shots: [
      {
        src: "/cases/pureloom/site-hero.webp",
        width: 1600,
        height: 1000,
        caption: same("pureloomny.com"),
        alt: l(
          "Главная страница сайта PureLoom Cleaning",
          "PureLoom Cleaning website home page",
          "Головна сторінка сайту PureLoom Cleaning",
        ),
      },
      {
        src: "/cases/pureloom/calculator.webp",
        width: 1400,
        height: 982,
        caption: l("Калькулятор цены", "Price calculator", "Калькулятор ціни"),
        alt: l(
          "Калькулятор: клиент выбирает мебель и сразу видит цену",
          "Calculator: the customer picks the furniture and sees the price",
          "Калькулятор: клієнт обирає меблі й одразу бачить ціну",
        ),
      },
      {
        src: "/cases/pureloom/mobile-quiz.webp",
        width: 1200,
        height: 1006,
        caption: l("Телефон: главная и квиз", "Phone: home page and quiz", "Телефон: головна і квіз"),
        alt: l(
          "Мобильная версия: главная страница и второй шаг квиза заявки",
          "Mobile: the home page and the second step of the quote quiz",
          "Мобільна версія: головна сторінка і другий крок квізу заявки",
        ),
      },
      {
        src: "/cases/pureloom/real-jobs.webp",
        width: 1400,
        height: 2157,
        caption: l("Настоящие работы Ореста", "Orest's real jobs", "Справжні роботи Ореста"),
        alt: l(
          "Блок работ: ползунок до и после и фото с выездов",
          "Jobs block: a before-and-after slider and photos from jobs",
          "Блок робіт: повзунок до і після та фото з виїздів",
        ),
      },
      {
        src: "/cases/pureloom/local-page.webp",
        width: 1600,
        height: 1000,
        caption: l("Страница под город", "Town page", "Сторінка під місто"),
        alt: l(
          "Страница «Чистка диванов в Питсфорде» под локальный поиск",
          "“Couch cleaning in Pittsford, NY” local search page",
          "Сторінка «Чистка диванів у Пітсфорді» під локальний пошук",
        ),
      },
      {
        src: "/cases/pureloom/gsc-chart.webp",
        width: 1752,
        height: 718,
        caption: l("Search Console: первые 3 недели", "Search Console: first 3 weeks", "Search Console: перші 3 тижні"),
        alt: l("Google Search Console: 1,43 тыс. показов с запуска", "Google Search Console: 1.43K impressions since launch", "Google Search Console: 1,43 тис. показів з запуску"),
      },
      {
        src: "/cases/pureloom/gsc-pages.webp",
        width: 1790,
        height: 1126,
        caption: l("Страницы, которые уже дают клики", "Pages already getting clicks", "Сторінки, які вже дають кліки"),
        alt: l("Search Console: клики на главную и страницы Грис и Каледония", "Search Console: clicks on the home page and the Greece and Caledonia pages", "Search Console: кліки на головну та сторінки Гріс і Каледонія"),
      },
    ],
    stack: ["Next.js", "Telegram", "Google Sheets", "Meta Pixel", "Conversions API", "GA4"],
  },

  everwood: {
    steps: [
      l(
        "Everwood продаёт в США слэбы из капа чёрного тополя длиной 14–19 футов, склад в Нэшвилле. Каждый лот уникальный. Покупают частные клиенты, дизайнеры и мебельные мастерские.",
        "Everwood sells black poplar burl slabs 14–19 ft long in the US, from a warehouse in Nashville. Every lot is one of a kind. Buyers are homeowners, designers and furniture workshops.",
        "Everwood продає в США слеби з капу чорної тополі завдовжки 14–19 футів, склад у Нешвіллі. Кожен лот унікальний. Купують приватні клієнти, дизайнери й меблеві майстерні.",
      ),
      l(
        "Магазин построили вокруг самого дерева. На главной путь от ствола до готового стола, у каждого слэба паспорт: размеры в футах и сантиметрах, фото обеих сторон, профиль ширины.",
        "We built the shop around the wood itself. The home page goes from the tree to the finished table, and every slab has a passport: size in feet and centimetres, photos of both faces, a width profile.",
        "Магазин побудували навколо самого дерева. На головній шлях від стовбура до готового столу, у кожного слеба паспорт: розміри у футах і сантиметрах, фото обох боків, профіль ширини.",
      ),
      l(
        "Обычной корзины нет. Слэб можно забронировать на 7 дней с возвратным депозитом или заказать видеопоказ со склада в течение суток. Оплата идёт по ссылке или инвойсу.",
        "There is no ordinary checkout. A slab can be held for 7 days with a refundable deposit, or shown on a video call from the warehouse within a day. Payment goes by link or invoice.",
        "Звичайного кошика немає. Слеб можна забронювати на 7 днів із поверненням депозиту або замовити відеопоказ зі складу протягом доби. Оплата йде за посиланням чи інвойсом.",
      ),
      l(
        "В чате на сайте работает ассистент: отвечает по каталогу и помогает подобрать слэб под проект.",
        "An assistant in the site chat answers questions about the catalogue and helps pick a slab for a project.",
        "У чаті на сайті працює асистент: відповідає по каталогу й допомагає підібрати слеб під проєкт.",
      ),
      l(
        "Для дизайнеров, архитекторов и мастерских сделали закрытый трейд-портал. Там свои цены, брони и показы, чертежи слэбов, заказы от Everwood и чат с менеджером.",
        "Designers, architects and workshops got a closed trade portal with their own prices, holds and showings, slab drawings, client leads from Everwood and a chat with their manager.",
        "Для дизайнерів, архітекторів і майстерень зробили закритий трейд-портал. Там свої ціни, броні й покази, креслення слебів, замовлення від Everwood і чат із менеджером.",
      ),
      l(
        "Всё ведётся из одной админки: заявки и сделки, склад и каталог, цены и акции, брони и оплаты, партнёры и аналитика. У каждого сотрудника свои права по разделам.",
        "Everything runs from one admin panel: requests and deals, stock and catalogue, prices and promotions, holds and payments, partners and analytics. Each team member gets access by section.",
        "Усе ведеться з однієї адмінки: заявки й угоди, склад і каталог, ціни й акції, броні й оплати, партнери й аналітика. Кожен співробітник має свої права за розділами.",
      ),
      l(
        "Под поиск сделали страницы для 15 городов США и гайды о капе и уходе за ним. Дальше реклама, тогда и добавим цифры.",
        "For search we made pages for 15 US cities and guides about burl and caring for it. Ads come next, and the figures with them.",
        "Під пошук зробили сторінки для 15 міст США та гайди про кап і догляд за ним. Далі реклама, тоді й додамо цифри.",
      ),
    ],
    metrics: [
      {
        value: same("3"),
        label: l("сайта на одной базе: магазин, портал, админка", "sites on one base: shop, portal, admin", "сайти на одній базі: магазин, портал, адмінка"),
      },
      {
        value: same("~50"),
        label: l("страниц в магазине", "pages in the shop", "сторінок у магазині"),
      },
      {
        value: same("15"),
        label: l("городов США со своей страницей", "US cities with their own page", "міст США зі своєю сторінкою"),
      },
      {
        value: l("7 дней", "7 days", "7 днів"),
        label: l("брони с возвратным депозитом", "hold with a refundable deposit", "броні з поверненням депозиту"),
      },
    ],
    shots: [
      {
        src: "/cases/everwood/shop-home.webp",
        width: 1600,
        height: 1000,
        caption: same("everwoodsupply.com"),
        alt: l("Главная страница магазина Everwood Supply", "Everwood Supply shop home page", "Головна сторінка магазину Everwood Supply"),
      },
      {
        src: "/cases/everwood/shop-slab.webp",
        width: 1600,
        height: 1000,
        caption: l("Страница слэба", "Slab page", "Сторінка слеба"),
        alt: l("Страница слэба: фото, размеры, профиль ширины и цена", "Slab page: photos, size, width profile and price", "Сторінка слеба: фото, розміри, профіль ширини й ціна"),
      },
      {
        src: "/cases/everwood/shop-catalog.webp",
        width: 1600,
        height: 1000,
        caption: l("Каталог", "Catalogue", "Каталог"),
        alt: l("Каталог слэбов с фильтрами по длине, ширине и цене", "Slab catalogue with length, width and price filters", "Каталог слебів із фільтрами за довжиною, шириною й ціною"),
      },
      {
        src: "/cases/everwood/portal-overview.webp",
        width: 1600,
        height: 1000,
        caption: l("Трейд-портал", "Trade portal", "Трейд-портал"),
        alt: l("Трейд-портал: обзор партнёра, новые слэбы и менеджер", "Trade portal: partner overview, new slabs and manager", "Трейд-портал: огляд партнера, нові слеби й менеджер"),
      },
      {
        src: "/cases/everwood/portal-leads.webp",
        width: 1600,
        height: 1000,
        caption: l("Заказы для партнёров", "Client leads for partners", "Замовлення для партнерів"),
        alt: l("Трейд-портал: заказы от Everwood, которые партнёр принимает или отклоняет", "Trade portal: client leads from Everwood that a partner accepts or declines", "Трейд-портал: замовлення від Everwood, які партнер приймає або відхиляє"),
      },
    ],
    stack: ["Supabase", "Vercel", "Stripe", "AI assistant", "Telegram"],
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
        "Одна из наших первых ниш. В 2020–2021 годах мы вели рекламу для четырёх перевозчиков, чьи автобусы ходили из Украины по всей Европе и обратно.",
        "One of our first niches. In 2020–2021 we ran ads for four carriers whose buses went from Ukraine all over Europe and back.",
        "Одна з наших перших ніш. У 2020–2021 роках ми вели рекламу для чотирьох перевізників, чиї автобуси ходили з України по всій Європі й назад.",
      ),
      l(
        "Бюджеты были маленькие, около $10 в день, поэтому заявка должна была стоить копейки.",
        "Budgets were small, about $10 a day, so a request had to cost pennies.",
        "Бюджети були маленькі, близько $10 на день, тому заявка мала коштувати копійки.",
      ),
      l(
        "Модные шаблонные креативы люди пролистывали. Мы делали свои, отдельно под каждую группу пассажиров, и показывали их там, где такую рекламу удобно увидеть.",
        "People scrolled past trendy template creatives. We made our own for each group of passengers and showed them where that kind of ad feels natural.",
        "Модні шаблонні креативи люди гортали. Ми робили свої, окремо під кожну групу пасажирів, і показували їх там, де таку рекламу зручно побачити.",
      ),
      l(
        "Профиль каждого перевозчика оформили так, чтобы место можно было забронировать прямо в нём.",
        "We set up each carrier's profile so a seat could be booked right inside it.",
        "Профіль кожного перевізника оформили так, щоб місце можна було забронювати прямо в ньому.",
      ),
      l(
        "У всех четырёх цифры получились похожие. Рекламных кабинетов тех лет уже нет, поэтому цифры приводим по памяти команды.",
        "All four had similar numbers. The ad accounts from those years are gone, so the figures are from the team's memory.",
        "У всіх чотирьох цифри вийшли схожі. Рекламних кабінетів тих років уже немає, тому цифри наводимо з пам'яті команди.",
      ),
    ],
    metrics: [
      { value: same("~$1"), label: l("за заявку на бронь", "per booking request", "за заявку на бронювання") },
      { value: same("~10"), label: l("заявок в день у каждого перевозчика", "requests a day per carrier", "заявок на день у кожного перевізника") },
      { value: l("2–3 из 10", "2–3 in 10", "2–3 з 10"), label: l("заявок становились бронью", "requests became a booking", "заявок ставали бронюванням") },
      { value: same("~$200"), label: l("средняя бронь", "average booking", "середнє бронювання") },
      { value: same("$300–400"), label: l("выручки в день на ~$10 рекламы", "revenue a day on ~$10 of ads", "виручки на день на ~$10 реклами") },
    ],
    stack: ["Meta Ads", "Facebook", "Instagram"],
  },

  bukovel: {
    steps: [
      l(
        "Зима 2020–2021, Буковель. Два клиента: частная база шале и горный курорт.",
        "Winter 2020–2021, Bukovel. Two clients: a private chalet base and a mountain resort.",
        "Зима 2020–2021, Буковель. Два клієнти: приватна база шале й гірський курорт.",
      ),
      l(
        "Окно короткое: люди бронируют за несколько недель до поездки, и к весне спрос заканчивается. Кампании в Meta строили под этот ритм.",
        "The window is short: people book a few weeks before the trip and demand is gone by spring. We built the Meta campaigns around that rhythm.",
        "Вікно коротке: люди бронюють за кілька тижнів до поїздки, а до весни попит закінчується. Кампанії в Meta будували під цей ритм.",
      ),
      l(
        "Креативы собирали сами из их фото и видео, без стоковых картинок.",
        "We built the creatives ourselves from their photos and videos, no stock images.",
        "Креативи збирали самі з їхніх фото й відео, без стокових картинок.",
      ),
      l(
        "Показывали рекламу тем, кто как раз выбирал, где провести зиму.",
        "Showed the ads to people deciding where to spend the winter.",
        "Показували рекламу тим, хто якраз обирав, де провести зиму.",
      ),
      l(
        "Цифры кампаний того сезона не сохранились, поэтому здесь только то, как мы работали.",
        "The campaign numbers from that season didn't survive, so this is about how we worked.",
        "Цифри кампаній того сезону не збереглися, тому тут лише те, як ми працювали.",
      ),
    ],
    metrics: [
      { value: same("2"), label: l("клиента в Буковеле", "clients in Bukovel", "клієнти в Буковелі") },
      { value: same("2020–21"), label: l("весь зимний сезон", "the whole winter season", "увесь зимовий сезон") },
      { value: same("Meta Ads"), label: l("единственный канал", "the only channel", "єдиний канал") },
    ],
    stack: ["Meta Ads", "Facebook", "Instagram"],
  },
};
