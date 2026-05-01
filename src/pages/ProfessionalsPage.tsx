import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import {
  ArrowRight,
  BriefcaseBusiness,
  CalendarDays,
  ClipboardList,
  ExternalLink,
  FileText,
  HeartPulse,
  LibraryBig,
  Microscope,
  Stethoscope,
} from "lucide-react";
import { ContactPhoneMenu } from "../components/ContactPhoneMenu";

type ProfessionalLink = {
  title: string;
  href: string;
  note?: string;
};

const OLD_SITE_ROOT = "/media";

const referralDocuments = [
  "документ, що посвідчує особу;",
  "направлення на госпіталізацію або консультацію;",
  "форма первинної облікової документації № 027/о «Виписка із медичної карти амбулаторного або стаціонарного хворого»;",
  "медична документація з результатами попередніх досліджень, якщо вона є.",
];

const interventionalHighlights = [
  "ГКС / STEMI / NSTEMI;",
  "сумнівна доцільність стентування;",
  "багатосудинне ураження або ураження стовбура ЛКА;",
  "рестенози, складні або «пограничні» стенози.",
];

const recommendationTopics = [
  "Артеріальна гіпертензія (ESC 2024 + диференційна діагностика)",
  "ІХС і коронарні синдроми (ESC 2024 хронічні КС, ГКС без ST, стабільна ІХС)",
  "Серцева недостатність (повна, кишенькова та архівна редакції)",
  "Дисліпідемії (українські та адаптовані ESC)",
  "Аритмології та провідності (ФП, шлуночкові аритмії, екстрасистолія)",
  "Кардіоміопатії, міокардит, клапанні вади серця",
  "Реабілітація та кардіометаболічний ризик",
  "Профілактика й інформаційні листи",
];

const conferenceItems: ProfessionalLink[] = [
  {
    title: "CardioHub: науково-практичні заходи з кардіології та БПР",
    href: "https://cardiohub.org.ua/",
    note: "Актуальні умови участі та реєстрації",
  },
  {
    title: "RheumaHub: заходи Всеукраїнської асоціації ревматологів України",
    href: "https://rheumahub.org.ua/",
    note: "Ревматологічні школи та конференції",
  },
  {
    title: "XXIII Національний конгрес кардіологів України",
    href: `${OLD_SITE_ROOT}/conf/xxiii-natsionalnij-kongres-kardiologiv-ukrayini/index.html`,
    note: "Архів події",
  },
  {
    title: "XXII Національний конгрес кардіологів України",
    href: `${OLD_SITE_ROOT}/conf/xxii-natsionalnij-kongres-kardiologiv-ukrayini-2/index.html`,
    note: "Архів події",
  },
  {
    title: "Актуальні питання невідкладної кардіології в умовах пандемії COVID-19",
    href: `${OLD_SITE_ROOT}/conf/aktualni-pitannya-nevidkladnoyi-kardiologiyi-v-umovah-pandemiyi-covid-19/index.html`,
    note: "Архів конференції",
  },
];

const publicationItems = [
  "Український кардіологічний журнал",
  "Журнал «Аритмологія»",
  "Журнал «Артеріальна гіпертензія»",
  "Український ревматологічний журнал",
  "Український науково-практичний журнал «Серцева недостатність. Клінічна практика»",
];

const quickLinks = [
  { title: "Направлення пацієнта", href: "#referral", icon: ClipboardList },
  { title: "Інтервенційна кардіологія", href: "#interventional", icon: HeartPulse },
  { title: "Методичні рекомендації", href: "#recommendations", icon: FileText },
  { title: "Конференції та БПР", href: "#conferences", icon: CalendarDays },
  { title: "Видання і програми", href: "#publications", icon: LibraryBig },
  { title: "Вакансії", href: "#vacancies", icon: BriefcaseBusiness },
];

const ExternalTextLink = ({ href, children }: { href: string; children: ReactNode }) => (
  <a
    href={href}
    target="_blank"
    rel="noreferrer"
    className="inline-flex items-center gap-1 font-bold text-blue-700 hover:text-blue-900"
  >
    {children}
    <ExternalLink className="h-4 w-4" aria-hidden="true" />
  </a>
);

