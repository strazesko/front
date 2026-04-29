import { Link, useLocation } from "react-router-dom";
import { ArrowRight, CalendarDays, Camera, Landmark, Newspaper } from "lucide-react";

const OLD_SITE_ROOT = "/institut/strazhesko.org.ua";

const aboutTabs = [
  { to: "/about", label: "Клініка центру" },
  { to: "/about/history", label: "Історія" },
  { to: "/about/news", label: "Новини" },
  { to: "/about/media", label: "Медіагалерея" },
];

export const AboutTabs = () => {
  const { pathname } = useLocation();

  return (
    <nav className="flex flex-wrap gap-2 mb-8" aria-label="Розділи про інститут">
      {aboutTabs.map((tab) => {
        const isActive = pathname === tab.to;
        return (
          <Link
            key={tab.to}
            to={tab.to}
            className={`rounded-full border px-4 py-2 text-sm font-semibold transition-colors ${
              isActive
                ? "border-blue-700 bg-blue-700 text-white"
                : "border-slate-200 bg-white text-slate-700 hover:border-blue-200 hover:text-blue-700"
            }`}
          >
            {tab.label}
          </Link>
        );
      })}
    </nav>
  );
};

const historyTimeline = [
  {
    period: "1936-1941",
    title: "Становлення інституту",
    image: `${OLD_SITE_ROOT}/wp-content/uploads/2018/12/strazhevskij.jpg`,
    text:
      "Інститут створено постановою Ради народних комісарів УРСР від 10 березня 1936 року за ініціативи академіка М.Д. Стражеска. Першою назвою був Український інститут клінічної медицини.",
    facts: [
      "У 1935 році для майбутнього комплексу виділили ділянку на Печерську.",
      "До завершення будівництва дослідження проводилися на клінічних базах Києва.",
      "Інститут від початку планувався як багатопрофільна науково-клінічна установа.",
    ],
  },
  {
    period: "1939-1945",
    title: "Воєнний період",
    image: `${OLD_SITE_ROOT}/wp-content/uploads/2018/12/front.jpg`,
    text:
      "Під час Другої світової війни частину майна евакуювали до Уфи, а бібліотеку в Києві було знищено. Співробітники інституту працювали у військових шпиталях і на фронті.",
    facts: [
      "Академік М.Д. Стражеско разом із частиною колективу консультував поранених в евакуації.",
      "14 із 32 співробітників пішли на фронт.",
      "Медики інституту продовжували клінічну роботу в тилових госпіталях.",
    ],
  },
  {
    period: "1944-1946",
    title: "Відродження після війни",
    image: `${OLD_SITE_ROOT}/wp-content/uploads/2018/12/muzey.jpg`,
    text:
      "Після звільнення Києва інститут відновив роботу. У 1944 році відбулося перше засідання Вченої ради, а в 1946 році відновили амбулаторний прийом і стаціонарну допомогу.",
    facts: [
      "Установа отримала будівлі на вулиці Саксаганського, 75.",
      "Відновили роботу відділи функціональної діагностики, гематології, хірургії та фармакології.",
      "Поступово відкривалися нові напрями: нейроендокринологія, рентгенологія, патоморфологія.",
    ],
  },
  {
    period: "1950-1978",
    title: "Кардіологічна спеціалізація",
    image: `${OLD_SITE_ROOT}/wp-content/uploads/2018/12/lektsya.jpg`,
    text:
      "У 1950-1960-х роках ключовими темами стали ревматизм і серцево-судинні захворювання: атеросклероз, інфаркт міокарда, артеріальна гіпертензія та недостатність кровообігу.",
    facts: [
      "У 1977 році інститут отримав назву Український НДІ кардіології імені М.Д. Стражеска.",
      "У 1974-1978 роках збудовано нову базу на вулиці Святослава Хороброго, 5.",
      "Кампус поєднав клінічні, лабораторні, експериментальні та організаційно-методичні підрозділи.",
    ],
  },
];

const newsItems = [
  {
    date: "2025",
    title: "Відновлення планової госпіталізації",
    summary:
      "Після стабілізації роботи інженерних та енергетичних систем центр поступово відновлює планову госпіталізацію. Невідкладна допомога і ургентна госпіталізація працюють цілодобово.",
    href: `${OLD_SITE_ROOT}/news/index.html`,
  },
  {
    date: "2025",
    title: "Інститут отримав системи зберігання та передачі енергії",
    summary:
      "Благодійний фонд Євгена Пивоварова передав дві інтегровані енергетичні системи для підтримки критичних підрозділів, зокрема інтенсивної терапії кардіологічного профілю.",
    image: `${OLD_SITE_ROOT}/wp-content/uploads/2025/08/PHOTO-2025-08-06-14-02-47-600x450.jpg`,
    href: `${OLD_SITE_ROOT}/news/index.html`,
  },
  {
    date: "2024",
    title: "Безпечна інфузія: навчання для медичного персоналу",
    summary:
      "У центрі проведено семінар щодо безпечної інфузійної практики, догляду за катетерами та зниження ризиків передачі інфекцій під час процедур.",
    href: `${OLD_SITE_ROOT}/news/index.html`,
  },
  {
    date: "2023",
    title: "Збори колективу щодо кандидатури генерального директора",
    summary:
      "Колектив інституту провів збори з питання висунення кандидатури на посаду генерального директора Національного наукового центру.",
    href: `${OLD_SITE_ROOT}/news/index.html`,
  },
  {
    date: "Архів",
    title: "Наукові публікації та клінічні дослідження",
    summary:
      "В архіві старого сайту збережені матеріали про міжнародні клінічні дослідження, кардіологічні рекомендації та наукові події інституту.",
    image: `${OLD_SITE_ROOT}/wp-content/uploads/2020/06/caravaggio2.jpg`,
    href: `${OLD_SITE_ROOT}/news/caravaggio-trial/index.html`,
  },
];

