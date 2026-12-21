import type { Locale } from "@/i18n/config";

/**
 * Search snippet for each /services/<slug> page: the query the audience
 * types (service + who it is for + where), kept under ~60 characters
 * before the brand suffix, and a 120-160 character description. The
 * on-page H1 keeps the short service name from the dictionary.
 */
type Snippet = { title: string; description: string };

export const SERVICE_SEO: Record<string, Record<Locale, Snippet>> = {
  ads: {
    en: {
      title: "Google and Meta ads for small businesses in the US",
      description:
        "Google Ads, Facebook and Instagram campaigns for small businesses in the US and Europe, in English, Ukrainian or Russian. We count leads, not clicks.",
    },
    ru: {
      title: "Реклама в Google и Instagram для бизнеса в США",
      description:
        "Настраиваем Google Ads, Facebook и Instagram для украинского и русскоязычного бизнеса в США и Европе: на русском, украинском и английском. Считаем заявки, а не клики.",
    },
    uk: {
      title: "Реклама в Google та Instagram для бізнесу в США",
      description:
        "Налаштовуємо Google Ads, Facebook та Instagram для українського та російськомовного бізнесу в США і Європі: українською, російською та англійською. Рахуємо заявки, а не кліки.",
    },
  },
  websites: {
    en: {
      title: "Websites and SEO for small businesses in the US",
      description:
        "Fast websites in English, Ukrainian or Russian with SEO, analytics and a funnel for ads, built for small businesses in the US and Europe. Domain and hosting stay yours.",
    },
    ru: {
      title: "Создание сайтов и SEO для бизнеса в США",
      description:
        "Сайты на русском, украинском или английском с SEO, аналитикой и воронкой под рекламу для русскоязычного бизнеса в США и Европе. Домен и хостинг на вашем аккаунте.",
    },
    uk: {
      title: "Створення сайтів і SEO для бізнесу в США",
      description:
        "Сайти українською, російською чи англійською з SEO, аналітикою та воронкою під рекламу для українського бізнесу в США і Європі. Домен і хостинг на вашому акаунті.",
    },
  },
  "ai-chatbots": {
    en: {
      title: "AI chatbot for your website, Instagram and Telegram",
      description:
        "An AI assistant that answers clients 24/7 on your site, Instagram, Facebook and Telegram, in English, Ukrainian or Russian, and passes every contact to you.",
    },
    ru: {
      title: "AI-чат-бот для сайта, Instagram и Telegram",
      description:
        "AI-консультант отвечает клиентам 24/7 на сайте, в Instagram, Facebook и Telegram на русском, украинском и английском и передаёт вам каждый контакт. Для бизнеса в США и Европе.",
    },
    uk: {
      title: "AI-чат-бот для сайту, Instagram і Telegram",
      description:
        "AI-консультант відповідає клієнтам 24/7 на сайті, в Instagram, Facebook і Telegram українською, російською та англійською і передає вам кожен контакт. Для бізнесу в США та Європі.",
    },
  },
  automation: {
    en: {
      title: "Lead and CRM automation for small businesses",
      description:
        "Every lead from ads, the site and messengers lands in your CRM, gets an instant reply and a follow-up. Automation for small businesses in the US and Europe.",
    },
    ru: {
      title: "Автоматизация заявок и CRM для малого бизнеса",
      description:
        "Каждая заявка из рекламы, сайта и мессенджеров попадает в CRM, получает быстрый ответ и напоминание. Автоматизация для русскоязычного бизнеса в США и Европе.",
    },
    uk: {
      title: "Автоматизація заявок і CRM для малого бізнесу",
      description:
        "Кожна заявка з реклами, сайту та месенджерів потрапляє в CRM, отримує швидку відповідь і нагадування. Автоматизація для українського бізнесу в США та Європі.",
    },
  },
};
