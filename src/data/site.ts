export type ContactInfo = {
  address: string;
  cityLine: string;
  phone: string;
  phoneHref: string;
  email: string;
  schedule: string;
  mapHref: string;
};

export type AdminMember = {
  name: string;
  role: string;
  position: string;
  credentials: string[];
  responsibilities?: string[];
  biography?: string[];
  achievements?: string[];
  phone?: string;
  email?: string;
  photo?: string;
  group: "executive" | "medical" | "operations";
};

export type Department = {
  slug: string;
  title: string;
  category: "clinical" | "expert" | "science" | "diagnostic";
  head?: string;
  summary: string;
  sourceSlug: string;
  heroImage?: string;
  gallery?: string[];
  facts?: { label: string; value: string }[];
  focusAreas?: string[];
  diagnostics?: string[];
  treatments?: string[];
  notes?: string[];
  history?: string;
};

export type EducationDocument = {
  title: string;
  href?: string;
  note?: string;
  kind?: "pdf" | "external" | "page";
  year?: string;
  topic?: string;
};

export type EducationCategory = "study" | "research" | "publications";

export type EducationStat = { label: string; value: string };

export type EducationSection = {
  slug: string;
  title: string;
  summary: string;
  audience: string;
  sourceSlug: string;
  category: EducationCategory;
  stats?: EducationStat[];
  highlights: string[];
  blocks: { title: string; items: string[] }[];
  documents?: EducationDocument[];
  groupDocumentsBy?: "kind" | "topic";
};

export const EDUCATION_CATEGORIES: {
  id: EducationCategory;
  title: string;
  description: string;
  eyebrow: string;
}[] = [
  {
    id: "study",
    title: "Підготовка кадрів",
    eyebrow: "Освіта",
    description:
      "Інтернатура, аспірантура, освітньо-наукові програми та документи, що супроводжують навчання здобувачів.",
  },
  {
    id: "research",
    title: "Наукова робота",
    eyebrow: "Наука",
    description:
      "Спеціалізована вчена рада, відділ науково-навчальної роботи, конференції та науково-практичні заходи.",
  },
  {
    id: "publications",
    title: "Документи та видання",
    eyebrow: "Бібліотека",
    description:
      "Концепція освітньої діяльності, методичні рекомендації, нормативна база та профільні фахові журнали.",
  },
];

export type DoctorProfile = {
  name: string;
  title: string;
  department: string;
  direction: "Кардіологія" | "Ревматологія" | "Кардіоонкологія" | "Реабілітація" | "Невідкладна допомога";
  photo?: string;
  serviceSlug?: string;
  sourceSlug: string;
  tags: string[];
};

export const SITE_CONTACTS: ContactInfo = {
  address: "вул. Святослава Хороброго, 5",
  cityLine: "03151, м. Київ, Україна",
  phone: "+38 (044) 249-70-17",
  phoneHref: "tel:+380442497017",
  email: "stragh.cardio@gmail.com",
  schedule: "Пн-Пт: 9:00 - 16:30",
  mapHref:
    "https://www.google.com/maps/search/?api=1&query=%D0%B2%D1%83%D0%BB.%20%D0%A1%D0%B2%D1%8F%D1%82%D0%BE%D1%81%D0%BB%D0%B0%D0%B2%D0%B0%20%D0%A5%D0%BE%D1%80%D0%BE%D0%B1%D1%80%D0%BE%D0%B3%D0%BE%205%20%D0%9A%D0%B8%D1%97%D0%B2",
};

