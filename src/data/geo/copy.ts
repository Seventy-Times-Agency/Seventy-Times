// Copy for the /locations pages. Kept next to the geo data (not in the
// site dictionaries) because only these pages use it and most strings
// take a city or region name.

import type { Locale } from "@/i18n/config";
import type { ServiceKey } from "@/data/services";
import type { Loc, LocalLang } from "./types";
import { LOCAL_LANG_NAMES } from "./niches";

type Fn = (x: string) => string;
type LocFn = Record<Locale, Fn>;

export const GEO_COPY = {
  hubTitle: {
    ru: "Маркетинг для украинского и русскоязычного бизнеса в США и Европе",
    uk: "Маркетинг для українського та російськомовного бізнесу в США та Європі",
    en: "Marketing for businesses in US and European cities",
  } satisfies Loc,
  hubLead: {
    ru: "Сайты, реклама в Google и Instagram, автоматизация и AI-боты для бизнеса, который работает с украинской и русскоязычной общиной, и для всех, кто хочет выйти на местный рынок. Выберите свой штат, страну или город.",
    uk: "Сайти, реклама в Google та Instagram, автоматизація й AI-боти для бізнесу, що працює з українською та російськомовною громадою, і для всіх, хто хоче вийти на місцевий ринок. Оберіть свій штат, країну чи місто.",
    en: "Websites, Google and Instagram ads, automation and AI chatbots for local businesses, including those serving Ukrainian and Russian-speaking communities. Pick your state, country or city.",
  } satisfies Loc,
  hubMetaTitle: {
    ru: "Маркетинг для бизнеса в городах США и Европы",
    uk: "Маркетинг для бізнесу в містах США та Європи",
    en: "Marketing for businesses across the US and Europe",
  } satisfies Loc,
  hubMetaDesc: {
    ru: "Сайты, реклама и AI-боты для украинского и русскоязычного бизнеса в Нью-Йорке, Чикаго, Сакраменто, Майами, Варшаве, Берлине и других городах.",
    uk: "Сайти, реклама та AI-боти для українського й російськомовного бізнесу в Нью-Йорку, Чикаго, Сакраменто, Маямі, Варшаві, Берліні та інших містах.",
    en: "Websites, ads and AI chatbots for small businesses in New York, Chicago, Sacramento, Miami, Warsaw, Berlin and more, in English, Ukrainian and Russian.",
  } satisfies Loc,
  locations: { ru: "Города", uk: "Міста", en: "Locations" } satisfies Loc,
  usa: { ru: "США", uk: "США", en: "United States" } satisfies Loc,
  europe: { ru: "Европа", uk: "Європа", en: "Europe" } satisfies Loc,
  citiesCount: {
    ru: (n: string) => `${n} ${plural(Number(n), "город", "города", "городов")}`,
    uk: (n: string) => `${n} ${pluralUk(Number(n), "місто", "міста", "міст")}`,
    en: (n: string) => `${n} ${Number(n) === 1 ? "city" : "cities"}`,
  } satisfies LocFn,

  regionTitle: {
    ru: (r: string) => `Сайты, реклама и AI-боты для бизнеса ${r}`,
    uk: (r: string) => `Сайти, реклама та AI-боти для бізнесу ${r}`,
    en: (r: string) => `Websites, ads and AI chatbots for businesses ${r}`,
  } satisfies LocFn,
  regionMetaTitle: {
    ru: (r: string) => `Маркетинг для бизнеса ${r}: сайты, реклама, AI-боты`,
    uk: (r: string) => `Маркетинг для бізнесу ${r}: сайти, реклама, AI-боти`,
    en: (r: string) => `Marketing agency for businesses ${r}`,
  } satisfies LocFn,
  regionCities: {
    ru: (r: string) => `Города ${r}`,
    uk: (r: string) => `Міста ${r}`,
    en: (r: string) => `Cities ${r}`,
  } satisfies LocFn,

  cityKicker: {
    ru: "Маркетинг на русском, украинском и английском",
    uk: "Маркетинг українською, російською та англійською",
    en: "Marketing in English, Ukrainian and Russian",
  } satisfies Loc,
  cityTitle: {
    ru: (c: string) => `Сайты, реклама и AI-боты для бизнеса ${c}`,
    uk: (c: string) => `Сайти, реклама та AI-боти для бізнесу ${c}`,
    en: (c: string) => `Websites, ads and AI chatbots for businesses ${c}`,
  } satisfies LocFn,
  cityMetaTitle: {
    ru: (c: string) => `Реклама и создание сайтов ${c} на русском и украинском`,
    uk: (c: string) => `Реклама та створення сайтів ${c} українською й російською`,
    en: (c: string) => `Website design and ads ${c} | Marketing agency`,
  } satisfies LocFn,
  cityMetaDesc: {
    ru: (c: string) => `Сайты, Google Ads, реклама в Instagram, автоматизация и AI-боты для украинского и русскоязычного бизнеса ${c}. Бесплатный разбор и план с бюджетом.`,
    uk: (c: string) => `Сайти, Google Ads, реклама в Instagram, автоматизація та AI-боти для українського й російськомовного бізнесу ${c}. Безкоштовний розбір і план із бюджетом.`,
    en: (c: string) => `Websites, Google Ads, Instagram ads, automation and AI chatbots for small businesses ${c}. A free brief and a plan with a budget.`,
  } satisfies LocFn,
  cityLead: {
    ru: (c: string) => `Помогаем бизнесу ${c} получать клиентов: сайт на нужных языках, реклама в Google и Instagram на тех, кто живёт рядом, автоматизация заявок и AI-бот, который отвечает 24/7.`,
    uk: (c: string) => `Допомагаємо бізнесу ${c} отримувати клієнтів: сайт потрібними мовами, реклама в Google та Instagram на тих, хто живе поруч, автоматизація заявок і AI-бот, що відповідає 24/7.`,
    en: (c: string) => `We help businesses ${c} win clients: a site in the languages your customers speak, Google and Instagram ads aimed at people nearby, lead automation and an AI chatbot that answers 24/7.`,
  } satisfies LocFn,

  communityTitle: {
    ru: "Община и рынок",
    uk: "Громада і ринок",
    en: "The community and the market",
  } satisfies Loc,
  areasLabel: { ru: "Районы и пригороды", uk: "Райони та передмістя", en: "Neighborhoods and suburbs" } satisfies Loc,
  servicesTitle: {
    ru: (c: string) => `Что сделаем для вашего бизнеса ${c}`,
    uk: (c: string) => `Що зробимо для вашого бізнесу ${c}`,
    en: (c: string) => `What we build for your business ${c}`,
  } satisfies LocFn,
  nichesTitle: {
    ru: "Ниши, с которыми здесь работают чаще всего",
    uk: "Ніші, з якими тут працюють найчастіше",
    en: "The niches we see most here",
  } satisfies Loc,
  channelsTitle: {
    ru: "Как вас будут находить клиенты",
    uk: "Як вас знаходитимуть клієнти",
    en: "How clients will find you",
  } satisfies Loc,
  faqTitle: { ru: "Частые вопросы", uk: "Часті питання", en: "FAQ" } satisfies Loc,
  nearbyTitle: { ru: "Другие города", uk: "Інші міста", en: "Other cities" } satisfies Loc,
  articlesTitle: { ru: "Полезно почитать", uk: "Варто прочитати", en: "Worth reading" } satisfies Loc,
  ctaTitle: {
    ru: (c: string) => `Расскажите о своём бизнесе ${c}`,
    uk: (c: string) => `Розкажіть про свій бізнес ${c}`,
    en: (c: string) => `Tell us about your business ${c}`,
  } satisfies LocFn,
  ctaText: {
    ru: "Бесплатный брифинг: посмотрим ваш сайт, рекламу и конкурентов рядом с вами и пришлём план с составом работ и бюджетом.",
    uk: "Безкоштовний брифінг: подивимося ваш сайт, рекламу та конкурентів поруч із вами й надішлемо план зі складом робіт і бюджетом.",
    en: "A free brief: we look at your site, your ads and the competitors near you, then send a plan with scope and budget.",
  } satisfies Loc,
  ctaButton: { ru: "Обсудить проект", uk: "Обговорити проєкт", en: "Discuss a project" } satisfies Loc,
  more: { ru: "Подробнее", uk: "Детальніше", en: "Learn more" } satisfies Loc,
};

