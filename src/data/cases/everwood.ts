import { u, type CaseItem } from "./types";

// Shop, trade portal and admin for a seller of mappa burl slabs in the USA
// (warehouse in Nashville). One Supabase base behind all three sites. Built
// in November–December 2026; no sales figures yet, so the sheet lists what
// was built (caseSheetCopy.ts). Add the numbers once they exist.
export const everwood: CaseItem = {
  id: "everwood",
  status: "progress",
  region: "usa",
  url: "https://everwoodsupply.com",
  study: {
    accent: "#c08a52",
    title: u("Everwood Supply"),
    tag: u("SHOP · TRADE PORTAL · ADMIN · USA · 2026"),
    summary: {
      en: "One-of-a-kind mappa burl slabs sold in the USA. We built the shop with a passport for every slab and a refundable hold, a closed trade portal for designers and workshops, and one admin panel that runs sales, stock and partners.",
      ru: "Уникальные слэбы из капа тополя, которые продаются в США. Мы сделали магазин с паспортом каждого слэба и бронью с возвратным депозитом, закрытый портал для дизайнеров и мастерских и одну админку на продажи, склад и партнёров.",
      uk: "Унікальні слеби з капу тополі, що продаються в США. Ми зробили магазин із паспортом кожного слеба і бронюванням з поверненням депозиту, закритий портал для дизайнерів і майстерень та одну адмінку на продажі, склад і партнерів.",
    },
    headline: {
      en: "A sales system for one-of-a-kind slabs",
      ru: "Система продаж для уникальных слэбов",
      uk: "Система продажів для унікальних слебів",
    },
    meta: {
      en: "Nashville · 2026 · shop, trade portal and admin",
      ru: "Нэшвилл · 2026 · магазин, трейд-портал и админка",
      uk: "Нешвілл · 2026 · магазин, трейд-портал і адмінка",
    },
    niche: {
      en: "Live-edge slabs · E-commerce · B2B",
      ru: "Слэбы · E-commerce · B2B",
      uk: "Слеби · E-commerce · B2B",
    },
    stack: ["Supabase", "Vercel", "Stripe", "AI assistant", "Telegram"],
  },
};
