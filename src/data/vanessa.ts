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

const MANAGER: Loc = { en: "Manager", ru: "Менеджер", uk: "Менеджер" };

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
        who: "team",
        name: MANAGER,
        text: {
          en: "Morning, Vanessa. How was the night?",
          ru: "Доброе утро, Ванесса. Как ночь?",
          uk: "Доброго ранку, Ванесо. Як ніч?",
        },
      },
      {
        who: "vanessa",
        text: {
          en: "Morning! Three requests: two from New York, one from Berlin. They're already in the CRM with notes, so you won't need to ask again.",
          ru: "Доброе! Три заявки: две из Нью-Йорка, одна из Берлина. Уже в CRM с заметками, переспрашивать ничего не придётся.",
          uk: "Доброго! Три заявки: дві з Нью-Йорка, одна з Берліна. Вже в CRM із нотатками, перепитувати нічого не доведеться.",
        },
      },
    ],
  },
  {
    key: "rush",
    time: "11:20",
    title: { en: "Midday", ru: "Разгар дня", uk: "Розпал дня" },
    alt: {
      en: "Vanessa typing at her laptop with chat windows around her",
      ru: "Vanessa печатает за ноутбуком, вокруг окна чата",
      uk: "Vanessa друкує за ноутбуком, навколо вікна чату",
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
          en: "That happens a lot with clinics, and it's usually fixable. Where in Chicago do your patients come from? That's where we start.",
          ru: "У клиник это частая история, и обычно она решается. Из каких районов Чикаго к вам идут пациенты? С этого и начнём.",
          uk: "У клінік це часта історія, і зазвичай вона розв'язується. З яких районів Чикаго до вас ідуть пацієнти? З цього й почнемо.",
        },
      },
    ],
  },
  {
    key: "lull",
    time: "14:05",
    title: { en: "The lull", ru: "Затишье", uk: "Затишшя" },
    alt: {
      en: "Vanessa at her desk, chin on her hand",
      ru: "Vanessa за столом, подбородок на руке",
      uk: "Vanessa за столом, підборіддя на руці",
    },
    lines: [
      {
        who: "visitor",
        name: { en: "Visitor", ru: "Посетитель", uk: "Відвідувач" },
        text: {
          en: "I'm just looking around, I don't need anything.",
          ru: "Я просто смотрю сайт, мне ничего не нужно.",
          uk: "Я просто дивлюся сайт, мені нічого не треба.",
        },
      },
      {
        who: "vanessa",
        text: {
          en: "Look as long as you like. If you want, I'll show you a case from your field. What do you do?",
          ru: "Смотрите на здоровье. Если хотите, покажу кейс из вашей сферы. Чем занимаетесь?",
          uk: "Дивіться на здоров'я. Якщо хочете, покажу кейс із вашої сфери. Чим займаєтеся?",
        },
      },
      {
        who: "visitor",
        name: { en: "Visitor", ru: "Посетитель", uk: "Відвідувач" },
        text: {
          en: "A flower shop in Vienna. Go on, show me.",
          ru: "Цветочный магазин в Вене. Ну покажите.",
          uk: "Квіткова крамниця у Відні. Ну покажіть.",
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
        who: "team",
        name: MANAGER,
        text: {
          en: "Vanessa, what did we get today?",
          ru: "Ванесса, что у нас за день?",
          uk: "Ванесо, що в нас за день?",
        },
      },
      {
        who: "vanessa",
        text: {
          en: "Two requests: the clinic in Chicago and the barbershop in Brooklyn. Yes, the one who asked about the Moon.",
          ru: "Две заявки: стоматология в Чикаго и барбершоп в Бруклине. Да, тот самый, что спрашивал про Луну.",
          uk: "Дві заявки: стоматологія в Чикаго і барбершоп у Брукліні. Так, той самий, що питав про Місяць.",
        },
      },
      {
        who: "team",
        name: MANAGER,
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
    title: { en: "Late evening", ru: "Поздний вечер", uk: "Пізній вечір" },
    alt: {
      en: "Vanessa smiling at her laptop in the dark office at night",
      ru: "Vanessa улыбается за ноутбуком в тёмном ночном офисе",
      uk: "Vanessa усміхається за ноутбуком у темному нічному офісі",
    },
    lines: [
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
          en: "I'm here around the clock. Tell me about your business, and in the morning a manager will pick it up already knowing the details.",
          ru: "Я на связи круглосуточно. Расскажите о своём бизнесе, а утром менеджер подхватит, уже зная детали.",
          uk: "Я на зв'язку цілодобово. Розкажіть про свій бізнес, а вранці менеджер підхопить, уже знаючи деталі.",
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
    en: "She meets everyone who visits this site, day and night, in three languages, and hands requests to the team. Laughs at jokes about the Moon, never pretends to be human.",
    ru: "Она встречает каждого, кто заходит на сайт, днём и ночью, на трёх языках, и передаёт заявки команде. Смеётся над шутками про Луну и никогда не выдаёт себя за человека.",
    uk: "Вона зустрічає кожного, хто заходить на сайт, вдень і вночі, трьома мовами, і передає заявки команді. Сміється з жартів про Місяць і ніколи не видає себе за людину.",
  },
  cta: { en: "Her full story", ru: "Её полная история", uk: "Її повна історія" },
} satisfies Record<string, Loc>;
