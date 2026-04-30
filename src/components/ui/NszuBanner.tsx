import { Link } from "react-router-dom";
import { Button } from "./Button";
import { EyebrowSerif } from "./EyebrowSerif";
import { NSZU_SERVICES, NSZU_DETAILS_HREF, NSZU_FULL_LIST_HREF } from "../../data/nszu";

export const NszuBanner = () => {
  return (
    <div className="relative overflow-hidden rounded-[var(--radius-lg)] p-7 md:p-9 bg-gradient-to-br from-[var(--color-brand-deep)] to-[var(--color-action)] text-white">
      <span
        aria-hidden="true"
        className="absolute -right-8 -top-12 text-[280px] leading-none font-black opacity-[0.07] select-none pointer-events-none"
      >
        ✓
      </span>

      <div className="relative">
        <EyebrowSerif className="text-teal-200 mb-2">Програма медичних гарантій</EyebrowSerif>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3 text-white">
          За направленням НСЗУ — <span className="underline decoration-teal-200 decoration-4 underline-offset-4">безкоштовно</span>
        </h2>
        <p className="text-sm md:text-base leading-relaxed opacity-95 max-w-2xl mb-5">
          Консультації, ЕКГ, ЕхоКГ, госпіталізація — у межах ПМГ. Якщо ваш сімейний лікар видав направлення, ви не платите за послуги.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
          {NSZU_SERVICES.map((s) => (
            <div
              key={s.title}
              className="bg-white/10 border border-white/20 rounded-[var(--radius-sm)] p-3 backdrop-blur-sm"
            >
              <div className="font-bold text-sm">{s.title}</div>
              <div className="text-xs opacity-80 mt-0.5">{s.description}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <Link to={NSZU_DETAILS_HREF}>
            <Button variant="pill-primary" className="bg-white text-[var(--color-action)] hover:bg-slate-100">
              Дізнатися деталі →
            </Button>
          </Link>
          <Link to={NSZU_FULL_LIST_HREF}>
            <Button variant="pill-secondary" className="bg-transparent border-white/40 text-white hover:bg-white/10 hover:border-white/60 hover:text-white">
              Список послуг ПМГ
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