export const ADMIN_MEMBERS: AdminMember[] = [
  {
    name: "Гринь Владислав Костянтинович",
    position: "В.о. генерального директора",
    role: "Очолює інститут. Кардіохірург, фахівець з невідкладної та відновної хірургії, регенеративної медицини. Координує науково-клінічну, освітню та адміністративну діяльність установи, визначає стратегію розвитку центру і взаємодію з НАМН України, МОЗ та НСЗУ.",
    credentials: [
      "Академік НАМН України",
      "Доктор медичних наук",
      "Професор",
      "Заслужений лікар України",
    ],
    biography: [
      "Народився 5 грудня 1961 року в м. Макіївка Донецької області. Закінчив Донецький державний медичний інститут імені М. Горького.",
      "Розпочинав практику як кардіоревматолог Шахтарської районної лікарні; з 1986 року працював в Обласній центральній клінічній лікарні. Завідував кафедрою загальної практики сімейної медицини Донецького медичного університету.",
      "У 2002-2016 рр. — директор Інституту невідкладної і відновної хірургії імені В.К. Гусака НАМН України. За його ініціативою у країні запроваджено цілодобову службу екстреної допомоги пацієнтам з гострим інфарктом міокарда із догоспітальним тромболізисом і транслюмінальною ангіопластикою; вперше в Україні проведено операції з периферійної ексимер-лазерної ангіопластики.",
      "У 2009 р. в очолюваному ним інституті вперше в Україні виростили «штучне серце зі стовбурових клітин» — один з результатів напряму регенеративної медицини.",
      "Кандидат медичних наук (1987). Доктор медичних наук (1999) — дисертація «Патологія серця при запальних захворюваннях суглобів». Академік НАМН України (з 2010).",
      "Автор понад 276 наукових праць, 12 монографій, 31 винаходу. Під його керівництвом захищено 5 кандидатських і 2 докторські дисертації. Головний редактор журналів «Міжнародний вісник медицини» та «Вісник невідкладної медицини».",
    ],
    achievements: [
      "Академік НАМН України (з 2010)",
      "Лауреат Державної премії України в галузі науки і техніки (2013) — за роботу «Новітні біотехнології в діагностиці, лікуванні і профілактиці захворювань людини»",
      "Заслужений лікар України (20 серпня 2009)",
      "Почесний громадянин Макіївки (2013)",
      "Понад 276 наукових праць, 12 монографій, 31 винахід",
      "Підготував 5 кандидатів і 2 докторів медичних наук",
    ],
    responsibilities: [
      "загальне керівництво інститутом",
      "стратегія науково-клінічного розвитку",
      "розвиток напряму регенеративної медицини і клінічної кардіохірургії",
      "взаємодія з НАМН України та МОЗ",
      "контракт з НСЗУ та Програма медичних гарантій",
    ],
    photo: "/media/wp-content/uploads/2026/01/grin.jpg",
    group: "executive",
  },
  {
    name: "Сичов Олег Сергійович",
    position: "Заступник генерального директора з науково-клінічної роботи",
    role: "Координує науково-клінічну діяльність профільних відділень, очолює спеціалізовану вчену раду, веде напрям аритмологічної допомоги в інституті.",
    credentials: [
      "Професор",
      "Доктор медичних наук",
      "Заслужений лікар України",
    ],
    biography: [
      "Завідувач спеціалізованого відділення аритмій серця інституту.",
      "Голова спеціалізованої вченої ради Д 26.616.01 (кардіологія, ревматологія) — призначений наказом МОН України від 10.10.2022 № 894.",
      "Головний редактор фахового журналу «Аритмологія» (з 2012 року).",
    ],
    achievements: [
      "Заслужений лікар України",
      "Голова спеціалізованої вченої ради Д 26.616.01",
      "Головний редактор журналу «Аритмологія»",
    ],
    responsibilities: [
      "координація науково-клінічної роботи відділень",
      "захисти кандидатських і докторських дисертацій",
      "організація наукових заходів і атестації кадрів",
      "розвиток аритмологічного напряму",
    ],
    phone: "044-249-70-08",
    photo: "/media/wp-content/uploads/2018/12/syshov.png",
    group: "executive",
  },
  {
    name: "Талаєва Тетяна Володимирівна",
    position: "Заступник генерального директора з науково-клінічної роботи",
    role: "Курує науково-дослідну тематику в галузі патогенезу атеросклерозу, метаболічних і запальних механізмів серцево-судинних захворювань. Завідувач Відділу клінічної фізіології та генетики.",
    credentials: [
      "Професор",
      "Доктор медичних наук",
    ],
    biography: [
      "Завідувач Відділу клінічної фізіології та генетики (з 2003 року, за наступністю від професорів С.Ю. Ярослава, А.І. Хомазюка, М.А. Кондратовича та В.В. Братуся).",
      "Наукова робота сфокусована на патогенезі атеросклерозу, ролі системного запалення, оксидантного стресу та перекисного окиснення ліпідів у формуванні серцево-судинної патології.",
      "Викладає аспірантський курс «Основи управління науковими проєктами» (Силабус, аспірантура).",
    ],
    responsibilities: [
      "координація науково-дослідних тем інституту",
      "наукове керівництво аспірантами і докторантами",
      "взаємодія з робочими групами Асоціації кардіологів України",
      "підготовка монографій і методичних рекомендацій",
    ],
    photo: "/media/wp-content/uploads/2023/04/photo_2023-04-10_13-22-56-214x300.jpg",
    group: "executive",
  },
  {
    name: "Міщенко Лариса Анатоліївна",
    position: "Учений секретар",
    role: "Забезпечує науково-організаційну роботу установи, документообіг наукової діяльності та супровід засідань вченої ради. Науковий керівник Відділення артеріальної гіпертензії та коморбідної патології.",
    credentials: [
      "Доктор медичних наук",
    ],
    biography: [
      "Науковий керівник Відділення артеріальної гіпертензії та коморбідної патології (заснованого у 1962 році).",
      "Розробляє індивідуалізовані підходи до лікування пацієнтів із резистентним, ускладненим і злоякісним перебігом артеріальної гіпертензії.",
      "Викладає у програмі підготовки докторів філософії — клінічна фармакологія і коморбідні стани (силабуси аспірантури).",
    ],
    responsibilities: [
      "організація роботи вченої ради інституту",
      "документообіг наукової діяльності та звітності",
      "супровід захистів і атестаційних справ",
      "координація напряму артеріальної гіпертензії",
    ],
    photo: "/media/wp-content/uploads/2019/01/Mishhenko-LA-dek-2018-004-400x376.jpg",
    group: "executive",
  },
  {
    name: "Дорохіна Анна Миколаївна",
    position: "Медичний директор",
    role: "Відповідає за клінічну роботу інституту: маршрутизацію пацієнтів, якість медичної допомоги, госпіталізацію, ургентну та планову допомогу, взаємодію з НСЗУ.",
    credentials: [
      "Кандидат медичних наук",
    ],
    responsibilities: [
      "організація клінічної роботи інституту",
      "контроль якості медичної допомоги",
      "координація роботи стаціонару, поліклініки та експертних центрів",
      "контракт з НСЗУ та Програма медичних гарантій (на стороні клініки)",
      "ургентна та планова госпіталізація",
    ],
    phone: "044-249-70-18",
    photo: "/media/wp-content/uploads/2019/01/dorohina.jpg",
    group: "medical",
  },
  {
    name: "Циж Олександр Васильович",
    position: "Заступник медичного директора з поліклінічної роботи",
    role: "Керує консультативною поліклінікою інституту, відповідає за прийом пацієнтів за направленнями НСЗУ та платні консультації, координує роботу експертних консультативно-діагностичних центрів.",
    credentials: [
      "Кандидат медичних наук",
    ],
    responsibilities: [
      "організація прийому пацієнтів у консультативній поліклініці",
      "робота з електронними направленнями НСЗУ",
      "координація 13 експертних консультативно-діагностичних центрів",
      "розклад і доступність консультантів",
    ],
    phone: "044-275-34-27",
    photo: "/media/wp-content/uploads/2019/08/cizh.jpg",
    group: "medical",
  },
  {
    name: "Гриненко Лариса Петрівна",
    position: "Заступник генерального директора з економічних питань",
    role: "Відповідає за фінансово-економічну діяльність установи, планування бюджету, тарифікацію медичних послуг і закупівлі.",
    credentials: [],
    responsibilities: [
      "формування бюджету та фінансовий план",
      "розрахунок вартості навчання в аспірантурі та платних послуг",
      "тарифікація послуг для НСЗУ",
      "взаємодія з контрагентами і державні закупівлі",
    ],
    phone: "044-249-70-33",
    group: "operations",
  },
  {
    name: "Дудка Леонід Анатолійович",
    position: "Заступник генерального директора з адміністративно-господарської роботи",
    role: "Координує господарську діяльність, інженерне забезпечення корпусів, експлуатацію будівель, безпеку, енергозабезпечення та матеріально-технічне постачання.",
    credentials: [],
    responsibilities: [
      "експлуатація і ремонт корпусів інституту",
      "інженерні системи: електро-, тепло-, водопостачання",
      "пожежна та фізична безпека об'єкта",
      "матеріально-технічне забезпечення підрозділів",
    ],
    phone: "044-246-87-84",
    photo: "/media/wp-content/uploads/2025/03/NNTS-fev-2025-Dudka-Leonid-Anatolijovich-150x150.jpg",
    group: "operations",
  },
  {
    name: "Мудрук Людмила Олександрівна",
    position: "Головний бухгалтер",
    role: "Веде бухгалтерський облік установи, контроль витрачання коштів, підготовку фінансової звітності для НАМН України, ДКСУ та НСЗУ, розрахунки із працівниками і контрагентами.",
    credentials: [],
    responsibilities: [
      "ведення бухгалтерського і податкового обліку",
      "підготовка фінансової звітності",
      "розрахунки за договорами з НСЗУ та платними послугами",
      "оплата праці та супровід штатного розпису",
    ],
    phone: "044-249-70-23",
    group: "operations",
  },
  {
    name: "Датко Наталія Іванівна",
    position: "В.о. начальника відділу кадрів",
    role: "Веде кадрову роботу інституту: прийом і звільнення співробітників, кадровий документообіг, конкурс на заміщення вакантних посад, ведення особових справ і атестації.",
    credentials: [],
    responsibilities: [
      "прийом і звільнення співробітників",
      "конкурс на заміщення вакантних посад наукових і медичних працівників",
      "ведення особових справ і атестації",
      "взаємодія з військовим обліком",
    ],
    phone: "044-275-95-11",
    group: "operations",
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    name: "Сичов Олег Сергійович",
    title: "Професор, доктор медичних наук, заслужений лікар України; науковий керівник напряму аритмій.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2018/12/syshov.png",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["аритмії", "електрофізіологія", "експертний центр"],
  },
  {
    name: "Гетьман Тетяна Володимирівна",
    title: "Кандидат медичних наук; завідувачка відділення аритмій серця.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-119-Getman-T.V-vidd-aritmij-e1682973650563-208x300.jpg",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["аритмії", "кардіологія", "завідувач відділення"],
  },
  {
    name: "Лизогуб Сергій Володимирович",
    title: "Завідувач електрофізіологічної лабораторії з рентгенопераційною.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2019/01/lizogub-231x300.png",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["електрофізіологія", "рентгенопераційна", "аритмії"],
  },
  {
    name: "Солов'ян Ганна Миколаївна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-116-Aritmiyi-Solov-yan-G.M.-kand-med-nauk-star-nauk-spivr-likar-vishhoyi-kategoriyi-225x300.jpg",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["аритмії", "науковий співробітник", "лікар вищої категорії"],
  },
  {
    name: "Зінченко Юрій Васильович",
    title: "Доктор медичних наук, провідний науковий співробітник, лікар вищої категорії.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-120-Aritmiyi-Zinchenko-YU.V.-dokt-med-nauk-prov-nauk-spivr-likar-vishhoyi-kategor-229x300.jpg",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["аритмії", "провідний науковий співробітник", "лікар вищої категорії"],
  },
  {
    name: "Міхальова Тетяна Вікторівна",
    title: "Кандидат медичних наук, лікар вищої категорії.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-123-Aritmiyi-Mihaleva-T.V.-kand-med-nauk-likar-vishhoyi-kateg-242x300.jpg",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["аритмії", "лікар вищої категорії"],
  },
  {
    name: "Ільчишина Олена Ярославівна",
    title: "Лікар першої категорії.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-124-Aritmiyi-Ilchishina-O.YA.-likar-pershoyi-kategoriyi-242x300.jpg",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["аритмії", "лікар першої категорії"],
  },
  {
    name: "Лутай Михайло Іларіонович",
    title: "Професор, науковий керівник відділення атеросклерозу та ішемічної хвороби серця.",
    department: "Відділення атеросклерозу та ішемічної хвороби серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2019/01/Lutaj-400x489.jpg",
    serviceSlug: "ateroskleroz-ihs",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    tags: ["ішемічна хвороба серця", "атеросклероз", "професор"],
  },
  {
    name: "Ткаченко Людмила Миколаївна",
    title: "Лікар вищої категорії.",
    department: "Відділення атеросклерозу та ішемічної хвороби серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-031Ater-Tkachenko-L.M.-likar-vishhoyi-kategor-222x300.jpg",
    serviceSlug: "ateroskleroz-ihs",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    tags: ["ІХС", "лікар вищої категорії"],
  },
  {
    name: "Ломаковський Олександр Миколайович",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділення атеросклерозу та ішемічної хвороби серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-032-Ater-Lomakovskij-O.M.-kand-med-nauk-star-nauk-spivrob-likar-vishhoyi-kategor-245x300.jpg",
    serviceSlug: "ateroskleroz-ihs",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    tags: ["ІХС", "науковий співробітник", "лікар вищої категорії"],
  },
  {
    name: "Чубко Наталія Юріївна",
    title: "Кандидат медичних наук, науковий співробітник, лікар вищої категорії.",
    department: "Відділення атеросклерозу та ішемічної хвороби серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-082-Ater-CHubko-N.YU.-kand-med-nauk-nauk-spivrob-likar-vishhoyi-kategor-225x300.jpg",
    serviceSlug: "ateroskleroz-ihs",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    tags: ["ІХС", "атеросклероз", "лікар вищої категорії"],
  },
  {
    name: "Бугаєнко Віктор Володимирович",
    title: "Доктор медичних наук, провідний науковий співробітник, лікар вищої категорії.",
    department: "Відділення атеросклерозу та ішемічної хвороби серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-086-Ater-Bugaenko-V.V.-dokt-med-nauk-providnij-nauk-spivrob-likar-vishhoyi-kategor-222x300.jpg",
    serviceSlug: "ateroskleroz-ihs",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    tags: ["ІХС", "провідний науковий співробітник"],
  },
  {
    name: "Голікова Ірина Петрівна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділення атеросклерозу та ішемічної хвороби серця",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-146-Ater-Golikova-I.P.-kand-med-nauk-star-nauk-spivrob-likar-vishhoyi-kategor-232x300.jpg",
    serviceSlug: "ateroskleroz-ihs",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    tags: ["ІХС", "лікар вищої категорії"],
  },
  {
    name: "Шумаков Валентин Олександрович",
    title: "Професор, заслужений лікар України; керівник реабілітаційного напряму.",
    department: "Відділення інфаркту міокарда та реабілітації кардіологічних хворих",
    direction: "Реабілітація",
    photo: "/media/wp-content/uploads/2019/01/SHumakov-VA-2016-007-A-400x339.jpg",
    serviceSlug: "infarkt-reabilitaciya",
    sourceSlug: "viddil-infarktu-miokarda-ta-vidnovlyuvalnogo-likuvannya",
    tags: ["інфаркт міокарда", "кардіореабілітація", "професор"],
  },
  {
    name: "Бабій Лариса Миколаївна",
    title: "Кандидат медичних наук, провідний науковий співробітник, лікар вищої категорії.",
    department: "Відділення інфаркту міокарда та реабілітації кардіологічних хворих",
    direction: "Реабілітація",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-159-Inf-Miok.-Babij-L.M.-kand.med-naukprovid-nauk-spivr-likar-vishhoyi-kateg-222x300.jpg",
    serviceSlug: "infarkt-reabilitaciya",
    sourceSlug: "viddil-infarktu-miokarda-ta-vidnovlyuvalnogo-likuvannya",
    tags: ["інфаркт міокарда", "реабілітація", "лікар вищої категорії"],
  },
  {
    name: "Волошина Олена Володимирівна",
    title: "Кандидат медичних наук, провідний науковий співробітник, лікар вищої категорії.",
    department: "Відділення інфаркту міокарда та реабілітації кардіологічних хворих",
    direction: "Реабілітація",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-160-Inf-miok-Voloshina-O.V.-kand.med-naukprovid-nauk-spivr-likar-vishhoyi-kateg-226x300.jpg",
    serviceSlug: "infarkt-reabilitaciya",
    sourceSlug: "viddil-infarktu-miokarda-ta-vidnovlyuvalnogo-likuvannya",
    tags: ["інфаркт міокарда", "кардіореабілітація"],
  },
  {
    name: "Погурельська Олена Петрівна",
    title: "Кандидат медичних наук, провідний науковий співробітник, лікар вищої категорії.",
    department: "Відділення інфаркту міокарда та реабілітації кардіологічних хворих",
    direction: "Реабілітація",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-161-Inf-miok-Pogurelska-O.P.-kand.med-naukprovid-nauk-spivr-likar-vishhoyi-kateg-230x300.jpg",
    serviceSlug: "infarkt-reabilitaciya",
    sourceSlug: "viddil-infarktu-miokarda-ta-vidnovlyuvalnogo-likuvannya",
    tags: ["інфаркт міокарда", "реабілітація"],
  },
  {
    name: "Воронков Леонід Григорович",
    title: "Професор, доктор медичних наук; керівник напряму серцевої недостатності.",
    department: "Відділення серцевої недостатності",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2018/12/voronkov_l_g-400x370.png",
    serviceSlug: "sertseva-nedostatnist",
    sourceSlug: "viddilennya-sertsevoyi-nedostatnosti",
    tags: ["серцева недостатність", "професор", "експертний центр"],
  },
  {
    name: "Ткач Наталія Анатоліївна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділення серцевої недостатності",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-NNTS-2018-016-Serts-ned-Tkach-N.A.-kand-med-nauk-star-nauk-spivrob-likar-vishhoyi-kategor-226x300.jpg",
    serviceSlug: "sertseva-nedostatnist",
    sourceSlug: "viddilennya-sertsevoyi-nedostatnosti",
    tags: ["серцева недостатність", "лікар вищої категорії"],
  },
  {
    name: "Ляшенко Алла Володимирівна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділення серцевої недостатності",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-NNTS-2018-008-Serts-ned-Lyashenko-A.V.-kand-med-nauk-star-nauk-spivrob-likar-vishhoyi-kategor-243x300.jpg",
    serviceSlug: "sertseva-nedostatnist",
    sourceSlug: "viddilennya-sertsevoyi-nedostatnosti",
    tags: ["серцева недостатність", "науковий співробітник"],
  },
  {
    name: "Міщенко Лариса Анатоліївна",
    title: "Доктор медичних наук; науковий керівник напряму артеріальної гіпертензії.",
    department: "Відділення артеріальної гіпертензії та коморбідної патології",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2019/01/Mishhenko-LA-dek-2018-004-400x376.jpg",
    serviceSlug: "arterialna-gipertenziya",
    sourceSlug: "viddilenya-gipertonichnoyi-hvorobi",
    tags: ["артеріальна гіпертензія", "коморбідність"],
  },
  {
    name: "Купчинська Олена Григорівна",
    title: "Доктор медичних наук, провідний науковий співробітник, лікар вищої категорії.",
    department: "Відділення артеріальної гіпертензії та коморбідної патології",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-044-AG-Kupchinska-O.G.-doktor-med-nauk-provid-nauk-spiv.-likar-vishhoh-kateg-228x300.jpg",
    serviceSlug: "arterialna-gipertenziya",
    sourceSlug: "viddilenya-gipertonichnoyi-hvorobi",
    tags: ["артеріальна гіпертензія", "провідний науковий співробітник"],
  },
  {
    name: "Радченко Валентина Володимирівна",
    title: "Кандидат медичних наук, лікар вищої категорії.",
    department: "Відділення артеріальної гіпертензії та коморбідної патології",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-051-AG-Radchenko-V.V.-kand-med-nauk-likar-vishhoyi-kateg-227x300.jpg",
    serviceSlug: "arterialna-gipertenziya",
    sourceSlug: "viddilenya-gipertonichnoyi-hvorobi",
    tags: ["артеріальна гіпертензія", "лікар вищої категорії"],
  },
  {
    name: "Овдієнко Тетяна Миколаївна",
    title: "Кандидат медичних наук, лікар вищої категорії.",
    department: "Відділення артеріальної гіпертензії та коморбідної патології",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-052-AG-Ovdiyenko-T.M.-kand-med-nauk-likar-vishhoyi-kateg-219x300.jpg",
    serviceSlug: "arterialna-gipertenziya",
    sourceSlug: "viddilenya-gipertonichnoyi-hvorobi",
    tags: ["артеріальна гіпертензія", "кардіологія"],
  },
  {
    name: "Матова Олена Олександрівна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділення артеріальної гіпертензії та коморбідної патології",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-057-AG-Matova-O.O.-kand-med-nauk-star-nauk-spiv.-likar-vishhoyi-kateg-241x300.jpg",
    serviceSlug: "arterialna-gipertenziya",
    sourceSlug: "viddilenya-gipertonichnoyi-hvorobi",
    tags: ["артеріальна гіпертензія", "науковий співробітник"],
  },
  {
    name: "Сіренко Юрій Миколайович",
    title: "Професор, доктор медичних наук; керівник напряму вторинних і легеневих гіпертензій.",
    department: "Відділення вторинних і легеневих гіпертензій",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2018/12/sirenko-287x300.png",
    serviceSlug: "vtorinni-legenevi-gipertenziyi",
    sourceSlug: "viddilennya-simptomatichnih-gipertenzij",
    tags: ["легенева гіпертензія", "симптоматичні гіпертензії", "професор"],
  },
  {
    name: "Рековець Оксана Леонідівна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділення вторинних і легеневих гіпертензій",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-060-SG-Rekovets-O.L.-kand-med-nauk-starsh-nauk-spivr-likar-vishhoyi-kateg-233x300.jpg",
    serviceSlug: "vtorinni-legenevi-gipertenziyi",
    sourceSlug: "viddilennya-simptomatichnih-gipertenzij",
    tags: ["гіпертензія", "лікар вищої категорії"],
  },
  {
    name: "Примак Галина Федорівна",
    title: "Кандидат медичних наук, лікар вищої категорії.",
    department: "Відділення вторинних і легеневих гіпертензій",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-063-SG-Primak-G.F.-kand-med-nauk-likar-vishhoyi-kateg-235x300.jpg",
    serviceSlug: "vtorinni-legenevi-gipertenziyi",
    sourceSlug: "viddilennya-simptomatichnih-gipertenzij",
    tags: ["гіпертензія", "кардіологія"],
  },
  {
    name: "Поліщук Світлана Анатоліївна",
    title: "Лікар вищої категорії.",
    department: "Відділення вторинних і легеневих гіпертензій",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-064-SG-Polishhuk-S.A.-likar-vishhoyi-kateg-252x300.jpg",
    serviceSlug: "vtorinni-legenevi-gipertenziyi",
    sourceSlug: "viddilennya-simptomatichnih-gipertenzij",
    tags: ["гіпертензія", "лікар вищої категорії"],
  },
  {
    name: "Проценко Галина Олександрівна",
    title: "Професор; керівниця експертного центру рідкісних та фармакорезистентних ревматичних хвороб.",
    department: "Експертний центр ревматичних хвороб",
    direction: "Ревматологія",
    photo: "/media/wp-content/uploads/2018/12/proshenko_g_o.png",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-ta-likuvalnij-tsentr-ridkisnih-ta-farmakorezistentnih-revmatichnih-hvorob",
    tags: ["ревматологія", "експертний центр"],
  },
  {
    name: "Чернюк Світлана Володимирівна",
    title: "Доктор медичних наук, провідний науковий співробітник.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-075-Nekor-CHernyuk-S.V.-dokt-med-nauk-prov-nauk-spivr-232x300.jpg",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "провідний науковий співробітник"],
  },
  {
    name: "Тітов Євген Юрійович",
    title: "Кандидат медичних наук, науковий співробітник.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-076-Nekor-Titov-YE.YU-kand-med-nauk-nauk-spiv-226x300.jpg",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "науковий співробітник"],
  },
  {
    name: "Адарічев Валерій Валерійович",
    title: "Кандидат медичних наук, лікар другої категорії.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-077-Nekor-Adarichev-V.V.-kand-med-nauk-likar-drugoyi-kat-232x300.jpg",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "лікар"],
  },
  {
    name: "Борткевич Олег Петрович",
    title: "Доктор медичних наук, професор, головний науковий співробітник.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-078-Nekor-Bortkevich-O.P.-dokt-med-nauk-professor-golov-nauk-spivr-231x300.jpg",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "професор", "експертний центр"],
  },
  {
    name: "Кириченко Роман Миколайович",
    title: "Кандидат медичних наук, науковий співробітник.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-080-Nekor-Kirichenko-R.M.-kand-med-nauk-nauk-spivr-228x300.jpg",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "науковий співробітник"],
  },
  {
    name: "Романовський Андрій Володимирович",
    title: "Кандидат медичних наук, науковий співробітник.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-083-Nekor-Romanovskij-A.V.-kand-med-nauk-nauk-spivr-229x300.jpg",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "науковий співробітник"],
  },
  {
    name: "Кожухов Сергій Миколайович",
    title: "Доктор медичних наук; керівник напряму клінічної фармакології та кардіоонкології.",
    department: "Відділ клінічної фармакології та кардіоонкології",
    direction: "Кардіоонкологія",
    photo: "/media/wp-content/uploads/2019/01/koguhov-400x267.jpg",
    serviceSlug: "klinichna-farmakologiya-kardioonkologiya",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    tags: ["кардіоонкологія", "клінічна фармакологія"],
  },
  {
    name: "Тхор Наталія Володимирівна",
    title: "Кандидат медичних наук, лікар вищої категорії; завідувачка клінічного відділення.",
    department: "Відділ клінічної фармакології та кардіоонкології",
    direction: "Кардіоонкологія",
    photo: "/media/wp-content/uploads/2019/01/thor-400x513.jpg",
    serviceSlug: "klinichna-farmakologiya-kardioonkologiya",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    tags: ["кардіоонкологія", "лікар вищої категорії"],
  },
  {
    name: "Базика Олена Євгенівна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділ клінічної фармакології та кардіоонкології",
    direction: "Кардіоонкологія",
    photo: "/media/wp-content/uploads/2023/05/bejdzh-OE-Farm-Bazika-O.E.-kand-med-nauk-starsh-nauk-spivr-likar-vishhoyi-kateg-199x300.jpg",
    serviceSlug: "klinichna-farmakologiya-kardioonkologiya",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    tags: ["клінічна фармакологія", "кардіоонкологія"],
  },
  {
    name: "Деяк Світлана Іванівна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділ клінічної фармакології та кардіоонкології",
    direction: "Кардіоонкологія",
    photo: "/media/wp-content/uploads/2023/05/Deyak-Farm-Deyak-S.I.kand-med-nauk-starsh-nauch-sotr-likar-vishhoyi-kateg-251x300.jpg",
    serviceSlug: "klinichna-farmakologiya-kardioonkologiya",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    tags: ["клінічна фармакологія", "лікар вищої категорії"],
  },
  {
    name: "Довганич Наталія Володимирівна",
    title: "Кандидат медичних наук, науковий співробітник, лікар вищої категорії.",
    department: "Відділ клінічної фармакології та кардіоонкології",
    direction: "Кардіоонкологія",
    photo: "/media/wp-content/uploads/2023/05/Dovganich-Farm-Dovganich-N.V-kand-med-nauk-nauch-sotr-likar-vishhoyi-kateg-248x300.jpg",
    serviceSlug: "klinichna-farmakologiya-kardioonkologiya",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    tags: ["кардіоонкологія", "науковий співробітник"],
  },
  {
    name: "Яринкіна Олена Анатоліївна",
    title: "Кандидат медичних наук, науковий співробітник, лікар вищої категорії.",
    department: "Відділ клінічної фармакології та кардіоонкології",
    direction: "Кардіоонкологія",
    photo: "/media/wp-content/uploads/2023/05/YArynkina-E.A.-Farm-YArinkina-O.A.-kand-med-nauk-nauk-spivr-likar-vishhoyi-kateg-262x300.jpg",
    serviceSlug: "klinichna-farmakologiya-kardioonkologiya",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    tags: ["кардіоонкологія", "лікар вищої категорії"],
  },
  {
    name: "Радченко Ганна Дмитрівна",
    title: "Доктор медичних наук, лікар-кардіолог вищої категорії; науковий консультант центру легеневої гіпертензії.",
    department: "Експертно-консультативний центр з легеневої гіпертензії",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2018/12/radchenko-286x300.jpg",
    serviceSlug: "legeneva-gipertenziya",
    sourceSlug: "ekspertno-konsultativnij-tsentr-z-legenevoyi-gipertenziyi",
    tags: ["легенева гіпертензія", "лікар вищої категорії"],
  },
  {
    name: "Пархоменко Олександр Миколайович",
    title: "Професор; керівник експертного центру невідкладної серцево-судинної допомоги.",
    department: "Спеціалізоване відділення інтенсивної терапії та реанімації",
    direction: "Невідкладна допомога",
    photo: "/media/wp-content/uploads/2019/01/IMG_3765-400x406.jpg",
    serviceSlug: "intensyvna-terapiya",
    sourceSlug: "ekspertno-konsultativnij-tsentr-nevidkladnoyi-sertsevo-sudinnoyi-dopomogi",
    tags: ["інтенсивна терапія", "невідкладна кардіологія"],
  },
  {
    name: "Соколов Микола Юрійович",
    title: "Професор, лікар вищої категорії; науковий консультант напряму реперфузії міокарда.",
    department: "Відділення інтервенційної кардіології та реперфузійної терапії",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2023/05/sajt-2018-023-Sokolov-M.YU-vidd-inter-kard-263x300.jpg",
    serviceSlug: "intervencijna-kardiologiya",
    sourceSlug: "ekspertno-konsultativnij-tsentr-reperfuziyi-miokardu",
    tags: ["інтервенційна кардіологія", "реперфузія міокарда"],
  },
  {
    name: "Несукай Олена Геннадіївна",
    title: "Доктор медичних наук, професор, лікар вищої категорії; керівниця центру міокардиту і кардіоміопатій.",
    department: "Експертний центр міокардиту і кардіоміопатій",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2018/12/nesukai.png",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-ta-likuvalnij-tsentr-miokarditu-i-kardiomiopatij",
    tags: ["міокардит", "кардіоміопатії", "професор"],
  },
  {
    name: "Мітченко Олена Іванівна",
    title: "Професор, лікар-кардіолог вищої категорії; науковий керівник напряму дисліпідемій.",
    department: "Відділення ендокринної кардіології та дисліпідемій",
    direction: "Кардіологія",
    photo: "/media/wp-content/uploads/2019/01/Mitchenko-EI-003-400x403.jpg",
    sourceSlug: "viddil-dislipidemij",
    tags: ["дисліпідемії", "ендокринна кардіологія", "професор"],
  },
];

