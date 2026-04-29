import { Link } from "react-router-dom";
import {
  AlertTriangle,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  ExternalLink,
  FileDigit,
  FileText,
  HelpCircle,
  Pill,
  QrCode,
  XCircle,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { ContactPhoneMenu } from "../components/ContactPhoneMenu";
import { SITE_CONTACTS } from "../data/site";

const OLD_SITE_ROOT = "/institut/strazhesko.org.ua";

const nszuPackages = [
  { code: "Пакет 3", title: "Хірургічні операції дорослим та дітям у стаціонарних умовах" },
  { code: "Пакет 4", title: "Стаціонарна допомога дорослим та дітям без проведення хірургічних операцій" },
  { code: "Пакет 6", title: "Медична допомога при гострому інфаркті міокарда" },
  { code: "Пакет 9", title: "Профілактика, діагностика, спостереження та лікування в амбулаторних умовах" },
  { code: "Пакет 12", title: "Езофагогастродуоденоскопія" },
  { code: "Пакет 13", title: "Колоноскопія" },
  { code: "Пакет 15", title: "Бронхоскопія" },
];

const freeServices = [
  "Консультація лікаря-кардіолога або ревматолога за електронним направленням.",
  "Амбулаторна діагностика та спостереження в межах законтрактованого пакета.",
  "Стаціонарне лікування у випадках, що відповідають умовам пакета НСЗУ.",
  "Медична допомога при гострому інфаркті міокарда.",
  "Ендоскопічні дослідження, якщо вони передбачені пакетом і призначені лікарем.",
];

const steps = [
  "Отримайте електронне направлення від сімейного лікаря або профільного спеціаліста.",
  "Запишіться на прийом до лікаря-кардіолога чи лікаря-ревматолога.",
  "Візьміть паспорт, ІПН, номер направлення та попередні медичні документи.",
  "Отримайте консультацію, діагностику або лікування за Програмою медичних гарантій.",
];

const medicineCalendar = [
  {
    month: "Квітень 2026",
    updates: [
      {
        date: "27.04.2026",
        files: [
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/04/acc-mz-14-1.pdf`,
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/04/acc-mz-1-14-1.pdf`,
        ],
      },
      {
        date: "22.04.2026",
        files: [
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/04/acc-mz-14.pdf`,
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/04/acc-mz-1-14.pdf`,
        ],
      },
      {
        date: "06.04.2026",
        files: [
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/04/acc-mz-12.pdf`,
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/04/acc-mz-1-13.pdf`,
        ],
      },
    ],
  },
  {
    month: "Березень 2026",
    updates: [
      {
        date: "30.03.2026",
        files: [
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/04/acc-mz-12.pdf`,
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/04/acc-mz-1-12.pdf`,
        ],
      },
      {
        date: "25.03.2026",
        files: [
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/03/acc-mz-12-1.pdf`,
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/03/acc-mz-1-12-1.pdf`,
        ],
      },
      {
        date: "16.03.2026",
        files: [
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/03/acc-mz-13.pdf`,
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/03/acc-mz-1-13.pdf`,
        ],
      },
      {
        date: "09.03.2026",
        files: [
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/03/acc-mz-12.pdf`,
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/03/acc-mz-1-12.pdf`,
        ],
      },
    ],
  },
  {
    month: "Січень-лютий 2026",
    updates: [
      {
        date: "16.02.2026",
        files: [
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/02/acc-mz-12-1.pdf`,
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/02/acc-mz-1-12-1.pdf`,
        ],
      },
      {
        date: "26.01.2026",
        files: [
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/01/acc-mz-13.pdf`,
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/01/acc-mz-1-13.pdf`,
        ],
      },
      {
        date: "12.01.2026",
        files: [
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/01/acc-mz-11.pdf`,
          `${OLD_SITE_ROOT}/wp-content/uploads/2026/01/acc-mz-1-11.pdf`,
        ],
      },
    ],
  },
];

const FAQS = [
  {
    q: "Чи можна отримати безоплатну консультацію без направлення?",
    a: "Для планової допомоги за Програмою медичних гарантій потрібне електронне направлення. Без направлення послуга може надаватися як платна.",
  },
  {
    q: "Як записатися за направленням?",
    a: "Можна записатися онлайн через QR-код або телефоном у реєстратурі. Під час запису підготуйте номер електронного направлення.",
  },
  {
    q: "Чи покриває НСЗУ всі ліки під час госпіталізації?",
    a: "НСЗУ покриває допомогу в межах конкретного пакета. Актуальні залишки лікарських засобів і витратних матеріалів публікуються окремими файлами.",
  },
];

export const NszuPage = () => {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <section className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_320px] lg:items-start">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">Програма медичних гарантій</p>
          <h1 className="mb-5 text-3xl font-bold text-slate-900 md:text-4xl">НСЗУ: безоплатна допомога за направленням</h1>
          <div className="rounded-xl border-l-4 border-blue-700 bg-blue-50 p-5">
            <p className="text-lg font-medium leading-relaxed text-blue-950">
              У 2025 році інститут розпочав роботу за Програмою медичних гарантій. Пацієнти з електронним направленням можуть отримати діагностику та лікування за рахунок держави в межах договору з НСЗУ.
            </p>
          </div>
        </div>

        <aside className="rounded-xl border border-blue-100 bg-blue-950 p-5 text-white">
          <div className="mb-4 flex items-center gap-3">
            <QrCode className="h-6 w-6 text-blue-200" />
            <h2 className="text-lg font-bold">Онлайн-запис</h2>
          </div>
          <img
            src={`${OLD_SITE_ROOT}/wp-content/uploads/2025/03/photo_2025-03-03_03-53-49-220x300.jpg`}
            alt="QR-код для онлайн-запису за Програмою медичних гарантій"
            className="mx-auto mb-4 max-h-64 rounded-lg bg-white object-contain p-3"
          />
          <p className="mb-4 text-sm leading-relaxed text-blue-100">Відскануйте QR-код або скористайтеся онлайн-записом.</p>
          <a href="https://likari.in.ua/" target="_blank" rel="noreferrer">
            <Button className="w-full bg-white text-blue-900 hover:bg-blue-50">Перейти до запису</Button>
          </a>
        </aside>
      </section>

      <section className="mb-12">
        <div className="mb-5 flex items-center gap-3">
          <ClipboardCheck className="h-7 w-7 text-blue-700" />
          <h2 className="text-2xl font-bold text-slate-900">Законтрактовані пакети</h2>
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {nszuPackages.map((item) => (
            <div key={item.code} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="mb-2 text-sm font-bold uppercase tracking-wide text-blue-700">{item.code}</p>
              <h3 className="font-bold leading-snug text-slate-900">{item.title}</h3>
            </div>
          ))}
        </div>
      </section>

      <div className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-green-200 bg-green-50 p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <CheckCircle2 className="h-7 w-7 text-green-700" />
            <h2 className="text-2xl font-bold text-green-950">Що може бути безоплатно</h2>
          </div>
          <ul className="space-y-3">
            {freeServices.map((item) => (
              <li key={item} className="flex gap-3 text-green-900">
                <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-green-600" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="rounded-2xl border border-amber-200 bg-amber-50 p-6 shadow-sm">
          <div className="mb-5 flex items-center gap-3">
            <AlertTriangle className="h-7 w-7 text-amber-700" />
            <h2 className="text-2xl font-bold text-amber-950">Як скористатися</h2>
          </div>
          <ol className="space-y-3">
            {steps.map((step, index) => (
              <li key={step} className="flex items-start gap-3 rounded-xl bg-white p-4">
                <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-full bg-amber-100 font-bold text-amber-800">{index + 1}</span>
                <span className="font-medium text-amber-950">{step}</span>
              </li>
            ))}
          </ol>
          <div className="mt-5">
            <Link to="/nszu/referral-instruction">
              <Button className="bg-amber-600 text-white hover:bg-amber-700">
                <FileDigit className="mr-2 h-5 w-5" />
                Як отримати електронне направлення
              </Button>
            </Link>
          </div>
        </section>
      </div>

      <section className="mb-12 rounded-2xl border border-blue-100 bg-white p-6 shadow-sm">
        <div className="mb-5 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <Pill className="h-7 w-7 text-blue-700" />
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Залишки лікарських засобів і витратних матеріалів</h2>
              <p className="text-sm text-slate-600">Перенесено з архівної сторінки старого сайту. Останнє знайдене оновлення: 27.04.2026.</p>
            </div>
          </div>
          <a
            href={`${OLD_SITE_ROOT}/informatsiya-dlya-patsiyentiv/zalishki-likiv/index.html`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-lg border border-blue-200 px-4 py-2 text-sm font-bold text-blue-700 hover:bg-blue-50"
          >
            Архівна сторінка
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          {medicineCalendar.map((month) => (
            <div key={month.month} className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <div className="mb-4 flex items-center gap-2">
                <CalendarDays className="h-5 w-5 text-blue-700" />
                <h3 className="font-bold text-slate-900">{month.month}</h3>
              </div>
              <div className="space-y-3">
                {month.updates.map((update) => (
                  <div key={update.date} className="rounded-lg bg-white p-3">
                    <p className="mb-2 font-bold text-slate-900">{update.date}</p>
                    <div className="flex flex-wrap gap-2">
                      {update.files.map((file, index) => (
                        <a
                          key={file}
                          href={file}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 rounded-md bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-100"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          Файл {index + 1}
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-12 rounded-2xl border border-red-200 bg-red-50 p-6 shadow-sm">
        <div className="mb-5 flex items-center gap-3">
          <XCircle className="h-7 w-7 text-red-700" />
          <h2 className="text-2xl font-bold text-red-950">Що не покривається</h2>
        </div>
        <ul className="grid grid-cols-1 gap-3 md:grid-cols-2">
          <li className="rounded-xl bg-white p-4 text-red-900">Планові послуги без електронного направлення.</li>
          <li className="rounded-xl bg-white p-4 text-red-900">Послуги або матеріали, які не входять до умов відповідного пакета.</li>
          <li className="rounded-xl bg-white p-4 text-red-900">Додаткові обстеження за бажанням пацієнта без призначення лікаря.</li>
          <li className="rounded-xl bg-white p-4 text-red-900">Палати підвищеного комфорту та інші сервісні опції.</li>
        </ul>
      </section>

      <section>
        <div className="mb-6 flex items-center gap-3">
          <HelpCircle className="h-7 w-7 text-blue-700" />
          <h2 className="text-2xl font-bold text-slate-900">Часті питання щодо НСЗУ</h2>
        </div>
        <div className="space-y-4">
          {FAQS.map((faq) => (
            <details key={faq.q} className="group rounded-xl border border-slate-200 bg-white shadow-sm [&_summary::-webkit-details-marker]:hidden">
              <summary className="flex cursor-pointer items-center justify-between gap-4 p-5 font-bold text-slate-900 hover:bg-slate-50">
                {faq.q}
                <span className="text-blue-700 transition group-open:rotate-180">⌄</span>
              </summary>
              <p className="px-5 pb-5 leading-relaxed text-slate-600">{faq.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-8 rounded-xl bg-blue-50 p-5">
          <p className="font-bold text-slate-900">
            Реєстратура: <ContactPhoneMenu className="text-blue-700 hover:underline" menuAlign="left" />
          </p>
          <p className="mt-1 text-sm text-slate-600">Перед візитом уточніть наявність запису та пакет документів.</p>
        </div>
      </section>
    </div>
  );
};
