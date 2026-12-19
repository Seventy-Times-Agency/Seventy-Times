import type { GeoCity } from "./types";

// City pages. Order inside a region = order on the region page.
// `community` is the city's own paragraph: keep it specific (places,
// who lives there, what they buy), never a sentence that would fit
// any other city.
export const CITIES: readonly GeoCity[] = [
  // ── New York ──────────────────────────────────────────────
  {
    slug: "new-york-city",
    region: "new-york",
    name: { ru: "Нью-Йорк", uk: "Нью-Йорк", en: "New York City" },
    in: { ru: "в Нью-Йорке", uk: "у Нью-Йорку", en: "in New York City" },
    community: {
      ru: "Брайтон-Бич, Шипсхед-Бей, Мидвуд и Бенсонхерст давно стали синонимом русскоязычного Нью-Йорка, Стейтен-Айленд набирает своих, а украинская история города начинается с Ист-Виллиджа. Здесь на одной улице может быть пять стоматологий на русском, поэтому клиент выбирает того, кто выше в Google Картах и быстрее отвечает.",
      uk: "Брайтон-Біч, Шипсгед-Бей, Мідвуд і Бенсонгерст давно стали синонімом російськомовного Нью-Йорка, Стейтен-Айленд набирає своїх, а українська історія міста починається з Іст-Віллиджу. Тут на одній вулиці може бути п'ять стоматологій, де говорять твоєю мовою, тож клієнт обирає того, хто вище в Google Картах і швидше відповідає.",
      en: "Brighton Beach, Sheepshead Bay, Midwood and Bensonhurst are shorthand for Russian-speaking New York, Staten Island keeps growing, and the city's Ukrainian story starts in the East Village. One street can hold five dental offices speaking the same language, so clients pick whoever ranks higher on Google Maps and answers faster.",
    },
    areas: {
      ru: "Брайтон-Бич, Шипсхед-Бей, Мидвуд, Бенсонхерст, Стейтен-Айленд, Ист-Виллидж, Квинс",
      uk: "Брайтон-Біч, Шипсгед-Бей, Мідвуд, Бенсонгерст, Стейтен-Айленд, Іст-Віллидж, Квінз",
      en: "Brighton Beach, Sheepshead Bay, Midwood, Bensonhurst, Staten Island, East Village, Queens",
    },
    niches: ["medical", "dental", "legal", "realestate", "restaurants", "beauty", "tax"],
    nearby: ["north-jersey", "philadelphia", "boston", "rochester"],
  },
  {
    slug: "rochester",
    region: "new-york",
    name: { ru: "Рочестер", uk: "Рочестер", en: "Rochester" },
    in: { ru: "в Рочестере", uk: "у Рочестері", en: "in Rochester" },
    community: {
      ru: "В Рочестере давно есть украинские приходы и община, а в последние годы город принял много новых семей. Рынок меньше нью-йоркского, и хорошо сделанный сайт с рекламой здесь быстро выводит бизнес в лидеры своей ниши по региону.",
      uk: "У Рочестері давно є українські парафії та громада, а останніми роками місто прийняло багато нових родин. Ринок менший за нью-йоркський, і добре зроблений сайт із рекламою тут швидко виводить бізнес у лідери своєї ніші в регіоні.",
      en: "Rochester has long had Ukrainian parishes and a community, and in recent years it welcomed many new families. The market is smaller than New York City's, so a well-built site with ads quickly makes a business the leader of its niche in the region.",
    },
    areas: {
      ru: "Ирондекойт, Гриз, Хенриетта, Уэбстер, Пенфилд",
      uk: "Ірондекойт, Ґріс, Генрієтта, Вебстер, Пенфілд",
      en: "Irondequoit, Greece, Henrietta, Webster, Penfield",
    },
    niches: ["cleaning", "construction", "auto", "trucking", "beauty"],
    nearby: ["new-york-city", "cleveland", "philadelphia"],
  },

  // ── New Jersey ────────────────────────────────────────────
  {
    slug: "north-jersey",
    region: "new-jersey",
    name: { ru: "Северный Нью-Джерси", uk: "Північний Нью-Джерсі", en: "North Jersey" },
    in: { ru: "в Северном Нью-Джерси", uk: "у Північному Нью-Джерсі", en: "in North Jersey" },
    community: {
      ru: "Фэйр-Лон, Клифтон, Пассейик и соседние города, это семьи, которые переехали из Бруклина ради дома с двором. В Пассейике и Клифтоне сильная украинская община с церквями и школами. Люди ищут своих врачей, юристов и подрядчиков рядом, а не через мост.",
      uk: "Фер-Лон, Кліфтон, Пассейік і сусідні міста, це родини, що переїхали з Брукліна заради будинку з подвір'ям. У Пассейіку та Кліфтоні сильна українська громада з церквами й школами. Люди шукають своїх лікарів, юристів і підрядників поруч, а не через міст.",
      en: "Fair Lawn, Clifton, Passaic and the towns around them are families who left Brooklyn for a house with a yard. Passaic and Clifton have a strong Ukrainian community with churches and schools. People want their doctors, lawyers and contractors nearby, not across the bridge.",
    },
    areas: {
      ru: "Фэйр-Лон, Клифтон, Пассейик, Парамус, Хакенсак, Морристаун",
      uk: "Фер-Лон, Кліфтон, Пассейік, Парамус, Гекенсек, Морристаун",
      en: "Fair Lawn, Clifton, Passaic, Paramus, Hackensack, Morristown",
    },
    niches: ["medical", "construction", "legal", "realestate", "education", "insurance"],
    nearby: ["new-york-city", "philadelphia"],
  },

  // ── California ────────────────────────────────────────────
  {
    slug: "los-angeles",
    region: "california",
    name: { ru: "Лос-Анджелес", uk: "Лос-Анджелес", en: "Los Angeles" },
    in: { ru: "в Лос-Анджелесе", uk: "у Лос-Анджелесі", en: "in Los Angeles" },
    community: {
      ru: "Западный Голливуд с его русскими магазинами и ресторанами, Студио-Сити, Шерман-Оукс и Энсино в долине, украинский культурный центр в Лос-Фелис. Лос-Анджелес огромный, поэтому реклама на весь город сжигает бюджет, а реклама на свои районы приводит клиентов.",
      uk: "Західний Голлівуд із його російськомовними магазинами й ресторанами, Студіо-Сіті, Шерман-Оукс та Енсіно в долині, український культурний центр у Лос-Феліс. Лос-Анджелес величезний, тож реклама на все місто спалює бюджет, а реклама на свої райони приводить клієнтів.",
      en: "West Hollywood with its Russian-speaking stores and restaurants, Studio City, Sherman Oaks and Encino in the Valley, the Ukrainian Culture Center in Los Feliz. LA is huge: ads aimed at the whole city burn budget, ads aimed at your own neighborhoods bring clients.",
    },
    areas: {
      ru: "Западный Голливуд, Студио-Сити, Шерман-Оукс, Энсино, Глендейл, Лос-Фелис",
      uk: "Західний Голлівуд, Студіо-Сіті, Шерман-Оукс, Енсіно, Глендейл, Лос-Феліс",
      en: "West Hollywood, Studio City, Sherman Oaks, Encino, Glendale, Los Feliz",
    },
    niches: ["beauty", "medical", "realestate", "restaurants", "auto", "legal"],
    nearby: ["san-francisco", "sacramento", "phoenix", "las-vegas"],
  },
  {
    slug: "sacramento",
    region: "california",
    name: { ru: "Сакраменто", uk: "Сакраменто", en: "Sacramento" },
    in: { ru: "в Сакраменто", uk: "у Сакраменто", en: "in Sacramento" },
    community: {
      ru: "Вокруг Сакраменто живёт одна из крупнейших славянских общин США: Ранчо-Кордова, Ситрус-Хайтс, Норт-Хайлендс, Кармайкл, Западный Сакраменто. Сотни церквей, свои магазины, автосервисы и строительные бригады. Клиенты здесь доверяют своим, но всё чаще проверяют их в Google, прежде чем позвонить.",
      uk: "Довкола Сакраменто живе одна з найбільших слов'янських громад США: Ранчо-Кордова, Сітрус-Гайтс, Норт-Гайлендс, Кармайкл, Західний Сакраменто. Сотні церков, свої магазини, автосервіси й будівельні бригади. Клієнти тут довіряють своїм, але дедалі частіше перевіряють їх у Google, перш ніж зателефонувати.",
      en: "Greater Sacramento holds one of the largest Slavic communities in the US: Rancho Cordova, Citrus Heights, North Highlands, Carmichael, West Sacramento. Hundreds of churches, their own stores, auto shops and construction crews. People trust their own, but more and more they check them on Google before calling.",
    },
    areas: {
      ru: "Ранчо-Кордова, Ситрус-Хайтс, Норт-Хайлендс, Кармайкл, Западный Сакраменто, Розвилл",
      uk: "Ранчо-Кордова, Сітрус-Гайтс, Норт-Гайлендс, Кармайкл, Західний Сакраменто, Розвілл",
      en: "Rancho Cordova, Citrus Heights, North Highlands, Carmichael, West Sacramento, Roseville",
    },
    niches: ["construction", "trucking", "auto", "retail", "insurance", "cleaning"],
    nearby: ["san-francisco", "los-angeles", "portland"],
  },
  {
    slug: "san-francisco",
    region: "california",
    name: { ru: "Сан-Франциско и Область залива", uk: "Сан-Франциско та Затока", en: "San Francisco Bay Area" },
    in: { ru: "в Сан-Франциско и Области залива", uk: "у Сан-Франциско та Затоці", en: "in the San Francisco Bay Area" },
    community: {
      ru: "Ричмонд-дистрикт в Сан-Франциско исторически русский, с собором и магазинами на Гири-бульваре, а Сан-Хосе и Саннивейл собирают айтишников со всего бывшего СССР. Аудитория англоязычная по работе и русско- или украиноязычная дома, и сайт должен говорить с ней на обоих языках.",
      uk: "Річмонд-дистрикт у Сан-Франциско історично російськомовний, із собором і магазинами на Гірі-бульварі, а Сан-Хосе та Саннівейл збирають айтівців з усього колишнього СРСР. Аудиторія англомовна на роботі й україно- чи російськомовна вдома, і сайт має говорити з нею обома мовами.",
      en: "San Francisco's Richmond District is historically Russian, with a cathedral and stores along Geary Boulevard, while San Jose and Sunnyvale gather engineers from across the former USSR. The audience speaks English at work and Russian or Ukrainian at home, and the site should speak both.",
    },
    areas: {
      ru: "Ричмонд-дистрикт, Сан-Хосе, Саннивейл, Маунтин-Вью, Окленд",
      uk: "Річмонд-дистрикт, Сан-Хосе, Саннівейл, Маунтін-В'ю, Окленд",
      en: "Richmond District, San Jose, Sunnyvale, Mountain View, Oakland",
    },
    niches: ["it", "realestate", "education", "medical", "beauty"],
    nearby: ["sacramento", "los-angeles", "seattle"],
  },

  // ── Washington ────────────────────────────────────────────
  {
    slug: "seattle",
    region: "washington",
    name: { ru: "Сиэтл", uk: "Сіетл", en: "Seattle" },
    in: { ru: "в Сиэтле", uk: "у Сіетлі", en: "in Seattle" },
    community: {
      ru: "Славянская община Сиэтла живёт в основном к югу и северу от города: Кент, Федерал-Уэй, Оберн, Рентон, Линнвуд, Эверетт. В Бельвью и Редмонде работают айтишники из Microsoft и Amazon. Две разные аудитории, и для каждой своя реклама.",
      uk: "Слов'янська громада Сіетла живе здебільшого на південь і північ від міста: Кент, Федерал-Вей, Оберн, Рентон, Ліннвуд, Еверетт. У Бельв'ю та Редмонді працюють айтівці з Microsoft і Amazon. Дві різні аудиторії, і для кожної своя реклама.",
      en: "Seattle's Slavic community lives mostly south and north of the city: Kent, Federal Way, Auburn, Renton, Lynnwood, Everett. Bellevue and Redmond hold engineers from Microsoft and Amazon. Two different audiences, each with its own ads.",
    },
    areas: {
      ru: "Кент, Федерал-Уэй, Оберн, Рентон, Линнвуд, Эверетт, Бельвью",
      uk: "Кент, Федерал-Вей, Оберн, Рентон, Ліннвуд, Еверетт, Бельв'ю",
      en: "Kent, Federal Way, Auburn, Renton, Lynnwood, Everett, Bellevue",
    },
    niches: ["construction", "trucking", "cleaning", "it", "auto", "insurance"],
    nearby: ["spokane", "portland", "san-francisco"],
  },
  {
    slug: "spokane",
    region: "washington",
    name: { ru: "Спокан", uk: "Спокен", en: "Spokane" },
    in: { ru: "в Спокане", uk: "у Спокені", en: "in Spokane" },
    community: {
      ru: "Спокан и Спокан-Вэлли, это один из самых плотных славянских регионов страны относительно размера города: много многодетных семей, своих церквей и бизнеса в строительстве, траках и ремонте. Рынок небольшой, поэтому сарафан и Google Карты здесь работают вместе.",
      uk: "Спокен і Спокен-Веллі, це один із найщільніших слов'янських регіонів країни відносно розміру міста: багато багатодітних родин, своїх церков і бізнесу в будівництві, траках і ремонті. Ринок невеликий, тож сарафанне радіо та Google Карти тут працюють разом.",
      en: "Spokane and Spokane Valley form one of the densest Slavic regions in the country for a city its size: large families, their own churches and businesses in construction, trucking and repair. The market is small, so word of mouth and Google Maps work together.",
    },
    areas: {
      ru: "Спокан-Вэлли, Мид, Либерти-Лейк, Чейни",
      uk: "Спокен-Веллі, Мід, Ліберті-Лейк, Чейні",
      en: "Spokane Valley, Mead, Liberty Lake, Cheney",
    },
    niches: ["construction", "trucking", "auto", "cleaning", "retail"],
    nearby: ["seattle", "portland"],
  },

  // ── Oregon ────────────────────────────────────────────────
  {
    slug: "portland",
    region: "oregon",
    name: { ru: "Портленд", uk: "Портленд", en: "Portland" },
    in: { ru: "в Портленде", uk: "у Портленді", en: "in Portland" },
    community: {
      ru: "Восточный Портленд, Грешем и Ванкувер на другом берегу реки собрали большую славянскую общину, а под Вудберном живут старообрядцы. Здесь много строительных и кровельных компаний, траков и клининга, и почти все растут за счёт рекомендаций, пока не упираются в потолок.",
      uk: "Східний Портленд, Грешем і Ванкувер на іншому березі річки зібрали велику слов'янську громаду, а біля Вудберна живуть старообрядці. Тут багато будівельних і покрівельних компаній, траків і клінінгу, і майже всі ростуть на рекомендаціях, доки не впираються в стелю.",
      en: "East Portland, Gresham and Vancouver across the river hold a large Slavic community, and Old Believers live near Woodburn. There are many construction and roofing companies, trucking and cleaning businesses, and almost all grow on referrals until they hit a ceiling.",
    },
    areas: {
      ru: "Восточный Портленд, Грешем, Ванкувер (WA), Бивертон, Вудберн",
      uk: "Східний Портленд, Грешем, Ванкувер (WA), Бівертон, Вудберн",
      en: "East Portland, Gresham, Vancouver (WA), Beaverton, Woodburn",
    },
    niches: ["construction", "trucking", "cleaning", "auto", "moving"],
    nearby: ["seattle", "spokane", "sacramento"],
  },

  // ── Illinois ──────────────────────────────────────────────
  {
    slug: "chicago",
    region: "illinois",
    name: { ru: "Чикаго", uk: "Чикаго", en: "Chicago" },
    in: { ru: "в Чикаго", uk: "у Чикаго", en: "in Chicago" },
    community: {
      ru: "Украинский квартал в Чикаго, один из старейших в стране, с соборами и музеем. Русскоязычная жизнь ушла на север, в Баффало-Гроув, Уилинг, Нортбрук, Гленвью и Скоки. Чикаго, это ещё и столица траковых компаний, основанных выходцами из Украины и бывшего СССР, и за водителей здесь идёт реклама каждый день.",
      uk: "Українське село в Чикаго, одне з найстаріших у країні, із соборами й музеєм. Російськомовне життя пішло на північ, у Баффало-Гров, Вілінг, Нортбрук, Гленв'ю та Скокі. Чикаго, це ще й столиця тракових компаній, заснованих вихідцями з України та колишнього СРСР, і за водіїв тут щодня йде реклама.",
      en: "Chicago's Ukrainian Village is one of the oldest in the country, with cathedrals and a museum. Russian-speaking life moved north to Buffalo Grove, Wheeling, Northbrook, Glenview and Skokie. Chicago is also a capital of trucking companies founded by people from Ukraine and the former USSR, and they run ads for drivers every day.",
    },
    areas: {
      ru: "Украинский квартал, Баффало-Гроув, Уилинг, Нортбрук, Гленвью, Скоки, Палатин",
      uk: "Українське село, Баффало-Гров, Вілінг, Нортбрук, Гленв'ю, Скокі, Палатайн",
      en: "Ukrainian Village, Buffalo Grove, Wheeling, Northbrook, Glenview, Skokie, Palatine",
    },
    niches: ["trucking", "logistics", "medical", "legal", "restaurants", "tax", "homecare"],
    nearby: ["minneapolis", "detroit", "cleveland"],
  },

  // ── Pennsylvania ──────────────────────────────────────────
  {
    slug: "philadelphia",
    region: "pennsylvania",
    name: { ru: "Филадельфия", uk: "Філадельфія", en: "Philadelphia" },
    in: { ru: "в Филадельфии", uk: "у Філадельфії", en: "in Philadelphia" },
    community: {
      ru: "В Филадельфии стоит кафедральный собор Украинской греко-католической церкви в США, а северо-восток города, Бастлтон, Сомертон, Рознхерст, давно говорит по-русски. Пригороды вроде Дженкинтауна и Хантингдон-Вэлли тянут к себе тех, кто подрос финансово.",
      uk: "У Філадельфії стоїть кафедральний собор Української греко-католицької церкви в США, а північний схід міста, Бастлтон, Сомертон, Розенгерст, давно говорить російською. Передмістя на кшталт Дженкінтауна та Гантінгдон-Веллі притягують тих, хто зміцнився фінансово.",
      en: "Philadelphia is home to the cathedral of the Ukrainian Catholic Church in the US, and the Northeast, Bustleton, Somerton, Rhawnhurst, has long spoken Russian. Suburbs like Jenkintown and Huntingdon Valley draw those who have done well.",
    },
    areas: {
      ru: "Бастлтон, Сомертон, Рознхерст, Фокс-Чейз, Дженкинтаун, Хантингдон-Вэлли",
      uk: "Бастлтон, Сомертон, Розенгерст, Фокс-Чейз, Дженкінтаун, Гантінгдон-Веллі",
      en: "Bustleton, Somerton, Rhawnhurst, Fox Chase, Jenkintown, Huntingdon Valley",
    },
    niches: ["medical", "homecare", "construction", "legal", "auto", "trucking"],
    nearby: ["new-york-city", "north-jersey", "washington-dc"],
  },

  // ── Massachusetts ─────────────────────────────────────────
  {
    slug: "boston",
    region: "massachusetts",
    name: { ru: "Бостон", uk: "Бостон", en: "Boston" },
    in: { ru: "в Бостоне", uk: "у Бостоні", en: "in Boston" },
    community: {
      ru: "Бруклайн, Брайтон, Ньютон и Нидэм, вот где живёт русскоязычный и украинский Бостон: врачи из больниц Гарварда, учёные, инженеры. Это аудитория, которая читает отзывы и сравнивает, поэтому сайт должен выглядеть дорого и отвечать на вопросы раньше, чем их зададут.",
      uk: "Бруклайн, Брайтон, Ньютон і Нідгем, ось де живе російськомовний та український Бостон: лікарі з гарвардських лікарень, науковці, інженери. Це аудиторія, яка читає відгуки й порівнює, тож сайт має виглядати дорого й відповідати на питання раніше, ніж їх поставлять.",
      en: "Brookline, Brighton, Newton and Needham are where Russian-speaking and Ukrainian Boston lives: doctors from Harvard hospitals, researchers, engineers. They read reviews and compare, so a site has to look premium and answer questions before they are asked.",
    },
    areas: {
      ru: "Бруклайн, Брайтон, Ньютон, Нидэм, Уолтем, Фрамингем",
      uk: "Бруклайн, Брайтон, Ньютон, Нідгем, Волтем, Фремінгем",
      en: "Brookline, Brighton, Newton, Needham, Waltham, Framingham",
    },
    niches: ["medical", "dental", "education", "realestate", "it"],
    nearby: ["new-york-city", "rochester"],
  },

  // ── Florida ───────────────────────────────────────────────
  {
    slug: "miami",
    region: "florida",
    name: { ru: "Майами", uk: "Маямі", en: "Miami" },
    in: { ru: "в Майами", uk: "у Маямі", en: "in Miami" },
    community: {
      ru: "Санни-Айлс-Бич, Авентура, Халландейл-Бич и Холливуд, это русскоязычная Флорида, где покупают квартиры у океана и открывают бизнес после переезда с северо-востока. Недвижимость, медицина, бьюти и рестораны здесь конкурируют за одних и тех же клиентов на нескольких километрах побережья.",
      uk: "Санні-Айлс-Біч, Авентура, Галландейл-Біч і Голлівуд, це російськомовна Флорида, де купують квартири біля океану й відкривають бізнес після переїзду з північного сходу. Нерухомість, медицина, б'юті та ресторани тут конкурують за тих самих клієнтів на кількох кілометрах узбережжя.",
      en: "Sunny Isles Beach, Aventura, Hallandale Beach and Hollywood are Russian-speaking Florida, where people buy oceanfront condos and open businesses after moving from the Northeast. Real estate, medicine, beauty and restaurants compete for the same clients on a few miles of coast.",
    },
    areas: {
      ru: "Санни-Айлс-Бич, Авентура, Халландейл-Бич, Холливуд, Форт-Лодердейл",
      uk: "Санні-Айлс-Біч, Авентура, Галландейл-Біч, Голлівуд, Форт-Лодердейл",
      en: "Sunny Isles Beach, Aventura, Hallandale Beach, Hollywood, Fort Lauderdale",
    },
    niches: ["realestate", "beauty", "medical", "restaurants", "travel", "legal"],
    nearby: ["jacksonville", "atlanta", "new-york-city"],
  },
  {
    slug: "jacksonville",
    region: "florida",
    name: { ru: "Джексонвилл", uk: "Джексонвілл", en: "Jacksonville" },
    in: { ru: "в Джексонвилле", uk: "у Джексонвіллі", en: "in Jacksonville" },
    community: {
      ru: "В Джексонвилле одна из крупнейших славянских общин на юго-востоке США, с десятками церквей и своим бизнесом. Город большой по площади, и клиенты ищут исполнителя в своём районе, поэтому локальный поиск и карты дают здесь больше, чем широкая реклама.",
      uk: "У Джексонвіллі одна з найбільших слов'янських громад на південному сході США, з десятками церков і своїм бізнесом. Місто велике за площею, і клієнти шукають виконавця у своєму районі, тому локальний пошук і карти дають тут більше, ніж широка реклама.",
      en: "Jacksonville has one of the largest Slavic communities in the Southeastern US, with dozens of churches and businesses of its own. The city covers a huge area and clients look for someone in their part of town, so local search and maps beat broad ads.",
    },
    niches: ["construction", "trucking", "cleaning", "auto", "insurance"],
    nearby: ["miami", "atlanta", "charlotte"],
  },

  // ── Texas ─────────────────────────────────────────────────
  {
    slug: "houston",
    region: "texas",
    name: { ru: "Хьюстон", uk: "Х'юстон", en: "Houston" },
    in: { ru: "в Хьюстоне", uk: "у Х'юстоні", en: "in Houston" },
    community: {
      ru: "Нефть, газ и медицина собрали в Хьюстоне инженеров и врачей из Украины и бывшего СССР. Община разбросана по пригородам вроде Кейти, Шугар-Ленд и Вудлендс, единого «русского района» нет, поэтому клиента находят через поиск и рекламу на язык, а не через вывеску.",
      uk: "Нафта, газ і медицина зібрали в Х'юстоні інженерів і лікарів з України та колишнього СРСР. Громада розкидана передмістями на кшталт Кейті, Шугар-Ленд і Вудлендс, єдиного «нашого району» немає, тому клієнта знаходять через пошук і рекламу на мову, а не через вивіску.",
      en: "Oil, gas and medicine brought engineers and doctors from Ukraine and the former USSR to Houston. The community is spread across suburbs like Katy, Sugar Land and The Woodlands with no single neighborhood, so clients are found through search and language-targeted ads, not a storefront sign.",
    },
    areas: {
      ru: "Кейти, Шугар-Ленд, Вудлендс, Перленд, Клир-Лейк",
      uk: "Кейті, Шугар-Ленд, Вудлендс, Перленд, Клір-Лейк",
      en: "Katy, Sugar Land, The Woodlands, Pearland, Clear Lake",
    },
    niches: ["medical", "construction", "trucking", "realestate", "education"],
    nearby: ["dallas", "phoenix", "atlanta"],
  },
  {
    slug: "dallas",
    region: "texas",
    name: { ru: "Даллас", uk: "Даллас", en: "Dallas" },
    in: { ru: "в Далласе", uk: "у Далласі", en: "in Dallas" },
    community: {
      ru: "Плано, Фриско, Ричардсон и Аллен, это пригороды Далласа, куда переезжают айтишники и семьи из Калифорнии и Нью-Йорка. Траковые компании тянутся сюда за грузами и логистическими узлами, строители за новыми районами, которые растут каждый год.",
      uk: "Плано, Фріско, Річардсон і Аллен, це передмістя Далласа, куди переїжджають айтівці та родини з Каліфорнії й Нью-Йорка. Тракові компанії тягнуться сюди за вантажами й логістичними вузлами, будівельники за новими районами, що ростуть щороку.",
      en: "Plano, Frisco, Richardson and Allen are the Dallas suburbs where engineers and families from California and New York move. Trucking companies come for freight and logistics hubs, builders for the new subdivisions that appear every year.",
    },
    areas: {
      ru: "Плано, Фриско, Ричардсон, Аллен, Маккинни",
      uk: "Плано, Фріско, Річардсон, Аллен, Маккінні",
      en: "Plano, Frisco, Richardson, Allen, McKinney",
    },
    niches: ["trucking", "it", "construction", "realestate", "cleaning"],
    nearby: ["houston", "denver", "phoenix"],
  },

  // ── Colorado ──────────────────────────────────────────────
  {
    slug: "denver",
    region: "colorado",
    name: { ru: "Денвер", uk: "Денвер", en: "Denver" },
    in: { ru: "в Денвере", uk: "у Денвері", en: "in Denver" },
    community: {
      ru: "Аврора, Лейквуд, Литлтон и Сентенниал: русскоязычная и украинская община Денвера невелика по сравнению с побережьями, но растёт, и своих специалистов ей пока не хватает. Кто первым займёт поиск на русском и украинском, тот и соберёт этот спрос.",
      uk: "Аврора, Лейквуд, Літлтон і Сентенніал: російськомовна та українська громада Денвера невелика порівняно з узбережжями, але росте, і своїх фахівців їй поки бракує. Хто першим займе пошук українською та російською, той і збере цей попит.",
      en: "Aurora, Lakewood, Littleton and Centennial: Denver's Russian-speaking and Ukrainian community is small next to the coasts but growing, and short on its own professionals. Whoever takes Russian and Ukrainian search first collects that demand.",
    },
    areas: {
      ru: "Аврора, Лейквуд, Литлтон, Сентенниал, Колорадо-Спрингс",
      uk: "Аврора, Лейквуд, Літлтон, Сентенніал, Колорадо-Спрінгс",
      en: "Aurora, Lakewood, Littleton, Centennial, Colorado Springs",
    },
    niches: ["construction", "trucking", "medical", "auto", "cleaning"],
    nearby: ["dallas", "phoenix", "las-vegas"],
  },

  // ── Minnesota ─────────────────────────────────────────────
  {
    slug: "minneapolis",
    region: "minnesota",
    name: { ru: "Миннеаполис", uk: "Міннеаполіс", en: "Minneapolis" },
    in: { ru: "в Миннеаполисе", uk: "у Міннеаполісі", en: "in Minneapolis" },
    community: {
      ru: "Северо-восток Миннеаполиса с украинскими церквями и событийным центром, Сент-Пол и пригороды вроде Бруклин-Парка. Новые семьи, приехавшие по U4U, ищут всё сразу: врача, юриста, машину, страховку. Тот, кто объяснит им это на родном языке, получит клиента надолго.",
      uk: "Північний схід Міннеаполіса з українськими церквами та центром подій, Сент-Пол і передмістя на кшталт Бруклін-Парку. Нові родини, що приїхали за U4U, шукають усе й одразу: лікаря, юриста, авто, страховку. Хто пояснить їм це рідною мовою, отримає клієнта надовго.",
      en: "Northeast Minneapolis with its Ukrainian churches and event center, St. Paul and suburbs like Brooklyn Park. New families who came through U4U look for everything at once: a doctor, a lawyer, a car, insurance. Whoever explains it in their language keeps that client for years.",
    },
    areas: {
      ru: "Северо-восток Миннеаполиса, Сент-Пол, Бруклин-Парк, Блейн",
      uk: "Північний схід Міннеаполіса, Сент-Пол, Бруклін-Парк, Блейн",
      en: "Northeast Minneapolis, St. Paul, Brooklyn Park, Blaine",
    },
    niches: ["legal", "medical", "auto", "insurance", "trucking"],
    nearby: ["chicago", "detroit"],
  },

  // ── Ohio ──────────────────────────────────────────────────
  {
    slug: "cleveland",
    region: "ohio",
    name: { ru: "Кливленд", uk: "Клівленд", en: "Cleveland" },
    in: { ru: "в Кливленде", uk: "у Клівленді", en: "in Cleveland" },
    community: {
      ru: "Парма с её Украинским кварталом на State Road, украинские приходы, магазины и праздники. Это община, где бизнес передаётся по рекомендации, а новые поколения уже ищут всё в Google. Нужно быть и там, и там.",
      uk: "Парма з її Українським кварталом на State Road, українські парафії, магазини та свята. Це громада, де бізнес передається за рекомендацією, а нові покоління вже шукають усе в Google. Треба бути і там, і там.",
      en: "Parma with its Ukrainian Village on State Road, Ukrainian parishes, stores and festivals. Businesses here travel by referral, while younger generations search for everything on Google. You need to be in both places.",
    },
    areas: {
      ru: "Парма, Парма-Хайтс, Севен-Хиллс, Лейквуд, Стронгсвилл",
      uk: "Парма, Парма-Гайтс, Севен-Гіллс, Лейквуд, Стронгсвілл",
      en: "Parma, Parma Heights, Seven Hills, Lakewood, Strongsville",
    },
    niches: ["construction", "auto", "restaurants", "medical", "homecare"],
    nearby: ["detroit", "chicago", "rochester"],
  },

  // ── Michigan ──────────────────────────────────────────────
  {
    slug: "detroit",
    region: "michigan",
    name: { ru: "Детройт", uk: "Детройт", en: "Detroit" },
    in: { ru: "в Детройте", uk: "у Детройті", en: "in Detroit" },
    community: {
      ru: "Уоррен с украинским культурным центром, Хамтрамк с его старыми приходами, Стерлинг-Хайтс и Трой. Здесь сильны автосервисы, траки и строительство, и большинство таких компаний до сих пор живут без нормального сайта.",
      uk: "Воррен з українським культурним центром, Гемтрамк із його старими парафіями, Стерлінг-Гайтс і Трой. Тут сильні автосервіси, траки та будівництво, і більшість таких компаній досі живуть без нормального сайту.",
      en: "Warren with its Ukrainian Cultural Center, Hamtramck with its old parishes, Sterling Heights and Troy. Auto shops, trucking and construction are strong here, and most of those companies still have no proper website.",
    },
    areas: {
      ru: "Уоррен, Хамтрамк, Стерлинг-Хайтс, Трой, Ливония",
      uk: "Воррен, Гемтрамк, Стерлінг-Гайтс, Трой, Ливонія",
      en: "Warren, Hamtramck, Sterling Heights, Troy, Livonia",
    },
    niches: ["auto", "trucking", "construction", "insurance", "medical"],
    nearby: ["cleveland", "chicago", "minneapolis"],
  },

  // ── Georgia ───────────────────────────────────────────────
  {
    slug: "atlanta",
    region: "georgia",
    name: { ru: "Атланта", uk: "Атланта", en: "Atlanta" },
    in: { ru: "в Атланте", uk: "в Атланті", en: "in Atlanta" },
    community: {
      ru: "Альфаретта, Джонс-Крик, Розуэлл и Мариетта, это северные пригороды Атланты, куда переезжают семьи и бизнес с северо-востока. Атланта ещё и логистический узел юга, поэтому здесь много траковых компаний и диспетчерских.",
      uk: "Альфаретта, Джонс-Крік, Розвелл і Марієтта, це північні передмістя Атланти, куди переїжджають родини й бізнес із північного сходу. Атланта ще й логістичний вузол півдня, тож тут багато тракових компаній і диспетчерських.",
      en: "Alpharetta, Johns Creek, Roswell and Marietta are the northern Atlanta suburbs where families and businesses from the Northeast move. Atlanta is also the South's logistics hub, so there are many trucking and dispatch companies.",
    },
    areas: {
      ru: "Альфаретта, Джонс-Крик, Розуэлл, Мариетта, Камминг",
      uk: "Альфаретта, Джонс-Крік, Розвелл, Марієтта, Каммінг",
      en: "Alpharetta, Johns Creek, Roswell, Marietta, Cumming",
    },
    niches: ["trucking", "logistics", "construction", "realestate", "cleaning"],
    nearby: ["charlotte", "jacksonville", "miami"],
  },

  // ── North Carolina ────────────────────────────────────────
  {
    slug: "charlotte",
    region: "north-carolina",
    name: { ru: "Шарлотт", uk: "Шарлотт", en: "Charlotte" },
    in: { ru: "в Шарлотте", uk: "у Шарлотті", en: "in Charlotte" },
    community: {
      ru: "Шарлотт за последние годы стал одним из главных направлений для славянских семей, переезжающих с запада и севера. Новые дома строятся быстрее, чем появляются подрядчики, которые говорят с клиентом на его языке.",
      uk: "Шарлотт за останні роки став одним із головних напрямків для слов'янських родин, що переїжджають із заходу та півночі. Нові будинки будуються швидше, ніж з'являються підрядники, які говорять із клієнтом його мовою.",
      en: "Charlotte has become one of the main destinations for Slavic families moving from the West and North. New homes go up faster than contractors who speak the client's language appear.",
    },
    areas: {
      ru: "Мэттьюс, Монро, Хантерсвилл, Конкорд, Форт-Милл (SC)",
      uk: "Меттьюс, Монро, Гантерсвілл, Конкорд, Форт-Мілл (SC)",
      en: "Matthews, Monroe, Huntersville, Concord, Fort Mill (SC)",
    },
    niches: ["construction", "cleaning", "trucking", "auto", "realestate"],
    nearby: ["atlanta", "jacksonville", "washington-dc"],
  },

  // ── Arizona ───────────────────────────────────────────────
  {
    slug: "phoenix",
    region: "arizona",
    name: { ru: "Финикс", uk: "Фінікс", en: "Phoenix" },
    in: { ru: "в Финиксе", uk: "у Фініксі", en: "in Phoenix" },
    community: {
      ru: "Скоттсдейл, Глендейл, Пеория и Чандлер собирают тех, кто уехал из Калифорнии за более дешёвым домом. Новым домовладельцам нужны кондиционеры, бассейны, ремонт и уборка, и спрос на мастеров, говорящих по-русски и по-украински, пока выше предложения.",
      uk: "Скоттсдейл, Глендейл, Пеорія та Чендлер збирають тих, хто поїхав із Каліфорнії за дешевшим будинком. Новим власникам будинків потрібні кондиціонери, басейни, ремонт і прибирання, і попит на майстрів, що говорять українською та російською, поки вищий за пропозицію.",
      en: "Scottsdale, Glendale, Peoria and Chandler gather people who left California for a cheaper house. New homeowners need AC, pools, remodeling and cleaning, and demand for pros who speak Russian or Ukrainian still beats supply.",
    },
    areas: {
      ru: "Скоттсдейл, Глендейл, Пеория, Чандлер, Меса",
      uk: "Скоттсдейл, Глендейл, Пеорія, Чендлер, Меса",
      en: "Scottsdale, Glendale, Peoria, Chandler, Mesa",
    },
    niches: ["construction", "cleaning", "realestate", "trucking", "auto"],
    nearby: ["las-vegas", "los-angeles", "denver"],
  },

  // ── Nevada ────────────────────────────────────────────────
  {
    slug: "las-vegas",
    region: "nevada",
    name: { ru: "Лас-Вегас", uk: "Лас-Вегас", en: "Las Vegas" },
    in: { ru: "в Лас-Вегасе", uk: "у Лас-Вегасі", en: "in Las Vegas" },
    community: {
      ru: "Хендерсон и Саммерлин, это районы, где живут переехавшие из Калифорнии и с Восточного побережья ради отсутствия налога штата на доходы. Траковые компании регистрируются здесь по той же причине, а вокруг растут ремонт, клининг и недвижимость.",
      uk: "Гендерсон і Саммерлін, це райони, де живуть ті, хто переїхав із Каліфорнії та Східного узбережжя через відсутність податку штату на доходи. Тракові компанії реєструються тут із тієї ж причини, а довкола ростуть ремонт, клінінг і нерухомість.",
      en: "Henderson and Summerlin are where people from California and the East Coast settle for no state income tax. Trucking companies register here for the same reason, and remodeling, cleaning and real estate grow around them.",
    },
    areas: {
      ru: "Хендерсон, Саммерлин, Норт-Лас-Вегас, Энтерпрайз",
      uk: "Гендерсон, Саммерлін, Норт-Лас-Вегас, Ентерпрайз",
      en: "Henderson, Summerlin, North Las Vegas, Enterprise",
    },
    niches: ["trucking", "construction", "cleaning", "realestate", "beauty"],
    nearby: ["phoenix", "los-angeles", "denver"],
  },

  // ── D.C. ──────────────────────────────────────────────────
  {
    slug: "washington-dc",
    region: "district-of-columbia",
    name: { ru: "Вашингтон", uk: "Вашингтон", en: "Washington, D.C." },
    in: { ru: "в Вашингтоне", uk: "у Вашингтоні", en: "in Washington, D.C." },
    community: {
      ru: "Посольство Украины, украинский православный собор Святого Андрея в Силвер-Спринге, русскоязычные семьи в Роквилле, Бетесде и Северной Вирджинии. Клиенты здесь работают в госструктурах и международных организациях и выбирают того, кто выглядит надёжно и отвечает профессионально.",
      uk: "Посольство України, український православний собор Святого Андрія в Сілвер-Спрінгу, російськомовні родини в Роквіллі, Бетесді та Північній Вірджинії. Клієнти тут працюють у держструктурах і міжнародних організаціях та обирають того, хто виглядає надійно й відповідає професійно.",
      en: "The Embassy of Ukraine, St. Andrew Ukrainian Orthodox Cathedral in Silver Spring, Russian-speaking families in Rockville, Bethesda and Northern Virginia. Clients work for government and international organizations and pick whoever looks reliable and answers professionally.",
    },
    areas: {
      ru: "Силвер-Спринг, Роквилл, Бетесда, Гейтерсберг, Фэйрфакс, Арлингтон",
      uk: "Сілвер-Спрінг, Роквілл, Бетесда, Гейтерсберг, Ферфакс, Арлінгтон",
      en: "Silver Spring, Rockville, Bethesda, Gaithersburg, Fairfax, Arlington",
    },
    niches: ["legal", "medical", "realestate", "education", "tax"],
    nearby: ["philadelphia", "new-york-city", "charlotte"],
  },

  // ── United Kingdom ────────────────────────────────────────
  {
    slug: "london",
    region: "united-kingdom",
    name: { ru: "Лондон", uk: "Лондон", en: "London" },
    in: { ru: "в Лондоне", uk: "у Лондоні", en: "in London" },
    community: {
      ru: "Русскоязычный Лондон держится вокруг Кенсингтона, Челси и северо-западных районов, а украинская жизнь вокруг собора и клубов в центре и новых семей по программе Homes for Ukraine по всему городу. Клик в Google Ads здесь стоит дорого, поэтому кампания должна быть точной с первого дня.",
      uk: "Російськомовний Лондон тримається довкола Кенсінгтона, Челсі та північно-західних районів, а українське життя довкола собору й клубів у центрі та нових родин за програмою Homes for Ukraine по всьому місту. Клік у Google Ads тут дорогий, тож кампанія має бути точною з першого дня.",
      en: "Russian-speaking London centers on Kensington, Chelsea and the north-west, while Ukrainian life gathers around the cathedral and clubs in the center and the Homes for Ukraine families across the city. Google Ads clicks are expensive here, so a campaign has to be precise from day one.",
    },
    areas: {
      ru: "Кенсингтон, Челси, Хэмпстед, Финчли, Илинг, Канэри-Уорф",
      uk: "Кенсінгтон, Челсі, Гемпстед, Фінчлі, Ілінг, Канері-Ворф",
      en: "Kensington, Chelsea, Hampstead, Finchley, Ealing, Canary Wharf",
    },
    niches: ["legal", "realestate", "beauty", "education", "tax", "it"],
    nearby: ["dublin", "berlin", "lisbon"],
  },

  // ── Germany ───────────────────────────────────────────────
  {
    slug: "berlin",
    region: "germany",
    name: { ru: "Берлин", uk: "Берлін", en: "Berlin" },
    in: { ru: "в Берлине", uk: "у Берліні", en: "in Berlin" },
    community: {
      ru: "Шарлоттенбург, который с двадцатых годов прошлого века называют «Шарлоттенградом», Марцан-Хеллерсдорф с семьями переселенцев и украинцы, приехавшие после 2022 года, по всему городу. Бизнесу нужен сайт на родном и немецком языке, с Impressum и правильным баннером cookies.",
      uk: "Шарлоттенбург, який ще з двадцятих років минулого століття називають «Шарлоттенградом», Марцан-Геллерсдорф із родинами переселенців і українці, що приїхали після 2022 року, по всьому місту. Бізнесу потрібен сайт рідною та німецькою мовами, з Impressum і правильним банером cookies.",
      en: "Charlottenburg, nicknamed \"Charlottengrad\" since the 1920s, Marzahn-Hellersdorf with its families of resettlers, and Ukrainians who arrived after 2022 across the city. Businesses need a site in their language and in German, with an Impressum and a proper cookie banner.",
    },
    areas: {
      ru: "Шарлоттенбург, Вильмерсдорф, Марцан-Хеллерсдорф, Лихтенберг, Шпандау",
      uk: "Шарлоттенбург, Вільмерсдорф, Марцан-Геллерсдорф, Ліхтенберг, Шпандау",
      en: "Charlottenburg, Wilmersdorf, Marzahn-Hellersdorf, Lichtenberg, Spandau",
    },
    niches: ["medical", "legal", "restaurants", "beauty", "it", "education"],
    langs: ["de"],
    nearby: ["munich", "warsaw", "prague", "vienna"],
  },
  {
    slug: "munich",
    region: "germany",
    name: { ru: "Мюнхен", uk: "Мюнхен", en: "Munich" },
    in: { ru: "в Мюнхене", uk: "у Мюнхені", en: "in Munich" },
    community: {
      ru: "В Мюнхене исторически большая украинская община со своими приходами и организациями, а сейчас и много новых семей. Город дорогой, клиенты платёжеспособные, а немецкий рынок требует аккуратного сайта, отзывов и прозрачных условий.",
      uk: "У Мюнхені історично велика українська громада зі своїми парафіями та організаціями, а зараз і багато нових родин. Місто дороге, клієнти платоспроможні, а німецький ринок вимагає охайного сайту, відгуків і прозорих умов.",
      en: "Munich has a historically large Ukrainian community with its own parishes and organizations, plus many new families now. The city is expensive, clients can pay, and the German market expects a tidy site, reviews and clear terms.",
    },
    niches: ["medical", "dental", "legal", "it", "beauty"],
    langs: ["de"],
    nearby: ["berlin", "vienna", "prague", "milan"],
  },

  // ── Poland ────────────────────────────────────────────────
  {
    slug: "warsaw",
    region: "poland",
    name: { ru: "Варшава", uk: "Варшава", en: "Warsaw" },
    in: { ru: "в Варшаве", uk: "у Варшаві", en: "in Warsaw" },
    community: {
      ru: "В Варшаве живёт больше украинцев, чем в любом другом городе ЕС, и многие уже открыли свои компании: ремонт, бьюти, логистика, IT, общепит. Им нужен сайт на украинском и польском и реклама, которая работает на оба рынка.",
      uk: "У Варшаві живе більше українців, ніж у будь-якому іншому місті ЄС, і багато хто вже відкрив свої компанії: ремонт, б'юті, логістика, IT, заклади харчування. Їм потрібні сайт українською та польською і реклама, що працює на обидва ринки.",
      en: "Warsaw has more Ukrainians than any other EU city, and many have opened companies: renovation, beauty, logistics, IT, food. They need a site in Ukrainian and Polish and ads that work for both markets.",
    },
    areas: {
      ru: "Воля, Мокотув, Прага-Пулноц, Белоленка, Урсус",
      uk: "Воля, Мокотув, Прага-Пулноц, Білоленка, Урсус",
      en: "Wola, Mokotów, Praga-Północ, Białołęka, Ursus",
    },
    niches: ["construction", "beauty", "logistics", "it", "restaurants", "legal"],
    langs: ["pl"],
    nearby: ["krakow", "wroclaw", "berlin", "prague"],
  },
  {
    slug: "krakow",
    region: "poland",
    name: { ru: "Краков", uk: "Краків", en: "Kraków" },
    in: { ru: "в Кракове", uk: "у Кракові", en: "in Kraków" },
    community: {
      ru: "Краков, это студенты, айтишники и семьи, которые выбрали город ради университетов и спокойной жизни. Здесь много украинских бьюти-студий, кафе и сервисных компаний, и многие уже упёрлись в потолок сарафанного радио.",
      uk: "Краків, це студенти, айтівці та родини, які обрали місто заради університетів і спокійного життя. Тут багато українських б'юті-студій, кав'ярень і сервісних компаній, і багато хто вже вперся в стелю сарафанного радіо.",
      en: "Kraków is students, engineers and families who chose the city for its universities and calm life. There are many Ukrainian beauty studios, cafes and service companies, and many have hit the ceiling of word of mouth.",
    },
    niches: ["beauty", "it", "education", "restaurants", "cleaning"],
    langs: ["pl"],
    nearby: ["warsaw", "wroclaw", "prague", "vienna"],
  },
  {
    slug: "wroclaw",
    region: "poland",
    name: { ru: "Вроцлав", uk: "Вроцлав", en: "Wrocław" },
    in: { ru: "во Вроцлаве", uk: "у Вроцлаві", en: "in Wrocław" },
    community: {
      ru: "Вроцлав держит одну из самых высоких долей украинцев среди крупных польских городов: заводы, логистика, IT. Украинский бизнес здесь давно вышел за пределы своей общины и конкурирует с польским, а значит, нужен двуязычный сайт и нормальная реклама.",
      uk: "Вроцлав має одну з найвищих часток українців серед великих польських міст: заводи, логістика, IT. Український бізнес тут давно вийшов за межі своєї громади й конкурує з польським, а отже, потрібні двомовний сайт і нормальна реклама.",
      en: "Wrocław has one of the highest shares of Ukrainians among large Polish cities: factories, logistics, IT. Ukrainian businesses here compete with Polish ones beyond their own community, so they need a bilingual site and proper ads.",
    },
    niches: ["logistics", "construction", "it", "beauty", "auto"],
    langs: ["pl"],
    nearby: ["warsaw", "krakow", "berlin", "prague"],
  },

  // ── Czech Republic ────────────────────────────────────────
  {
    slug: "prague",
    region: "czech-republic",
    name: { ru: "Прага", uk: "Прага", en: "Prague" },
    in: { ru: "в Праге", uk: "у Празі", en: "in Prague" },
    community: {
      ru: "Прага приняла десятки тысяч украинцев, а русскоязычная Прага живёт здесь ещё с девяностых. Ремонт, клининг, бьюти, логистика и юридические услуги: клиенты ищут на родном языке, а работать часто приходится и на чехов.",
      uk: "Прага прийняла десятки тисяч українців, а російськомовна Прага живе тут ще з дев'яностих. Ремонт, клінінг, б'юті, логістика та юридичні послуги: клієнти шукають рідною мовою, а працювати часто доводиться і на чехів.",
      en: "Prague took in tens of thousands of Ukrainians, and Russian-speaking Prague has been here since the nineties. Renovation, cleaning, beauty, logistics and legal services: clients search in their language, and businesses often serve Czechs too.",
    },
    niches: ["construction", "cleaning", "beauty", "legal", "logistics", "realestate"],
    langs: ["cs"],
    nearby: ["vienna", "berlin", "wroclaw", "munich"],
  },

  // ── Austria ───────────────────────────────────────────────
  {
    slug: "vienna",
    region: "austria",
    name: { ru: "Вена", uk: "Відень", en: "Vienna" },
    in: { ru: "в Вене", uk: "у Відні", en: "in Vienna" },
    community: {
      ru: "Вена давно живёт с русскоязычной общиной, а после 2022 года в город приехало много украинских семей. Рынок немецкоязычный и консервативный: клиент ждёт аккуратного сайта, точных цен и записи онлайн.",
      uk: "Відень давно живе з російськомовною громадою, а після 2022 року до міста приїхало багато українських родин. Ринок німецькомовний і консервативний: клієнт чекає охайного сайту, точних цін і запису онлайн.",
      en: "Vienna has long had a Russian-speaking community, and many Ukrainian families arrived after 2022. The market is German-speaking and conservative: clients expect a tidy site, exact prices and online booking.",
    },
    niches: ["medical", "beauty", "legal", "realestate", "education"],
    langs: ["de"],
    nearby: ["munich", "prague", "krakow", "milan"],
  },

  // ── Ireland ───────────────────────────────────────────────
  {
    slug: "dublin",
    region: "ireland",
    name: { ru: "Дублин", uk: "Дублін", en: "Dublin" },
    in: { ru: "в Дублине", uk: "у Дубліні", en: "in Dublin" },
    community: {
      ru: "Дублин, это европейские офисы Google, Meta и сотен IT-компаний, и в них работает много украинцев и русскоязычных. К ним добавились семьи, которые приехали после 2022 года. Рынок англоязычный, поэтому реклама на родном языке почти без конкурентов.",
      uk: "Дублін, це європейські офіси Google, Meta та сотень IT-компаній, і в них працює багато українців і російськомовних. До них додалися родини, що приїхали після 2022 року. Ринок англомовний, тож реклама рідною мовою майже без конкурентів.",
      en: "Dublin is the European home of Google, Meta and hundreds of tech companies, with many Ukrainians and Russian speakers on staff, joined by families who arrived after 2022. The market speaks English, so ads in their own language have almost no competition.",
    },
    niches: ["it", "beauty", "cleaning", "education", "construction"],
    nearby: ["london", "lisbon"],
  },

  // ── Spain ─────────────────────────────────────────────────
  {
    slug: "barcelona",
    region: "spain",
    name: { ru: "Барселона", uk: "Барселона", en: "Barcelona" },
    in: { ru: "в Барселоне", uk: "у Барселоні", en: "in Barcelona" },
    community: {
      ru: "Барселона собирает айтишников, цифровых кочевников и предпринимателей, а Каталония в целом одна из главных точек украинской общины Испании. Бизнесу здесь нужен сайт сразу на нескольких языках, включая испанский и английский.",
      uk: "Барселона збирає айтівців, цифрових кочівників і підприємців, а Каталонія загалом одна з головних точок української громади Іспанії. Бізнесу тут потрібен сайт одразу кількома мовами, зокрема іспанською та англійською.",
      en: "Barcelona gathers engineers, digital nomads and founders, and Catalonia is one of the main centers of Spain's Ukrainian community. Businesses need a site in several languages at once, including Spanish and English.",
    },
    niches: ["it", "realestate", "beauty", "restaurants", "legal"],
    langs: ["es"],
    nearby: ["alicante", "lisbon", "milan"],
  },
  {
    slug: "alicante",
    region: "spain",
    name: { ru: "Аликанте и Коста-Бланка", uk: "Аліканте та Коста-Бланка", en: "Alicante and Costa Blanca" },
    in: { ru: "в Аликанте и на Коста-Бланке", uk: "в Аліканте та на Коста-Бланці", en: "in Alicante and on the Costa Blanca" },
    community: {
      ru: "Торревьеха, Аликанте, Бенидорм и Ориуэла-Коста десятилетиями притягивают русскоязычных покупателей жилья у моря, а после 2022 года здесь осели и тысячи украинских семей. Недвижимость, ремонт, юристы и школы, вот что здесь ищут на родном языке.",
      uk: "Торрев'єха, Аліканте, Бенідорм і Оріуела-Коста десятиліттями притягують російськомовних покупців житла біля моря, а після 2022 року тут осіли й тисячі українських родин. Нерухомість, ремонт, юристи та школи, ось що тут шукають рідною мовою.",
      en: "Torrevieja, Alicante, Benidorm and Orihuela Costa have drawn Russian-speaking buyers of seaside homes for decades, and thousands of Ukrainian families settled here after 2022. Real estate, renovation, lawyers and schools are what people search for in their own language.",
    },
    areas: {
      ru: "Торревьеха, Аликанте, Бенидорм, Ориуэла-Коста, Эльче",
      uk: "Торрев'єха, Аліканте, Бенідорм, Оріуела-Коста, Ельче",
      en: "Torrevieja, Alicante, Benidorm, Orihuela Costa, Elche",
    },
    niches: ["realestate", "construction", "legal", "education", "travel"],
    langs: ["es"],
    nearby: ["barcelona", "lisbon"],
  },

  // ── Portugal ──────────────────────────────────────────────
  {
    slug: "lisbon",
    region: "portugal",
    name: { ru: "Лиссабон", uk: "Лісабон", en: "Lisbon" },
    in: { ru: "в Лиссабоне", uk: "у Лісабоні", en: "in Lisbon" },
    community: {
      ru: "Украинская община в Португалии появилась ещё в двухтысячных, а в последние годы Лиссабон и Кашкайш стали домом для русскоязычных айтишников и предпринимателей. Своего бизнеса на родном языке пока немного, и места в поиске свободны.",
      uk: "Українська громада в Португалії з'явилася ще у двотисячних, а останніми роками Лісабон і Кашкайш стали домом для російськомовних айтівців і підприємців. Свого бізнесу рідною мовою поки небагато, і місця в пошуку вільні.",
      en: "Portugal's Ukrainian community dates back to the 2000s, and in recent years Lisbon and Cascais became home to Russian-speaking engineers and founders. There are still few businesses serving them in their language, and search positions are open.",
    },
    areas: {
      ru: "Кашкайш, Оэйраш, Алмада, Синтра",
      uk: "Кашкайш, Оейраш, Алмада, Сінтра",
      en: "Cascais, Oeiras, Almada, Sintra",
    },
    niches: ["it", "realestate", "construction", "legal", "beauty"],
    langs: ["pt"],
    nearby: ["barcelona", "alicante", "london"],
  },

  // ── Italy ─────────────────────────────────────────────────
  {
    slug: "milan",
    region: "italy",
    name: { ru: "Милан", uk: "Мілан", en: "Milan" },
    in: { ru: "в Милане", uk: "у Мілані", en: "in Milan" },
    community: {
      ru: "Ломбардия, один из главных центров украинской общины Италии: уход за пожилыми, бытовые услуги, посылки и автобусы домой. Рядом с ними работают русскоязычные специалисты в моде, дизайне и недвижимости. Сайт нужен на родном и итальянском.",
      uk: "Ломбардія, один із головних центрів української громади Італії: догляд за літніми, побутові послуги, посилки й автобуси додому. Поруч працюють російськомовні фахівці в моді, дизайні та нерухомості. Сайт потрібен рідною та італійською.",
      en: "Lombardy is one of the main centers of Italy's Ukrainian community: elder care, home services, parcels and buses home. Russian-speaking professionals work alongside in fashion, design and real estate. Sites need the native language and Italian.",
    },
    niches: ["homecare", "logistics", "travel", "beauty", "realestate"],
    langs: ["it"],
    nearby: ["munich", "vienna", "barcelona"],
  },
];

export function getCity(region: string, slug: string): GeoCity | undefined {
  return CITIES.find((c) => c.region === region && c.slug === slug);
}

export function citiesIn(region: string): GeoCity[] {
  return CITIES.filter((c) => c.region === region);
}

export function citiesBySlug(slugs: string[]): GeoCity[] {
  return slugs
    .map((s) => CITIES.find((c) => c.slug === s))
    .filter((c): c is GeoCity => Boolean(c));
}