export const CLINIC_PROFILE = {
  title: "Клініка центру",
  summary:
    "Провідна науково-клінічна установа України, що спеціалізується на діагностиці, лікуванні та профілактиці захворювань серцево-судинної системи.",
  paragraphs: [
    "Центр поєднує клінічний досвід, наукову школу та сучасні технології. У роботі використовуються ЕхоКГ, Холтерівське моніторування ЕКГ, добовий моніторинг артеріального тиску, навантажувальні тести, КТ, МРТ та інтервенційні малоінвазивні процедури.",
    "В Інституті проводяться наукові дослідження за головними напрямками кардіології: атеросклероз, ішемічна хвороба серця, гострий інфаркт міокарда, серцева недостатність, тромбози, легенева гіпертензія, порушення ритму серця, артеріальна гіпертензія та кардіоміопатії.",
    "Робота у режимі 24/7 дозволяє надавати допомогу пацієнтам із гострим інфарктом міокарда, життєвозагрозливими аритміями, тромбоемболією легеневої артерії, гостро декомпенсованою серцевою недостатністю та ускладненими гіпертензивними кризами.",
  ],
  stats: [
    { label: "кандидатів наук", value: "90" },
    { label: "докторів наук", value: "40" },
    { label: "режим невідкладної допомоги", value: "24/7" },
  ],
};

