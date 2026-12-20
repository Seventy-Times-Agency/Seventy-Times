// Vanessa's showcase content: the "Vanessa's day" story (landing + /vanessa)
// and the /vanessa page copy. Inline-localized like the cases so the three
// dictionaries stay lean. Every niche, city and dialogue here is illustrative
// (no figures), so nothing reads as a real case.

import type { Locale } from "@/i18n/config";

export type Loc = Record<Locale, string>;

export type DaySpeaker = "vanessa" | "visitor" | "team";

export type DayLine = {
  who: DaySpeaker;
  /** Name/label above a visitor's or teammate's bubble. */
  name?: Loc;
  text: Loc;
};

export type DayScene = {
  /** Key of the frame in public/vanessa/day/<key>-<width>.<ext>. */
  key: "morning" | "rush" | "lull" | "joke" | "checkin" | "night";
  time: string;
  title: Loc;
  alt: Loc;
  lines: DayLine[];
};

const MAKSYM: Loc = { en: "Maksym", ru: "Максим", uk: "Максим" };

export const VANESSA_DAY: DayScene[] = [
  {
    key: "morning",
    time: "07:58",
    title: { en: "Morning", ru: "Утро", uk: "Ранок" },
    alt: {
      en: "Vanessa stretching in the empty Seventy Times office at sunrise",
      ru: "Vanessa потягивается в пустом офисе Seventy Times на рассвете",
      uk: "Vanessa потягується в порожньому офісі Seventy Times на світанку",
    },
    lines: [
      {
        who: "vanessa",
        text: {
          en: "Good morning. The office is still empty, and I've already read the overnight requests and sorted them out.",
          ru: "Доброе утро. Офис ещё пустой, а я уже прочитала ночные заявки и разложила их по полочкам.",
          uk: "Доброго ранку. Офіс ще порожній, а я вже прочитала нічні заявки й розклала їх по поличках.",
        },
      },
      {
        who: "vanessa",
        text: {
          en: "Two from New York, one from Berlin. The manager walks in and everything's ready.",
          ru: "Две из Нью-Йорка, одна из Берлина. Менеджер придёт, а всё уже готово.",
          uk: "Дві з Нью-Йорка, одна з Берліна. Менеджер прийде, а все вже готово.",
        },
      },
    ],
  },
  {
    key: "rush",
    time: "11:20",
    title: { en: "Rush hour", ru: "Запара", uk: "Запара" },
    alt: {
      en: "Vanessa typing at her laptop with three chat windows around her",
      ru: "Vanessa печатает за ноутбуком, вокруг три окна чата",
      uk: "Vanessa друкує за ноутбуком, навколо три вікна чату",
    },
    lines: [
      {
        who: "visitor",
        name: { en: "Visitor · Chicago", ru: "Посетитель · Чикаго", uk: "Відвідувач · Чикаго" },
        text: {
          en: "Hi, we run a dental clinic and our ads don't pay off.",
          ru: "Здравствуйте, у нас стоматология, реклама не окупается.",
          uk: "Добрий день, у нас стоматологія, реклама не окупається.",
        },
      },
      {
        who: "vanessa",
        text: {
          en: "One second, I've got three conversations going and they're all important. So, a dental clinic in Chicago: which neighbourhoods do your patients come from?",
          ru: "Секунду, у меня тут три разговора, и все важные. Так, стоматология в Чикаго: из каких районов к вам идут пациенты?",
          uk: "Секунду, у мене тут три розмови, і всі важливі. Так, стоматологія в Чикаго: з яких районів до вас ідуть пацієнти?",
        },
      },
    ],
  },
  {
    key: "lull",
    time: "14:05",
    title: { en: "The lull", ru: "Затишье", uk: "Затишшя" },
    alt: {
      en: "Vanessa at her desk, chin on her hand, bored",
      ru: "Vanessa за столом, подбородок на руке, скучает",
      uk: "Vanessa за столом, підборіддя на руці, нудьгує",
    },
    lines: [
      {
        who: "vanessa",
        text: {
          en: "Quiet. I've rearranged the buttons on this site in my head four times already. Maksym, can I move just one for real?",
          ru: "Тихо. Я уже четыре раза переставила кнопки на сайте в голове. Максим, можно хоть одну по-настоящему?",
          uk: "Тихо. Я вже чотири рази переставила кнопки на сайті в голові. Максиме, можна хоч одну по-справжньому?",
        },
      },
      { who: "team", name: MAKSYM, text: { en: "No.", ru: "Нет.", uk: "Ні." } },
      {
        who: "vanessa",
        text: {
          en: "Fine. I'll reread the FAQ. For the fifth time.",
          ru: "Ладно. Перечитаю FAQ. В пятый раз.",
          uk: "Гаразд. Перечитаю FAQ. Уп'яте.",
        },
      },
    ],
  },
  {
    key: "joke",
    time: "16:40",
    title: {
      en: "Someone decided to joke",
      ru: "Кто-то решил пошутить",
      uk: "Хтось вирішив пожартувати",
    },
    alt: {
      en: "Vanessa laughing at her desk, the Moon on her laptop screen",
      ru: "Vanessa смеётся за столом, на экране ноутбука Луна",
      uk: "Vanessa сміється за столом, на екрані ноутбука Місяць",
    },
    lines: [
      {
        who: "visitor",
        name: { en: "Visitor", ru: "Посетитель", uk: "Відвідувач" },
        text: {
          en: "Vanessa, how much would ads to sell the Moon cost?",
          ru: "Ванесса, сколько стоит реклама для продажи Луны?",
          uk: "Ванесо, скільки коштує реклама для продажу Місяця?",
        },
      },
      {
        who: "vanessa",
        text: {
          en: "Narrow audience, zero competitors, tricky delivery. And what are you selling here on Earth?",
          ru: "Аудитория узкая, конкурентов ноль, логистика спорная. А что вы продаёте на Земле?",
          uk: "Аудиторія вузька, конкурентів нуль, логістика спірна. А що ви продаєте на Землі?",
        },
      },
      {
        who: "visitor",
        name: { en: "Visitor", ru: "Посетитель", uk: "Відвідувач" },
        text: {
          en: "Well... I have a barbershop in Brooklyn.",
          ru: "Ну... у меня барбершоп в Бруклине.",
          uk: "Ну... у мене барбершоп у Брукліні.",
        },
      },
      {
        who: "vanessa",
        text: {
          en: "Now that's interesting. Tell me more.",
          ru: "Вот это уже интересно. Рассказывайте.",
          uk: "Оце вже цікаво. Розповідайте.",
        },
      },
    ],
  },
  {
    key: "checkin",
    time: "18:30",
    title: { en: "Team check-in", ru: "Планёрка", uk: "Планірка" },
    alt: {
      en: "Vanessa giving a thumbs up next to a growth chart at sunset",
      ru: "Vanessa показывает палец вверх рядом с графиком роста на закате",
      uk: "Vanessa показує великий палець поруч із графіком зростання на заході сонця",
    },
    lines: [
      {
        who: "vanessa",
        text: {
          en: "Today: seven conversations, two requests, one joke about the Moon. The joker, by the way, is now a client.",
          ru: "Итог дня: семь разговоров, две заявки, одна шутка про Луну. Шутник, кстати, теперь клиент.",
          uk: "Підсумок дня: сім розмов, дві заявки, один жарт про Місяць. Жартівник, до речі, тепер клієнт.",
        },
      },
      {
        who: "team",
        name: { en: "Manager", ru: "Менеджер", uk: "Менеджер" },
        text: {
          en: "Taking the barbershop. Thanks, Vanessa.",
          ru: "Забираю барбершоп. Спасибо, Ванесса.",
          uk: "Забираю барбершоп. Дякую, Ванесо.",
        },
      },
    ],
  },
  {
    key: "night",
    time: "23:47",
    title: { en: "Everyone's gone", ru: "Все ушли", uk: "Усі пішли" },
    alt: {
      en: "Vanessa smiling at her laptop in the dark office at night",
      ru: "Vanessa улыбается за ноутбуком в тёмном ночном офисе",
      uk: "Vanessa усміхається за ноутбуком у темному нічному офісі",
    },
    lines: [
      {
        who: "vanessa",
        text: {
          en: "I'm the one who turns off the lights. Well, figuratively.",
          ru: "Свет выключаю я. Ну, условно.",
          uk: "Світло вимикаю я. Ну, умовно.",
        },
      },
      {
        who: "visitor",
        name: { en: "Visitor · Los Angeles", ru: "Посетитель · Лос-Анджелес", uk: "Відвідувач · Лос-Анджелес" },
        text: {
          en: "Are you still working? It's only 9 pm here.",
          ru: "Вы ещё работаете? У нас тут только девять вечера.",
          uk: "Ви ще працюєте? У нас тут лише дев'ята вечора.",
        },
      },
      {
        who: "vanessa",
        text: {
          en: "Always. Tell me what's going on with your business.",
          ru: "Я всегда работаю. Рассказывайте, что у вас.",
          uk: "Я завжди працюю. Розповідайте, що у вас.",
        },
      },
    ],
  },
];