export const SERVICE_PITCH: Record<ServiceKey, { title: Loc; text: LocFn }> = {
  targeting: {
    title: { ru: "Реклама в Google и Meta", uk: "Реклама в Google і Meta", en: "Google and Meta ads" },
    text: {
      ru: (c) => `Google Ads и реклама в Instagram и Facebook на тех, кто живёт ${c} и говорит на вашем языке. Вы платите за клиентов рядом, а не за показы по всей стране.`,
      uk: (c) => `Google Ads і реклама в Instagram та Facebook на тих, хто живе ${c} і говорить вашою мовою. Ви платите за клієнтів поруч, а не за покази по всій країні.`,
      en: (c) => `Google Ads plus Instagram and Facebook ads aimed at people ${c}, in the language they speak. You pay for clients nearby, not for impressions across the country.`,
    },
  },
  sites: {
    title: { ru: "Сайт на нужных языках", uk: "Сайт потрібними мовами", en: "A multilingual website" },
    text: {
      ru: () => "Быстрый сайт, где у каждого языка своя страница и свой адрес. Так Google показывает русскую версию тем, кто ищет по-русски, и английскую всем остальным.",
      uk: () => "Швидкий сайт, де в кожної мови своя сторінка і своя адреса. Так Google показує українську версію тим, хто шукає українською, і англійську всім іншим.",
      en: () => "A fast site with a separate page and address for each language, so Google shows the right version to people searching in that language.",
    },
  },
  automation: {
    title: { ru: "Автоматизация заявок", uk: "Автоматизація заявок", en: "Lead automation" },
    text: {
      ru: () => "CRM, мгновенные ответы и напоминания: ни одна заявка не теряется, даже когда вы на объекте, в рейсе или с клиентом.",
      uk: () => "CRM, миттєві відповіді й нагадування: жодна заявка не губиться, навіть коли ви на об'єкті, у рейсі чи з клієнтом.",
      en: () => "CRM, instant replies and reminders, so no lead slips while you are on a job, on the road or with a client.",
    },
  },
  aibot: {
    title: { ru: "AI-бот 24/7", uk: "AI-бот 24/7", en: "A 24/7 AI chatbot" },
    text: {
      ru: () => "AI-ассистент на сайте, в WhatsApp, Instagram и Telegram отвечает клиенту на его языке днём и ночью, считает стоимость и записывает на услугу.",
      uk: () => "AI-асистент на сайті, у WhatsApp, Instagram і Telegram відповідає клієнту його мовою вдень і вночі, рахує вартість і записує на послугу.",
      en: () => "An AI assistant on your site, WhatsApp, Instagram and Telegram answers in the client's language day and night, quotes prices and books appointments.",
    },
  },
};

