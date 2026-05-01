import { useMemo } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  BookOpen,
  FileText,
  Users,
  Microscope,
  GraduationCap,
  Library,
  ClipboardCheck,
  Stethoscope,
  CalendarDays,
  Building2,
  ScrollText,
  Newspaper,
  Phone,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { ContactPhoneMenu } from "../components/ContactPhoneMenu";
import {
  EDUCATION_CATEGORIES,
  EDUCATION_SECTIONS,
  type EducationCategory,
  type EducationSection,
} from "../data/site";

const SECTION_ICON: Record<string, typeof BookOpen> = {
  aspirantura: GraduationCap,
  internatura: Stethoscope,
  "spetsializovana-vchena-rada": ClipboardCheck,
  "viddil-naukovo-navchalnoyi-roboti": Building2,
  "kontseptsiya-rozvitku-osvitnoyi-diyalnosti": ScrollText,
  conference: CalendarDays,
  "normativni-dokumenti": ScrollText,
  "metodichni-rekomendatsiyi": BookOpen,
  "vidavnicha-diyalnist": Newspaper,
};

const CATEGORY_ICON: Record<EducationCategory, typeof Users> = {
  study: Users,
  research: Microscope,
  publications: Library,
};

const TOP_STATS = [
  { value: "9", label: "напрямів освіти і науки" },
  { value: "1959", label: "рік заснування відділу науково-навчальної роботи" },
  { value: "Д 26.616.01", label: "спеціалізована вчена рада з кардіології та ревматології" },
  { value: "PhD", label: "освітньо-наукова програма доктора філософії, спеціальність 222" },
] as const;

