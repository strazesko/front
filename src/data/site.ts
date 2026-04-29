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
  phone?: string;
  photo?: string;
  group: "executive" | "medical" | "operations";
};

export type Department = {
  slug: string;
  title: string;
  category: "clinical" | "expert" | "science";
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
};

export type EducationSection = {
  slug: string;
  title: string;
  summary: string;
  audience: string;
  sourceSlug: string;
  highlights: string[];
  blocks: { title: string; items: string[] }[];
  documents?: EducationDocument[];
};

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
    role: "В.о. генерального директора, професор, доктор медичних наук, академік НАМН України, заслужений лікар України.",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2026/01/grin.jpg",
    group: "executive",
  },
  {
    name: "Сичов Олег Сергійович",
    role: "Заступник генерального директора з науково-клінічної роботи, професор, доктор медичних наук, заслужений лікар України.",
    phone: "044-249-70-08",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/syshov.png",
    group: "executive",
  },
  {
    name: "Талаєва Тетяна Володимирівна",
    role: "Заступник генерального директора з науково-клінічної роботи, професор, доктор медичних наук.",
    group: "executive",
  },
  {
    name: "Міщенко Лариса Анатоліївна",
    role: "Учений секретар, доктор медичних наук.",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/Mishhenko-LA-dek-2018-004-400x376.jpg",
    group: "executive",
  },
  {
    name: "Гриненко Лариса Петрівна",
    role: "Заступник генерального директора з економічних питань.",
    phone: "044-249-70-33",
    group: "operations",
  },
  {
    name: "Дудка Леонід Анатолійович",
    role: "Заступник генерального директора з адміністративно-господарської роботи.",
    phone: "044-246-87-84",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2025/03/NNTS-fev-2025-Dudka-Leonid-Anatolijovich-150x150.jpg",
    group: "operations",
  },
  {
    name: "Дорохіна Анна Миколаївна",
    role: "Медичний директор, кандидат медичних наук.",
    phone: "044-249-70-18",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/dorohina.jpg",
    group: "medical",
  },
  {
    name: "Циж Олександр Васильович",
    role: "Заступник медичного директора по поліклінічній роботі, кандидат медичних наук.",
    phone: "044-275-34-27",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2019/08/cizh.jpg",
    group: "medical",
  },
  {
    name: "Мудрук Людмила Олександрівна",
    role: "Головний бухгалтер.",
    phone: "044-249-70-23",
    group: "operations",
  },
  {
    name: "Датко Наталія Іванівна",
    role: "В.о. начальника відділу кадрів.",
    group: "operations",
  },
];

