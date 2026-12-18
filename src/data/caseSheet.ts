import type { Locale } from "@/i18n/config";
import {
  REGION_LABELS,
  type CaseItem,
  type CaseStatus,
  type Region,
} from "@/data/cases";
import type { CaseCardCopy } from "@/data/caseCards";
import { CASE_SHEETS } from "@/data/caseSheetCopy";

type Loc = Record<Locale, string>;

/**
 * Everything one case card and its opened sheet show, resolved to one
 * locale. Built from a real case (card copy + its study) or from the
 * made-up demo case below.
 */
export type CaseSheet = {
  id: string;
  kind: string;
  title: string;
  problem: string;
  solution: string;
  /** What changed for the client — the pain gone. */
  outcome: string;
  result?: { value: string; label: string };
  /** Client video testimonial. No `src` = a reserved slot (demo only). */
  video?: { src?: string; poster?: string; author: string; quote?: string };
  status: CaseStatus;
  region: Region;
  regionLabel: string;
  /** Figures for the sheet's result grid (at most five). */
  metrics: { value: string; label: string }[];
  /** "What we did", in order (at most seven). */
  steps: string[];
  stack: string[];
  /** Gallery next to the review: site, ad account, cabinet. No `src` =
   *  a reserved slot (demo only). */
  shots: { src?: string; width: number; height: number; caption: string; alt: string }[];
  /** The client's live site, when it can be shown. */
  url?: string;
  /** Full case page; absent for the demo case. */
  href?: string;
  demo?: boolean;
};

const MAX_METRICS = 5;
const MAX_STEPS = 7;

export function sheetFromCase(
  item: CaseItem,
  copy: CaseCardCopy,
  locale: Locale,
  href: string,
): CaseSheet {
  const s = item.study;
  const extra = CASE_SHEETS[item.id] ?? {};
  // Headline stats are short figures; showcase details can be compound
  // ("65 · $12,190"), so they are the fallback.
  const metrics =
    extra.metrics?.map((m) => ({ value: m.value[locale], label: m.label[locale] })) ??
    s.stats?.map((st) => ({ value: st.value, label: st.label[locale] })) ??
    s.showcase?.details.map((f) => ({ value: f.value[locale], label: f.label[locale] })) ??
    [];
  const steps =
    extra.steps?.map((x) => x[locale]) ??
    s.deliverables?.items.map((x) => x[locale]) ??
    s.features?.map((f) => f.text[locale]) ??
    s.showcase?.story.paragraphs.map((p) => p[locale]) ??
    s.sections?.[0]?.items.map((x) => x[locale]) ??
    [];

  return {
    id: item.id,
    kind: copy.kind[locale],
    title: copy.title[locale],
    problem: copy.problem[locale],
    solution: copy.solution[locale],
    outcome: copy.outcome[locale],
    video: copy.video && {
      src: copy.video.src,
      poster: copy.video.poster,
      author: copy.video.author[locale],
      quote: copy.video.quote?.[locale],
    },
    result: copy.result && {
      value: copy.result.value[locale],
      label: copy.result.label[locale],
    },
    status: item.status,
    region: item.region,
    regionLabel: REGION_LABELS[item.region][locale],
    metrics: metrics.slice(0, MAX_METRICS),
    steps: steps.slice(0, MAX_STEPS),
    url: item.url,
    stack: extra.stack ?? s.stack ?? [],
    shots: (extra.shots ?? []).map((sh) => ({
      src: sh.src,
      width: sh.width,
      height: sh.height,
      caption: sh.caption[locale],
      alt: sh.alt[locale],
    })),
    href,
  };
}

/** True on previews and locally; false on the production site (next.config.mjs). */
export const SHOW_DEMO_CASE = process.env.NEXT_PUBLIC_SHOW_DEMO_CASE === "1";

const l = (ru: string, en: string, uk: string): Loc => ({ ru, en, uk });

/**
 * A made-up case for reviewing the card and sheet design. Not a client,
 * not real figures — it never renders on the production site.
 */
