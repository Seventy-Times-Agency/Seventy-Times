import type { GeoRegion } from "./types";

// US states (and DC) and European countries that have at least one city
// page. A region page lists its cities, so a region without cities is
// not added here.
export const REGIONS: readonly GeoRegion[] = [
  // ── USA ───────────────────────────────────────────────────
  {
    slug: "new-york",
    market: "usa",
    kind: "state",
    name: { ru: "Нью-Йорк (штат)", uk: "Нью-Йорк (штат)", en: "New York State" },
    in: { ru: "в штате Нью-Йорк", uk: "у штаті Нью-Йорк", en: "in New York State" },
    note: {
      ru: "Самая большая русскоязычная община США живёт в Нью-Йорке, а украинская история штата идёт от Ист-Виллиджа до Рочестера и Баффало. Конкуренция за клиента здесь самая плотная в стране, поэтому выигрывает тот, кого находят в поиске первым.",
      uk: "Найбільша російськомовна громада США живе в Нью-Йорку, а українська історія штату тягнеться від Іст-Віллиджу до Рочестера й Баффало. Конкуренція за клієнта тут найщільніша в країні, тож виграє той, кого першим знаходять у пошуку.",
      en: "New York has the largest Russian-speaking community in the US and a Ukrainian story that runs from the East Village to Rochester and Buffalo. Competition for clients is the densest in the country, so the business found first in search wins.",
    },
  },
  {
    slug: "new-jersey",
    market: "usa",
    kind: "state",
    name: { ru: "Нью-Джерси", uk: "Нью-Джерсі", en: "New Jersey" },
    in: { ru: "в Нью-Джерси", uk: "у Нью-Джерсі", en: "in New Jersey" },
    note: {
      ru: "Северный Нью-Джерси давно стал продолжением нью-йоркской общины: здесь живут семьи, которые переехали из Бруклина ради домов и школ, и здесь же их врачи, юристы и подрядчики.",
      uk: "Північний Нью-Джерсі давно став продовженням нью-йоркської громади: тут живуть родини, що переїхали з Брукліна заради будинків і шкіл, і тут же їхні лікарі, юристи та підрядники.",
      en: "Northern New Jersey has long been an extension of the New York community: families who left Brooklyn for houses and schools live here, along with their doctors, lawyers and contractors.",
    },
  },
  {
    slug: "california",
    market: "usa",
    kind: "state",
    name: { ru: "Калифорния", uk: "Каліфорнія", en: "California" },
    in: { ru: "в Калифорнии", uk: "у Каліфорнії", en: "in California" },
    note: {
      ru: "В Калифорнии три разных рынка: Лос-Анджелес с бизнесом в Западном Голливуде и долине, Сакраменто с одной из крупнейших славянских общин страны и Область залива с IT.",
      uk: "У Каліфорнії три різні ринки: Лос-Анджелес із бізнесом у Західному Голлівуді та долині, Сакраменто з однією з найбільших слов'янських громад країни і Затока з IT.",
      en: "California is three different markets: Los Angeles with businesses in West Hollywood and the Valley, Sacramento with one of the country's largest Slavic communities, and the Bay Area with tech.",
    },
  },
  {
    slug: "washington",
    market: "usa",
    kind: "state",
    name: { ru: "Вашингтон (штат)", uk: "Вашингтон (штат)", en: "Washington State" },
    in: { ru: "в штате Вашингтон", uk: "у штаті Вашингтон", en: "in Washington State" },
    note: {
      ru: "Тихоокеанский Северо-Запад, одна из главных точек притяжения для украинских и русскоязычных семей в США: от пригородов Сиэтла до Спокана. Много семейного бизнеса в строительстве, траках и клининге.",
      uk: "Тихоокеанський Північний Захід, одна з головних точок тяжіння для українських і російськомовних родин у США: від передмість Сіетла до Спокена. Багато сімейного бізнесу в будівництві, траках і клінінгу.",
      en: "The Pacific Northwest is one of the main destinations for Ukrainian and Russian-speaking families in the US, from the Seattle suburbs to Spokane, with many family businesses in construction, trucking and cleaning.",
    },
  },
  {
    slug: "oregon",
    market: "usa",
    kind: "state",
    name: { ru: "Орегон", uk: "Орегон", en: "Oregon" },
    in: { ru: "в Орегоне", uk: "в Орегоні", en: "in Oregon" },
    note: {
      ru: "Портленд и его пригороды вместе с соседним Ванкувером (штат Вашингтон) образуют большую славянскую общину со своими церквями, магазинами и подрядчиками.",
      uk: "Портленд і його передмістя разом із сусіднім Ванкувером (штат Вашингтон) утворюють велику слов'янську громаду зі своїми церквами, магазинами та підрядниками.",
      en: "Portland and its suburbs, together with neighboring Vancouver, WA, form a large Slavic community with its own churches, stores and contractors.",
    },
  },
  {
    slug: "illinois",
    market: "usa",
    kind: "state",
    name: { ru: "Иллинойс", uk: "Іллінойс", en: "Illinois" },
    in: { ru: "в Иллинойсе", uk: "в Іллінойсі", en: "in Illinois" },
    note: {
      ru: "Чикаго и северные пригороды: старый Украинский квартал в городе и русскоязычные районы вроде Баффало-Гроув и Уилинга. Здесь много траковых компаний, и за водителей тут идёт настоящая борьба.",
      uk: "Чикаго і північні передмістя: старе Українське село в місті та російськомовні райони на кшталт Баффало-Гров і Вілінга. Тут багато тракових компаній, і за водіїв тут іде справжня боротьба.",
      en: "Chicago and its northern suburbs: the historic Ukrainian Village in the city and Russian-speaking areas such as Buffalo Grove and Wheeling. Trucking is big here, and companies compete hard for drivers.",
    },
  },
  {
    slug: "pennsylvania",
    market: "usa",
    kind: "state",
    name: { ru: "Пенсильвания", uk: "Пенсільванія", en: "Pennsylvania" },
    in: { ru: "в Пенсильвании", uk: "у Пенсільванії", en: "in Pennsylvania" },
    note: {
      ru: "Филадельфия держит одну из старейших украинских общин Америки и большой русскоязычный северо-восток города. Клиенты здесь выбирают по рекомендациям и отзывам, поэтому репутация в Google работает как реклама.",
      uk: "Філадельфія має одну з найстаріших українських громад Америки та великий російськомовний північний схід міста. Клієнти тут обирають за рекомендаціями й відгуками, тому репутація в Google працює як реклама.",
      en: "Philadelphia has one of America's oldest Ukrainian communities and a large Russian-speaking Northeast. Clients choose by referrals and reviews, so a Google reputation works like advertising.",
    },
  },
  {
    slug: "massachusetts",
    market: "usa",
    kind: "state",
    name: { ru: "Массачусетс", uk: "Массачусетс", en: "Massachusetts" },
    in: { ru: "в Массачусетсе", uk: "у Массачусетсі", en: "in Massachusetts" },
    note: {
      ru: "Бостон и его пригороды, это община врачей, учёных и айтишников. Клиент здесь привык к хорошему сервису и проверяет сайт, прежде чем позвонить.",
      uk: "Бостон і передмістя, це громада лікарів, науковців та айтівців. Клієнт тут звик до доброго сервісу й перевіряє сайт, перш ніж зателефонувати.",
      en: "Boston and its suburbs are a community of doctors, researchers and engineers. Clients here expect good service and check the website before they call.",
    },
  },
  {
    slug: "florida",
    market: "usa",
    kind: "state",
    name: { ru: "Флорида", uk: "Флорида", en: "Florida" },
    in: { ru: "во Флориде", uk: "у Флориді", en: "in Florida" },
    note: {
      ru: "Флорида растёт быстрее всех: Санни-Айлс и Авентура на юге, крупная славянская община в Джексонвилле на севере. Много недвижимости, туризма и сервиса для тех, кто только переехал.",
      uk: "Флорида росте найшвидше: Санні-Айлс та Авентура на півдні, велика слов'янська громада в Джексонвіллі на півночі. Багато нерухомості, туризму й сервісу для тих, хто щойно переїхав.",
      en: "Florida is growing fastest: Sunny Isles and Aventura in the south, a large Slavic community in Jacksonville in the north, plenty of real estate, travel and services for newcomers.",
    },
  },
  {
    slug: "texas",
    market: "usa",
    kind: "state",
    name: { ru: "Техас", uk: "Техас", en: "Texas" },
    in: { ru: "в Техасе", uk: "у Техасі", en: "in Texas" },
    note: {
      ru: "Техас притягивает тех, кто переезжает из дорогих штатов: без подоходного налога штата, с работой в энергетике и IT. Община разбросана по пригородам, поэтому без рекламы и поиска её не собрать.",
      uk: "Техас притягує тих, хто переїжджає з дорогих штатів: без податку штату на доходи, з роботою в енергетиці та IT. Громада розкидана передмістями, тож без реклами й пошуку її не зібрати.",
      en: "Texas draws people moving from expensive states: no state income tax, jobs in energy and tech. The community is spread across suburbs, so ads and search are how you reach it.",
    },
  },
  {
    slug: "colorado",
    market: "usa",
    kind: "state",
    name: { ru: "Колорадо", uk: "Колорадо", en: "Colorado" },
    in: { ru: "в Колорадо", uk: "у Колорадо", en: "in Colorado" },
    note: {
      ru: "Денвер и пригороды на востоке и юге города: растущая община, где своих специалистов пока мало, а спрос на них есть.",
      uk: "Денвер і передмістя на сході та півдні міста: громада росте, своїх фахівців поки мало, а попит на них є.",
      en: "Denver and its eastern and southern suburbs: a growing community with few businesses of its own yet, and real demand for them.",
    },
  },
  {
    slug: "minnesota",
    market: "usa",
    kind: "state",
    name: { ru: "Миннесота", uk: "Міннесота", en: "Minnesota" },
    in: { ru: "в Миннесоте", uk: "у Міннесоті", en: "in Minnesota" },
    note: {
      ru: "Северо-восток Миннеаполиса исторически украинский, а после 2022 года в штат приехали новые семьи по программе U4U. Им нужны врачи, юристы, автосервисы и всё, что помогает обустроиться.",
      uk: "Північний схід Міннеаполіса історично український, а після 2022 року до штату приїхали нові родини за програмою U4U. Їм потрібні лікарі, юристи, автосервіси й усе, що допомагає облаштуватися.",
      en: "Northeast Minneapolis is historically Ukrainian, and new families arrived through U4U after 2022. They need doctors, lawyers, auto shops and everything that helps them settle in.",
    },
  },
  {
    slug: "ohio",
    market: "usa",
    kind: "state",
    name: { ru: "Огайо", uk: "Огайо", en: "Ohio" },
    in: { ru: "в Огайо", uk: "в Огайо", en: "in Ohio" },
    note: {
      ru: "В пригороде Кливленда Парме есть официально названный Украинский квартал на State Road. Это одна из самых сплочённых общин Среднего Запада.",
      uk: "У передмісті Клівленда Пармі є офіційно названий Український квартал на State Road. Це одна з найзгуртованіших громад Середнього Заходу.",
      en: "The Cleveland suburb of Parma has an officially designated Ukrainian Village on State Road, one of the most close-knit communities in the Midwest.",
    },
  },
  {
    slug: "michigan",
    market: "usa",
    kind: "state",
    name: { ru: "Мичиган", uk: "Мічиган", en: "Michigan" },
    in: { ru: "в Мичигане", uk: "у Мічигані", en: "in Michigan" },
    note: {
      ru: "Метро Детройта: Уоррен, Хамтрамк, Стерлинг-Хайтс. Украинские приходы и культурный центр, автоиндустрия и много семейного бизнеса в ремонте и сервисе.",
      uk: "Метро Детройта: Воррен, Гемтрамк, Стерлінг-Гайтс. Українські парафії та культурний центр, автоіндустрія і багато сімейного бізнесу в ремонті та сервісі.",
      en: "Metro Detroit: Warren, Hamtramck, Sterling Heights. Ukrainian parishes and a cultural center, the auto industry and many family businesses in repair and services.",
    },
  },
  {
    slug: "georgia",
    market: "usa",
    kind: "state",
    name: { ru: "Джорджия", uk: "Джорджія", en: "Georgia" },
    in: { ru: "в Джорджии", uk: "у Джорджії", en: "in Georgia" },
    note: {
      ru: "Атланта собирает переезжающих с северо-востока: дешевле жильё, больше места для бизнеса. Русскоязычная и украинская община растёт в северных пригородах.",
      uk: "Атланта збирає тих, хто переїжджає з північного сходу: дешевше житло, більше місця для бізнесу. Російськомовна та українська громада росте в північних передмістях.",
      en: "Atlanta draws people moving from the Northeast for cheaper housing and room to grow a business. The Russian-speaking and Ukrainian community is growing in the northern suburbs.",
    },
  },
  {
    slug: "north-carolina",
    market: "usa",
    kind: "state",
    name: { ru: "Северная Каролина", uk: "Північна Кароліна", en: "North Carolina" },
    in: { ru: "в Северной Каролине", uk: "у Північній Кароліні", en: "in North Carolina" },
    note: {
      ru: "Шарлотт и окрестности быстро превратились в новый центр славянских семей на юго-востоке. Бизнесов, которые обслуживают общину на её языке, пока меньше, чем спроса.",
      uk: "Шарлотт і околиці швидко стали новим центром слов'янських родин на південному сході. Бізнесів, що обслуговують громаду її мовою, поки менше, ніж попиту.",
      en: "Charlotte and its surroundings quickly became a new center for Slavic families in the Southeast. There are still fewer businesses serving them in their language than there is demand.",
    },
  },
  {
    slug: "arizona",
    market: "usa",
    kind: "state",
    name: { ru: "Аризона", uk: "Аризона", en: "Arizona" },
    in: { ru: "в Аризоне", uk: "в Аризоні", en: "in Arizona" },
    note: {
      ru: "Финикс и его пригороды растут за счёт переезжающих из Калифорнии. Строительство, недвижимость и сервис для новых домовладельцев здесь главные ниши.",
      uk: "Фінікс і передмістя ростуть за рахунок тих, хто переїжджає з Каліфорнії. Будівництво, нерухомість і сервіс для нових власників будинків тут головні ніші.",
      en: "Phoenix and its suburbs grow on people moving from California. Construction, real estate and services for new homeowners are the main niches.",
    },
  },
  {
    slug: "nevada",
    market: "usa",
    kind: "state",
    name: { ru: "Невада", uk: "Невада", en: "Nevada" },
    in: { ru: "в Неваде", uk: "у Неваді", en: "in Nevada" },
    note: {
      ru: "Лас-Вегас, это не только казино: сюда переезжают ради налогов и цен на жильё, и вокруг этого растёт бизнес в траках, строительстве и сервисе.",
      uk: "Лас-Вегас, це не лише казино: сюди переїжджають заради податків і цін на житло, і довкола цього росте бізнес у траках, будівництві та сервісі.",
      en: "Las Vegas is more than casinos: people move here for taxes and housing prices, and businesses in trucking, construction and services grow around them.",
    },
  },
  {
    slug: "district-of-columbia",
    market: "usa",
    kind: "state",
    name: { ru: "Вашингтон, округ Колумбия", uk: "Вашингтон, округ Колумбія", en: "Washington, D.C." },
    in: { ru: "в Вашингтоне (округ Колумбия)", uk: "у Вашингтоні (округ Колумбія)", en: "in Washington, D.C." },
    note: {
      ru: "Столичный регион вместе с пригородами Мэриленда и Вирджинии: дипломаты, специалисты международных организаций, юристы и врачи. Клиенты платёжеспособные и требовательные.",
      uk: "Столичний регіон разом із передмістями Меріленду та Вірджинії: дипломати, фахівці міжнародних організацій, юристи й лікарі. Клієнти платоспроможні та вимогливі.",
      en: "The capital region with suburban Maryland and Virginia: diplomats, staff of international organizations, lawyers and doctors. Clients with money and high standards.",
    },
  },

  // ── Europe ────────────────────────────────────────────────
  {
    slug: "united-kingdom",
    market: "europe",
    kind: "country",
    name: { ru: "Великобритания", uk: "Велика Британія", en: "United Kingdom" },
    in: { ru: "в Великобритании", uk: "у Великій Британії", en: "in the United Kingdom" },
    note: {
      ru: "После 2022 года в Великобританию по программам для украинцев приехали десятки тысяч людей, а русскоязычный Лондон существовал задолго до этого. Рынок дорогой, и реклама должна окупаться с первого месяца.",
      uk: "Після 2022 року до Великої Британії за програмами для українців приїхали десятки тисяч людей, а російськомовний Лондон існував задовго до цього. Ринок дорогий, і реклама має окупатися з першого місяця.",
      en: "Since 2022 tens of thousands of Ukrainians came to the UK through visa schemes, and Russian-speaking London existed long before that. The market is expensive, so ads have to pay back from month one.",
    },
  },
  {
    slug: "germany",
    market: "europe",
    kind: "country",
    name: { ru: "Германия", uk: "Німеччина", en: "Germany" },
    in: { ru: "в Германии", uk: "у Німеччині", en: "in Germany" },
    note: {
      ru: "В Германии одна из самых больших русскоязычных общин Европы и одна из крупнейших украинских после 2022 года. Сайту здесь обязательно нужны Impressum и согласие на cookies по DSGVO, иначе это риск штрафа, а не просто недочёт.",
      uk: "У Німеччині одна з найбільших російськомовних громад Європи та одна з найбільших українських після 2022 року. Сайту тут обов'язково потрібні Impressum і згода на cookies за DSGVO, інакше це ризик штрафу, а не просто недолік.",
      en: "Germany has one of Europe's largest Russian-speaking communities and one of its largest Ukrainian ones since 2022. A site here must have an Impressum and DSGVO cookie consent; skipping them is a fine risk, not a cosmetic gap.",
    },
  },
  {
    slug: "poland",
    market: "europe",
    kind: "country",
    name: { ru: "Польша", uk: "Польща", en: "Poland" },
    in: { ru: "в Польше", uk: "у Польщі", en: "in Poland" },
    note: {
      ru: "Польша, крупнейший центр украинской жизни за пределами Украины. Украинцы здесь уже не только клиенты, но и владельцы тысяч компаний, которым нужно выйти и на польского покупателя.",
      uk: "Польща, найбільший центр українського життя поза Україною. Українці тут уже не лише клієнти, а й власники тисяч компаній, яким треба вийти і на польського покупця.",
      en: "Poland is the biggest center of Ukrainian life outside Ukraine. Ukrainians here are not just clients but owners of thousands of companies that also need to reach Polish buyers.",
    },
  },
  {
    slug: "czech-republic",
    market: "europe",
    kind: "country",
    name: { ru: "Чехия", uk: "Чехія", en: "Czech Republic" },
    in: { ru: "в Чехии", uk: "у Чехії", en: "in the Czech Republic" },
    note: {
      ru: "В Чехии одна из самых высоких в Европе долей украинцев на душу населения, и украинская диаспора здесь была большой ещё до 2022 года. Сайт и реклама обычно нужны сразу на украинском и чешском.",
      uk: "У Чехії одна з найвищих у Європі часток українців на душу населення, і українська діаспора тут була великою ще до 2022 року. Сайт і реклама зазвичай потрібні одразу українською та чеською.",
      en: "The Czech Republic has one of Europe's highest numbers of Ukrainians per capita, and the diaspora was large even before 2022. Sites and ads usually need Ukrainian and Czech from the start.",
    },
  },
  {
    slug: "austria",
    market: "europe",
    kind: "country",
    name: { ru: "Австрия", uk: "Австрія", en: "Austria" },
    in: { ru: "в Австрии", uk: "в Австрії", en: "in Austria" },
    note: {
      ru: "Вена, город с высоким уровнем жизни и немецкоязычным рынком. Русскоязычный и украинский бизнес здесь работает на два фронта: на свою общину и на австрийцев.",
      uk: "Відень, місто з високим рівнем життя та німецькомовним ринком. Російськомовний і український бізнес тут працює на два фронти: на свою громаду й на австрійців.",
      en: "Vienna is a high-income, German-speaking market. Russian-speaking and Ukrainian businesses here work two fronts: their own community and Austrians.",
    },
  },
  {
    slug: "ireland",
    market: "europe",
    kind: "country",
    name: { ru: "Ирландия", uk: "Ірландія", en: "Ireland" },
    in: { ru: "в Ирландии", uk: "в Ірландії", en: "in Ireland" },
    note: {
      ru: "Ирландия приняла одну из самых больших украинских общин относительно своего населения. Англоязычный рынок, где украинский бизнес только складывается и места в поиске ещё свободны.",
      uk: "Ірландія прийняла одну з найбільших українських громад відносно свого населення. Англомовний ринок, де український бізнес тільки складається і місця в пошуку ще вільні.",
      en: "Ireland took in one of the largest Ukrainian communities relative to its population. It is an English-speaking market where Ukrainian businesses are just forming and search positions are still open.",
    },
  },
  {
    slug: "spain",
    market: "europe",
    kind: "country",
    name: { ru: "Испания", uk: "Іспанія", en: "Spain" },
    in: { ru: "в Испании", uk: "в Іспанії", en: "in Spain" },
    note: {
      ru: "Украинская община в Испании одна из старейших в Западной Европе, а Коста-Бланка десятилетиями притягивает русскоязычных покупателей недвижимости. Сайту нужны испанский и английский рядом с родным языком.",
      uk: "Українська громада в Іспанії одна з найстаріших у Західній Європі, а Коста-Бланка десятиліттями притягує російськомовних покупців нерухомості. Сайту потрібні іспанська й англійська поруч із рідною мовою.",
      en: "Spain's Ukrainian community is one of the oldest in Western Europe, and the Costa Blanca has drawn Russian-speaking property buyers for decades. Sites need Spanish and English next to the native language.",
    },
  },
  {
    slug: "portugal",
    market: "europe",
    kind: "country",
    name: { ru: "Португалия", uk: "Португалія", en: "Portugal" },
    in: { ru: "в Португалии", uk: "у Португалії", en: "in Portugal" },
    note: {
      ru: "Украинцы давно входят в число крупнейших иностранных общин Португалии. Сейчас к ним добавились айтишники и предприниматели, которые переехали ради климата и налогового режима.",
      uk: "Українці давно серед найбільших іноземних громад Португалії. Тепер до них додалися айтівці та підприємці, що переїхали заради клімату й податкового режиму.",
      en: "Ukrainians have long been among Portugal's largest foreign communities, now joined by tech workers and founders who moved for the climate and the tax regime.",
    },
  },
  {
    slug: "italy",
    market: "europe",
    kind: "country",
    name: { ru: "Италия", uk: "Італія", en: "Italy" },
    in: { ru: "в Италии", uk: "в Італії", en: "in Italy" },
    note: {
      ru: "Украинская община в Италии одна из крупнейших в ЕС и сложилась задолго до 2022 года: уход за пожилыми, бытовые услуги, посылки домой. Теперь ей нужны и собственные бренды.",
      uk: "Українська громада в Італії одна з найбільших у ЄС і склалася задовго до 2022 року: догляд за літніми, побутові послуги, посилки додому. Тепер їй потрібні й власні бренди.",
      en: "Italy's Ukrainian community is one of the largest in the EU and formed long before 2022: elder care, home services, parcels home. Now it needs brands of its own.",
    },
  },
];

export function getRegion(slug: string): GeoRegion | undefined {
  return REGIONS.find((r) => r.slug === slug);
}
