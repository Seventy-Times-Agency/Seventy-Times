import type { Loc, NicheKey, LocalLang } from "./types";

type Niche = { name: Loc; angle: Loc };

// What actually brings clients in each niche. Shown on city pages under
// "niches we know", so it has to read like advice, not a keyword list.
export const NICHES: Record<NicheKey, Niche> = {
  trucking: {
    name: { ru: "Траковые компании", uk: "Тракові компанії", en: "Trucking companies" },
    angle: {
      ru: "Два потока сразу: водители и диспетчеры через рекламу вакансий, грузы и брокеры через сайт с понятным MC/DOT и быстрым ответом.",
      uk: "Два потоки одразу: водії та диспетчери через рекламу вакансій, вантажі й брокери через сайт із зрозумілим MC/DOT і швидкою відповіддю.",
      en: "Two funnels at once: drivers and dispatchers through job ads, freight and brokers through a site that shows MC/DOT and answers fast.",
    },
  },
  construction: {
    name: { ru: "Ремонт и строительство", uk: "Ремонт і будівництво", en: "Construction and remodeling" },
    angle: {
      ru: "Заявки с Google Карт и локального поиска, фото работ до и после, лицензия и страховка на виду, звонок в один клик.",
      uk: "Заявки з Google Карт і локального пошуку, фото робіт до і після, ліцензія та страховка на видноті, дзвінок в один клік.",
      en: "Leads from Google Maps and local search, before-and-after photos, license and insurance in plain sight, one-tap calls.",
    },
  },
  cleaning: {
    name: { ru: "Клининг", uk: "Клінінг", en: "Cleaning services" },
    angle: {
      ru: "Онлайн-расчёт и запись без переписки, повторные клиенты через напоминания, реклама по районам, где вы реально работаете.",
      uk: "Онлайн-розрахунок і запис без листування, повторні клієнти через нагадування, реклама по районах, де ви справді працюєте.",
      en: "Instant quotes and booking without back-and-forth, repeat clients through reminders, ads only in the areas you serve.",
    },
  },
  beauty: {
    name: { ru: "Салоны и бьюти-мастера", uk: "Салони та б'юті-майстри", en: "Salons and beauty pros" },
    angle: {
      ru: "Instagram и запись через бота 24/7, отзывы в Google, реклама на тех, кто живёт в 10-15 минутах от салона.",
      uk: "Instagram і запис через бота 24/7, відгуки в Google, реклама на тих, хто живе за 10-15 хвилин від салону.",
      en: "Instagram plus 24/7 booking through a bot, Google reviews, ads aimed at people within 10-15 minutes of the salon.",
    },
  },
  auto: {
    name: { ru: "Автосервисы и автодилеры", uk: "Автосервіси та автодилери", en: "Auto repair and dealers" },
    angle: {
      ru: "Поиск по срочным запросам вроде «ремонт АКПП рядом», каталог машин с ценой, ответы на вопросы о кредите на родном языке.",
      uk: "Пошук за терміновими запитами на кшталт «ремонт АКПП поруч», каталог авто з ціною, відповіді про кредит рідною мовою.",
      en: "Urgent local searches like \"transmission repair near me\", an inventory with prices, financing questions answered in the client's language.",
    },
  },
  medical: {
    name: { ru: "Медицинские клиники", uk: "Медичні клініки", en: "Medical practices" },
    angle: {
      ru: "Врачи, говорящие по-русски и по-украински, это главный аргумент. Его надо вынести в поиск, на сайт и в профиль Google.",
      uk: "Лікарі, які говорять українською та російською, це головний аргумент. Його треба винести в пошук, на сайт і в профіль Google.",
      en: "Doctors who speak the patient's language are the core selling point, so it belongs in search, on the site and on the Google profile.",
    },
  },
  dental: {
    name: { ru: "Стоматологии", uk: "Стоматології", en: "Dental clinics" },
    angle: {
      ru: "Запись онлайн, страховки, которые вы принимаете, и цены на базовые услуги. Люди сравнивают клиники именно по этим трём вещам.",
      uk: "Онлайн-запис, страховки, які ви приймаєте, і ціни на базові послуги. Люди порівнюють клініки саме за цими трьома речами.",
      en: "Online booking, accepted insurance and prices for basic work: the three things people compare clinics on.",
    },
  },
  legal: {
    name: { ru: "Юристы и иммиграционные адвокаты", uk: "Юристи та імміграційні адвокати", en: "Lawyers and immigration attorneys" },
    angle: {
      ru: "Статьи под конкретные вопросы (TPS, U4U, грин-карта), консультация через сайт, реклама с учётом правил для юридических услуг.",
      uk: "Статті під конкретні питання (TPS, U4U, грін-карта), консультація через сайт, реклама з урахуванням правил для юридичних послуг.",
      en: "Articles that answer specific questions (TPS, U4U, green cards), consultations booked online, ads built within the rules for legal services.",
    },
  },
  realestate: {
    name: { ru: "Риелторы и ипотечные брокеры", uk: "Рієлтори та іпотечні брокери", en: "Realtors and mortgage brokers" },
    angle: {
      ru: "Реклама недвижимости в Meta идёт в особой категории с урезанным таргетом, поэтому язык, креатив и сайт решают больше, чем настройки.",
      uk: "Реклама нерухомості в Meta йде в особливій категорії з урізаним таргетом, тож мова, креатив і сайт важать більше, ніж налаштування.",
      en: "Meta treats housing ads as a special category with limited targeting, so language, creative and the site matter more than settings.",
    },
  },
  restaurants: {
    name: { ru: "Рестораны и кафе", uk: "Ресторани та кафе", en: "Restaurants and cafes" },
    angle: {
      ru: "Профиль в Google Картах с меню и фото, доставка и банкеты отдельными страницами, бот, который бронирует столик.",
      uk: "Профіль у Google Картах із меню й фото, доставка і банкети окремими сторінками, бот, що бронює столик.",
      en: "A Google Maps profile with menu and photos, delivery and catering on their own pages, a bot that books tables.",
    },
  },
  retail: {
    name: { ru: "Магазины и продуктовые", uk: "Магазини та продуктові", en: "Stores and groceries" },
    angle: {
      ru: "Локальная реклама на район, акции через WhatsApp и Telegram, интернет-магазин с доставкой по городу.",
      uk: "Локальна реклама на район, акції через WhatsApp і Telegram, інтернет-магазин із доставкою містом.",
      en: "Neighborhood ads, promos through WhatsApp and Telegram, an online store with local delivery.",
    },
  },
  it: {
    name: { ru: "IT и стартапы", uk: "IT та стартапи", en: "IT and startups" },
    angle: {
      ru: "Лендинг под продукт, контекстная реклама на англоязычный рынок, автоматизация воронки и CRM с первого дня.",
      uk: "Лендинг під продукт, контекстна реклама на англомовний ринок, автоматизація воронки й CRM з першого дня.",
      en: "A product landing page, search ads for the English-speaking market, funnel automation and CRM from day one.",
    },
  },
  education: {
    name: { ru: "Школы, курсы, репетиторы", uk: "Школи, курси, репетитори", en: "Schools, courses and tutors" },
    angle: {
      ru: "Родители ищут занятия для детей на родном языке. Реклама на них, пробный урок через сайт и напоминания в мессенджере.",
      uk: "Батьки шукають заняття для дітей рідною мовою. Реклама на них, пробний урок через сайт і нагадування в месенджері.",
      en: "Parents look for classes in their own language: ads aimed at them, a trial lesson booked online, reminders in messengers.",
    },
  },
  insurance: {
    name: { ru: "Страховые агенты", uk: "Страхові агенти", en: "Insurance agents" },
    angle: {
      ru: "Объяснить систему страхования простыми словами на родном языке, собрать заявку на расчёт и быстро перезвонить.",
      uk: "Пояснити систему страхування простими словами рідною мовою, зібрати заявку на розрахунок і швидко передзвонити.",
      en: "Explain insurance in plain words in the client's language, collect the quote request and call back fast.",
    },
  },
  tax: {
    name: { ru: "Бухгалтеры и налоговые консультанты", uk: "Бухгалтери та податкові консультанти", en: "Accountants and tax preparers" },
    angle: {
      ru: "Сезонный спрос: к налоговому сезону нужен готовый сайт, реклама и бот, который собирает документы и записывает на встречу.",
      uk: "Сезонний попит: до податкового сезону потрібні готовий сайт, реклама і бот, що збирає документи та записує на зустріч.",
      en: "Seasonal demand: before tax season you need the site, the ads and a bot that collects documents and books meetings.",
    },
  },
  moving: {
    name: { ru: "Переезды и грузоперевозки", uk: "Переїзди та вантажоперевезення", en: "Movers" },
    angle: {
      ru: "Расчёт стоимости за минуту, отзывы с фото, реклама по маршрутам, на которых вы зарабатываете больше всего.",
      uk: "Розрахунок вартості за хвилину, відгуки з фото, реклама за маршрутами, на яких ви заробляєте найбільше.",
      en: "A quote in a minute, reviews with photos, ads on the routes that earn you the most.",
    },
  },
  homecare: {
    name: { ru: "Уход за пожилыми и home care", uk: "Догляд за літніми та home care", en: "Home care agencies" },
    angle: {
      ru: "Два направления: семьи, которые ищут сиделку на своём языке, и сотрудники. Для каждого свой лендинг и своя реклама.",
      uk: "Два напрями: родини, які шукають доглядальницю своєю мовою, і працівники. Для кожного свій лендинг і своя реклама.",
      en: "Two sides: families looking for a caregiver who speaks their language, and caregivers looking for work. Each gets its own page and ads.",
    },
  },
  logistics: {
    name: { ru: "Логистика и доставка посылок", uk: "Логістика та доставка посилок", en: "Logistics and parcel delivery" },
    angle: {
      ru: "Посылки домой и по Европе: калькулятор, трекинг и ответы в мессенджере. Люди выбирают того, кто отвечает быстрее.",
      uk: "Посилки додому та Європою: калькулятор, трекінг і відповіді в месенджері. Люди обирають того, хто відповідає швидше.",
      en: "Parcels home and across Europe: a calculator, tracking and fast messenger replies, because people pick whoever answers first.",
    },
  },
  travel: {
    name: { ru: "Туризм и перевозки пассажиров", uk: "Туризм і пасажирські перевезення", en: "Travel and passenger transport" },
    angle: {
      ru: "Онлайн-бронирование мест, расписание на сайте, реклама под сезон и праздники, бот, который отвечает ночью.",
      uk: "Онлайн-бронювання місць, розклад на сайті, реклама під сезон і свята, бот, що відповідає вночі.",
      en: "Online seat booking, a timetable on the site, ads around seasons and holidays, a bot that answers at night.",
    },
  },
};

export const LOCAL_LANG_NAMES: Record<LocalLang, Loc> = {
  pl: { ru: "польском", uk: "польською", en: "Polish" },
  de: { ru: "немецком", uk: "німецькою", en: "German" },
  cs: { ru: "чешском", uk: "чеською", en: "Czech" },
  es: { ru: "испанском", uk: "іспанською", en: "Spanish" },
  pt: { ru: "португальском", uk: "португальською", en: "Portuguese" },
  it: { ru: "итальянском", uk: "італійською", en: "Italian" },
};
