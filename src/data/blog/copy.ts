import type { Locale } from "@/i18n/config";

type Loc = Record<Locale, string>;

export const BLOG_COPY = {
  blog: { ru: "Блог", uk: "Блог", en: "Blog" } satisfies Loc,
  title: {
    ru: "Блог о маркетинге для бизнеса в США и Европе",
    uk: "Блог про маркетинг для бізнесу в США та Європі",
    en: "Marketing blog for small businesses",
  } satisfies Loc,
  lead: {
    ru: "Как украинскому и русскоязычному бизнесу получать клиентов: реклама в Google и Instagram, сайты на нескольких языках, Google Карты, автоматизация и AI-боты. Пишем из практики, без воды.",
    uk: "Як українському та російськомовному бізнесу отримувати клієнтів: реклама в Google та Instagram, сайти кількома мовами, Google Карти, автоматизація та AI-боти. Пишемо з практики, без води.",
    en: "How small businesses win clients: Google and Instagram ads, multilingual websites, Google Maps, automation and AI chatbots. Written from practice.",
  } satisfies Loc,
  metaTitle: {
    ru: "Блог: реклама, сайты и AI для бизнеса в США и Европе",
    uk: "Блог: реклама, сайти та AI для бізнесу в США та Європі",
    en: "Blog: ads, websites and AI for small businesses",
  } satisfies Loc,
  read: { ru: "Читать", uk: "Читати", en: "Read" } satisfies Loc,
  published: { ru: "Опубликовано", uk: "Опубліковано", en: "Published" } satisfies Loc,
  updated: { ru: "Обновлено", uk: "Оновлено", en: "Updated" } satisfies Loc,
  minutes: { ru: "мин чтения", uk: "хв читання", en: "min read" } satisfies Loc,
  related: { ru: "Ещё статьи", uk: "Ще статті", en: "More articles" } satisfies Loc,
  servicesTitle: { ru: "Услуги по теме", uk: "Послуги за темою", en: "Related services" } satisfies Loc,
  citiesTitle: { ru: "Работаем в городах", uk: "Працюємо в містах", en: "Cities we work in" } satisfies Loc,
  ctaTitle: {
    ru: "Хотите так же у себя?",
    uk: "Хочете так само у себе?",
    en: "Want this for your business?",
  } satisfies Loc,
  ctaText: {
    ru: "Бесплатный брифинг: разберём ваш сайт и рекламу и пришлём план с составом работ и бюджетом.",
    uk: "Безкоштовний брифінг: розберемо ваш сайт і рекламу та надішлемо план зі складом робіт і бюджетом.",
    en: "A free brief: we review your site and ads and send a plan with scope and budget.",
  } satisfies Loc,
  ctaButton: { ru: "Обсудить проект", uk: "Обговорити проєкт", en: "Discuss a project" } satisfies Loc,
};

const DATE_LOCALE: Record<Locale, string> = { ru: "ru-RU", uk: "uk-UA", en: "en-US" };

export function formatDate(iso: string, locale: Locale): string {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString(DATE_LOCALE[locale], {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}