export const DOCTORS: DoctorProfile[] = [
  {
    name: "Сичов Олег Сергійович",
    title: "Професор, доктор медичних наук, заслужений лікар України; науковий керівник напряму аритмій.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/syshov.png",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["аритмії", "електрофізіологія", "експертний центр"],
  },
  {
    name: "Гетьман Тетяна Володимирівна",
    title: "Кандидат медичних наук; завідувачка відділення аритмій серця.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-119-Getman-T.V-vidd-aritmij-e1682973650563-208x300.jpg",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["аритмії", "кардіологія", "завідувач відділення"],
  },
  {
    name: "Лизогуб Сергій Володимирович",
    title: "Завідувач електрофізіологічної лабораторії з рентгенопераційною.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/lizogub-231x300.png",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["електрофізіологія", "рентгенопераційна", "аритмії"],
  },
  {
    name: "Солов'ян Ганна Миколаївна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-116-Aritmiyi-Solov-yan-G.M.-kand-med-nauk-star-nauk-spivr-likar-vishhoyi-kategoriyi-225x300.jpg",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["аритмії", "науковий співробітник", "лікар вищої категорії"],
  },
  {
    name: "Зінченко Юрій Васильович",
    title: "Доктор медичних наук, провідний науковий співробітник, лікар вищої категорії.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-120-Aritmiyi-Zinchenko-YU.V.-dokt-med-nauk-prov-nauk-spivr-likar-vishhoyi-kategor-229x300.jpg",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["аритмії", "провідний науковий співробітник", "лікар вищої категорії"],
  },
  {
    name: "Міхальова Тетяна Вікторівна",
    title: "Кандидат медичних наук, лікар вищої категорії.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-123-Aritmiyi-Mihaleva-T.V.-kand-med-nauk-likar-vishhoyi-kateg-242x300.jpg",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["аритмії", "лікар вищої категорії"],
  },
  {
    name: "Ільчишина Олена Ярославівна",
    title: "Лікар першої категорії.",
    department: "Спеціалізоване відділення аритмій серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-124-Aritmiyi-Ilchishina-O.YA.-likar-pershoyi-kategoriyi-242x300.jpg",
    serviceSlug: "arytmiyi-sertsya",
    sourceSlug: "viddil-aritmij-sertsya",
    tags: ["аритмії", "лікар першої категорії"],
  },
  {
    name: "Лутай Михайло Іларіонович",
    title: "Професор, науковий керівник відділення атеросклерозу та ішемічної хвороби серця.",
    department: "Відділення атеросклерозу та ішемічної хвороби серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/Lutaj-400x489.jpg",
    serviceSlug: "ateroskleroz-ihs",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    tags: ["ішемічна хвороба серця", "атеросклероз", "професор"],
  },
  {
    name: "Ткаченко Людмила Миколаївна",
    title: "Лікар вищої категорії.",
    department: "Відділення атеросклерозу та ішемічної хвороби серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-031Ater-Tkachenko-L.M.-likar-vishhoyi-kategor-222x300.jpg",
    serviceSlug: "ateroskleroz-ihs",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    tags: ["ІХС", "лікар вищої категорії"],
  },
  {
    name: "Ломаковський Олександр Миколайович",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділення атеросклерозу та ішемічної хвороби серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-032-Ater-Lomakovskij-O.M.-kand-med-nauk-star-nauk-spivrob-likar-vishhoyi-kategor-245x300.jpg",
    serviceSlug: "ateroskleroz-ihs",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    tags: ["ІХС", "науковий співробітник", "лікар вищої категорії"],
  },
  {
    name: "Чубко Наталія Юріївна",
    title: "Кандидат медичних наук, науковий співробітник, лікар вищої категорії.",
    department: "Відділення атеросклерозу та ішемічної хвороби серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-082-Ater-CHubko-N.YU.-kand-med-nauk-nauk-spivrob-likar-vishhoyi-kategor-225x300.jpg",
    serviceSlug: "ateroskleroz-ihs",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    tags: ["ІХС", "атеросклероз", "лікар вищої категорії"],
  },
  {
    name: "Бугаєнко Віктор Володимирович",
    title: "Доктор медичних наук, провідний науковий співробітник, лікар вищої категорії.",
    department: "Відділення атеросклерозу та ішемічної хвороби серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-086-Ater-Bugaenko-V.V.-dokt-med-nauk-providnij-nauk-spivrob-likar-vishhoyi-kategor-222x300.jpg",
    serviceSlug: "ateroskleroz-ihs",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    tags: ["ІХС", "провідний науковий співробітник"],
  },
  {
    name: "Голікова Ірина Петрівна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділення атеросклерозу та ішемічної хвороби серця",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-146-Ater-Golikova-I.P.-kand-med-nauk-star-nauk-spivrob-likar-vishhoyi-kategor-232x300.jpg",
    serviceSlug: "ateroskleroz-ihs",
    sourceSlug: "viddilennya-aterosklerozu-ta-ishemichnoyi-hvorobi-sertsya",
    tags: ["ІХС", "лікар вищої категорії"],
  },
  {
    name: "Шумаков Валентин Олександрович",
    title: "Професор, заслужений лікар України; керівник реабілітаційного напряму.",
    department: "Відділення інфаркту міокарда та реабілітації кардіологічних хворих",
    direction: "Реабілітація",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/SHumakov-VA-2016-007-A-400x339.jpg",
    serviceSlug: "infarkt-reabilitaciya",
    sourceSlug: "viddil-infarktu-miokarda-ta-vidnovlyuvalnogo-likuvannya",
    tags: ["інфаркт міокарда", "кардіореабілітація", "професор"],
  },
  {
    name: "Бабій Лариса Миколаївна",
    title: "Кандидат медичних наук, провідний науковий співробітник, лікар вищої категорії.",
    department: "Відділення інфаркту міокарда та реабілітації кардіологічних хворих",
    direction: "Реабілітація",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-159-Inf-Miok.-Babij-L.M.-kand.med-naukprovid-nauk-spivr-likar-vishhoyi-kateg-222x300.jpg",
    serviceSlug: "infarkt-reabilitaciya",
    sourceSlug: "viddil-infarktu-miokarda-ta-vidnovlyuvalnogo-likuvannya",
    tags: ["інфаркт міокарда", "реабілітація", "лікар вищої категорії"],
  },
  {
    name: "Волошина Олена Володимирівна",
    title: "Кандидат медичних наук, провідний науковий співробітник, лікар вищої категорії.",
    department: "Відділення інфаркту міокарда та реабілітації кардіологічних хворих",
    direction: "Реабілітація",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-160-Inf-miok-Voloshina-O.V.-kand.med-naukprovid-nauk-spivr-likar-vishhoyi-kateg-226x300.jpg",
    serviceSlug: "infarkt-reabilitaciya",
    sourceSlug: "viddil-infarktu-miokarda-ta-vidnovlyuvalnogo-likuvannya",
    tags: ["інфаркт міокарда", "кардіореабілітація"],
  },
  {
    name: "Погурельська Олена Петрівна",
    title: "Кандидат медичних наук, провідний науковий співробітник, лікар вищої категорії.",
    department: "Відділення інфаркту міокарда та реабілітації кардіологічних хворих",
    direction: "Реабілітація",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-161-Inf-miok-Pogurelska-O.P.-kand.med-naukprovid-nauk-spivr-likar-vishhoyi-kateg-230x300.jpg",
    serviceSlug: "infarkt-reabilitaciya",
    sourceSlug: "viddil-infarktu-miokarda-ta-vidnovlyuvalnogo-likuvannya",
    tags: ["інфаркт міокарда", "реабілітація"],
  },
  {
    name: "Воронков Леонід Григорович",
    title: "Професор, доктор медичних наук; керівник напряму серцевої недостатності.",
    department: "Відділення серцевої недостатності",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/voronkov_l_g-400x370.png",
    serviceSlug: "sertseva-nedostatnist",
    sourceSlug: "viddilennya-sertsevoyi-nedostatnosti",
    tags: ["серцева недостатність", "професор", "експертний центр"],
  },
  {
    name: "Ткач Наталія Анатоліївна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділення серцевої недостатності",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-NNTS-2018-016-Serts-ned-Tkach-N.A.-kand-med-nauk-star-nauk-spivrob-likar-vishhoyi-kategor-226x300.jpg",
    serviceSlug: "sertseva-nedostatnist",
    sourceSlug: "viddilennya-sertsevoyi-nedostatnosti",
    tags: ["серцева недостатність", "лікар вищої категорії"],
  },
  {
    name: "Ляшенко Алла Володимирівна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділення серцевої недостатності",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-NNTS-2018-008-Serts-ned-Lyashenko-A.V.-kand-med-nauk-star-nauk-spivrob-likar-vishhoyi-kategor-243x300.jpg",
    serviceSlug: "sertseva-nedostatnist",
    sourceSlug: "viddilennya-sertsevoyi-nedostatnosti",
    tags: ["серцева недостатність", "науковий співробітник"],
  },
  {
    name: "Міщенко Лариса Анатоліївна",
    title: "Доктор медичних наук; науковий керівник напряму артеріальної гіпертензії.",
    department: "Відділення артеріальної гіпертензії та коморбідної патології",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/Mishhenko-LA-dek-2018-004-400x376.jpg",
    serviceSlug: "arterialna-gipertenziya",
    sourceSlug: "viddilenya-gipertonichnoyi-hvorobi",
    tags: ["артеріальна гіпертензія", "коморбідність"],
  },
  {
    name: "Купчинська Олена Григорівна",
    title: "Доктор медичних наук, провідний науковий співробітник, лікар вищої категорії.",
    department: "Відділення артеріальної гіпертензії та коморбідної патології",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-044-AG-Kupchinska-O.G.-doktor-med-nauk-provid-nauk-spiv.-likar-vishhoh-kateg-228x300.jpg",
    serviceSlug: "arterialna-gipertenziya",
    sourceSlug: "viddilenya-gipertonichnoyi-hvorobi",
    tags: ["артеріальна гіпертензія", "провідний науковий співробітник"],
  },
  {
    name: "Радченко Валентина Володимирівна",
    title: "Кандидат медичних наук, лікар вищої категорії.",
    department: "Відділення артеріальної гіпертензії та коморбідної патології",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-051-AG-Radchenko-V.V.-kand-med-nauk-likar-vishhoyi-kateg-227x300.jpg",
    serviceSlug: "arterialna-gipertenziya",
    sourceSlug: "viddilenya-gipertonichnoyi-hvorobi",
    tags: ["артеріальна гіпертензія", "лікар вищої категорії"],
  },
  {
    name: "Овдієнко Тетяна Миколаївна",
    title: "Кандидат медичних наук, лікар вищої категорії.",
    department: "Відділення артеріальної гіпертензії та коморбідної патології",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-052-AG-Ovdiyenko-T.M.-kand-med-nauk-likar-vishhoyi-kateg-219x300.jpg",
    serviceSlug: "arterialna-gipertenziya",
    sourceSlug: "viddilenya-gipertonichnoyi-hvorobi",
    tags: ["артеріальна гіпертензія", "кардіологія"],
  },
  {
    name: "Матова Олена Олександрівна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділення артеріальної гіпертензії та коморбідної патології",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-057-AG-Matova-O.O.-kand-med-nauk-star-nauk-spiv.-likar-vishhoyi-kateg-241x300.jpg",
    serviceSlug: "arterialna-gipertenziya",
    sourceSlug: "viddilenya-gipertonichnoyi-hvorobi",
    tags: ["артеріальна гіпертензія", "науковий співробітник"],
  },
  {
    name: "Сіренко Юрій Миколайович",
    title: "Професор, доктор медичних наук; керівник напряму вторинних і легеневих гіпертензій.",
    department: "Відділення вторинних і легеневих гіпертензій",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/sirenko-287x300.png",
    serviceSlug: "vtorinni-legenevi-gipertenziyi",
    sourceSlug: "viddilennya-simptomatichnih-gipertenzij",
    tags: ["легенева гіпертензія", "симптоматичні гіпертензії", "професор"],
  },
  {
    name: "Рековець Оксана Леонідівна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділення вторинних і легеневих гіпертензій",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-060-SG-Rekovets-O.L.-kand-med-nauk-starsh-nauk-spivr-likar-vishhoyi-kateg-233x300.jpg",
    serviceSlug: "vtorinni-legenevi-gipertenziyi",
    sourceSlug: "viddilennya-simptomatichnih-gipertenzij",
    tags: ["гіпертензія", "лікар вищої категорії"],
  },
  {
    name: "Примак Галина Федорівна",
    title: "Кандидат медичних наук, лікар вищої категорії.",
    department: "Відділення вторинних і легеневих гіпертензій",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-063-SG-Primak-G.F.-kand-med-nauk-likar-vishhoyi-kateg-235x300.jpg",
    serviceSlug: "vtorinni-legenevi-gipertenziyi",
    sourceSlug: "viddilennya-simptomatichnih-gipertenzij",
    tags: ["гіпертензія", "кардіологія"],
  },
  {
    name: "Поліщук Світлана Анатоліївна",
    title: "Лікар вищої категорії.",
    department: "Відділення вторинних і легеневих гіпертензій",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-064-SG-Polishhuk-S.A.-likar-vishhoyi-kateg-252x300.jpg",
    serviceSlug: "vtorinni-legenevi-gipertenziyi",
    sourceSlug: "viddilennya-simptomatichnih-gipertenzij",
    tags: ["гіпертензія", "лікар вищої категорії"],
  },
  {
    name: "Коваленко Володимир Миколайович",
    title: "Академік НАМН України, доктор медичних наук, професор; науковий консультант ревматологічного напряму.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/kovalenko_v_n.png",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "некоронарні хвороби серця", "професор"],
  },
  {
    name: "Проценко Галина Олександрівна",
    title: "Професор; керівниця експертного центру рідкісних та фармакорезистентних ревматичних хвороб.",
    department: "Експертний центр ревматичних хвороб",
    direction: "Ревматологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/proshenko_g_o.png",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-ta-likuvalnij-tsentr-ridkisnih-ta-farmakorezistentnih-revmatichnih-hvorob",
    tags: ["ревматологія", "експертний центр"],
  },
  {
    name: "Чернюк Світлана Володимирівна",
    title: "Доктор медичних наук, провідний науковий співробітник.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-075-Nekor-CHernyuk-S.V.-dokt-med-nauk-prov-nauk-spivr-232x300.jpg",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "провідний науковий співробітник"],
  },
  {
    name: "Тітов Євген Юрійович",
    title: "Кандидат медичних наук, науковий співробітник.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-076-Nekor-Titov-YE.YU-kand-med-nauk-nauk-spiv-226x300.jpg",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "науковий співробітник"],
  },
  {
    name: "Адарічев Валерій Валерійович",
    title: "Кандидат медичних наук, лікар другої категорії.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-077-Nekor-Adarichev-V.V.-kand-med-nauk-likar-drugoyi-kat-232x300.jpg",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "лікар"],
  },
  {
    name: "Борткевич Олег Петрович",
    title: "Доктор медичних наук, професор, головний науковий співробітник.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-078-Nekor-Bortkevich-O.P.-dokt-med-nauk-professor-golov-nauk-spivr-231x300.jpg",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "професор", "експертний центр"],
  },
  {
    name: "Кириченко Роман Миколайович",
    title: "Кандидат медичних наук, науковий співробітник.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-080-Nekor-Kirichenko-R.M.-kand-med-nauk-nauk-spivr-228x300.jpg",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "науковий співробітник"],
  },
  {
    name: "Романовський Андрій Володимирович",
    title: "Кандидат медичних наук, науковий співробітник.",
    department: "Відділення некоронарних хвороб серця, ревматології та терапії",
    direction: "Ревматологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-083-Nekor-Romanovskij-A.V.-kand-med-nauk-nauk-spivr-229x300.jpg",
    serviceSlug: "revmatologiya-terapiya",
    sourceSlug: "viddilennya-nekoronarnih-hvorob-sertsya-ta-revmatologiyi",
    tags: ["ревматологія", "науковий співробітник"],
  },
  {
    name: "Кожухов Сергій Миколайович",
    title: "Доктор медичних наук; керівник напряму клінічної фармакології та кардіоонкології.",
    department: "Відділ клінічної фармакології та кардіоонкології",
    direction: "Кардіоонкологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/koguhov-400x267.jpg",
    serviceSlug: "klinichna-farmakologiya-kardioonkologiya",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    tags: ["кардіоонкологія", "клінічна фармакологія"],
  },
  {
    name: "Тхор Наталія Володимирівна",
    title: "Кандидат медичних наук, лікар вищої категорії; завідувачка клінічного відділення.",
    department: "Відділ клінічної фармакології та кардіоонкології",
    direction: "Кардіоонкологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/thor-400x513.jpg",
    serviceSlug: "klinichna-farmakologiya-kardioonkologiya",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    tags: ["кардіоонкологія", "лікар вищої категорії"],
  },
  {
    name: "Базика Олена Євгенівна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділ клінічної фармакології та кардіоонкології",
    direction: "Кардіоонкологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/bejdzh-OE-Farm-Bazika-O.E.-kand-med-nauk-starsh-nauk-spivr-likar-vishhoyi-kateg-199x300.jpg",
    serviceSlug: "klinichna-farmakologiya-kardioonkologiya",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    tags: ["клінічна фармакологія", "кардіоонкологія"],
  },
  {
    name: "Деяк Світлана Іванівна",
    title: "Кандидат медичних наук, старший науковий співробітник, лікар вищої категорії.",
    department: "Відділ клінічної фармакології та кардіоонкології",
    direction: "Кардіоонкологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/Deyak-Farm-Deyak-S.I.kand-med-nauk-starsh-nauch-sotr-likar-vishhoyi-kateg-251x300.jpg",
    serviceSlug: "klinichna-farmakologiya-kardioonkologiya",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    tags: ["клінічна фармакологія", "лікар вищої категорії"],
  },
  {
    name: "Довганич Наталія Володимирівна",
    title: "Кандидат медичних наук, науковий співробітник, лікар вищої категорії.",
    department: "Відділ клінічної фармакології та кардіоонкології",
    direction: "Кардіоонкологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/Dovganich-Farm-Dovganich-N.V-kand-med-nauk-nauch-sotr-likar-vishhoyi-kateg-248x300.jpg",
    serviceSlug: "klinichna-farmakologiya-kardioonkologiya",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    tags: ["кардіоонкологія", "науковий співробітник"],
  },
  {
    name: "Яринкіна Олена Анатоліївна",
    title: "Кандидат медичних наук, науковий співробітник, лікар вищої категорії.",
    department: "Відділ клінічної фармакології та кардіоонкології",
    direction: "Кардіоонкологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/YArynkina-E.A.-Farm-YArinkina-O.A.-kand-med-nauk-nauk-spivr-likar-vishhoyi-kateg-262x300.jpg",
    serviceSlug: "klinichna-farmakologiya-kardioonkologiya",
    sourceSlug: "viddil-klinichnoyi-farmakologiyi-ta-farmakoterapiyi",
    tags: ["кардіоонкологія", "лікар вищої категорії"],
  },
  {
    name: "Радченко Ганна Дмитрівна",
    title: "Доктор медичних наук, лікар-кардіолог вищої категорії; науковий консультант центру легеневої гіпертензії.",
    department: "Експертно-консультативний центр з легеневої гіпертензії",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/radchenko-286x300.jpg",
    serviceSlug: "legeneva-gipertenziya",
    sourceSlug: "ekspertno-konsultativnij-tsentr-z-legenevoyi-gipertenziyi",
    tags: ["легенева гіпертензія", "лікар вищої категорії"],
  },
  {
    name: "Пархоменко Олександр Миколайович",
    title: "Професор; керівник експертного центру невідкладної серцево-судинної допомоги.",
    department: "Спеціалізоване відділення інтенсивної терапії та реанімації",
    direction: "Невідкладна допомога",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/IMG_3765-400x406.jpg",
    serviceSlug: "intensyvna-terapiya",
    sourceSlug: "ekspertno-konsultativnij-tsentr-nevidkladnoyi-sertsevo-sudinnoyi-dopomogi",
    tags: ["інтенсивна терапія", "невідкладна кардіологія"],
  },
  {
    name: "Соколов Микола Юрійович",
    title: "Професор, лікар вищої категорії; науковий консультант напряму реперфузії міокарда.",
    department: "Відділення інтервенційної кардіології та реперфузійної терапії",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-023-Sokolov-M.YU-vidd-inter-kard-263x300.jpg",
    serviceSlug: "intervencijna-kardiologiya",
    sourceSlug: "ekspertno-konsultativnij-tsentr-reperfuziyi-miokardu",
    tags: ["інтервенційна кардіологія", "реперфузія міокарда"],
  },
  {
    name: "Несукай Олена Геннадіївна",
    title: "Доктор медичних наук, професор, лікар вищої категорії; керівниця центру міокардиту і кардіоміопатій.",
    department: "Експертний центр міокардиту і кардіоміопатій",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/nesukai.png",
    sourceSlug: "ekspertnij-konsultativno-diagnostichnij-ta-likuvalnij-tsentr-miokarditu-i-kardiomiopatij",
    tags: ["міокардит", "кардіоміопатії", "професор"],
  },
  {
    name: "Мітченко Олена Іванівна",
    title: "Професор, лікар-кардіолог вищої категорії; науковий керівник напряму дисліпідемій.",
    department: "Відділення ендокринної кардіології та дисліпідемій",
    direction: "Кардіологія",
    photo: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/Mitchenko-EI-003-400x403.jpg",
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/buklet-2016-f-128-400x320.jpg",
    gallery: [
      "/institut/strazhesko.org.ua/wp-content/uploads/2023/05/sajt-2018-119-Getman-T.V-vidd-aritmij-e1682973650563-208x300.jpg",
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/lizogub-231x300.png",
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/Sychev-2016-buklet-032-300x183.jpg",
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/Lutaj-400x489.jpg",
    gallery: [
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/Buklet-2016-D-080-400x426.jpg",
      "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/prochedura-300x232.jpg",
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/SHumakov-VA-2016-007-A-400x339.jpg",
    gallery: [
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/reabilitatsii-2016-013-A-1-300x197.jpg",
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/buklet-5-003-300x225.jpg",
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/buklet-5-010-A-400x465.jpg",
    gallery: ["/institut/strazhesko.org.ua/wp-content/uploads/2019/01/Buklet-2016-D-208-A-o-300x197.jpg"],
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/Mishhenko-LA-dek-2018-004-400x376.jpg",
    gallery: [
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/dek-2018-007-400x439.jpg",
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/buklet-2016-2-017-A-300x202.jpg",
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/buklet-2016-f-097A-400x353.jpg",
    gallery: [
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/buklet-2016-Sirenko-011-A-300x200.jpg",
      "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/PrfTorbinsky-300x224.jpg",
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/nekoronarnyh-2016-048-400x380.jpg",
    gallery: [
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/Buklet-2016-D-090-o-400x570.jpg",
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/nekoronarnyh-2016-014-A-300x200.jpg",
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2026/03/interventional_cardiology_collage_separators.png",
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/IMG_3765-400x406.jpg",
    gallery: [
      "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/buklet-2013-139-300x200.jpg",
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/Buklet-2016-D-020-300x200.jpg",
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/koguhov-400x267.jpg",
    gallery: [
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/farmakologia_1-300x211.jpg",
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/farmakologia_2-300x215.jpg",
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2021/06/photo_2021-06-19_03-04-10.jpg",
    gallery: ["/institut/strazhesko.org.ua/wp-content/uploads/2021/06/photo_2021-06-19_03-04-19-400x399.jpg"],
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/suchov-600x480.jpg",
    gallery: [
      "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/konsyltatsia-300x183.png",
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/buklet-2016-Sychev-060-300x200.jpg",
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/SHumakov-VA-2016-007-A-400x339.jpg",
    gallery: [
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/reabilitatsii-2016-013-A-300x197.jpg",
      "/institut/strazhesko.org.ua/wp-content/uploads/2019/01/reabilitatsii-2016-011-A-300x200.jpg",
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
    heroImage: "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/sirenko-287x300.png",
    gallery: [
      "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/radchenko-286x300.jpg",
      "/institut/strazhesko.org.ua/wp-content/uploads/2018/12/operation_2-400x533.png",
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
];

export const EDUCATION_SECTIONS: EducationSection[] = [
  {
    slug: "aspirantura",
    title: "Аспірантура",
    summary:
      "Сторінка об'єднує матеріали старого розділу аспірантури: вступ до аспірантури, правила прийому, освітньо-наукову програму, навчальні плани, положення, силабуси, вибіркові дисципліни, інформацію про викладачів і документи системи забезпечення якості освіти.",
    audience: "Для вступників до аспірантури, аспірантів, наукових керівників, викладачів і відповідальних за освітній процес.",
    sourceSlug: "aspirantura",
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
      "Інститут є базою стажування лікарів-інтернів для практичної частини інтернатури за спеціальністю «Внутрішні хвороби».",
    audience: "Для лікарів-інтернів і закладів, які скеровують на практичну частину інтернатури.",
    sourceSlug: "internatura",
    highlights: [
      "Практична частина триває 16 місяців.",
      "Теоретична частина триває 6 місяців і проходить в інших закладах освіти.",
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
      },
    ],
  },
  {
    slug: "spetsializovana-vchena-rada",
    title: "Спеціалізована вчена рада",
    summary:
      "Спеціалізована вчена рада Д 26.616.01 працює за профілями кардіології та ревматології, забезпечує розгляд дисертаційних матеріалів і організацію захистів.",
    audience: "Для здобувачів наукових ступенів, опонентів і членів ради.",
    sourceSlug: "spetsializovana-vchena-rada",
    highlights: [
      "Раду створено наказом МОН України від 10.10.2022 №894.",
      "Профілі: 14.01.11 «Кардіологія» та 14.01.12 «Ревматологія».",
      "Голова ради - професор О.С. Сичов; заступник - професор Л.Г. Воронков; учений секретар - С.І. Деяк.",
    ],
    blocks: [
      {
        title: "Матеріали ради",
        items: [
          "оголошення про захисти",
          "автореферати та дисертаційні матеріали",
          "відомості про опонентів і склад разових або постійних рад",
          "контактні дані для офіційного листування",
        ],
      },
    ],
    documents: [
      { title: "Сторінка старого розділу спеціалізованої вченої ради", note: "Документи захистів потребують редакторської перевірки перед публікацією.", kind: "page" },
    ],
  },
  {
    slug: "normativni-dokumenti",
    title: "Нормативні документи",
    summary:
      "Окрема добірка наказів МОЗ і нормативних актів, які регулюють підготовку лікарів-інтернів, освітній процес і роботу медичної установи.",
    audience: "Для адміністрації, лікарів-інтернів, аспірантів і відповідальних за документообіг.",
    sourceSlug: "normativni-dokumenti",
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
    highlights: [
      "У добірці є матеріали з артеріальної гіпертензії, хронічних коронарних синдромів, дисліпідемій і серцевої недостатності.",
      "Частина документів є кишеньковими рекомендаціями для практичної роботи.",
      "Перед використанням у клінічній роботі потрібно перевірити актуальність версії.",
    ],
    blocks: [
      {
        title: "Основні теми",
        items: [
          "артеріальна гіпертензія",
          "хронічні коронарні синдроми",
          "дисліпідемії",
          "серцева недостатність",
          "диференційна діагностика артеріальної гіпертензії",
        ],
      },
    ],
    documents: [
      { title: "ESC 2024: рекомендації з артеріальної гіпертензії українською", href: "https://strazhesko.org.ua/wp-content/uploads/2025/06/ESC-2024-uk-final.pdf", kind: "pdf" },
      { title: "ESC 2024: хронічні коронарні синдроми", href: "https://strazhesko.org.ua/wp-content/uploads/2025/01/Pocket-Guidelines-new-z-titulkoyu-1.pdf", kind: "pdf" },
      { title: "Рекомендації з дисліпідемій", href: "https://strazhesko.org.ua/upload/rekomendacii_ok.pdf", kind: "pdf" },
      { title: "Кишенькові рекомендації з серцевої недостатності", href: "https://strazhesko.org.ua/upload/rekomendaciyi-hsn-a6-ost.pdf", kind: "pdf" },
      { title: "Рекомендації з хронічної серцевої недостатності", href: "https://strazhesko.org.ua/upload/ch_rekomendaciyi_dlya-sayta.pdf", kind: "pdf" },
    ],
  },
  {
    slug: "vidavnicha-diyalnist",
    title: "Видавнича діяльність",
    summary:
      "Професійні видання та інформаційні ресурси, пов'язані з кардіологічними й ревматологічними напрямами інституту та профільних асоціацій.",
    audience: "Для лікарів, науковців, авторів і читачів профільних медичних видань.",
    sourceSlug: "vidavnicha-diyalnist",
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
      { title: "Журнал «Серцева недостатність» на CardioHub", href: "https://cardiohub.org.ua/zhurnal/#zhurnal-sn", kind: "external" },
    ],
  },
];

export const EDUCATION_LINKS = EDUCATION_SECTIONS.map((section) => section.title);
