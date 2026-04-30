import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Button } from "./Button";
import { Eyebrow } from "./Eyebrow";
import type { Scenario } from "../../data/scenarios";

export const ScenarioDetail = ({ scenario }: { scenario: Scenario }) => {
  const ref = useRef<HTMLElement>(null);

  // The detail panel is rendered after the full 6-card grid; scroll it into
  // view so users see "Сценарій активний" instead of having to find it.
  // Use block:"start" with sticky-header offset so the active eyebrow + h4
  // land just below the header, not at the page edge.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const HEADER_OFFSET = 80; // sticky white header height
    const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top, behavior: "smooth" });
  }, [scenario.id]);

  return (
    <article
      ref={ref}
      id={`scenario-detail-${scenario.id}`}
      className="rounded-[var(--radius-md)] border-2 border-[var(--color-action)] bg-white p-6 md:p-7 shadow-[var(--shadow-soft)]">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-7">
        <div>
          <div className="mb-2"><Eyebrow>{scenario.icon} Сценарій активний</Eyebrow></div>
          <h4 className="text-xl md:text-2xl font-extrabold text-[var(--color-brand-deep)] tracking-tight mb-3">
            {scenario.title}
          </h4>

          {scenario.docs.length > 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-[var(--radius-sm)] p-4 mb-4">
              <h5 className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-action)] mb-2">
                Що взяти з собою
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 leading-snug">
                {scenario.docs.map((doc) => <li key={doc}>{doc}</li>)}
              </ul>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-2">
            {scenario.ctas.map((cta) => (
              <Link key={cta.label} to={cta.href}>
                <Button variant={cta.variant === "primary" ? "pill-primary" : "pill-secondary"}>
                  {cta.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3"><Eyebrow>Кроки маршруту</Eyebrow></div>
          <ol className="space-y-3">
            {scenario.fullSteps.map((step, idx) => (
              <li key={step.title} className="pl-9 relative pb-3 border-b border-dashed border-slate-100 last:border-b-0">
                <span className="absolute left-0 top-0.5 w-6 h-6 rounded-full bg-[var(--color-action)] text-white text-xs font-extrabold flex items-center justify-center">
                  {idx + 1}
                </span>
                <div className="font-bold text-[var(--color-brand-deep)] text-sm mb-0.5">{step.title}</div>
                {step.desc ? <div className="text-xs text-slate-600 leading-relaxed">{step.desc}</div> : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
};
