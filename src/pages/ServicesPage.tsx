import { Link } from "react-router-dom";
import { Activity, ArrowRight, Building2, Microscope, Stethoscope } from "lucide-react";
import { DEPARTMENTS } from "../data/site";

const CATEGORY_LABELS = {
  clinical: "Клінічні відділення",
  expert: "Експертні центри",
  diagnostic: "Діагностичні підрозділи",
  science: "Наукові відділи",
} as const;

const CATEGORY_ICONS = {
  clinical: Activity,
  expert: Building2,
  diagnostic: Stethoscope,
  science: Microscope,
} as const;

export const ServicesPage = () => {
  const grouped = DEPARTMENTS.reduce<Record<keyof typeof CATEGORY_LABELS, typeof DEPARTMENTS>>(
    (acc, department) => {
      acc[department.category].push(department);
      return acc;
    },
    { clinical: [], expert: [], diagnostic: [], science: [] }
  );

  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <div className="max-w-3xl mb-10">
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-[var(--color-action)] mb-3">
          Каталог інституту
        </p>
        <h1 className="mb-4">Підрозділи інституту</h1>
        <p className="text-lg text-slate-600 leading-relaxed">
          Науково-клінічні відділення, експертні консультативно-діагностичні центри та наукові відділи. Оберіть напрям, щоб побачити склад фахівців, методи діагностики й лікування, контакти.
        </p>
        <div className="mt-6 flex flex-wrap gap-2">
          {(Object.keys(CATEGORY_LABELS) as Array<keyof typeof CATEGORY_LABELS>).map((category) => {
            const count = grouped[category].length;
            if (count === 0) return null;
            return (
              <a
                key={category}
                href={`#${category}`}
                className="inline-flex items-center gap-2 rounded-full bg-blue-50 text-[var(--color-brand)] px-4 py-1.5 text-sm font-bold hover:bg-blue-100 transition-colors cursor-pointer"
              >
                {CATEGORY_LABELS[category]}
                <span className="text-xs text-slate-500">{count}</span>
              </a>
            );
          })}
        </div>
      </div>

      <div className="space-y-12">
        {(Object.keys(CATEGORY_LABELS) as Array<keyof typeof CATEGORY_LABELS>).map((category) => {
          const Icon = CATEGORY_ICONS[category];
          const items = grouped[category];

          if (items.length === 0) {
            return null;
          }

          return (
            <section key={category} id={category} className="scroll-mt-24">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center">
                  <Icon className="w-6 h-6" />
                </div>
                <h2 className="text-2xl font-bold text-slate-900 mb-0">{CATEGORY_LABELS[category]}</h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {items.map((department) => (
                  <Link
                    key={department.slug}
                    to={`/services/${department.slug}`}
                    className="group bg-white border border-slate-200 rounded-xl shadow-sm p-5 hover:border-blue-200 hover:shadow-md transition-all"
                  >
                    <h3 className="text-lg font-bold text-blue-900 mb-2 group-hover:text-blue-700">{department.title}</h3>
                    {department.head && <p className="text-sm font-semibold text-slate-500 mb-3">Керівник: {department.head}</p>}
                    <p className="text-sm text-slate-600 leading-relaxed line-clamp-3">{department.summary}</p>
                    <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-blue-700">
                      Детальніше
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
};