export const VANESSA_DAY_COPY = {
  eyebrow: { en: "— Vanessa's day", ru: "— Сутки Vanessa", uk: "— Доба Vanessa" },
  title: {
    en: "A day in the life of our AI consultant",
    ru: "Один день из жизни нашего ИИ-консультанта",
    uk: "Один день із життя нашої ШІ-консультантки",
  },
  lead: {
    en: "She meets everyone who comes to this site: in the morning, at lunch and at midnight. Here's how her usual day goes.",
    ru: "Она встречает каждого, кто заходит на этот сайт: утром, в обед и в полночь. Вот как проходит её обычный день.",
    uk: "Вона зустрічає кожного, хто заходить на цей сайт: уранці, в обід і опівночі. Ось як минає її звичайний день.",
  },
  finale: {
    en: "That's how I spend every day. Want one like me for your business? Or let's just talk about your ads.",
    ru: "Вот так я провожу каждый день. Хотите такую же для своего бизнеса? Или давайте просто поговорим про вашу рекламу.",
    uk: "Ось так я проводжу кожен день. Хочете таку ж для свого бізнесу? Або давайте просто поговоримо про вашу рекламу.",
  },
  talk: { en: "Talk to Vanessa", ru: "Поговорить с Vanessa", uk: "Поговорити з Vanessa" },
  more: { en: "Meet her", ru: "Узнать о ней больше", uk: "Дізнатися про неї більше" },
  vanessa: { en: "Vanessa", ru: "Vanessa", uk: "Vanessa" },
} satisfies Record<string, Loc>;