/** "русском, украинском и английском" (+ local languages). */
export function languagesPhrase(locale: Locale, langs: LocalLang[] = []): string {
  const base: Record<Locale, string[]> = {
    ru: ["русском", "украинском", "английском"],
    uk: ["українською", "російською", "англійською"],
    en: ["English", "Ukrainian", "Russian"],
  };
  const all = [...base[locale], ...langs.map((l) => LOCAL_LANG_NAMES[l][locale])];
  const and = locale === "en" ? " and " : locale === "uk" ? " та " : " и ";
  return all.length > 1
    ? `${all.slice(0, -1).join(", ")}${and}${all[all.length - 1]}`
    : all[0];
}

export function channels(locale: Locale, cityIn: string, langs: LocalLang[] = []) {
  const l = languagesPhrase(locale, langs);
  const list: Record<Locale, { t: string; d: string }[]> = {
    ru: [
      { t: "Поиск Google", d: `Отдельные страницы на ${l}, чтобы вас находили, когда ищут вашу услугу ${cityIn} на любом из этих языков.` },
      { t: "Google Карты", d: "Заполненный профиль компании, фото, услуги и отзывы на нескольких языках: это то, что видят первым, когда ищут «рядом со мной»." },
      { t: "Instagram и Facebook", d: "Реклама по языку и радиусу от вашей точки: её видят те, кто говорит по-русски или по-украински и живёт рядом." },
      { t: "Мессенджеры", d: "WhatsApp, Telegram и Instagram Direct подключены к одному окну, а AI-бот отвечает, пока вы заняты." },
    ],
    uk: [
      { t: "Пошук Google", d: `Окремі сторінки ${l}, щоб вас знаходили, коли шукають вашу послугу ${cityIn} будь-якою з цих мов.` },
      { t: "Google Карти", d: "Заповнений профіль компанії, фото, послуги й відгуки кількома мовами: це те, що бачать першим, коли шукають «поруч зі мною»." },
      { t: "Instagram і Facebook", d: "Реклама за мовою та радіусом від вашої точки: її бачать ті, хто говорить українською чи російською та живе поруч." },
      { t: "Месенджери", d: "WhatsApp, Telegram та Instagram Direct підключені до одного вікна, а AI-бот відповідає, поки ви зайняті." },
    ],
    en: [
      { t: "Google Search", d: `Separate pages in ${l}, so you show up when people look for your service ${cityIn} in any of them.` },
      { t: "Google Maps", d: "A complete business profile with photos, services and reviews: it is the first thing people see when they search \"near me\"." },
      { t: "Instagram and Facebook", d: "Ads targeted by language and by radius around your location, seen by people who live nearby." },
      { t: "Messengers", d: "WhatsApp, Telegram and Instagram DMs in one inbox, with an AI chatbot answering while you are busy." },
    ],
  };
  return list[locale];
}