const LinkList = ({ items }: { items: ProfessionalLink[] }) => (
  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
    {items.map((item) => (
      <a
        key={item.title}
        href={item.href}
        target="_blank"
        rel="noreferrer"
        className="group flex min-h-[96px] flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 transition hover:border-blue-300 hover:shadow-sm"
      >
        <span className="text-sm font-bold leading-snug text-slate-900 group-hover:text-blue-800">{item.title}</span>
        <span className="mt-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wide text-slate-500">
          {item.note || "Документ"}
          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        </span>
      </a>
    ))}
  </div>
);

export const ProfessionalsPage = () => {
  return (
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <div className="mb-10 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_340px] lg:items-end">
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-blue-700">Матеріали для лікарів і науковців</p>
          <h1 className="mb-5 text-3xl font-bold text-[var(--color-medical-blue)] md:text-4xl">Фахівцям</h1>
          <p className="max-w-3xl text-lg leading-relaxed text-slate-600">
            Інформацію зі старого розділу перенесено в єдину структуру: як направити пацієнта, куди звернутися з інтервенційних питань, де знайти рекомендації, конференції, наукові видання та вакансії.
          </p>
        </div>

        <div className="rounded-xl border border-blue-100 bg-blue-50 p-5">
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-white text-blue-700">
              <Stethoscope className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="font-bold text-slate-900">Контакт для уточнень</h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            Перед плановою госпіталізацією старий сайт рекомендував контактувати з адміністрацією інституту або завідувачами підрозділів.
          </p>
          <ContactPhoneMenu className="mt-4 font-bold text-blue-700 hover:text-blue-900" menuAlign="left" />
        </div>
      </div>

      <nav className="mb-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3" aria-label="Навігація розділом">
        {quickLinks.map((item) => {
          const Icon = item.icon;
          return (
            <a
              key={item.href}
              href={item.href}
              className="flex min-h-[74px] items-center gap-3 rounded-lg border border-slate-200 bg-white p-4 font-bold text-slate-900 transition hover:border-blue-300 hover:text-blue-800 hover:shadow-sm"
            >
              <span className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              {item.title}
            </a>
          );
        })}
      </nav>

      <div className="space-y-12">
        <section id="referral" className="scroll-mt-28">
          <div className="mb-5 flex items-start gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <ClipboardList className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Направлення на консультацію та госпіталізацію</h2>
              <p className="mt-2 max-w-3xl text-slate-600">
                Пацієнтів, яким потрібна спеціалізована допомога в межах фінансування НАМН, скеровує лікуючий лікар відповідно до порядку направлення пацієнтів.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-5 lg:col-span-2">
              <h3 className="mb-4 font-bold text-slate-900">Що потрібно подати пацієнту</h3>
              <ul className="space-y-3">
                {referralDocuments.map((item) => (
                  <li key={item} className="flex gap-3 text-slate-700">
                    <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-blue-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
              <h3 className="mb-3 font-bold text-slate-900">Ургентна допомога</h3>
              <p className="text-sm leading-relaxed text-slate-700">
                Госпіталізація в ургентному порядку для надання екстреної медичної допомоги здійснюється без направлення відповідно до Закону України «Про екстрену медичну допомогу».
              </p>
            </div>
          </div>
        </section>

        <section id="interventional" className="scroll-mt-28">
          <div className="grid grid-cols-1 gap-6 rounded-xl border border-slate-200 bg-white p-6 lg:grid-cols-[1fr_320px]">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-blue-700">Для лікарів, які направляють пацієнтів</p>
              <h2 className="mb-3 text-2xl font-bold text-slate-900">Відділення інтервенційної кардіології та реперфузійної терапії</h2>
              <p className="mb-5 text-slate-600">
                Принцип відділення зі старого сайту: не кількість стентів, а якість реваскуляризації. Рішення приймається не лише за ангіографічною картинкою, а й за фізіологією кровотоку.
              </p>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {interventionalHighlights.map((item) => (
                  <div key={item} className="rounded-lg bg-slate-50 p-3 text-sm font-medium text-slate-700">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <aside className="rounded-lg bg-blue-50 p-5">
              <h3 className="mb-3 font-bold text-slate-900">Підхід відділення</h3>
              <ul className="mb-5 space-y-2 text-sm text-slate-700">
                <li>FFR / iFR для оцінки значущості стенозу.</li>
                <li>IVUS для складних уражень.</li>
                <li>DCB-технологія для окремих клінічних ситуацій.</li>
              </ul>
              <ExternalTextLink href="https://likari.in.ua/city/3/list?institution_id=772&specialization_id=45&onlyAvailable=true">
                Скерувати пацієнта
              </ExternalTextLink>
            </aside>
          </div>
        </section>

        <section id="recommendations" className="scroll-mt-28">
          <div className="mb-5 flex items-start gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <FileText className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Методичні рекомендації</h2>
              <p className="mt-2 max-w-3xl text-slate-600">
                Каталог зі старого сайту структуровано за клінічними темами. Понад 30 документів — від ESC 2024 до архівних методичних рекомендацій робочих груп.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-slate-200 bg-white p-6">
            <p className="text-sm font-bold uppercase tracking-widest text-blue-700 mb-3">
              Теми каталогу
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-6">
              {recommendationTopics.map((topic) => (
                <li key={topic} className="flex gap-3 text-sm text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-blue-700" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/education/metodichni-rekomendatsiyi"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-bold text-white hover:bg-blue-800 transition-colors cursor-pointer"
            >
              Перейти до повного каталогу
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </section>

        <section id="conferences" className="scroll-mt-28">
          <div className="mb-5 flex items-start gap-4">
            <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-700">
              <CalendarDays className="h-6 w-6" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Конференції та безперервний професійний розвиток</h2>
              <p className="mt-2 max-w-3xl text-slate-600">
                Архів містив події з кардіології та ревматології, які проводилися інститутом і профільними асоціаціями для підвищення кваліфікації лікарів.
              </p>
            </div>
          </div>
          <LinkList items={conferenceItems} />
        </section>

        <section id="publications" className="scroll-mt-28">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="mb-4 flex items-center gap-3">
                <LibraryBig className="h-6 w-6 text-blue-700" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-slate-900">Наукові видання</h2>
              </div>
              <p className="mb-4 text-slate-600">У старому розділі перелічені журнали та видання профільних асоціацій.</p>
              <ul className="space-y-2">
                {publicationItems.map((item) => (
                  <li key={item} className="flex gap-3 text-sm text-slate-700">
                    <span className="mt-2 h-2 w-2 flex-shrink-0 rounded-full bg-blue-700" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5">
                <ExternalTextLink href="https://cardiohub.org.ua/zhurnal/#zhurnal-sn">Перейти до сторінки видань</ExternalTextLink>
              </div>
            </div>

            <div className="rounded-xl border border-slate-200 bg-white p-6">
              <div className="mb-4 flex items-center gap-3">
                <Microscope className="h-6 w-6 text-blue-700" aria-hidden="true" />
                <h2 className="text-2xl font-bold text-slate-900">Наукові програми</h2>
              </div>
              <p className="text-slate-600">
                У старому меню пункт існував без окремої сторінки. Для нового сайту його винесено як редакційний розділ: тут варто розмістити актуальні програми, відповідальних осіб, терміни виконання та посилання на нормативні документи.
              </p>
              <Link to="/education" className="mt-5 inline-flex items-center gap-2 font-bold text-blue-700 hover:text-blue-900">
                Переглянути освітньо-наукові матеріали
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        <section id="vacancies" className="scroll-mt-28 rounded-xl border border-slate-200 bg-white p-6">
          <div className="mb-4 flex items-center gap-3">
            <BriefcaseBusiness className="h-6 w-6 text-blue-700" aria-hidden="true" />
            <h2 className="text-2xl font-bold text-slate-900">Вакансії</h2>
          </div>
          <p className="mb-5 max-w-3xl text-slate-600">
            На старому сайті розміщені оголошення конкурсу на заміщення вакантних посад. За уточненнями потрібно звертатися до відділу кадрів.
          </p>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            <a
              href={`${OLD_SITE_ROOT}/wp-content/uploads/2026/03/IMG_0001-3.pdf`}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-200 p-4 font-bold text-slate-900 hover:border-blue-300 hover:text-blue-800"
            >
              Оголошення конкурсу, березень 2026
            </a>
            <a
              href={`${OLD_SITE_ROOT}/wp-content/uploads/2026/02/IMG_0001-2.pdf`}
              target="_blank"
              rel="noreferrer"
              className="rounded-lg border border-slate-200 p-4 font-bold text-slate-900 hover:border-blue-300 hover:text-blue-800"
            >
              Оголошення конкурсу, лютий 2026
            </a>
            <div className="rounded-lg bg-blue-50 p-4">
              <p className="text-sm text-slate-600">Відділ кадрів</p>
              <a href="tel:+380442759511" className="mt-1 block font-bold text-blue-700 hover:text-blue-900">
                (044) 275-95-11
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
