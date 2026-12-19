import { u, type CaseItem } from "./types";

// Website + lead automation for an owner-operated upholstery cleaner near
// Rochester, NY. Launched December 2026; ads start in January 2027, so
// there are no result figures yet. The sheet lists what was built
// (caseSheetCopy.ts); add the numbers once they exist.
export const pureLoom: CaseItem = {
  id: "pureloom",
  status: "progress",
  region: "usa",
  url: "https://pureloomny.com",
  study: {
    accent: "#2bb5a0",
    title: u("PureLoom Cleaning"),
    tag: u("WEBSITE · AUTOMATION · LOCAL SEO · USA · 2026"),
    summary: {
      en: "An owner-operated upholstery cleaner near Rochester, NY, with an old site that was just a business card. We built a site that shows the price up front, takes a request with photos in about a minute and sends it straight to the owner, plus an admin panel and local search pages.",
      ru: "Чистка мягкой мебели под Рочестером, где всю работу делает владелец. Старый сайт был просто визиткой. Мы сделали сайт, который сразу показывает цену, за минуту принимает заявку с фото и отправляет её владельцу, плюс админку и страницы под локальный поиск.",
      uk: "Чистка м'яких меблів під Рочестером, де всю роботу робить власник. Старий сайт був просто візиткою. Ми зробили сайт, який одразу показує ціну, за хвилину приймає заявку з фото й надсилає її власнику, плюс адмінку та сторінки під локальний пошук.",
    },
    headline: {
      en: "A website that takes requests on its own",
      ru: "Сайт, который сам принимает заявки",
      uk: "Сайт, який сам приймає заявки",
    },
    meta: {
      en: "New York · 2026 · website, automation and local SEO",
      ru: "Нью-Йорк · 2026 · сайт, автоматизация и локальное SEO",
      uk: "Нью-Йорк · 2026 · сайт, автоматизація і локальне SEO",
    },
    niche: {
      en: "Upholstery cleaning · Local services",
      ru: "Чистка мебели · Локальные услуги",
      uk: "Чистка меблів · Локальні послуги",
    },
    stack: ["Next.js", "Telegram", "Google Sheets", "Meta Pixel", "Conversions API", "GA4"],
  },
};