export function cityFaq(locale: Locale, cityIn: string, langs: LocalLang[] = []) {
  const l = languagesPhrase(locale, langs);
  const faq: Record<Locale, { q: string; a: string }[]> = {
    ru: [
      {
        q: `Вы работаете с бизнесом ${cityIn} удалённо?`,
        a: "Да. Созвоны, доступы и согласования идут онлайн, за вами закрепляется менеджер, который отвечает в мессенджере. Мы уже ведём клиентов в США и Европе.",
      },
      {
        q: "На каких языках будут сайт и реклама?",
        a: `На тех, на которых говорят ваши клиенты. Обычно это ${l}. У каждой версии свой адрес, поэтому Google находит её по запросам на этом языке.`,
      },
      {
        q: "Сколько это стоит?",
        a: "Цена собирается под задачу. После бесплатного брифинга присылаем план с составом работ и бюджетом. Рекламный бюджет вы платите напрямую Google и Meta, кабинеты остаются на вашем имени.",
      },
      {
        q: "Когда придут первые клиенты?",
        a: "В наших проектах первые заявки с рекламы обычно приходили через 3-7 дней после запуска. Поиск и Google Карты разгоняются медленнее, на это уходит несколько месяцев, но потом заявки идут без оплаты за клик.",
      },
    ],
    uk: [
      {
        q: `Ви працюєте з бізнесом ${cityIn} віддалено?`,
        a: "Так. Дзвінки, доступи й погодження йдуть онлайн, за вами закріплюється менеджер, який відповідає в месенджері. Ми вже ведемо клієнтів у США та Європі.",
      },
      {
        q: "Якими мовами будуть сайт і реклама?",
        a: `Тими, якими говорять ваші клієнти. Зазвичай це ${l}. У кожної версії своя адреса, тож Google знаходить її за запитами цією мовою.`,
      },
      {
        q: "Скільки це коштує?",
        a: "Ціна складається під задачу. Після безкоштовного брифінгу надсилаємо план зі складом робіт і бюджетом. Рекламний бюджет ви платите напряму Google і Meta, кабінети лишаються на вашому імені.",
      },
      {
        q: "Коли прийдуть перші клієнти?",
        a: "У наших проєктах перші заявки з реклами зазвичай приходили через 3-7 днів після запуску. Пошук і Google Карти розганяються повільніше, на це йде кілька місяців, але потім заявки йдуть без оплати за клік.",
      },
    ],
    en: [
      {
        q: `Do you work with businesses ${cityIn} remotely?`,
        a: "Yes. Calls, access and approvals happen online, and you get a dedicated manager who answers in your messenger. We already work with clients in the US and Europe.",
      },
      {
        q: "Which languages will the site and ads use?",
        a: `The ones your customers speak, usually ${l}. Each version has its own address, so Google finds it for searches in that language.`,
      },
      {
        q: "How much does it cost?",
        a: "Pricing depends on the job. After a free brief we send a plan with scope and budget. You pay ad spend directly to Google and Meta, and the ad accounts stay in your name.",
      },
      {
        q: "When will the first clients come in?",
        a: "In our projects, the first leads from ads usually arrived 3-7 days after launch. Search and Google Maps take a few months to build up, but then leads come without paying per click.",
      },
    ],
  };
  return faq[locale];
}

function plural(n: number, one: string, few: string, many: string): string {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return one;
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return few;
  return many;
}
const pluralUk = plural;

/** Trim to ~160 chars on a word boundary for meta descriptions. */
export function clip(text: string, max = 160): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  const space = cut.lastIndexOf(" ");
  return `${(space > 0 ? cut.slice(0, space) : cut).replace(/[.,;:\s]+$/, "")}…`;
}