const galleryItems = [
  ["Історична будівля та клінічний комплекс", "4IMG_0001v2-1-300x191.jpg"],
  ["Клінічна робота інституту", "buklet-avg-2016-029-300x200.jpg"],
  ["Медичні події та комунікація", "telebachennya-47-300x200.jpg"],
  ["Архівні матеріали центру", "apr2007-047-copy-256x300.jpg"],
  ["Науково-клінічні підрозділи", "Buklet-2016-D-043-300x300.jpg"],
  ["Фахові зустрічі та робочі процеси", "Buklet-2016-D-124-300x264.jpg"],
  ["Лабораторна та діагностична база", "Buklet-2016-D-097-300x262.jpg"],
  ["Колектив інституту", "IMG_5746-1-300x221.jpg"],
  ["Клінічні корпуси", "buklet-2016-2-043-300x215.jpg"],
  ["Архів фотогалереї", "buklet-2013-139-300x200.jpg"],
  ["Навчальні та наукові заходи", "buklet-2013-114-300x182.jpg"],
  ["Інфраструктура центру", "IMG_3720-1-300x200.jpg"],
];

export const AboutHistoryPage = () => {
  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <AboutTabs />
      <section className="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-8 items-center mb-12">
        <div>
          <p className="text-sm font-bold uppercase tracking-widest text-blue-700 mb-3">Архів старого сайту</p>
          <h1 className="text-3xl md:text-4xl font-bold text-blue-950 mb-5">Історія інституту</h1>
          <p className="text-lg text-slate-700 leading-relaxed">
            Історію інституту структуровано як коротку хронологію: від створення Українського інституту клінічної медицини до формування сучасної кардіологічної школи на базі центру імені М.Д. Стражеска.
          </p>
        </div>
        <img
          src={`${OLD_SITE_ROOT}/wp-content/uploads/2018/12/vchena_rada.png`}
          alt="Вчена рада інституту"
          className="h-72 w-full rounded-xl object-cover border border-slate-200 shadow-sm"
        />
      </section>

      <section className="space-y-6">
        {historyTimeline.map((item) => (
          <article key={item.period} className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-6 rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <div>
              <img src={item.image} alt={item.title} className="h-48 w-full rounded-lg object-cover" />
              <p className="mt-3 inline-flex rounded-full bg-blue-50 px-3 py-1 text-sm font-bold text-blue-800">{item.period}</p>
            </div>
            <div>
              <h2 className="text-2xl font-bold text-blue-950 mb-3">{item.title}</h2>
              <p className="text-slate-700 leading-relaxed mb-4">{item.text}</p>
              <ul className="grid gap-2 text-sm text-slate-700">
                {item.facts.map((fact) => (
                  <li key={fact} className="flex gap-2">
                    <Landmark className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-700" />
                    <span>{fact}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export const AboutNewsPage = () => {
  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <AboutTabs />
      <div className="mb-10">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-700 mb-3">Оновлення центру</p>
        <h1 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">Новини</h1>
        <p className="max-w-3xl text-lg text-slate-700 leading-relaxed">
          Матеріали зі старого сайту перенесено у стислий формат. Для публікацій, де важливий повний контекст, залишено посилання на архівну сторінку.
        </p>
      </div>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {newsItems.map((item) => (
          <article key={item.title} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            {item.image ? <img src={item.image} alt="" className="h-52 w-full object-cover" /> : null}
            <div className="p-5">
              <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-blue-700">
                <CalendarDays className="h-4 w-4" />
                {item.date}
              </div>
              <h2 className="mb-3 text-xl font-bold text-blue-950">{item.title}</h2>
              <p className="mb-5 text-slate-700 leading-relaxed">{item.summary}</p>
              <a href={item.href} className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900">
                Відкрити архів <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </article>
        ))}
      </section>
    </div>
  );
};

export const AboutMediaPage = () => {
  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <AboutTabs />
      <div className="mb-10">
        <p className="text-sm font-bold uppercase tracking-widest text-blue-700 mb-3">Фотоархів</p>
        <h1 className="text-3xl md:text-4xl font-bold text-blue-950 mb-4">Медіагалерея</h1>
        <p className="max-w-3xl text-lg text-slate-700 leading-relaxed">
          Галерею старого сайту зібрано в єдину сітку: історичні кадри, клінічна робота, наукові події та інфраструктура центру.
        </p>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {galleryItems.map(([caption, fileName]) => (
          <figure key={fileName} className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-sm">
            <img
              src={`${OLD_SITE_ROOT}/wp-content/uploads/2018/12/${fileName}`}
              alt={caption}
              className="h-56 w-full object-cover"
              loading="lazy"
            />
            <figcaption className="flex items-start gap-3 p-4 text-sm font-semibold text-slate-700">
              <Camera className="mt-0.5 h-4 w-4 flex-shrink-0 text-blue-700" />
              {caption}
            </figcaption>
          </figure>
        ))}
      </section>

      <div className="mt-8 rounded-xl border border-blue-100 bg-blue-50 p-5">
        <h2 className="mb-2 flex items-center gap-2 text-lg font-bold text-blue-950">
          <Newspaper className="h-5 w-5 text-blue-700" />
          Повний фотоархів
        </h2>
        <p className="mb-4 text-slate-700">Оригінальна фотогалерея старого сайту збережена в локальному архіві.</p>
        <a href={`${OLD_SITE_ROOT}/fotogalereya/index.html`} className="inline-flex items-center gap-2 text-sm font-bold text-blue-700 hover:text-blue-900">
          Відкрити стару галерею <ArrowRight className="h-4 w-4" />
        </a>
      </div>
    </div>
  );
};