export const EducationPage = () => {
  const sectionsByCategory = useMemo(() => {
    const grouped = new Map<EducationCategory, EducationSection[]>();
    for (const cat of EDUCATION_CATEGORIES) grouped.set(cat.id, []);
    for (const section of EDUCATION_SECTIONS) {
      const list = grouped.get(section.category);
      if (list) list.push(section);
    }
    return grouped;
  }, []);

  return (
    <div>
      <section className="bg-gradient-to-b from-blue-50 via-white to-white border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-6xl pt-12 pb-10 lg:pt-16 lg:pb-14">
          <nav aria-label="Хлібні крихти" className="text-sm text-slate-500 mb-6">
            <Link to="/" className="hover:text-[var(--color-brand)] hover:underline">
              Головна
            </Link>
            <span className="mx-2 text-slate-300">/</span>
            <span aria-current="page" className="text-slate-700">
              Освіта та наука
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-10 items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-[var(--color-action)] mb-3">
                Навчально-науковий хаб інституту
              </p>
              <h1 className="mb-5">Освіта та наука</h1>
              <p className="text-lg text-slate-700 leading-relaxed max-w-2xl">
                Розділ зібрано на основі архіву strazhesko.org.ua і структуровано для трьох аудиторій: вступники
                й здобувачі вищої освіти, наукові співробітники й автори дисертацій, лікарі-практики, що
                накопичують бали безперервного професійного розвитку.
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href="#study"
                  className="inline-flex items-center gap-2 rounded-full bg-[var(--color-brand)] text-white px-5 py-2.5 text-sm font-bold hover:bg-[var(--color-brand-deep)] transition-colors cursor-pointer"
                >
                  <Users className="w-4 h-4" />
                  Підготовка кадрів
                </a>
                <a
                  href="#research"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[var(--color-brand)] border-[1.5px] border-slate-200 px-5 py-2.5 text-sm font-bold hover:border-[var(--color-action-ring)] hover:text-[var(--color-action)] transition-colors cursor-pointer"
                >
                  <Microscope className="w-4 h-4" />
                  Наукова робота
                </a>
                <a
                  href="#publications"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[var(--color-brand)] border-[1.5px] border-slate-200 px-5 py-2.5 text-sm font-bold hover:border-[var(--color-action-ring)] hover:text-[var(--color-action)] transition-colors cursor-pointer"
                >
                  <Library className="w-4 h-4" />
                  Документи та видання
                </a>
              </div>
            </div>

            <aside className="bg-white border border-slate-200 rounded-2xl shadow-[var(--shadow-card)] p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-[var(--color-brand)] flex items-center justify-center">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-slate-500 font-bold">
                    Швидкий контакт
                  </p>
                  <h2 className="text-base font-bold text-slate-900 leading-tight">
                    Відділ науково-навчальної роботи
                  </h2>
                </div>
              </div>
              <p className="text-sm text-slate-600 leading-relaxed mb-4">
                Питання вступу, навчання, конференцій, видання монографій і патентно-ліцензійної роботи. Перед
                поданням документів — звіряйте умови телефоном.
              </p>
              <ContactPhoneMenu
                label="Зателефонувати"
                className="w-full justify-center rounded-xl bg-[var(--color-action)] px-4 py-3 text-sm font-bold text-white hover:bg-[var(--color-action-hover)]"
                menuAlign="right"
              />
            </aside>
          </div>

          <dl className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-3">
            {TOP_STATS.map((stat) => (
              <div
                key={stat.label}
                className="bg-white/70 backdrop-blur border border-slate-200 rounded-xl p-4"
              >
                <dt className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-1">
                  {stat.label}
                </dt>
                <dd className="text-2xl font-extrabold text-[var(--color-brand)] leading-none">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl py-14 space-y-16">
        {EDUCATION_CATEGORIES.map((category) => {
          const sections = sectionsByCategory.get(category.id) ?? [];
          if (sections.length === 0) return null;
          const CategoryIcon = CATEGORY_ICON[category.id];
          return (
            <section
              key={category.id}
              id={category.id}
              aria-labelledby={`heading-${category.id}`}
              className="scroll-mt-24"
            >
              <div className="flex items-start gap-4 mb-7">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-[var(--color-brand)] flex items-center justify-center flex-shrink-0">
                  <CategoryIcon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-[var(--color-action)] mb-1">
                    {category.eyebrow}
                  </p>
                  <h2 id={`heading-${category.id}`} className="mb-1">
                    {category.title}
                  </h2>
                  <p className="text-base text-slate-600 max-w-3xl leading-relaxed">
                    {category.description}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {sections.map((section) => {
                  const Icon = SECTION_ICON[section.slug] ?? FileText;
                  const docCount = section.documents?.length ?? 0;
                  return (
                    <Link
                      to={`/education/${section.slug}`}
                      key={section.slug}
                      aria-label={`${section.title} — відкрити сторінку`}
                      className="group flex flex-col bg-white border border-slate-200 rounded-2xl p-6 hover:border-[var(--color-action-ring)] hover:shadow-[var(--shadow-card)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action-ring)] focus-visible:ring-offset-2 transition-all cursor-pointer"
                    >
                      <div className="flex items-start gap-4 mb-4">
                        <div className="w-11 h-11 rounded-xl bg-blue-50 text-[var(--color-brand)] flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6" aria-hidden="true" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <h3 className="text-lg font-bold text-slate-900 mb-1 leading-tight group-hover:text-[var(--color-brand)] transition-colors">
                            {section.title}
                          </h3>
                          <p className="text-xs text-slate-500 font-semibold">{section.audience}</p>
                        </div>
                      </div>

                      <p className="text-sm text-slate-600 leading-relaxed mb-4 line-clamp-3">
                        {section.summary}
                      </p>

                      {section.stats && section.stats.length > 0 && (
                        <ul className="grid grid-cols-2 gap-2 text-xs text-slate-600 mb-5">
                          {section.stats.slice(0, 2).map((stat) => (
                            <li
                              key={stat.label}
                              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-2"
                            >
                              <span className="block text-[10px] uppercase tracking-wider text-slate-500 font-bold mb-0.5">
                                {stat.label}
                              </span>
                              <span className="block font-bold text-slate-800 leading-tight">
                                {stat.value}
                              </span>
                            </li>
                          ))}
                        </ul>
                      )}

                      <div className="mt-auto flex items-center justify-between pt-3 border-t border-slate-100">
                        <span className="text-xs text-slate-500 font-semibold">
                          {docCount > 0 ? `${docCount} ${pluralizeDocs(docCount)}` : "Текстова сторінка"}
                        </span>
                        <span className="inline-flex items-center gap-2 text-[var(--color-action)] text-sm font-bold group-hover:gap-3 transition-all">
                          Відкрити
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </Link>
                  );
                })}
              </div>
            </section>
          );
        })}

        <section
          aria-labelledby="education-cta"
          className="rounded-2xl bg-[var(--color-brand)] text-white p-8 md:p-10 shadow-[var(--shadow-card)]"
        >
          <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-6 items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-[var(--color-action-ring)] mb-2">
                Готуєтеся до вступу або захисту?
              </p>
              <h2 id="education-cta" className="text-white text-2xl md:text-3xl font-bold mb-3">
                Уточніть перелік документів і строки прийому
              </h2>
              <p className="text-blue-100 max-w-2xl leading-relaxed">
                Перед подачею в аспірантуру, інтернатуру або до спеціалізованої вченої ради зв'яжіться з відділом
                науково-навчальної та організаційної роботи інституту, щоб звірити актуальні вимоги та зразки
                заяв.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row md:flex-col gap-3 md:min-w-[220px]">
              <ContactPhoneMenu
                label="Зателефонувати"
                className="w-full justify-center rounded-xl bg-white px-4 py-3 text-sm font-bold text-[var(--color-brand)] hover:bg-blue-50"
                menuAlign="right"
              />
              <Link to="/contacts">
                <Button
                  variant="outline"
                  className="w-full justify-center rounded-xl bg-transparent border-blue-300 text-white hover:bg-white/10 hover:border-white"
                >
                  Контакти інституту
                </Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

function pluralizeDocs(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "документ";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "документи";
  return "документів";
}