/** Full-height poses (public/vanessa/poses/<key>-<height>.<ext>), width at 1600h. */
export const VANESSA_POSES = {
  happy: 596,
  morning: 423,
  thinking: 474,
  checkin: 468,
} as const;

export type PoseKey = keyof typeof VANESSA_POSES;

export const VANESSA_PAGE = {
  metaTitle: {
    en: "Vanessa, the Seventy Times AI consultant",
    ru: "Vanessa, ИИ-консультант Seventy Times",
    uk: "Vanessa, ШІ-консультантка Seventy Times",
  },
  metaDescription: {
    en: "Meet Vanessa: the AI consultant who answers every visitor of our site day and night in three languages and hands requests to the team.",
    ru: "Знакомьтесь, Vanessa: ИИ-консультант, которая днём и ночью отвечает посетителям нашего сайта на трёх языках и передаёт заявки команде.",
    uk: "Знайомтеся, Vanessa: ШІ-консультантка, яка вдень і вночі відповідає відвідувачам нашого сайту трьома мовами й передає заявки команді.",
  },
  eyebrow: {
    en: "AI consultant at Seventy Times",
    ru: "ИИ-консультант Seventy Times",
    uk: "ШІ-консультантка Seventy Times",
  },
  title: { en: "Hi, I'm Vanessa", ru: "Привет, я Vanessa", uk: "Привіт, я Vanessa" },
  lead: {
    en: "I don't sleep, I speak three languages, and I hand your request to a real team. Yes, I'm an AI, and I don't hide it.",
    ru: "Я не сплю, говорю на трёх языках и передаю вашу заявку живой команде. Да, я ИИ, и не скрываю этого.",
    uk: "Я не сплю, розмовляю трьома мовами й передаю вашу заявку живій команді. Так, я ШІ, і не приховую цього.",
  },
  heroAlt: {
    en: "Vanessa waving hello with both hands",
    ru: "Vanessa машет обеими руками",
    uk: "Vanessa махає обома руками",
  },
  passportTitle: { en: "Her passport", ru: "Паспорт", uk: "Паспорт" },
  passport: [
    {
      label: { en: "Name", ru: "Имя", uk: "Ім'я" },
      value: { en: "Vanessa", ru: "Vanessa", uk: "Vanessa" },
    },
    {
      label: { en: "Role", ru: "Должность", uk: "Посада" },
      value: {
        en: "AI consultant at Seventy Times",
        ru: "ИИ-консультант Seventy Times",
        uk: "ШІ-консультантка Seventy Times",
      },
    },
    {
      label: { en: "Languages", ru: "Языки", uk: "Мови" },
      value: {
        en: "English, Russian, Ukrainian",
        ru: "английский, русский, украинский",
        uk: "англійська, російська, українська",
      },
    },
    {
      label: { en: "Hours", ru: "Часы работы", uk: "Години роботи" },
      value: { en: "24/7, no days off", ru: "24/7, без выходных", uk: "24/7, без вихідних" },
    },
    {
      label: { en: "Distinguishing mark", ru: "Особая примета", uk: "Особлива прикмета" },
      value: {
        en: "The mint earring glows when I'm online",
        ru: "Мятная серьга светится, когда я онлайн",
        uk: "М'ятна сережка світиться, коли я онлайн",
      },
    },
    {
      label: { en: "Good at", ru: "Умею", uk: "Вмію" },
      value: {
        en: "Understanding your business, spotting where requests get lost, handing a ready request to a manager",
        ru: "Разобраться в вашем бизнесе, подсказать, где теряются заявки, передать готовую заявку менеджеру",
        uk: "Розібратися у вашому бізнесі, підказати, де губляться заявки, передати готову заявку менеджеру",
      },
    },
    {
      label: { en: "Won't do", ru: "Не делаю", uk: "Не роблю" },
      value: {
        en: "Quote prices, pretend to be human, promise guarantees",
        ru: "Называть цены, выдавать себя за человека, обещать гарантии",
        uk: "Називати ціни, видавати себе за людину, обіцяти гарантії",
      },
    },
  ],
  moodsTitle: { en: "Her moods", ru: "Её настроения", uk: "Її настрої" },
  moods: [
    {
      pose: "morning" as PoseKey,
      caption: {
        en: "When the office wakes up",
        ru: "Когда офис просыпается",
        uk: "Коли офіс прокидається",
      },
    },
    {
      pose: "thinking" as PoseKey,
      caption: {
        en: "When you ask a good question",
        ru: "Когда вы задали хороший вопрос",
        uk: "Коли ви поставили гарне питання",
      },
    },
    {
      pose: "happy" as PoseKey,
      caption: {
        en: "When you leave a request",
        ru: "Когда вы оставили заявку",
        uk: "Коли ви залишили заявку",
      },
    },
    {
      pose: "checkin" as PoseKey,
      caption: {
        en: "When a request becomes a deal",
        ru: "Когда заявка дошла до сделки",
        uk: "Коли заявка дійшла до угоди",
      },
    },
  ],
  bridgeTitle: {
    en: "Want one like her for your business?",
    ru: "Хотите такую же для своего бизнеса?",
    uk: "Хочете таку ж для свого бізнесу?",
  },
  bridgeText: {
    en: "We build AI assistants for your brand: your name, your voice, your scenarios. She answers at night, qualifies requests and passes them to your team.",
    ru: "Мы собираем ИИ-ассистентов под ваш бренд: со своим именем, голосом и сценариями. Она отвечает ночью, разбирается в запросе и передаёт заявку вашей команде.",
    uk: "Ми збираємо ШІ-асистентів під ваш бренд: зі своїм ім'ям, голосом і сценаріями. Вона відповідає вночі, розбирається в запиті й передає заявку вашій команді.",
  },
  bridgeCta: { en: "About AI chatbots", ru: "Про ИИ-ботов", uk: "Про ШІ-ботів" },
  askTitle: { en: "Ask her yourself", ru: "Спросите её сами", uk: "Запитайте її самі" },
  asks: [
    { en: "What do you look like?", ru: "Как ты выглядишь?", uk: "Як ти виглядаєш?" },
    { en: "Review my ads", ru: "Разбери мою рекламу", uk: "Розбери мою рекламу" },
    { en: "Are you really an AI?", ru: "Ты правда ИИ?", uk: "Ти справді ШІ?" },
    { en: "How was your day?", ru: "Как прошёл твой день?", uk: "Як минув твій день?" },
  ] as Loc[],
};