const DEMO = {
  kind: l("Реклама · AI-бот", "Ads · AI bot", "Реклама · AI-бот"),
  title: l("Стоматологическая клиника", "Dental clinic", "Стоматологічна клініка"),
  problem: l(
    "Клиника теряла до 40% обращений: после 18:00 и в выходные звонки никто не брал.",
    "The clinic lost up to 40% of enquiries: nobody answered after 6 pm or at weekends.",
    "Клініка втрачала до 40% звернень: після 18:00 і на вихідних дзвінки ніхто не брав.",
  ),
  solution: l(
    "Реклама в Meta на запись и AI-бот, который отвечает за секунды 24/7 и сам ставит визит в календарь.",
    "Meta ads for bookings and an AI bot that replies in seconds 24/7 and puts the visit in the calendar itself.",
    "Реклама в Meta на запис і AI-бот, який відповідає за секунди 24/7 і сам ставить візит у календар.",
  ),
  outcome: l(
    "Ни одной потерянной заявки: бот отвечает ночью и в выходные, запись идёт круглосуточно.",
    "Not one enquiry lost: the bot answers at night and at weekends, bookings run around the clock.",
    "Жодної втраченої заявки: бот відповідає вночі й на вихідних, запис іде цілодобово.",
  ),
  videoQuote: l(
    "Раньше мы каждое утро разбирали пропущенные звонки. Теперь пациенты уже записаны, когда мы приходим.",
    "We used to start every morning with missed calls. Now patients are already booked when we come in.",
    "Раніше ми щоранку розбирали пропущені дзвінки. Тепер пацієнти вже записані, коли ми приходимо.",
  ),
  videoAuthor: l("Анна, управляющая клиникой", "Anna, clinic manager", "Анна, керівниця клініки"),
  result: {
    value: l("×2.4", "×2.4", "×2.4"),
    label: l("записей за 60 дней", "bookings in 60 days", "записів за 60 днів"),
  },
  metrics: [
    { value: l("×2.4", "×2.4", "×2.4"), label: l("записей за 60 дней", "bookings in 60 days", "записів за 60 днів") },
    { value: l("$18", "$18", "$18"), label: l("за запись", "per booking", "за запис") },
    { value: l("12 сек", "12 sec", "12 сек"), label: l("средний ответ бота", "average bot reply", "середня відповідь бота") },
    { value: l("0", "0", "0"), label: l("потерянных заявок ночью", "enquiries lost at night", "втрачених заявок уночі") },
  ],
  steps: [
    l(
      "Разобрали, где теряются пациенты: звонки, сообщения в Instagram и форма на сайте.",
      "Mapped where patients got lost: calls, Instagram messages and the website form.",
      "Розібрали, де губляться пацієнти: дзвінки, повідомлення в Instagram і форма на сайті.",
    ),
    l(
      "Запустили рекламу в Meta на три услуги с отдельной посадочной под каждую.",
      "Launched Meta ads for three services, each with its own landing page.",
      "Запустили рекламу в Meta на три послуги з окремою посадковою під кожну.",
    ),
    l(
      "Подключили AI-бота к Instagram, WhatsApp и сайту: отвечает, квалифицирует и записывает.",
      "Connected an AI bot to Instagram, WhatsApp and the site: it replies, qualifies and books.",
      "Підключили AI-бота до Instagram, WhatsApp і сайту: відповідає, кваліфікує й записує.",
    ),
    l(
      "Каждая запись сама попадает в CRM, администратор получает уведомление.",
      "Every booking lands in the CRM on its own, and the front desk gets a notification.",
      "Кожен запис сам потрапляє в CRM, адміністратор отримує сповіщення.",
    ),
  ],
  stack: ["Meta Ads", "Claude", "WhatsApp", "Calendly", "HubSpot", "Make.com"],
  shots: [
    l("Сайт клиники", "Clinic website", "Сайт клініки"),
    l("Кабинет Meta Ads", "Meta Ads Manager", "Кабінет Meta Ads"),
    l("Диалог с ботом", "Bot conversation", "Діалог із ботом"),
  ],
};

export function demoSheet(locale: Locale): CaseSheet {
  return {
    id: "demo-dental",
    kind: DEMO.kind[locale],
    title: DEMO.title[locale],
    problem: DEMO.problem[locale],
    solution: DEMO.solution[locale],
    outcome: DEMO.outcome[locale],
    video: { author: DEMO.videoAuthor[locale], quote: DEMO.videoQuote[locale] },
    result: { value: DEMO.result.value[locale], label: DEMO.result.label[locale] },
    status: "live",
    region: "usa",
    regionLabel: REGION_LABELS.usa[locale],
    metrics: DEMO.metrics.map((m) => ({ value: m.value[locale], label: m.label[locale] })),
    steps: DEMO.steps.map((s) => s[locale]),
    stack: DEMO.stack,
    shots: DEMO.shots.map((c) => ({
      width: 1600,
      height: 1000,
      caption: c[locale],
      alt: c[locale],
    })),
    demo: true,
  };
}