export const DEPARTMENTS: Department[] = [
  {
    slug: "arytmiyi-sertsya",
    title: "Спеціалізоване відділення аритмій серця",
    category: "clinical",
    head: "професор О.С. Сичов; завідувач відділення - Т.В. Гетьман",
    summary:
      "Відділення допомагає пацієнтам з порушеннями ритму та провідності серця. Тут поєднані консультації, неінвазивна діагностика, інвазивні електрофізіологічні дослідження та сучасні методи лікування аритмій.",
    sourceSlug: "viddil-aritmij-sertsya",
    heroImage: "/media/wp-content/uploads/2019/01/buklet-2016-f-128-400x320.jpg",
    gallery: [
      "/media/wp-content/uploads/2023/05/sajt-2018-119-Getman-T.V-vidd-aritmij-e1682973650563-208x300.jpg",
      "/media/wp-content/uploads/2019/01/lizogub-231x300.png",
      "/media/wp-content/uploads/2019/01/Sychev-2016-buklet-032-300x183.jpg",
    ],
    facts: [
      { label: "Ліжковий фонд", value: "35 ліжок" },
      { label: "Профіль", value: "аритмії та порушення провідності" },
      { label: "Інвазивна лабораторія", value: "працює з 2011 року" },
    ],
    focusAreas: [
      "діагностика тахіаритмій і порушень провідності",
      "оцінка ризику раптової серцевої смерті",
      "підбір антитромботичної терапії при фібриляції та тріпотінні передсердь",
      "довгострокове спостереження пацієнтів із порушеннями ритму",
    ],
    diagnostics: [
      "Холтерівське моніторування ЕКГ",
      "добове моніторування артеріального тиску",
      "трансторакальна та черезстравохідна ехокардіографія",
      "неінвазивні та інвазивні електрофізіологічні дослідження",
      "навантажувальне тестування",
    ],
    treatments: [
      "радіочастотна абляція передсердних і шлуночкових аритмій",
      "імплантація кардіостимуляторів",
      "імплантація кардіовертерів-дефібриляторів",
      "ресинхронізуюча терапія та імплантація реєстраторів ЕКГ",
    ],
  },
  {
    slug: "ateroskleroz-ihs",
    title: "Відділення атеросклерозу та ішемічної хвороби серця",
    category: "clinical",
    head: "професор М.І. Лутай",
    summary:
      "Відділення спеціалізується на ішемічній хворобі серця, атеросклеротичному ураженні коронарних судин, вторинній профілактиці та оцінці ризику повторних серцево-судинних подій.",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    heroImage: "/media/wp-content/uploads/2019/01/Lutaj-400x489.jpg",
    gallery: [
      "/media/wp-content/uploads/2019/01/Buklet-2016-D-080-400x426.jpg",
      "/media/wp-content/uploads/2018/12/prochedura-300x232.jpg",
    ],
    facts: [
      { label: "Ліжковий фонд", value: "35 ліжок" },
      { label: "Засновано", value: "1976 рік" },
      { label: "Профіль", value: "атеросклероз та ІХС" },
    ],
    focusAreas: [
      "діагностика та лікування ішемічної хвороби серця",
      "вторинна профілактика атеросклеротичного ураження коронарних судин",
      "оцінка імунного запалення та ендотеліальної дисфункції",
      "ведення пацієнтів із гібернованим міокардом",
    ],
    diagnostics: [
      "коронаровентрикулографія",
      "радіоізотопна вентрикулографія",
      "2D/3D ехокардіографія",
      "навантажувальні проби, Холтер ЕКГ та добовий моніторинг АТ",
      "КТ, МРТ, біохімічні, імунологічні та генетичні дослідження",
    ],
    treatments: [
      "індивідуальний план медикаментозної терапії",
      "вторинна профілактика після коронарних подій",
      "супровід пацієнтів у межах клінічних досліджень за показаннями",
    ],
  },
  {
    slug: "infarkt-reabilitaciya",
    title: "Відділення інфаркту міокарда та реабілітації кардіологічних хворих",
    category: "clinical",
    head: "професор В.О. Шумаков",
    summary:
      "Підрозділ веде пацієнтів після гострого інфаркту міокарда та інших коронарних подій. Основний акцент - відновлення фізичного, психологічного і соціального стану та профілактика повторних ускладнень.",
    sourceSlug: "viddil-infarktu-miokarda-ta-vidnovlyuvalnogo-likuvannya",
    heroImage: "/media/wp-content/uploads/2019/01/SHumakov-VA-2016-007-A-400x339.jpg",
    gallery: [
      "/media/wp-content/uploads/2019/01/reabilitatsii-2016-013-A-1-300x197.jpg",
      "/media/wp-content/uploads/2019/01/buklet-5-003-300x225.jpg",
    ],
    facts: [
      { label: "Засновано", value: "1968 рік" },
      { label: "Ліжковий фонд", value: "30 ліжок" },
      { label: "Спостереження", value: "до 3 років після гострої події" },
    ],
    focusAreas: [
      "відновлювальне лікування після інфаркту міокарда",
      "оцінка перебігу гострого коронарного синдрому",
      "побудова етапної кардіореабілітації",
      "контроль атерогенезу та факторів ризику",
    ],
    diagnostics: [
      "ЕКГ і навантажувальне тестування",
      "ехокардіографія",
      "Холтерівське моніторування ЕКГ і артеріального тиску",
      "коронарографія, МСКТ з контрастуванням, МРТ",
      "лабораторна оцінка ліпідного обміну та запалення",
    ],
    treatments: [
      "персональний план кардіореабілітації",
      "корекція медикаментозної терапії",
      "підготовка рекомендацій щодо фізичного навантаження",
    ],
  },
  {
    slug: "sertseva-nedostatnist",
    title: "Відділення серцевої недостатності поєднаної з патологією внутрішніх органів",
    category: "clinical",
    head: "професор Л.Г. Воронков",
    summary:
      "Відділення працює з пацієнтами із серцевою недостатністю, зокрема зі складними випадками, супутньою патологією внутрішніх органів і недостатньою відповіддю на стандартну терапію.",
    sourceSlug: "viddilennya-sertsevoyi-nedostatnosti",
    heroImage: "/media/wp-content/uploads/2019/01/buklet-5-010-A-400x465.jpg",
    gallery: ["/media/wp-content/uploads/2019/01/Buklet-2016-D-208-A-o-300x197.jpg"],
    facts: [
      { label: "Засновано", value: "1984 рік" },
      { label: "Профіль", value: "хронічна серцева недостатність" },
      { label: "Фокус", value: "тяжкі та коморбідні випадки" },
    ],
    focusAreas: [
      "прогнозування прогресування серцевої недостатності",
      "профілактика декомпенсації",
      "ведення пацієнтів із дефіцитом заліза, нирковою дисфункцією та кахексією",
      "оцінка когнітивної дисфункції та гендерних особливостей перебігу",
    ],
    diagnostics: [
      "клінічна оцінка функціонального стану",
      "ехокардіографія",
      "лабораторна оцінка супутніх порушень",
      "моніторинг ефективності терапії",
    ],
    treatments: [
      "підбір і титрація терапії серцевої недостатності",
      "ведення пацієнтів зі складною коморбідністю",
      "план спостереження після стабілізації стану",
    ],
  },
  {
    slug: "arterialna-gipertenziya",
    title: "Відділення артеріальної гіпертензії та коморбідної патології",
    category: "clinical",
    head: "доктор медичних наук Л.А. Міщенко",
    summary:
      "Відділення займається діагностикою та лікуванням артеріальної гіпертензії, зокрема резистентної, ускладненої та злоякісної форм. План лікування формується з урахуванням супутніх захворювань і ураження органів-мішеней.",
    sourceSlug: "viddilenya-gipertonichnoyi-hvorobi",
    heroImage: "/media/wp-content/uploads/2019/01/Mishhenko-LA-dek-2018-004-400x376.jpg",
    gallery: [
      "/media/wp-content/uploads/2019/01/dek-2018-007-400x439.jpg",
      "/media/wp-content/uploads/2019/01/buklet-2016-2-017-A-300x202.jpg",
    ],
    facts: [
      { label: "Засновано", value: "1962 рік" },
      { label: "Профіль", value: "артеріальна гіпертензія" },
      { label: "Експертний напрям", value: "злоякісна та резистентна гіпертензія" },
    ],
    focusAreas: [
      "персоналізоване лікування артеріальної гіпертензії",
      "оцінка нейрогуморальних факторів і запалення",
      "аналіз ліпідного, вуглеводного та пуринового обміну",
      "оцінка добового ритму артеріального тиску та органів-мішеней",
    ],
    diagnostics: [
      "добове моніторування артеріального тиску",
      "оцінка ураження серця, судин, нирок та інших органів-мішеней",
      "лабораторна оцінка метаболічних факторів ризику",
    ],
    treatments: [
      "корекція антигіпертензивної терапії",
      "ведення резистентної та злоякісної гіпертензії",
      "профілактика серцево-судинних ускладнень",
    ],
  },
  {
    slug: "vtorinni-legenevi-gipertenziyi",
    title: "Відділення вторинних і легеневих гіпертензій",
    category: "clinical",
    head: "професор Ю.М. Сіренко",
    summary:
      "Підрозділ спеціалізується на симптоматичних артеріальних гіпертензіях і легеневій гіпертензії. На базі відділення працюють експертні референтні напрями для складних діагностичних випадків.",
    sourceSlug: "viddilennya-simptomatichnih-gipertenzij",
    heroImage: "/media/wp-content/uploads/2019/01/buklet-2016-f-097A-400x353.jpg",
    gallery: [
      "/media/wp-content/uploads/2019/01/buklet-2016-Sirenko-011-A-300x200.jpg",
      "/media/wp-content/uploads/2018/12/PrfTorbinsky-300x224.jpg",
    ],
    facts: [
      { label: "Засновано", value: "1992 рік" },
      { label: "Керівник з", value: "1994 року" },
      { label: "Експертні центри", value: "симптоматична та легенева гіпертензія" },
    ],
    focusAreas: [
      "діагностика вторинних причин артеріальної гіпертензії",
      "ведення пацієнтів із легеневою гіпертензією",
      "відбір пацієнтів для сучасних інтервенційних і хірургічних методів",
      "розробка протоколів і клінічних рекомендацій",
    ],
    diagnostics: [
      "спеціалізована оцінка причин гіпертензії",
      "кардіологічна та судинна діагностика",
      "оцінка показань до втручань або хірургічного лікування",
    ],
    treatments: [
      "індивідуальний план терапії симптоматичної гіпертензії",
      "ведення легеневої артеріальної гіпертензії",
      "координація лікування з профільними центрами",
    ],
  },
  {
    slug: "revmatologiya-terapiya",
    title: "Відділення некоронарних хвороб серця, ревматології та терапії",
    category: "clinical",
    head: "академік НАМН України, професор В.М. Коваленко",
    summary:
      "Відділення поєднує кардіологічний, ревматологічний і терапевтичний напрями. Пацієнтам допомагають при некоронарних хворобах серця, ревматологічних захворюваннях і складній супутній патології.",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    heroImage: "/media/wp-content/uploads/2019/01/nekoronarnyh-2016-048-400x380.jpg",
    gallery: [
      "/media/wp-content/uploads/2019/01/Buklet-2016-D-090-o-400x570.jpg",
      "/media/wp-content/uploads/2019/01/nekoronarnyh-2016-014-A-300x200.jpg",
    ],
    facts: [
      { label: "Сучасний підрозділ", value: "з 1998 року" },
      { label: "База напряму", value: "клінічна ревматологія з 1991 року" },
      { label: "Профіль", value: "некоронарні хвороби серця та ревматологія" },
    ],
    focusAreas: [
      "некоронарні хвороби серця",
      "ревматологічні захворювання",
      "терапевтична коморбідність у кардіологічних пацієнтів",
      "поєднання клінічної допомоги з науковою роботою",
    ],
    diagnostics: [
      "кардіологічне обстеження",
      "ревматологічна оцінка",
      "лабораторна та інструментальна діагностика за профілем захворювання",
    ],
    treatments: [
      "індивідуальний план терапії",
      "спостереження пацієнтів із системною патологією",
      "корекція лікування з урахуванням кардіологічних ризиків",
    ],
  },
  {
    slug: "intervencijna-kardiologiya",
    title: "Відділення інтервенційної кардіології та реперфузійної терапії",
    category: "clinical",
    summary:
      "Відділення виконує ендоваскулярну діагностику та лікування коронарної патології. Основний принцип роботи - не кількість стентів, а якість і фізіологічна обґрунтованість реваскуляризації.",
    sourceSlug: "viddilennya-interventsijnoyi-kardiologiyi-ta-reperfuzijnoyi-terapiyi",
    heroImage: "/media/wp-content/uploads/2026/03/interventional_cardiology_collage_separators.png",
    facts: [
      { label: "Профіль", value: "ендоваскулярна кардіологія" },
      { label: "Напрям", value: "реперфузійна терапія" },
      { label: "Рішення", value: "фізіологічно обґрунтована реваскуляризація" },
    ],
    focusAreas: [
      "катетеризаційна діагностика коронарних судин",
      "інтервенційне лікування ішемічної хвороби серця",
      "оцінка доцільності та обсягу реваскуляризації",
      "взаємодія з лікарями, які скеровують пацієнтів",
    ],
    diagnostics: [
      "коронарна ангіографія",
      "інвазивна оцінка коронарного кровотоку за показаннями",
      "аналіз анатомії ураження перед втручанням",
    ],
    treatments: [
      "перкутанні коронарні втручання",
      "реперфузійна терапія при гострих коронарних станах",
      "планування подальшого спостереження після втручання",
    ],
  },
  {
    slug: "intensyvna-terapiya",
    title: "Спеціалізоване відділення інтенсивної терапії та реанімації кардіологічного профілю",
    category: "clinical",
    summary:
      "Відділення працює як експертний центр невідкладної кардіології для пацієнтів із гострими та життєзагрозливими станами. Команда надає допомогу цілодобово в умовах інтенсивного моніторингу.",
    sourceSlug: "viddilennya-reanimatsiyi-ta-intensivnoyi-terapiyi",
    heroImage: "/media/wp-content/uploads/2019/01/IMG_3765-400x406.jpg",
    gallery: [
      "/media/wp-content/uploads/2018/12/buklet-2013-139-300x200.jpg",
      "/media/wp-content/uploads/2019/01/Buklet-2016-D-020-300x200.jpg",
    ],
    facts: [
      { label: "Ліжковий фонд", value: "18 ліжок" },
      { label: "Команда", value: "11 лікарів і 7 науковців" },
      { label: "Пацієнтів", value: "понад 800 на рік" },
    ],
    focusAreas: [
      "гострий коронарний синдром",
      "тяжкі порушення ритму",
      "гостра декомпенсація серцевої недостатності",
      "інші невідкладні кардіологічні стани",
    ],
    diagnostics: [
      "безперервний моніторинг життєвих показників",
      "невідкладна лабораторна та інструментальна діагностика",
      "оцінка показань до інтервенційного лікування",
    ],
    treatments: [
      "інтенсивна терапія кардіологічного профілю",
      "стабілізація пацієнтів із гострими станами",
      "координація подальшого лікування у профільному відділенні",
    ],
  },
  {
    slug: "klinichna-farmakologiya-kardioonkologiya",
    title: "Відділ клінічної фармакології та кардіоонкології",
    category: "science",
    head: "доктор медичних наук Сергій Кожухов",
    summary:
      "Відділ досліджує ефективність і безпеку фармакотерапії серцево-судинних захворювань та кардіоонкологію. Окремий фокус - профілактика і лікування кардіоваскулярних ускладнень протипухлинної терапії.",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    heroImage: "/media/wp-content/uploads/2019/01/koguhov-400x267.jpg",
    gallery: [
      "/media/wp-content/uploads/2019/01/farmakologia_1-300x211.jpg",
      "/media/wp-content/uploads/2019/01/farmakologia_2-300x215.jpg",
    ],
    facts: [
      { label: "Засновано", value: "1936 рік" },
      { label: "Профіль", value: "клінічна фармакологія" },
      { label: "Окремий напрям", value: "кардіоонкологія" },
    ],
    focusAreas: [
      "фармакодинаміка та фармакокінетика серцево-судинних препаратів",
      "безпека фармакотерапії",
      "небажані реакції лікарських засобів",
      "кардіоонкологічні ускладнення протипухлинного лікування",
    ],
    diagnostics: [
      "оцінка медикаментозних ризиків",
      "моніторинг ефективності та переносимості терапії",
      "кардіологічний супровід онкологічних пацієнтів",
    ],
    treatments: [
      "корекція фармакотерапії",
      "профілактика кардіоваскулярних ускладнень",
      "персоналізація лікування з урахуванням супутніх ризиків",
    ],
  },
  {
    slug: "kardioonkologiya",
    title: "Експертний консультативно-діагностичний центр кардіо-онкології",
    category: "expert",
    head: "доктор медичних наук С.М. Кожухов",
    summary:
      "Центр допомагає онкологічним пацієнтам із серцево-судинними ризиками або ускладненнями протипухлинної терапії. Робота включає оцінку ризику, моніторинг, профілактику і лікування кардіальних ускладнень.",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-tsentr-kardio-onkologiyi",
    heroImage: "/media/wp-content/uploads/2021/06/photo_2021-06-19_03-04-10.jpg",
    gallery: ["/media/wp-content/uploads/2021/06/photo_2021-06-19_03-04-19-400x399.jpg"],
    facts: [
      { label: "Профіль", value: "кардіоонкологія" },
      { label: "Пацієнти", value: "онкологічні хворі з кардіоризиком" },
      { label: "Формат", value: "консультація, діагностика, моніторинг" },
    ],
    focusAreas: [
      "стратифікація серцево-судинного ризику перед і під час протипухлинної терапії",
      "виявлення кардіоваскулярних ускладнень",
      "профілактичні та лікувальні програми для онкологічних пацієнтів",
      "розробка протоколів кардіоонкологічного супроводу",
    ],
    diagnostics: [
      "ехокардіографія з оцінкою геометрії серця",
      "МРТ і КТ серця за показаннями",
      "Холтерівське моніторування ЕКГ та добове моніторування АТ",
      "навантажувальні тести",
      "дуплексне сканування периферичних артерій і біомаркери",
    ],
    treatments: [
      "профілактика кардіотоксичності",
      "лікування серцево-судинних ускладнень протипухлинної терапії",
      "план регулярного кардіологічного спостереження",
    ],
  },
  {
    slug: "ridkisni-arytmiyi",
    title: "Експертний центр життєзагрозливих та рідкісних аритмій",
    category: "expert",
    head: "професор Олег Сичов",
    summary:
      "Центр проводить поглиблену діагностику та лікування складних порушень ритму і провідності серця. Пацієнти отримують індивідуальний план на основі інвазивних, інструментальних і фармакологічних методів.",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-likuvalnij-tsentr-zhittyezagrozlivih-ta-ridkisnih-aritmij",
    heroImage: "/media/wp-content/uploads/2018/12/suchov-600x480.jpg",
    gallery: [
      "/media/wp-content/uploads/2018/12/konsyltatsia-300x183.png",
      "/media/wp-content/uploads/2019/01/buklet-2016-Sychev-060-300x200.jpg",
    ],
    facts: [
      { label: "Консультації", value: "понеділок-п'ятниця" },
      { label: "Профіль", value: "життєзагрозливі та рідкісні аритмії" },
      { label: "Підхід", value: "інвазивна, інструментальна та медикаментозна тактика" },
    ],
    focusAreas: [
      "тахіаритмії та складні порушення провідності",
      "аритмії при синдромі апное сну",
      "синкопальні стани нез'ясованого походження",
      "синдром Бругада, синдром подовженого або короткого QT",
    ],
    diagnostics: [
      "черезстравохідна ехокардіографія та стимуляція",
      "кардіоверсія за показаннями",
      "оцінка і програмування імплантованих пристроїв",
      "поглиблена діагностика причин втрати свідомості",
    ],
    treatments: [
      "індивідуальний підбір антиаритмічної терапії",
      "підготовка до інвазивного лікування",
      "довгострокове спостереження пацієнтів із високим ризиком",
    ],
  },
  {
    slug: "rehabilitaciya",
    title: "Експертний центр з реабілітації кардіологічних хворих",
    category: "expert",
    head: "професор Валентин Шумаков",
    summary:
      "Центр формує індивідуальні та групові програми відновлення після інфаркту, коронарних втручань, операцій на серці та інших серцево-судинних подій.",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-likuvalnij-tsentr-z-reabilitatsiyi-kardiologichnih-hvorih",
    heroImage: "/media/wp-content/uploads/2019/01/SHumakov-VA-2016-007-A-400x339.jpg",
    gallery: [
      "/media/wp-content/uploads/2019/01/reabilitatsii-2016-013-A-300x197.jpg",
      "/media/wp-content/uploads/2019/01/reabilitatsii-2016-011-A-300x200.jpg",
    ],
    facts: [
      { label: "Профіль", value: "кардіореабілітація" },
      { label: "Формат", value: "індивідуальні та групові програми" },
      { label: "Команда", value: "консультанти з реабілітаційного напряму" },
    ],
    focusAreas: [
      "ускладнений інфаркт міокарда",
      "післяінфарктний кардіосклероз",
      "серцева недостатність до 2А стадії",
      "стан після стентування, аортокоронарного шунтування, клапанних операцій та імплантації пристроїв",
    ],
    diagnostics: [
      "ЕКГ, ехокардіографія, навантажувальні тести",
      "Холтерівське моніторування ЕКГ та артеріального тиску",
      "КТ, МРТ і лабораторна оцінка за показаннями",
      "моніторинг факторів атерогенезу",
    ],
    treatments: [
      "реабілітаційні заняття під контролем фахівців",
      "корекція медикаментозної терапії",
      "повторна госпіталізація для продовження програми за показаннями",
    ],
  },
  {
    slug: "legeneva-gipertenziya",
    title: "Експертно-консультативний центр з легеневої гіпертензії",
    category: "expert",
    head: "професор Юрій Сіренко; консультант - Г.Д. Радченко",
    summary:
      "Центр спеціалізується на легеневій артеріальній та хронічній тромбоемболічній легеневій гіпертензії. Допомога надається амбулаторно та стаціонарно, із залученням суміжних профільних центрів.",
    sourceSlug: "ekspertno-konsultativnij-tsentr-z-legenevoyi-gipertenziyi",
    heroImage: "/media/wp-content/uploads/2018/12/sirenko-287x300.png",
    gallery: [
      "/media/wp-content/uploads/2018/12/radchenko-286x300.jpg",
      "/media/wp-content/uploads/2018/12/operation_2-400x533.png",
    ],
    facts: [
      { label: "Профіль", value: "легенева гіпертензія" },
      { label: "Форми допомоги", value: "амбулаторно та стаціонарно" },
      { label: "Координація", value: "профільні центри й мультидисциплінарна взаємодія" },
    ],
    focusAreas: [
      "легенева артеріальна гіпертензія",
      "хронічна тромбоемболічна легенева гіпертензія",
      "відбір пацієнтів для інтервенційного або хірургічного лікування",
      "ведення пацієнтів із вродженими вадами, ревматологічною патологією та питаннями планування сім'ї",
    ],
    diagnostics: [
      "спеціалізована оцінка причин легеневої гіпертензії",
      "кардіологічне та судинне обстеження",
      "координація додаткової діагностики з профільними центрами",
    ],
    treatments: [
      "підбір терапії легеневої гіпертензії",
      "підготовка до направлення на хірургічне або інтервенційне лікування",
      "довгострокове спостереження та ведення реєстру",
    ],
  },
  {
    slug: "miokardyt-kardiomiopatiyi",
    title: "Експертний центр міокардиту і кардіоміопатій",
    category: "expert",
    head: "професор Несукай О.Г.; науковий консультант - академік НАМН України професор Коваленко В.М.",
    summary:
      "Центр забезпечує діагностику і лікування міокардитів, дилатаційної та гіпертрофічної кардіоміопатій, рідкісних форм КМП, а також хвороби Андерсона-Фабрі. Працює мультидисциплінарна команда консультантів і ехокардіографічна група.",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-ta-likuvalnij-tsentr-miokarditu-i-kardiomiopatij",
    facts: [
      { label: "Профіль", value: "міокардит, кардіоміопатії" },
      { label: "Контакт", value: "+38 (044) 279-39-24" },
    ],
    focusAreas: [
      "діагностика гострого та хронічного міокардиту",
      "диференційна діагностика міокардиту та ДКМП",
      "гіпертрофічна, рестриктивна та аритмогенна кардіоміопатія",
      "хвороба Андерсона-Фабрі",
      "набуті вади серця, моніторинг після операцій",
    ],
    diagnostics: [
      "трансторакальна та черезстравохідна ехокардіографія (2D, 4D)",
      "спекл-трекінг ехокардіографія, стрес-Ехо",
      "МРТ серця для диференційної діагностики",
      "комп'ютерна томографія з контрастуванням судин серця",
      "оцінка імунного статусу та цитокінового профілю",
      "генетична діагностика ДКМП і хвороби Андерсона-Фабрі",
    ],
    treatments: [
      "індивідуалізовані схеми терапії міокардиту і кардіоміопатій",
      "етапність лікування у співпраці з кардіохірургами та аритмологами",
      "патогенетичне лікування при хворобі Андерсона-Фабрі",
      "лікування серцевої недостатності зі збереженою та зниженою фракцією викиду",
    ],
  },
  {
    slug: "rezistentna-sertseva-nedostatnist",
    title: "Експертний центр резистентної важкої хронічної серцевої недостатності",
    category: "expert",
    summary:
      "Експертний консультативно-діагностичний і лікувальний центр для пацієнтів із важкою хронічною серцевою недостатністю, що погано піддається стандартній терапії, із підбором індивідуалізованих схем і відбором кандидатів на високотехнологічне лікування.",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-ta-likuvalnij-tsentr-rezistentnoyi-tyazhkoyi-hronichnoyi-sertsevoyi-nedostatnosti",
    facts: [
      { label: "Профіль", value: "резистентна та важка ХСН" },
      { label: "Допомога", value: "амбулаторна і стаціонарна" },
    ],
    focusAreas: [
      "діагностика та ведення резистентної важкої ХСН",
      "оптимізація медикаментозної терапії і титрація доз",
      "відбір пацієнтів на пристроєву та трансплантаційну допомогу",
      "довгостроковий моніторинг і реабілітація",
    ],
  },
  {
    slug: "ridkisni-revmatychni",
    title: "Експертний центр рідкісних та фармакорезистентних ревматичних хвороб",
    category: "expert",
    summary:
      "Центр зосереджується на пацієнтах із рідкісними системними ревматичними захворюваннями та формами хвороб, що погано відповідають на стандартну терапію. Веде складні випадки в координації з кардіологічними та терапевтичними напрямами.",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-ta-likuvalnij-tsentr-ridkisnih-ta-farmakorezistentnih-revmatichnih-hvorob",
    facts: [
      { label: "Профіль", value: "рідкісні та фармакорезистентні ревматичні хвороби" },
    ],
    focusAreas: [
      "системний червоний вовчак, системна склеродермія, васкуліти",
      "рефрактерні форми ревматоїдного артриту",
      "анти-фосфоліпідний синдром",
      "ревматичні захворювання з кардіальною коморбідністю",
    ],
  },
  {
    slug: "symptomatychni-gipertenzii-tsentr",
    title: "Експертний центр симптоматичних гіпертензій",
    category: "expert",
    summary:
      "Експертне підрозділення для диференційної діагностики причин вторинних артеріальних гіпертензій (реноваскулярних, ендокринних, нефрогенних) і підбору патогенетично спрямованої терапії.",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-ta-likuvalnij-tsentr-simptomatichnih-gipertenzij",
    facts: [
      { label: "Профіль", value: "вторинні (симптоматичні) АГ" },
    ],
    focusAreas: [
      "реноваскулярна гіпертензія",
      "ендокринні форми гіпертензії (феохромоцитома, гіперальдостеронізм)",
      "нефрогенні гіпертензії",
      "ятрогенні та інші вторинні форми",
    ],
  },
  {
    slug: "zloyakisna-rezystentna-ag",
    title: "Експертний центр злоякісної та резистентної артеріальної гіпертензії",
    category: "expert",
    summary:
      "Центр займається пацієнтами зі злоякісною та фармакорезистентною артеріальною гіпертензією, яка не контролюється стандартними комбінаціями препаратів і потребує комплексного підходу.",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-ta-likuvalnij-tsentr-zloyakisnoyi-ta-rezistentnoyi-arterialnoyi-gipertenziyi",
    facts: [
      { label: "Профіль", value: "злоякісна та резистентна АГ" },
    ],
    focusAreas: [
      "верифікація справжньої резистентності до антигіпертензивної терапії",
      "виключення вторинних причин АГ",
      "підбір комбінацій 4-5 антигіпертензивних препаратів",
      "відбір кандидатів на ниркову денервацію та інтервенційні методики",
    ],
  },
  {
    slug: "rezystentni-formy-ihs",
    title: "Експертний центр резистентних та особливих форм хронічної ІХС",
    category: "expert",
    summary:
      "Центр приймає пацієнтів зі складними та резистентними формами хронічної ішемічної хвороби серця, мікросудинною стенокардією, після множинних реваскуляризацій і з рефрактерною стенокардією.",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-tsentr-z-diagnostiki-i-likuvannya-rezistentnih-ta-osoblivih-form-hronichnoyi-ishemichnoyi-hvorobi-sertsya",
    facts: [
      { label: "Профіль", value: "резистентні форми хронічної ІХС" },
    ],
    focusAreas: [
      "рефрактерна стенокардія після стентування або АКШ",
      "мікросудинна стенокардія, ішемія з нормальними коронарними артеріями",
      "стенокардія Принцметала",
      "індивідуальний підбір антиангінальної терапії",
    ],
  },
  {
    slug: "nevidkladna-ss-dopomoga",
    title: "Експертний центр невідкладної серцево-судинної допомоги",
    category: "expert",
    head: "професор - керівник напряму невідкладної серцево-судинної допомоги",
    summary:
      "Центр координує надання невідкладної допомоги при гострих коронарних синдромах, життєзагрозливих аритміях та кардіогенному шоці. Працює в зв'язці з відділенням реанімації, інтервенційним блоком і експертним центром реперфузії.",
    sourceSlug: "ekspertno-konsultativnij-tsentr-nevidkladnoyi-sertsevo-sudinnoyi-dopomogi",
    facts: [
      { label: "Профіль", value: "невідкладна СС-допомога" },
      { label: "Координація", value: "реанімація + інтервенційна кардіологія" },
    ],
    focusAreas: [
      "гострий коронарний синдром, інфаркт міокарда",
      "кардіогенний шок і важка гостра СН",
      "життєзагрозливі аритмії",
      "екстрена діагностика при болю у грудях",
    ],
  },
  {
    slug: "reperfuziya-miokarda",
    title: "Експертний центр реперфузії міокарда",
    category: "expert",
    head: "науковий консультант — професор з напряму реперфузії міокарда",
    summary:
      "Центр відповідає за стратегію реперфузії при ГІМ з підйомом сегмента ST: первинне ЧКВ, фібринолізис, фармакоінвазивний підхід. Веде реєстр пацієнтів і протоколи маршрутизації від виклику швидкої до коронарного стола.",
    sourceSlug: "ekspertno-konsultativnij-tsentr-reperfuziyi-miokardu",
    facts: [
      { label: "Профіль", value: "реперфузійна терапія при ГІМ" },
      { label: "Підходи", value: "первинне ЧКВ, фібринолізис, фармакоінвазивна стратегія" },
    ],
    focusAreas: [
      "первинне черезшкірне коронарне втручання (ЧКВ)",
      "фібринолітична терапія, фармакоінвазивна стратегія",
      "маршрутизація пацієнтів із STEMI",
      "ведення хворих після реперфузії",
    ],
  },
  {
    slug: "simejni-refraktorni-dyslipidemii",
    title: "Експертний центр сімейних та рефрактерних дисліпідемій",
    category: "expert",
    summary:
      "Центр спеціалізується на спадкових (сімейних) гіперхолестеринеміях і випадках, коли стандартна гіполіпідемічна терапія не дає цільового рівня ліпідів. Веде генетичну верифікацію та підбір сучасних схем лікування.",
    sourceSlug: "ekspertno-konsultativnij-tsentr-z-diagnostiki-ta-likuvannya-simejnih-ta-refrakternih-dislipidemij",
    facts: [
      { label: "Профіль", value: "сімейні та рефрактерні дисліпідемії" },
    ],
    focusAreas: [
      "діагностика гетерозиготної та гомозиготної сімейної гіперхолестеринемії",
      "генетичне підтвердження сімейної дисліпідемії",
      "підбір комбінованої терапії: статини, езетиміб, інгібітори PCSK9",
      "оцінка серцево-судинного ризику в сім'ї пацієнта",
    ],
  },
  {
    slug: "viddil-dyslipidemij",
    title: "Відділ дисліпідемій",
    category: "clinical",
    head: "професор, лікар-кардіолог вищої категорії - науковий керівник напряму дисліпідемій",
    summary:
      "Науково-клінічний відділ зосереджується на діагностиці й корекції порушень ліпідного обміну, профілактиці атеросклерозу та супроводі пацієнтів із високим серцево-судинним ризиком.",
    sourceSlug: "viddil-dislipidemij",
    facts: [
      { label: "Профіль", value: "порушення ліпідного обміну, профілактика атеросклерозу" },
      { label: "Форми допомоги", value: "амбулаторно та стаціонарно" },
    ],
    focusAreas: [
      "первинні та вторинні дисліпідемії",
      "сімейні гіперхолестеринемії (диференційна діагностика)",
      "вторинна профілактика після інфаркту міокарда",
      "комплексна оцінка серцево-судинного ризику",
    ],
    diagnostics: [
      "повний ліпідний профіль із підрахунком LDL, HDL, не-HDL та ApoB",
      "оцінка ліпопротеїну (а)",
      "ультразвукове дослідження сонних артерій",
      "стратифікація ризику за SCORE2 / SCORE2-OP",
    ],
    treatments: [
      "індивідуалізована гіполіпідемічна терапія",
      "комбіноване лікування статинами, езетимібом, інгібіторами PCSK9",
      "корекція способу життя і дієтотерапія",
      "довгостроковий моніторинг ліпідів і безпечності терапії",
    ],
  },
  {
    slug: "funktsionalna-diagnostyka",
    title: "Відділ функціональної діагностики",
    category: "diagnostic",
    summary:
      "Відділ виконує електрокардіографію в спокої та з навантаженням, добовий моніторинг ЕКГ і артеріального тиску, тредміл-тест і навантажувальні проби. Дослідження доступні амбулаторно та для стаціонарних пацієнтів інституту.",
    sourceSlug: "funktsionalna-diagnostyka",
    facts: [
      { label: "Профіль", value: "функціональні методи в кардіології" },
      { label: "Доступ", value: "амбулаторно і стаціонарно" },
    ],
    focusAreas: [
      "первинна та повторна електрокардіографія",
      "добовий моніторинг ЕКГ і артеріального тиску",
      "тредміл-тест і велоергометрія",
      "функціональні проби для оцінки толерантності до навантаження",
    ],
    diagnostics: [
      "ЕКГ у 12 відведеннях у спокої",
      "холтерівський моніторинг ЕКГ",
      "добовий моніторинг артеріального тиску",
      "тредміл-тест із поетапним зростанням навантаження",
      "ортостатична проба, проба з фізичним навантаженням",
    ],
  },
  {
    slug: "ultrazvukova-ehokardiografiya",
    title: "Кабінет ультразвукової та ехокардіографічної діагностики",
    category: "diagnostic",
    summary:
      "Спеціалізований ехокардіографічний кабінет із трансторакальною та черезстравохідною ехокардіографією, спекл-трекінгом, стрес-ехокардіографією та ультразвуковим дуплексним скануванням периферичних судин.",
    sourceSlug: "ultrazvukova-ehokardiografiya",
    facts: [
      { label: "Профіль", value: "ехокардіографія, УЗД судин" },
      { label: "Режими", value: "2D / 4D / спекл-трекінг" },
    ],
    focusAreas: [
      "трансторакальна ехокардіографія в спокої та зі стимуляцією",
      "черезстравохідна ехокардіографія для оцінки клапанів і ВВС",
      "спекл-трекінг для оцінки систолічної функції міокарда",
      "ультразвукове дуплексне сканування сонних артерій і вен нижніх кінцівок",
    ],
    diagnostics: [
      "трансторакальна ехокардіографія (2D, 4D, кольорова допплерометрія)",
      "черезстравохідна ехокардіографія",
      "стрес-Ехокардіографія",
      "спекл-трекінг ехокардіографія",
      "дуплексне сканування магістральних судин",
    ],
  },
  {
    slug: "rentgen-kt-mrt",
    title: "Кабінет рентгенологічної діагностики, КТ та МРТ серця",
    category: "diagnostic",
    summary:
      "Кабінет проводить рентгенографію органів грудної клітки, мультизрізеву комп'ютерну томографію (КТ) із контрастуванням коронарних судин і магнітно-резонансну томографію (МРТ) серця для диференційної діагностики кардіоміопатій та міокардитів.",
    sourceSlug: "rentgen-kt-mrt",
    facts: [
      { label: "Профіль", value: "променева діагностика серця" },
      { label: "Методи", value: "рентген, МСКТ-коронарографія, МРТ серця" },
    ],
    focusAreas: [
      "оглядова рентгенографія органів грудної клітки",
      "мультизрізева комп'ютерна томографія з контрастуванням коронарних артерій",
      "оцінка кальцієвого індексу коронарних артерій (Agatston score)",
      "МРТ серця для диференційної діагностики кардіоміопатій і міокардитів",
    ],
    diagnostics: [
      "рентгенографія органів грудної клітки",
      "МСКТ-коронарографія",
      "МРТ серця з контрастуванням гадолінієм",
      "оцінка коронарного кальцію за Agatston",
    ],
  },
  {
    slug: "klinichna-diagnostichna-laboratoriya",
    title: "Клініко-діагностична лабораторія",
    category: "diagnostic",
    summary:
      "Лабораторія виконує загальноклінічні, біохімічні, імунологічні дослідження та визначення кардіомаркерів. Підтримує стаціонар, амбулаторний прийом і експертні центри інституту, у тому числі ургентний цикл при гострих коронарних синдромах.",
    sourceSlug: "klinichna-diagnostichna-laboratoriya",
    facts: [
      { label: "Профіль", value: "лабораторна діагностика" },
      { label: "Цикл", value: "плановий + ургентний" },
    ],
    focusAreas: [
      "загальноклінічні аналізи крові й сечі",
      "біохімічний профіль: ліпіди, ниркові та печінкові маркери, електроліти",
      "кардіомаркери: тропонін, NT-proBNP, D-димер",
      "імунологічні дослідження для пацієнтів із міокардитом і кардіоміопатіями",
      "коагулологія, моніторинг антикоагулянтної терапії",
    ],
    diagnostics: [
      "загальний аналіз крові й сечі",
      "повний ліпідний профіль (LDL, HDL, не-HDL, ApoB, Lp(a))",
      "тропонін I/T, NT-proBNP, D-димер",
      "коагулограма, INR-моніторинг",
      "ревматологічна панель: CRP, RF, anti-CCP, ANA, ANCA",
      "цитокіновий профіль для імунологічного супроводу кардіоміопатій",
    ],
  },
];