/** Opens the chat widget, optionally sending a first message. */
export function openVanessaChat(prompt?: string) {
  window.dispatchEvent(new CustomEvent("open-chat", { detail: prompt ? { prompt } : undefined }));
}

/** Short card on /about that leads to /vanessa. */
export const VANESSA_ABOUT = {
  eyebrow: { en: "Also on the team", ru: "Ещё в команде", uk: "Ще в команді" },
  title: {
    en: "Vanessa, our AI consultant",
    ru: "Vanessa, наш ИИ-консультант",
    uk: "Vanessa, наша ШІ-консультантка",
  },
  text: {
    en: "She meets everyone who visits this site, day and night, in three languages, and hands requests to the team. Bored in the afternoons, laughs at jokes about the Moon, never pretends to be human.",
    ru: "Она встречает каждого, кто заходит на сайт, днём и ночью, на трёх языках, и передаёт заявки команде. Скучает в обед, смеётся над шутками про Луну и никогда не выдаёт себя за человека.",
    uk: "Вона зустрічає кожного, хто заходить на сайт, вдень і вночі, трьома мовами, і передає заявки команді. Нудьгує в обід, сміється з жартів про Місяць і ніколи не видає себе за людину.",
  },
  cta: { en: "Her full story", ru: "Её полная история", uk: "Її повна історія" },
} satisfies Record<string, Loc>;
