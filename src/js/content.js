/*
 * ALL site text lives in this one file (kk / ru / en).
 * Presentation is in css/style.css, behaviour in js/app.js.
 *
 * HOW TO FILL: search this file for "FILL:" and replace the whole string
 * (including the word FILL:) with real text in all three languages.
 * Any string that still starts with "FILL:" is not shown on the page
 * (that list item or card is skipped). The automated check "no placeholders"
 * still fails until every FILL: string is replaced.
 * Lines marked "VERIFY" are sensible defaults; check they are true for you.
 * Never add a phone number, home address, grades or documents here.
 */
window.SITE = {
  links: {
    github: "https://github.com/aluanamalik",
    behance: "https://www.behance.net/aluanamalik",
    dprofile: "https://dprofile.ru/alulu",
    telegram: "https://t.me/em_ulula",
    teamRepo: "https://github.com/Ikmatsamal/smart-campus-room-checker"
  },
  defaultLang: "kk"
};

window.CONTENT = {
  /* ============================ ҚАЗАҚША ============================ */
  kk: {
    meta: {
      title: "Алуана Малик — UI/UX дизайнер, ҚБТУ студенті",
      description: "Алуана Маликтің жеке сайты: ҚБТУ студенті, UI/UX дизайнер, деректер инженериясына қызығады."
    },
    ui: { skip: "Мазмұнға өту", menu: "Мәзір", open: "Ашу", logoAlt: "Luna логотипі", logoWord: "luna" },
    nav: { education: "Білім", subjects: "Пәндер", activities: "Қызығушылықтар", projects: "Жобалар", plans: "Жоспарлар", contact: "Байланыс" },
    intro: {
      eyebrow: "ҚБТУ студенті · UI/UX дизайнер",
      hello: "Сәлем, мен",
      name: "Алуана",
      lead: "Алматыда тұрамын, ҚБТУ-да оқимын. Figma-да лендингтер, веб және мобильді интерфейстер жасаймын, ал қазір дизайнды деректермен — аналитика және деректер инженериясымен ұштастырып жүрмін.",
      ctaWork: "Жұмыстарымды көру",
      ctaContact: "Байланысу",
      imgAlt: "Абстрактілі сурет: дизайн терезесі, курсор және деректер диаграммасы",
      marquee: ["UI/UX дизайн", "Figma", "Лендингтер", "Мобильді интерфейстер", "SQL", "Деректер аналитикасы", "Деректер инженериясы", "AI көмегімен әзірлеу"]
    },
    education: {
      title: "Білім",
      items: [
        { when: "2022 — қазір", /* VERIFY years */ title: "Қазақстан-Британ техникалық университеті (ҚБТУ)", text: "FILL: мамандығыңыз (мысалы, «Ақпараттық жүйелер»), факультет — SITE" },
        { when: "Курс", title: "Skillbox — UI/UX дизайн", text: "UI/UX дизайн курсын аяқтадым: зерттеу, прототип, Figma-да интерфейс жобалау." },
        { when: "2023 — 2024", title: "Sulumodels модельдер мектебі", text: "Sulumodels модельдер мектебінде оқыдым." },
        { when: "FILL: жылдар", title: "FILL: бұрынғы мектебіңіз (атауы, қаласы)", text: "FILL: мектеп туралы бір сөйлем (мысалы, бағыты немесе есте қалған нәрсе)" }
      ]
    },
    subjects: {
      title: "Өткен пәндер",
      intro: "Оқу портфолиомнан таңдалған пәндер — бағаларсыз, тек не үйренгенім.",
      items: [
        { tag: "Дерекқор", title: "Дерекқорлар", text: "Реляциялық кестелер, SQL сұраулары және дерекқор жобалау." },
        { tag: "Алгоритмдер", title: "Алгоритмдер және деректер құрылымдары", text: "Сұрыптау, ағаштар, графтар және алгоритм күрделілігі." },
        { tag: "Тарих", title: "Қазақстан тарихы", text: "Қазақстанның ерте кезеңдерден бүгінгі күнге дейінгі тарихы." },
        { tag: "Сәулет", title: "Компьютерлік жүйелер архитектурасы", text: "Компьютердің аппараттық құралдары мен жүйелік құрауыштарының құрылымы." },
        { tag: "Статистика", title: "Статистика", text: "Деректерді жинау, талдау және түсіндіру." },
        { tag: "SE", title: "Software Engineering — Бағдарламалық жасақтаманы әзірлеу құралдары", text: "Бағдарламалық жасақтаманы құруға арналған құралдар мен әдістер." }
      ]
    },
    activities: {
      title: "Қызығушылықтар мен белсенділік",
      interestsTitle: "Қызығушылықтар",
      achievementsTitle: "Жетістіктер",
      extraTitle: "Сабақтан тыс",
      interests: ["UI/UX дизайн", "Figma", "Деректер аналитикасы", "Деректер инженериясы", "Хип-хоп", "Афро биі", "Тоқу"],
      achievements: [
        "Skillbox-та UI/UX дизайн курсын аяқтадым",
        "Behance және Dprofile-да дизайн портфолиосын жарияладым",
        "FILL: тағы бір жетістік (олимпиада, хакатон, сертификат т.б. — құжатсыз)"
      ],
      extra: [
        "ҚБТУ командалық жобасы: Smart Campus Room Checker-де тест жазу және код ревью",
        "Садақ ату"
      ]
    },
    projects: {
      title: "Жобалар",
      open: "Ашу ↗",
      items: [
        { tag: "Портфолио · Behance", title: "UI/UX кейстер", text: "Figma-да жасалған лендингтер, веб және мобильді интерфейстер.", link: "behance" },
        { tag: "Портфолио · Dprofile", title: "Дизайн профилі", text: "Жұмыстарымның екінші жинағы және дизайнер профилі.", link: "dprofile" },
        { tag: "Командалық жоба · GitHub", title: "Smart Campus Room Checker", text: "ҚБТУ практикасы: мен тест жаздым (0, 120, 121 минут шекаралары) және pull request-терді ревью жасадым.", link: "teamRepo" },
        { tag: "Осы сайт", title: "Жеке сайт (TSIS #01)", text: "Үш тілді статикалық сайт: өз дизайным, SVG графика, анимациялар, автотесттер.", link: "github" }
      ]
    },
    plans: {
      title: "Болашақ жоспарлар",
      items: [
        { title: "ҚБТУ-ды бітіру", text: "Бакалавриатты аяқтау." },
        { title: "Жапонияда тұру және жұмыс істеу", text: "Жапонияға қоныс аударып, сонда өмір сүру және жұмыс істеу." },
        { title: "Билеу және сүйікті ісіммен айналысу", text: "Биді жалғастырып, өзім шынымен жақсы көретін іске уақыт бөлу." }
      ]
    },
    contact: {
      title: "Байланыс",
      text: "Жоба, тағылымдама немесе бірлескен жұмыс туралы жазғыңыз келсе — кәсіби профильдерім арқылы хабарласыңыз.",
      labels: { github: "GitHub", behance: "Behance", dprofile: "Dprofile", telegram: "Telegram" }
    },
    privacy: {
      title: "Құпиялылық",
      text: "Бұл сайт cookie қолданбайды, деректер жинамайды және ешқандай форма жоқ. Браузерде тек таңдалған тіл (localStorage) сақталады. Мұнда телефон нөмірі, мекенжай, бағалар мен құжаттар әдейі жарияланбаған. Байланыс тек ашық кәсіби профильдер арқылы."
    },
    footer: { made: "Дизайн және код: Алуана Малик, AI көмекшісімен", top: "Жоғарыға ↑" }
  },

  /* ============================ РУССКИЙ ============================ */
  ru: {
    meta: {
      title: "Алуана Малик — UI/UX дизайнер, студентка КБТУ",
      description: "Личный сайт Алуаны Малик: студентка КБТУ, UI/UX дизайнер, интересуется инженерией данных."
    },
    ui: { skip: "Перейти к содержанию", menu: "Меню", open: "Открыть", logoAlt: "Логотип Luna", logoWord: "luna" },
    nav: { education: "Образование", subjects: "Предметы", activities: "Интересы", projects: "Проекты", plans: "Планы", contact: "Контакты" },
    intro: {
      eyebrow: "Студентка КБТУ · UI/UX дизайнер",
      hello: "Привет, я",
      name: "Алуана",
      lead: "Живу в Алматы и учусь в КБТУ. Создаю в Figma лендинги, веб- и мобильные интерфейсы, а сейчас соединяю дизайн с данными — аналитикой и инженерией данных.",
      ctaWork: "Смотреть работы",
      ctaContact: "Связаться",
      imgAlt: "Абстрактная иллюстрация: окно дизайна, курсор и диаграмма данных",
      marquee: ["UI/UX дизайн", "Figma", "Лендинги", "Мобильные интерфейсы", "SQL", "Аналитика данных", "Инженерия данных", "Разработка с AI"]
    },
    education: {
      title: "Образование",
      items: [
        { when: "2022 — сейчас", title: "Казахстанско-Британский технический университет (КБТУ)", text: "FILL: ваша специальность (например, «Информационные системы»), факультет — SITE" },
        { when: "Курс", title: "Skillbox — UI/UX дизайн", text: "Окончила курс UI/UX дизайна: исследования, прототипы, проектирование интерфейсов в Figma." },
        { when: "2023 — 2024", title: "Школа моделей Sulumodels", text: "Училась в школе моделей Sulumodels." },
        { when: "FILL: годы", title: "FILL: ваша школа (название, город)", text: "FILL: одно предложение о школе (профиль или что запомнилось)" }
      ]
    },
    subjects: {
      title: "Пройденные предметы",
      intro: "Избранное из учебного портфолио — без оценок, только то, чему я научилась.",
      items: [
        { tag: "Данные", title: "Базы данных", text: "Реляционные таблицы, SQL-запросы и проектирование баз данных." },
        { tag: "Алгоритмы", title: "Алгоритмы и структуры данных", text: "Сортировки, деревья, графы и оценка сложности алгоритмов." },
        { tag: "История", title: "История Казахстана", text: "История Казахстана от ранних периодов до современности." },
        { tag: "Архитектура", title: "Архитектура компьютерных систем", text: "Устройство аппаратного обеспечения и компонентов компьютерных систем." },
        { tag: "Статистика", title: "Статистика", text: "Сбор, анализ и интерпретация данных." },
        { tag: "SE", title: "Software Engineering — Инструментальные средства разработки программного обеспечения", text: "Инструменты и методы разработки программного обеспечения." }
      ]
    },
    activities: {
      title: "Интересы и активности",
      interestsTitle: "Интересы",
      achievementsTitle: "Достижения",
      extraTitle: "Вне учёбы",
      interests: ["UI/UX дизайн", "Figma", "Аналитика данных", "Инженерия данных", "Хип-хоп", "Афро-танцы", "Вязание"],
      achievements: [
        "Окончила курс UI/UX дизайна в Skillbox",
        "Опубликовала дизайн-портфолио на Behance и Dprofile",
        "FILL: ещё одно достижение (олимпиада, хакатон, сертификат и т.п. — без документов)"
      ],
      extra: [
        "Командный проект КБТУ: тесты и код-ревью в Smart Campus Room Checker",
        "Стрельба из лука"
      ]
    },
    projects: {
      title: "Проекты",
      open: "Открыть ↗",
      items: [
        { tag: "Портфолио · Behance", title: "UI/UX кейсы", text: "Лендинги, веб- и мобильные интерфейсы, сделанные в Figma.", link: "behance" },
        { tag: "Портфолио · Dprofile", title: "Профиль дизайнера", text: "Вторая подборка моих работ и профиль дизайнера.", link: "dprofile" },
        { tag: "Командный проект · GitHub", title: "Smart Campus Room Checker", text: "Практика КБТУ: я написала тесты (границы 0, 120, 121 минут) и делала ревью pull request.", link: "teamRepo" },
        { tag: "Этот сайт", title: "Личный сайт (TSIS #01)", text: "Трёхъязычный статический сайт: мой дизайн, SVG-графика, анимации, автотесты.", link: "github" }
      ]
    },
    plans: {
      title: "Планы на будущее",
      items: [
        { title: "Окончить КБТУ", text: "Завершить бакалавриат." },
        { title: "Жить и работать в Японии", text: "Переехать в Японию, жить там и строить карьеру." },
        { title: "Танцевать и заниматься любимым делом", text: "Продолжать танцевать и уделять время тому, что я действительно люблю." }
      ]
    },
    contact: {
      title: "Контакты",
      text: "Хотите обсудить проект, стажировку или совместную работу — напишите мне через профессиональные профили.",
      labels: { github: "GitHub", behance: "Behance", dprofile: "Dprofile", telegram: "Telegram" }
    },
    privacy: {
      title: "Конфиденциальность",
      text: "Сайт не использует cookie, не собирает данные и не содержит форм. В браузере сохраняется только выбранный язык (localStorage). Телефон, адрес, оценки и документы здесь намеренно не публикуются. Связь — только через открытые профессиональные профили."
    },
    footer: { made: "Дизайн и код: Алуана Малик вместе с AI-ассистентом", top: "Наверх ↑" }
  },

  /* ============================ ENGLISH ============================ */
  en: {
    meta: {
      title: "Aluana Malik — UI/UX designer and KBTU student",
      description: "Personal website of Aluana Malik: KBTU student, UI/UX designer, interested in data engineering."
    },
    ui: { skip: "Skip to content", menu: "Menu", open: "Open", logoAlt: "Luna logo", logoWord: "luna" },
    nav: { education: "Education", subjects: "Subjects", activities: "Interests", projects: "Projects", plans: "Plans", contact: "Contact" },
    intro: {
      eyebrow: "KBTU student · UI/UX designer",
      hello: "Hi, I'm",
      name: "Aluana",
      lead: "I live in Almaty and study at KBTU. I design landing pages, web and mobile interfaces in Figma, and now I am connecting design with data — analytics and data engineering.",
      ctaWork: "See my work",
      ctaContact: "Get in touch",
      imgAlt: "Abstract illustration: a design window, a cursor and a data chart",
      marquee: ["UI/UX design", "Figma", "Landing pages", "Mobile interfaces", "SQL", "Data analytics", "Data engineering", "AI-assisted development"]
    },
    education: {
      title: "Education",
      items: [
        { when: "2022 — now", title: "Kazakh-British Technical University (KBTU)", text: "FILL: your major (e.g. \"Information Systems\"), School — SITE" },
        { when: "Course", title: "Skillbox — UI/UX design", text: "Completed a UI/UX design course: research, prototyping and interface design in Figma." },
        { when: "2023 — 2024", title: "Sulumodels modelling school", text: "Studied at the Sulumodels modelling school." },
        { when: "FILL: years", title: "FILL: your high school (name, city)", text: "FILL: one sentence about the school (profile or what you remember)" }
      ]
    },
    subjects: {
      title: "Completed subjects",
      intro: "Selected items from my learning portfolio — no grades, just what I learned.",
      items: [
        { tag: "Data", title: "Databases", text: "Relational tables, SQL queries and database design." },
        { tag: "Algorithms", title: "Algorithms and Data Structures", text: "Sorting, trees, graphs and algorithm complexity." },
        { tag: "History", title: "History of Kazakhstan", text: "The history of Kazakhstan from earlier periods to the present." },
        { tag: "Architecture", title: "Computer Systems Architecture", text: "How computer hardware and system components are organised." },
        { tag: "Statistics", title: "Statistics", text: "Collecting, analysing and interpreting data." },
        { tag: "SE", title: "Software Engineering — Software Development Tools", text: "Tools and methods used to build software." }
      ]
    },
    activities: {
      title: "Interests and activities",
      interestsTitle: "Interests",
      achievementsTitle: "Achievements",
      extraTitle: "Extracurricular",
      interests: ["UI/UX design", "Figma", "Data analytics", "Data engineering", "Hip-hop", "Afro dance", "Knitting"],
      achievements: [
        "Completed the Skillbox UI/UX design course",
        "Published a design portfolio on Behance and Dprofile",
        "FILL: another achievement (olympiad, hackathon, certificate etc. — no documents)"
      ],
      extra: [
        "KBTU team project: tests and code review in Smart Campus Room Checker",
        "Archery"
      ]
    },
    projects: {
      title: "Projects",
      open: "Open ↗",
      items: [
        { tag: "Portfolio · Behance", title: "UI/UX case studies", text: "Landing pages, web and mobile interfaces designed in Figma.", link: "behance" },
        { tag: "Portfolio · Dprofile", title: "Designer profile", text: "A second collection of my work and my designer profile.", link: "dprofile" },
        { tag: "Team project · GitHub", title: "Smart Campus Room Checker", text: "KBTU practice: I wrote the tests (0, 120 and 121 minute boundaries) and reviewed pull requests.", link: "teamRepo" },
        { tag: "This site", title: "Personal website (TSIS #01)", text: "A three-language static site: my own design, SVG artwork, animations and automated checks.", link: "github" }
      ]
    },
    plans: {
      title: "Future plans",
      items: [
        { title: "Graduate from KBTU", text: "Finish my bachelor's degree." },
        { title: "Live and work in Japan", text: "Move to Japan, live there and build a career." },
        { title: "Dance and do what I love", text: "Keep dancing and spend my time on the things that matter to me." }
      ]
    },
    contact: {
      title: "Contact",
      text: "Want to talk about a project, an internship or working together? Reach me through my professional profiles.",
      labels: { github: "GitHub", behance: "Behance", dprofile: "Dprofile", telegram: "Telegram" }
    },
    privacy: {
      title: "Privacy",
      text: "This site uses no cookies, collects no data and has no forms. Only your chosen language is stored in your browser (localStorage). A phone number, address, grades and documents are deliberately not published here. Contact is only through public professional profiles."
    },
    footer: { made: "Designed and built by Aluana Malik with an AI assistant", top: "Back to top ↑" }
  }
};