export const EDUCATION_SECTIONS: EducationSection[] = [
  {
    slug: "aspirantura",
    title: "Аспірантура",
    summary:
      "Сторінка об'єднує матеріали старого розділу аспірантури: вступ до аспірантури, правила прийому, освітньо-наукову програму, навчальні плани, положення, силабуси, вибіркові дисципліни, інформацію про викладачів і документи системи забезпечення якості освіти.",
    audience: "Для вступників до аспірантури, аспірантів, наукових керівників, викладачів і відповідальних за освітній процес.",
    sourceSlug: "aspirantura",
    category: "study",
    stats: [
      { label: "Спеціальність", value: "222 «Медицина»" },
      { label: "Ступінь", value: "Доктор філософії (PhD)" },
      { label: "Форми навчання", value: "очна, заочна" },
      { label: "ЄВІ — мінімум", value: "100 / 130 балів" },
    ],
    highlights: [
      "Вступна кампанія 2025 містить окремі документи: правила прийому, наказ про затвердження правил, положення про приймальну комісію, програму вступних випробувань і обсяги державного замовлення.",
      "За матеріалами старого сайту для допуску враховуються результати ЄВІ: тест з іноземної мови не менше 130 балів, тест загальної навчальної компетентності не менше 100 балів.",
      "Чинний міжнародний сертифікат з іноземної мови рівня B2 або вище може бути підставою для звільнення від вступного іспиту з іноземної мови.",
      "Освітній розділ містить документи не лише для вступу, а й для навчання: ОНП, навчальні плани, силабуси, вибіркові компоненти, критерії оцінювання та регламенти якості освіти.",
    ],
    blocks: [
      {
        title: "Вступ до аспірантури",
        items: [
          "правила прийому на навчання для здобуття вищої освіти в аспірантурі та докторантурі",
          "накази про затвердження правил прийому та склад приймальної комісії",
          "програма вступних випробувань за спеціальністю для здобувачів ступеня доктора філософії",
          "обсяги державного замовлення, зразок заяви про допуск до вступних іспитів та вимоги до мотиваційного листа",
          "розрахунок вартості навчання на умовах контракту формується щороку планово-економічним відділом на основі економічно обґрунтованих витрат",
        ],
      },
      {
        title: "Освітньо-наукова програма та навчальні плани",
        items: [
          "освітньо-наукова програма підготовки докторів філософії винесена в окремий підрозділ старого сайту",
          "навчальні плани доступні для очної та заочної форми, зокрема для 2024 і 2025 років",
          "окремо подані документи щодо індивідуальних освітніх траєкторій, вибіркових компонентів та права обрання вибіркових дисциплін",
          "каталог вибіркових дисциплін і силабуси допомагають аспіранту планувати навчальну траєкторію",
        ],
      },
      {
        title: "Робочі програми і силабуси",
        items: [
          "кардіологія та ревматологія",
          "гострі форми ішемічної хвороби серця",
          "клінічна фармакологія",
          "етіологія та патофізіологія",
          "коморбідні стани в кардіології та ревматології",
          "основи управління науковими проєктами",
          "історія розвитку кардіології та ревматології",
        ],
      },
      {
        title: "Якість освіти та регламенти",
        items: [
          "положення про аспірантуру та організацію освітнього процесу",
          "політика академічної доброчесності для наукових працівників і здобувачів",
          "положення про внутрішнє забезпечення якості вищої освіти",
          "моніторингова група, аналіз результатів анкетування здобувачів і план реалізації зауважень",
          "положення про академічну мобільність, запобігання булінгу, протидію дискримінації та сексуальним домаганням",
        ],
      },
    ],
    documents: [
      {
        title: "Вступ до аспірантури",
        href: "https://strazhesko.org.ua/vstup-do-aspiranturi/",
        note: "Сторінка старого сайту з оголошенням вступної кампанії, вимогами ЄВІ, посиланнями на правила прийому, накази, заяву, програму іспитів та державне замовлення.",
        kind: "page",
      },
      {
        title: "Ліцензія",
        href: "https://strazhesko.org.ua/litsenziya/",
        note: "Підтвердження права установи провадити освітню діяльність за відповідним напрямом.",
        kind: "page",
      },
      {
        title: "Положення",
        href: "https://strazhesko.org.ua/polozhennya/",
        note: "Добірка внутрішніх положень, що регламентують аспірантуру, освітній процес, приймальну комісію, академічну мобільність та якість освіти.",
        kind: "page",
      },
      {
        title: "Документи",
        href: "https://strazhesko.org.ua/dokumenti/",
        note: "Окремий архів документів старого сайту: накази, положення, аналізи анкетування, моніторинг якості, інші файли освітнього процесу.",
        kind: "page",
      },
      {
        title: "Освітньо-наукова програма підготовки докторів філософії",
        href: "https://strazhesko.org.ua/osvitno-naukova-programa-pidgotovki-doktoriv-filosofiyi/",
        note: "Розділ із описом ОНП, за якою здійснюється підготовка здобувачів ступеня доктора філософії.",
        kind: "page",
      },
      {
        title: "Навчальний план підготовки докторів філософії в аспірантурі",
        href: "https://strazhesko.org.ua/navchalnij-plan-pidgotovki-doktoriv-filosofiyi-v-aspiranturi/",
        note: "Сторінка з навчальними планами очної та заочної форми підготовки.",
        kind: "page",
      },
      {
        title: "Каталог вибіркових дисциплін",
        href: "https://strazhesko.org.ua/katalog-vibirkovih-distsiplin/",
        note: "Матеріали для вибору дисциплін і формування індивідуальної освітньої траєкторії.",
        kind: "page",
      },
      {
        title: "Інформація про викладачів",
        href: "https://strazhesko.org.ua/informatsiya-pro-vikladachiv-yaki-zabezpechuyut-vikladannya-distsiplin/",
        note: "Дані про викладачів, які забезпечують викладання дисциплін аспірантури.",
        kind: "page",
      },
      {
        title: "Політика, стандарти і процедури академічної доброчесності",
        href: "https://strazhesko.org.ua/politika-standarti-i-protseduri-dotrimannya-akademichnoyi-dobrochesnosti-2/",
        note: "Правила доброчесності, перевірки та відповідальності в освітньому і науковому процесі.",
        kind: "page",
      },
      {
        title: "Рецензії та відгуки роботодавців",
        href: "https://strazhesko.org.ua/retsenziyi-ta-vidguki-robotodavtsiv/",
        note: "Матеріали зовнішньої оцінки освітньо-наукової програми.",
        kind: "page",
      },
      {
        title: "Робочі програми (силабуси) навчальних дисциплін аспірантури",
        href: "https://strazhesko.org.ua/robochi-programi-silabusi-navchalnih-distsiplin-aspiranturi/",
        note: "Сторінка з силабусами дисциплін: кардіологія, ревматологія, клінічна фармакологія, коморбідні стани та інші курси.",
        kind: "page",
      },
      {
        title: "Концепція розвитку освітньої діяльності",
        href: "https://strazhesko.org.ua/kontseptsiya-rozvitku-osvitnoyi-diyalnosti/",
        note: "Стратегічні підходи до розвитку освітньої діяльності установи.",
        kind: "page",
      },
      {
        title: "Правила прийому 2025",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Pravila-prijomu-na-navchannya-dlya-zdobuttya-vishhoyi-osviti-v-aspiranturi-ta-doktoranturi-1.pdf",
        note: "Основний документ вступної кампанії 2025 для аспірантури та докторантури.",
        kind: "pdf",
      },
      {
        title: "Наказ про затвердження правил прийому 2025",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Nakaz-pro-prjmalnu-komisiyu-ta-sklad-komisiyi-1.pdf",
        note: "Наказ, яким затверджено правила прийому і склад приймальної комісії.",
        kind: "pdf",
      },
      {
        title: "Положення про приймальну комісію 2025",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Polozhennya-pro-pijmalnu-komisiyu-dlya-vstupu-do-aspiranturi-1.pdf",
        note: "Регламент роботи приймальної комісії для вступу до аспірантури.",
        kind: "pdf",
      },
      {
        title: "Програма вступних випробувань за спеціальністю 2025",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Programa-vstupnih-viprobuvan-za-spetsialnistyu-dlya-zdobuvachiv-vishhoyi-osviti-stupenya-doktora-filosofiyi-v-aspiranturi-1.pdf",
        note: "Перелік тем і вимог до вступного випробування для здобувачів ступеня доктора філософії.",
        kind: "pdf",
      },
      {
        title: "Обсяги державного замовлення",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Obsyagi-derzhavnogo-zamovlennya-1.pdf",
        note: "Інформація про місця державного замовлення для вступної кампанії.",
        kind: "pdf",
      },
      {
        title: "Зразок заяви про допуск до вступних іспитів",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Zrazok-zayavi-pro-dopusk-do-skladu-vstupnih-ispitiv.pdf",
        note: "Шаблон заяви для вступника, який подає документи на участь у вступних випробуваннях.",
        kind: "pdf",
      },
      {
        title: "Вимоги до мотиваційного листа",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Vimogi-do-motivatsijnogo-lista.pdf",
        note: "Вимоги до змісту і оформлення мотиваційного листа вступника.",
        kind: "pdf",
      },
      {
        title: "Освітньо-наукова програма, 2025",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/ONP_I2_Meditsina-2025-r.-skan.pdf",
        note: "Актуальна ОНП для підготовки докторів філософії за напрямом медицини.",
        kind: "pdf",
      },
      {
        title: "Освітньо-наукова програма, 2024",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/OSVITNO_NAUKOVA-PROGRAMA-2024.pdf",
        note: "Попередня редакція освітньо-наукової програми.",
        kind: "pdf",
      },
      {
        title: "Навчальний план, очна форма 2025",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Navchalnij-plan-ochna-25r.pdf",
        note: "План дисциплін і навчального навантаження для очної форми підготовки.",
        kind: "pdf",
      },
      {
        title: "Навчальний план, заочна форма 2025",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Navchalnij-plan-zaochna-25r.pdf",
        note: "План дисциплін і навчального навантаження для заочної форми підготовки.",
        kind: "pdf",
      },
      {
        title: "Навчальний план, очна форма 2024",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Navchalnij-plan-ochna-24r.pdf",
        note: "Архівний навчальний план очної форми.",
        kind: "pdf",
      },
      {
        title: "Навчальний план, заочна форма 2024",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Navchalnij-plan_zaochna-24r.pdf",
        note: "Архівний навчальний план заочної форми.",
        kind: "pdf",
      },
      {
        title: "Вибіркові компоненти ОНП",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/VIBIRKOVI-KOMPONENTI-ONP.pdf",
        note: "Перелік вибіркових освітніх компонентів для формування індивідуальної траєкторії.",
        kind: "pdf",
      },
      {
        title: "Критерії оцінювання знань аспірантів",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Kriteriyi-otsinyuvannya-znan-aspirantiv.pdf",
        note: "Підходи до оцінювання результатів навчання здобувачів.",
        kind: "pdf",
      },
      {
        title: "Анкета здобувача вищої освіти ступеня доктора філософії",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Anteka-zdobuvacha-vishhoyi-osviti-stupenya-doktora-filosofi.pdf",
        note: "Форма для зворотного зв'язку та збору інформації від здобувачів.",
        kind: "pdf",
      },
      {
        title: "Академічна доброчесність",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Polzhennya-pro-akademichnu-dobrochesnist-naukovih-pratsivnikiv-i-zdobuvachiv-naukovogo-stupenya-doktora-filosofiyi-ta-doktora-nauk.pdf",
        note: "Положення про академічну доброчесність наукових працівників і здобувачів.",
        kind: "pdf",
      },
      {
        title: "Силабус: Клінічна фармакологія",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Silabus-Klinichna-farmakologiya-Kozhuhov.pdf",
        note: "Робоча програма дисципліни для аспірантів.",
        kind: "pdf",
      },
      {
        title: "Силабус: Коморбідні стани в кардіології та ревматології",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Silabus-Komorbidni-stani-v-kardiologiyi-ta-revmatologiyi-Mishhenko.pdf",
        note: "Робоча програма дисципліни, пов'язаної з веденням пацієнтів із поєднаною патологією.",
        kind: "pdf",
      },
      {
        title: "Силабус: Основи управління науковими проєктами",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Silabus-Osnoviupravlinnya-naukovimi-proyektami-Talayeva.pdf",
        note: "Курс для планування, організації та супроводу наукових досліджень.",
        kind: "pdf",
      },
    ],
  },
  {
    slug: "internatura",
    title: "Інтернатура",
    summary:
      "Інститут є базою стажування лікарів-інтернів для практичної частини інтернатури за спеціальністю «Внутрішні хвороби». Підставою є наказ МОЗ України від 22.06.2021 № 1254 (у редакції наказу від 16.03.2022 № 493).",
    audience: "Для лікарів-інтернів і закладів, які скеровують на практичну частину інтернатури.",
    sourceSlug: "internatura",
    category: "study",
    stats: [
      { label: "Спеціальність", value: "«Внутрішні хвороби» (222 Медицина)" },
      { label: "Практична частина", value: "16 місяців" },
      { label: "Теоретична частина", value: "6 місяців" },
      { label: "Прийом документів 2025", value: "07.07 – 31.07.2025" },
    ],
    highlights: [
      "Практична частина триває 16 місяців на базі стажування інституту.",
      "Теоретична частина триває 6 місяців і проходить на кафедрах ВНЗ III—IV рівнів акредитації або в установах післядипломної освіти.",
      "Перелік баз стажування лікарів-інтернів та їх географічний розподіл визначає МОЗ України.",
      "Прийом документів на практичну базу у 2025 році: з 07 липня до 31 липня 2025 року.",
    ],
    blocks: [
      {
        title: "Документи для вступу",
        items: [
          "для бюджетної та контрактної форми передбачені окремі переліки документів",
          "для контрактної форми додається договір про стажування",
          "потрібні фотокартки 3x4 у кількості 4 штук",
        ],
      },
      {
        title: "Графік практичної частини",
        items: [
          "I рік: 01.08.2024-31.08.2024 - 1 місяць",
          "I рік: 02.12.2024-30.06.2025 - 7 місяців",
          "01.07.2025-31.07.2025 - відпустка",
          "II рік: 01.08.2025-31.03.2026 - 8 місяців",
        ],
      },
      {
        title: "Вартість",
        items: ["на старому сайті вказано 3 600 грн на місяць для практичної частини інтернатури 2024 року"],
      },
    ],
    documents: [
      {
        title: "Бази стажування лікарів-інтернів на сайті МОЗ",
        href: "https://moz.gov.ua/bazi-stazhuvannja-likariv-interniv",
        kind: "external",
      },
      {
        title: "Зразок договору про стажування лікарів-інтернів",
        href: "https://strazhesko.org.ua/wp-content/uploads/2023/05/Dogovir-stazhuvannya-likariv-interniv-ZRAZOK_.pdf",
        kind: "pdf",
        year: "2023",
      },
      {
        title: "Положення про інтернатуру (наказ МОЗ № 1254 від 22.06.2021)",
        href: "https://zakon.rada.gov.ua/laws/show/z1081-21#Text",
        note: "У редакції наказу МОЗ від 16.03.2022 № 493.",
        kind: "external",
      },
    ],
  },
  {
    slug: "spetsializovana-vchena-rada",
    title: "Спеціалізована вчена рада",
    summary:
      "Спеціалізована вчена рада Д 26.616.01 присуджує науковий ступінь доктора наук за спеціальностями «Кардіологія» та «Ревматологія». Рада супроводжує захисти, веде регламентуючі документи та публікує оголошення про захисти.",
    audience: "Для здобувачів наукових ступенів, опонентів і членів ради.",
    sourceSlug: "spetsializovana-vchena-rada",
    category: "research",
    stats: [
      { label: "Шифр ради", value: "Д 26.616.01" },
      { label: "Кардіологія", value: "14.01.11" },
      { label: "Ревматологія", value: "14.01.12" },
      { label: "Створено", value: "наказ МОН № 894 від 10.10.2022" },
    ],
    highlights: [
      "Раду створено наказом МОН України від 10.10.2022 № 894 у ДУ «ННЦ «Інститут кардіології, клінічної та регенеративної медицини імені академіка М.Д. Стражеска» НАМН України.",
      "Голова ради — професор Сичов Олег Сергійович, д.мед.н., завідувач відділу.",
      "Заступник голови — професор Воронков Леонід Георгійович, д.мед.н., завідувач відділу.",
      "Вчений секретар — Деяк Сергій Іванович, к.мед.н., старший науковий співробітник.",
      "Контакти ради: 03151, м. Київ, вул. Святослава Хороброго, 5; тел. +38 (044) 275-66-22.",
    ],
    blocks: [
      {
        title: "Регламентуючі документи",
        items: [
          "Порядок проведення атестації здобувачів наукового ступеня доктора наук у ДУ «ННЦ ім. акад. М.Д. Стражеска НАМН України»",
          "Порядок присудження та позбавлення наукового ступеня доктора наук",
          "Положення про спеціалізовану вчену раду з присудження наукового ступеня доктора наук",
          "Порядок підготовки здобувачів вищої освіти ступеня доктора філософії та доктора наук",
          "Вимоги до оформлення дисертації",
        ],
      },
      {
        title: "Що публікується для кожного захисту",
        items: [
          "оголошення про захист із прізвищем здобувача та темою дисертації",
          "автореферат і повний текст дисертації у форматі PDF",
          "відгуки офіційних опонентів (зазвичай два-три)",
          "склад разової або постійної ради на захист",
        ],
      },
      {
        title: "Контактна інформація",
        items: [
          "адреса: 03151, м. Київ, вул. Святослава Хороброго, 5",
          "телефон: +38 (044) 275-66-22",
          "офіційне листування — через секретаріат ради",
        ],
      },
    ],
    documents: [
      {
        title: "Паспорт спеціальності 14.01.11 «Кардіологія»",
        href: "https://strazhesko.org.ua/upload/2015/10/06/pasport-kardiologiya.pdf",
        kind: "pdf",
      },
      {
        title: "Паспорт спеціальності 14.01.12 «Ревматологія»",
        href: "https://strazhesko.org.ua/upload/2015/10/06/pasport-revmatologiya.pdf",
        kind: "pdf",
      },
      {
        title: "Порядок атестації здобувачів наукового ступеня доктора наук у ДУ «ННЦ ім. акад. М.Д. Стражеска»",
        href: "https://strazhesko.org.ua/wp-content/uploads/2023/07/PORYADOK-provedennya-atestatsiyi-zdobuvachiv-naukovogo-stupenya-doktora-nauk-u-DU-Natsionalnij-naukovij-tsentr-im.-akad.-M.D.-Strazheska-NAMN-Ukrayini.pdf",
        kind: "pdf",
        year: "2023",
      },
      {
        title: "Порядок присудження та позбавлення наукового ступеня доктора наук",
        href: "https://zakon.rada.gov.ua/laws/show/1197-2021-%D0%BF#Text",
        kind: "external",
      },
      {
        title: "Положення про спеціалізовану вчену раду з присудження наукового ступеня доктора наук",
        href: "https://zakon.rada.gov.ua/laws/show/z0028-22#Text",
        kind: "external",
      },
      {
        title: "Порядок підготовки здобувачів ступеня доктора філософії та доктора наук",
        href: "https://zakon.rada.gov.ua/laws/show/261-2016-%D0%BF#Text",
        kind: "external",
      },
      {
        title: "Вимоги до оформлення дисертації",
        href: "https://zakon.rada.gov.ua/laws/show/z0155-17#Text",
        kind: "external",
      },
      {
        title: "Наказ МОН України від 10.10.2022 № 894",
        href: "https://mon.gov.ua/ua/npa/pro-zatverdzhennya-rishen-atestacijnoyi-kolegiyi-ministerstva10102022",
        note: "Підстава створення спеціалізованої вченої ради.",
        kind: "external",
      },
      {
        title: "Архів захистів і авторефератів",
        href: "https://strazhesko.org.ua/spetsializovana-vchena-rada/",
        note: "Перелік захистів із посиланнями на автореферати, дисертації та відгуки опонентів. Перед публікацією на новому сайті — звірити склад і додати дати засідань.",
        kind: "page",
      },
    ],
  },
  {
    slug: "viddil-naukovo-navchalnoyi-roboti",
    title: "Відділ науково-навчальної та організаційної роботи",
    summary:
      "Відділ створений у 1959 році. Координує підготовку наукових кадрів, організовує національні та міжнародні наукові заходи, веде звітну, видавничу та патентно-ліцензійну роботу інституту.",
    audience: "Для аспірантів, докторантів, керівників підрозділів, авторів монографій і методичних рекомендацій.",
    sourceSlug: "viddil-naukovo-navchalnoyi-ta-organizatsijnoyi-roboti",
    category: "research",
    stats: [
      { label: "Створено", value: "1959 рік" },
      { label: "Напрямів роботи", value: "6 ключових" },
      { label: "Звітування", value: "НАМН і МОЗ України" },
    ],
    highlights: [
      "Відділ є точкою входу для всіх організаційних і науково-методичних питань підготовки кадрів та проведення заходів.",
      "У сферу відділу входять видавнича, патентно-ліцензійна та звітна робота всіх підрозділів центру.",
      "Через відділ ведеться підготовка щорічних звітів інституту перед НАМН та МОЗ України.",
    ],
    blocks: [
      {
        title: "Основні напрями науково-навчальної та організаційної роботи",
        items: [
          "підготовка, організація та проведення міжнародних і національних наукових заходів",
          "підготовка кадрів у докторантурі та аспірантурі, курси інформації та стажування на робочих місцях",
          "проведення щорічного аналізу науково-видавничої діяльності всіх підрозділів центру",
          "активна участь у підготовці щорічних звітів інституту перед НАМН та МОЗ України",
          "підготовка до видання монографій, методичних рекомендацій, підручників та посібників центру",
          "патентно-ліцензійна робота",
        ],
      },
      {
        title: "З якими питаннями звертатися",
        items: [
          "вступ і навчання в аспірантурі чи інтернатурі",
          "організація конференції, школи або майстер-класу на базі інституту",
          "підготовка статті, монографії або методичних рекомендацій до видання",
          "оформлення патенту або ліцензії на результат наукової роботи",
        ],
      },
    ],
    documents: [
      {
        title: "Сторінка відділу на старому сайті",
        href: "https://strazhesko.org.ua/viddil-naukovo-navchalnoyi-ta-organizatsijnoyi-roboti/",
        kind: "page",
      },
    ],
  },
  {
    slug: "kontseptsiya-rozvitku-osvitnoyi-diyalnosti",
    title: "Концепція розвитку освітньої діяльності",
    summary:
      "Стратегічні документи освітньої діяльності інституту: щорічні аналізи якості освіти, моніторингова група внутрішнього забезпечення якості, накази про відповідальних осіб і постійно діючу комісію.",
    audience: "Для адміністрації, гарантів освітніх програм, моніторингової групи та зовнішніх експертів з акредитації.",
    sourceSlug: "kontseptsiya-rozvitku-osvitnoyi-diyalnosti",
    category: "publications",
    stats: [
      { label: "Останнє оновлення", value: "березень 2026" },
      { label: "Аналізи якості", value: "2024 і 2025" },
      { label: "Моніторингова група", value: "діюча" },
    ],
    highlights: [
      "Документи концепції є основою системи внутрішнього забезпечення якості вищої освіти.",
      "Аналіз 2024 і Аналіз 2025 описують стан освітньої діяльності й результати анкетування здобувачів.",
      "Окремими наказами призначено відповідальну особу та постійно діючу комісію.",
    ],
    blocks: [
      {
        title: "Структура концепції",
        items: [
          "щорічні аналізи якості освіти за результатами анкетування та внутрішнього аудиту",
          "наказ про відповідальну особу за освітню діяльність",
          "наказ про постійно діючу комісію",
          "положення про моніторингову групу внутрішнього забезпечення якості",
        ],
      },
    ],
    documents: [
      {
        title: "Аналіз освітньої діяльності 2024",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Analiz-2024.pdf",
        kind: "pdf",
        year: "2024",
      },
      {
        title: "Аналіз освітньої діяльності 2025",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Analiz-2025.pdf",
        kind: "pdf",
        year: "2025",
      },
      {
        title: "Моніторингова група внутрішнього забезпечення якості вищої освіти",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/Monitoringova-grupa-vnutrishnogo-zabezpechennya-yakosti-vishhoyi-osviti.pdf",
        kind: "pdf",
        year: "2026",
      },
      {
        title: "Наказ про призначення відповідальної особи",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/NAKAZ-pro-priznachennya-vidpovidalnoyi-osobi.pdf",
        kind: "pdf",
        year: "2026",
      },
      {
        title: "Наказ про постійно діючу комісію",
        href: "https://strazhesko.org.ua/wp-content/uploads/2026/03/NAKAZ_pro-postijno-diyuchu-komisiyu.pdf",
        kind: "pdf",
        year: "2026",
      },
    ],
  },
  {
    slug: "conference",
    title: "Конференції та науково-практичні заходи",
    summary:
      "Інститут разом із Всеукраїнськими асоціаціями кардіологів, аритмологів і ревматологів проводить науково-практичні конференції, школи, форуми та майстер-класи в системі безперервного професійного розвитку (БПР).",
    audience: "Для лікарів-кардіологів, ревматологів, сімейних лікарів і терапевтів, які накопичують бали БПР.",
    sourceSlug: "conference",
    category: "research",
    stats: [
      { label: "Подія року", value: "Національний конгрес кардіологів України" },
      { label: "Форматів", value: "школи, форуми, майстер-класи" },
      { label: "Реєстрація БПР", value: "cardiohub.org.ua / rheumahub.org.ua" },
    ],
    highlights: [
      "Реєстрація на заходи, тестування та отримання іменного сертифіката — через cardiohub.org.ua (кардіологія) та rheumahub.org.ua (ревматологія).",
      "Заходи проводяться у форматах: Українська кардіологічна школа, Фахова школа, форум, конгрес, майстер-клас у регіонах.",
      "Щорічна вершина календаря — Національний конгрес кардіологів України (XXIV — у 2023 році).",
    ],
    blocks: [
      {
        title: "Основні формати заходів",
        items: [
          "Національний конгрес кардіологів України — щорічна головна подія",
          "Українська кардіологічна школа — серія науково-практичних конференцій",
          "Форум з імплементації нових рекомендацій (серцева недостатність, аритмії, артеріальна гіпертензія)",
          "Фахова школа для сімейних лікарів і терапевтів",
          "Регіональні майстер-класи з аритмології, артеріальної гіпертензії, невідкладної кардіології",
          "Експертні ради й Всеукраїнський ревматологічний форум",
        ],
      },
      {
        title: "Тематичні напрями календаря",
        items: [
          "поєднання серцево-судинних захворювань з іншими патологіями",
          "сучасні стандарти лікування серцевої недостатності",
          "аритмії, ішемічна хвороба серця та коморбідні стани",
          "артеріальна гіпертензія: коморбідність і супутні захворювання",
          "новітні досягнення в діагностиці, профілактиці та лікуванні атеросклерозу та ІХС",
          "міждисциплінарні проблеми в ревматології",
        ],
      },
    ],
    documents: [
      {
        title: "Реєстрація на кардіологічні заходи (CardioHub)",
        href: "https://cardiohub.org.ua/",
        kind: "external",
      },
      {
        title: "Реєстрація на ревматологічні заходи (RheumaHub)",
        href: "https://rheumahub.org.ua/",
        kind: "external",
      },
      {
        title: "Архів заходів інституту",
        href: "https://strazhesko.org.ua/conference/",
        note: "Афіші, списки тем і посилання на минулі національні конгреси кардіологів України.",
        kind: "page",
      },
    ],
  },
  {
    slug: "normativni-dokumenti",
    title: "Нормативні документи",
    summary:
      "Окрема добірка наказів МОЗ і нормативних актів, які регулюють підготовку лікарів-інтернів, освітній процес і роботу медичної установи.",
    audience: "Для адміністрації, лікарів-інтернів, аспірантів і відповідальних за документообіг.",
    sourceSlug: "normativni-dokumenti",
    category: "publications",
    stats: [
      { label: "Джерело", value: "zakon.rada.gov.ua" },
      { label: "Накази МОЗ", value: "№1254, №493, №805, №446, №818" },
    ],
    highlights: [
      "У розділі зібрані посилання на чинні нормативні акти на zakon.rada.gov.ua.",
      "Окремо згадуються накази МОЗ №1254, №493, №805, №446, №818.",
      "Перед офіційною публікацією потрібно звірити актуальність редакції документів.",
    ],
    blocks: [
      {
        title: "Що перевіряти перед використанням",
        items: [
          "дату останньої редакції документа",
          "наявність змін або втрати чинності",
          "відповідність документа конкретному процесу: інтернатура, аспірантура, клінічна робота",
        ],
      },
    ],
    documents: [
      { title: "Нормативний акт на zakon.rada.gov.ua", href: "https://zakon.rada.gov.ua/laws/show/z1081-21#Text", kind: "external" },
      { title: "Нормативний акт на zakon.rada.gov.ua", href: "https://zakon.rada.gov.ua/laws/show/z0372-22#Text", kind: "external" },
      { title: "Нормативний акт на zakon.rada.gov.ua", href: "https://zakon.rada.gov.ua/laws/show/z0293-19#Text", kind: "external" },
      { title: "Нормативний акт на zakon.rada.gov.ua", href: "https://zakon.rada.gov.ua/laws/show/z1366-06#Text", kind: "external" },
    ],
  },
  {
    slug: "metodichni-rekomendatsiyi",
    title: "Методичні рекомендації",
    summary:
      "Методичні матеріали та клінічні рекомендації з кардіології, зокрема переклади й адаптації рекомендацій ESC та українські практичні документи.",
    audience: "Для лікарів, науковців, викладачів і слухачів освітніх програм.",
    sourceSlug: "metodichni-rekomendatsiyi",
    category: "publications",
    groupDocumentsBy: "topic",
    stats: [
      { label: "Тематик", value: "10 клінічних напрямів" },
      { label: "Документів", value: "30+" },
      { label: "Найновіше", value: "ESC 2024" },
      { label: "Формат", value: "PDF / DOC / RTF" },
    ],
    highlights: [
      "Каталог об'єднує клінічні рекомендації Української асоціації кардіологів, методичні матеріали робочих груп і перекладені настанови ESC.",
      "Документи розкладено за темами: артеріальна гіпертензія, ІХС і ГКС, серцева недостатність, дисліпідемії, аритмології, реабілітація, метаболічний синдром та інші.",
      "Найновіші документи (2024-2025): рекомендації ESC з артеріальної гіпертензії та хронічних коронарних синдромів українською мовою.",
      "Ряд матеріалів є кишеньковими варіантами для практичної роботи; перед клінічним використанням варто перевіряти актуальність версії.",
    ],
    blocks: [
      {
        title: "Як користуватися каталогом",
        items: [
          "оберіть клінічну тему — рекомендації згруповано за напрямами, а не за форматом файлу",
          "ESC-настанови мають окрему позначку, актуальність — за роком публікації",
          "кишенькові варіанти позначені у назві — придатні для огляду під час прийому",
          "матеріали 2007-2014 років — архівні; перед клінічним рішенням звіряйте з останньою редакцією",
        ],
      },
      {
        title: "Що ще шукати поруч",
        items: [
          "паспорти спеціальностей і вимоги до дисертацій — у розділі спеціалізованої вченої ради",
          "силабуси аспірантури з клінічної фармакології та коморбідних станів — у розділі аспірантури",
          "журнали профільних асоціацій — у розділі видавничої діяльності",
        ],
      },
    ],
    documents: [
      // === Артеріальна гіпертензія ===
      {
        title: "Рекомендації ESC з лікування підвищеного артеріального тиску та гіпертензії 2024 (українська версія)",
        href: "https://strazhesko.org.ua/wp-content/uploads/2025/06/ESC-2024-uk-final.pdf",
        kind: "pdf",
        year: "2024",
        topic: "Артеріальна гіпертензія",
        note: "Офіційний переклад настанов Європейського товариства кардіологів.",
      },
      {
        title: "Рекомендації з диференційної діагностики артеріальних гіпертензій",
        href: "https://strazhesko.org.ua/upload/2014/11/12/rekomendaciyi-z-diferenciynoyi-diagnostiki-arterialnih-gipertenziy.pdf",
        kind: "pdf",
        year: "2014",
        topic: "Артеріальна гіпертензія",
      },
      {
        title: "Профілактика та лікування артеріальної гіпертензії: посібник до національної програми",
        href: "https://strazhesko.org.ua/upload/2014/02/20/prestarium_recom_uipert_kniga.pdf",
        kind: "pdf",
        topic: "Артеріальна гіпертензія",
        note: "Четверте видання, виправлене і доповнене.",
      },
      {
        title: "Прилади, що пройшли перевірку і рекомендовані для вимірювання АТ",
        href: "https://strazhesko.org.ua/upload/2014/02/20/2013_devices.doc",
        kind: "pdf",
        year: "2013",
        topic: "Артеріальна гіпертензія",
      },

      // === ІХС і коронарні синдроми ===
      {
        title: "Настанова ESC щодо лікування хронічних коронарних синдромів 2024 (українська версія, кишеньковий варіант)",
        href: "https://strazhesko.org.ua/wp-content/uploads/2025/01/Pocket-Guidelines-new-z-titulkoyu-1.pdf",
        kind: "pdf",
        year: "2024",
        topic: "ІХС і коронарні синдроми",
      },
      {
        title: "Рекомендації по терапії стабільної ішемічної хвороби серця",
        href: "https://strazhesko.org.ua/upload/2014/02/20/1_rekomendacii-_stabil_na_ihs.pdf",
        kind: "pdf",
        topic: "ІХС і коронарні синдроми",
      },
      {
        title: "Медикаментозне лікування стабільної стенокардії",
        href: "https://strazhesko.org.ua/upload/2014/02/20/kniga_medlikstabst.pdf",
        kind: "pdf",
        topic: "ІХС і коронарні синдроми",
        note: "Методичні рекомендації Робочої групи з проблем атеросклерозу та хронічних форм ІХС.",
      },
      {
        title: "Серцево-судинні захворювання: класифікація, стандарти діагностики та лікування",
        href: "https://strazhesko.org.ua/upload/2014/02/20/aboutheart.pdf",
        kind: "pdf",
        topic: "ІХС і коронарні синдроми",
      },
      {
        title: "Ведення хворих з гострими коронарними синдромами без стійкої елевації ST",
        href: "https://strazhesko.org.ua/upload/2014/02/20/oks_2007.doc",
        kind: "pdf",
        year: "2007",
        topic: "ІХС і коронарні синдроми",
      },
      {
        title: "Ведення пацієнтів з ГКС без стійкої елевації ST — документ 1 (проект)",
        href: "https://strazhesko.org.ua/upload/2014/02/20/dokument1.doc",
        kind: "pdf",
        topic: "ІХС і коронарні синдроми",
      },
      {
        title: "Ведення пацієнтів з ГКС без стійкої елевації ST — документ 2 (проект)",
        href: "https://strazhesko.org.ua/upload/2014/02/20/dokument2.doc",
        kind: "pdf",
        topic: "ІХС і коронарні синдроми",
      },

      // === Серцева недостатність ===
      {
        title: "Рекомендації Асоціації кардіологів України з діагностики та лікування ХСН — кишеньковий варіант",
        href: "https://strazhesko.org.ua/upload/rekomendaciyi-hsn-a6-ost.pdf",
        kind: "pdf",
        year: "2017",
        topic: "Серцева недостатність",
      },
      {
        title: "Рекомендації Асоціації кардіологів України з діагностики та лікування ХСН — повна версія",
        href: "https://strazhesko.org.ua/upload/ch_rekomendaciyi_dlya-sayta.pdf",
        kind: "pdf",
        year: "2017",
        topic: "Серцева недостатність",
      },
      {
        title: "Рекомендації з діагностики та лікування хронічної серцевої недостатності — скорочений варіант",
        href: "https://strazhesko.org.ua/upload/2014/02/20/skor-variant-rekomendaciy-2012.pdf",
        kind: "pdf",
        year: "2012",
        topic: "Серцева недостатність",
      },
      {
        title: "Клінічні рекомендації з діагностики та лікування гострої серцевої недостатності",
        href: "https://strazhesko.org.ua/upload/2014/02/20/gsn_recommend_2012_final.doc",
        kind: "pdf",
        year: "2012",
        topic: "Серцева недостатність",
      },

      // === Дисліпідемії ===
      {
        title: "Дисліпідемії: діагностика, профілактика та лікування — методичні рекомендації",
        href: "https://strazhesko.org.ua/upload/rekomendacii_ok.pdf",
        kind: "pdf",
        topic: "Дисліпідемії",
        note: "Українське товариство з атеросклерозу, Асоціація кардіологів України.",
      },
      {
        title: "Дисліпідемії: діагностика, профілактика та лікування — методичні рекомендації 2011",
        href: "https://strazhesko.org.ua/upload/2014/02/20/guidelines_dyslipid_2011_new.pdf",
        kind: "pdf",
        year: "2011",
        topic: "Дисліпідемії",
      },
      {
        title: "Дисліпідемії: діагностика, профілактика та лікування — редакція документа",
        href: "https://strazhesko.org.ua/upload/2014/02/20/recomendasii-red-1.pdf",
        kind: "pdf",
        topic: "Дисліпідемії",
      },

      // === Аритмології ===
      {
        title: "Діагностика та лікування фібриляції передсердь (перегляд 2011)",
        href: "https://strazhesko.org.ua/upload/2014/02/20/book_ukr_-10-2011-_preview.pdf",
        kind: "pdf",
        year: "2011",
        topic: "Аритмології та провідності",
      },
      {
        title: "Лікування шлуночкових порушень серця та профілактика раптової серцевої смерті",
        href: "https://strazhesko.org.ua/upload/2014/02/20/pcc-2007-isp.doc",
        kind: "pdf",
        topic: "Аритмології та провідності",
      },
      {
        title: "Діагностика та лікування екстрасистолії і парасистолії",
        href: "https://strazhesko.org.ua/upload/2014/02/20/e-p-sistology.rtf",
        kind: "pdf",
        topic: "Аритмології та провідності",
      },

      // === Кардіоміопатії, міокардит, клапани ===
      {
        title: "Класифікації кардіоміопатій та міокардитів (IX Національний конгрес кардіологів України, 2008)",
        href: "https://strazhesko.org.ua/upload/2014/02/20/class_kmp_ukr2008.doc",
        kind: "pdf",
        year: "2008",
        topic: "Кардіоміопатії, міокардит, клапани",
        note: "З урахуванням оновлень AHA та ESC.",
      },
      {
        title: "Міокардит: визначення, класифікація, стандарти діагностики та лікування",
        href: "https://strazhesko.org.ua/upload/2014/02/20/miocardit.doc",
        kind: "pdf",
        topic: "Кардіоміопатії, міокардит, клапани",
      },
      {
        title: "Діагностика та лікування клапанних вад серця",
        href: "https://strazhesko.org.ua/upload/2014/02/20/met_reckbs.doc",
        kind: "pdf",
        year: "2007",
        topic: "Кардіоміопатії, міокардит, клапани",
        note: "Основні положення рекомендацій ESC, 2007.",
      },

      // === Реабілітація ===
      {
        title: "Медична реабілітація хворих після гострого порушення коронарного кровообігу",
        href: "https://strazhesko.org.ua/upload/2014/02/20/reabilitation.doc",
        kind: "pdf",
        topic: "Реабілітація",
      },

      // === Метаболічний синдром і кардіометаболічний ризик ===
      {
        title: "Діагностика і лікування метаболічного синдрому, цукрового діабету, предіабету і ССЗ",
        href: "https://strazhesko.org.ua/upload/2014/02/20/metodichka_a5_-n1402-_ua.pdf",
        kind: "pdf",
        year: "2009",
        topic: "Метаболічний синдром і кардіометаболічний ризик",
        note: "Робоча група Української асоціації кардіологів і ендокринологів.",
      },
      {
        title: "Нітрати в лікуванні серцево-судинних захворювань",
        href: "https://strazhesko.org.ua/upload/2015/04/29/microkhim_a6_block_32p_ukr_-32186-_v3.pdf",
        kind: "pdf",
        topic: "Метаболічний синдром і кардіометаболічний ризик",
      },

      // === Профілактика і інформаційні листи ===
      {
        title: "Рекомендації з профілактики і лікування тютюнопаління",
        href: "https://strazhesko.org.ua/upload/2014/02/20/nicotin.doc",
        kind: "pdf",
        topic: "Профілактика і інформаційні листи",
      },
      {
        title: "Інформаційний лист про нововведення в системі охорони здоров'я (івабрадин при ІХС)",
        href: "https://strazhesko.org.ua/upload/2014/02/20/inf-list1.doc",
        kind: "pdf",
        topic: "Профілактика і інформаційні листи",
      },
      {
        title: "Перше інформаційне повідомлення Всеукраїнської конференції «Актуальні питання ревматології»",
        href: "https://strazhesko.org.ua/upload/2014/02/20/povidoml2.pdf",
        kind: "pdf",
        topic: "Профілактика і інформаційні листи",
      },

      // === Матеріали конгресів і архіви ===
      {
        title: "Матеріали X Національного конгресу кардіологів України (Київ, 23-25 вересня 2009)",
        href: "https://strazhesko.org.ua/upload/2014/02/20/ucj_dod_congress_09.pdf",
        kind: "pdf",
        year: "2009",
        topic: "Матеріали конгресів і архіви",
        note: "Український кардіологічний журнал, додаток.",
      },
      {
        title: "Архівна сторінка методичних рекомендацій старого сайту",
        href: "https://strazhesko.org.ua/metodichni-rekomendatsiyi/",
        kind: "page",
        topic: "Матеріали конгресів і архіви",
      },
    ],
  },
  {
    slug: "vidavnicha-diyalnist",
    title: "Видавнича діяльність",
    summary:
      "Професійні видання та інформаційні ресурси, пов'язані з кардіологічними й ревматологічними напрямами інституту та профільних асоціацій.",
    audience: "Для лікарів, науковців, авторів і читачів профільних медичних видань.",
    sourceSlug: "vidavnicha-diyalnist",
    category: "publications",
    stats: [
      { label: "Журналів", value: "5 профільних видань" },
      { label: "Платформа", value: "CardioHub" },
    ],
    highlights: [
      "У розділі згадуються профільні журнали з кардіології, аритмології, артеріальної гіпертензії, ревматології та серцевої недостатності.",
      "Частина матеріалів доступна через зовнішній ресурс CardioHub.",
      "Перелік видань варто підтримувати як навігаційний довідник для фахівців.",
    ],
    blocks: [
      {
        title: "Профільні видання",
        items: [
          "Український кардіологічний журнал",
          "Аритмологія",
          "Артеріальна гіпертензія",
          "Український ревматологічний журнал",
          "Серцева недостатність",
        ],
      },
    ],
    documents: [
      {
        title: "Журнали профільних асоціацій на CardioHub",
        href: "https://cardiohub.org.ua/zhurnal/#zhurnal-sn",
        note: "Український кардіологічний журнал, «Аритмологія», «Артеріальна гіпертензія», Український ревматологічний журнал, «Серцева недостатність. Клінічна практика».",
        kind: "external",
      },
      {
        title: "Сторінка видавничої діяльності на старому сайті",
        href: "https://strazhesko.org.ua/vidavnicha-diyalnist/",
        kind: "page",
      },
    ],
  },
];

export const EDUCATION_LINKS = EDUCATION_SECTIONS.map((section) => section.title);
