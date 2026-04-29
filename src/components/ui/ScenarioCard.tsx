import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Badge } from "./Badge";
import type { Scenario, PaymentMode } from "../../data/scenarios";
import { cn } from "./Button";

const PAYMENT_BADGE: Record<PaymentMode, { label: string; variant: "success" | "warning" | "neutral" | "urgent" }> = {
  free: { label: "за НСЗУ", variant: "success" },
  paid: { label: "платно", variant: "warning" },
  mixed: { label: "змішано", variant: "neutral" },
  "247": { label: "приймальне 24/7", variant: "urgent" },
};

export type ScenarioCardProps = {
  scenario: Scenario;
  isExpanded: boolean;
  onToggle: () => void;
};

export const ScenarioCard = ({ scenario, isExpanded, onToggle }: ScenarioCardProps) => {
  const payment = PAYMENT_BADGE[scenario.paymentMode];
  const iconWrapClass = scenario.urgent
    ? "bg-red-100 text-red-700"
    : "bg-[var(--color-action-soft)] text-[var(--color-action)]";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isExpanded}
      className={cn(
        "text-left flex flex-col rounded-[var(--radius-md)] border-[1.5px] bg-white p-5 transition-all duration-150",
        "hover:border-[var(--color-action-ring)] hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5",
        isExpanded
          ? "border-[var(--color-action)] bg-[var(--color-action-soft)]"
          : "border-slate-200"
      )}
    >
      <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-3", iconWrapClass)}>
        <span aria-hidden="true">{scenario.icon}</span>
      </div>

      <h3 className="text-base font-bold text-[var(--color-brand-deep)] leading-snug mb-2">{scenario.title}</h3>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <Badge variant="info">{scenario.duration}</Badge>
        <Badge variant={payment.variant}>{payment.label}</Badge>
      </div>

      <ol className="space-y-1.5 mb-4 flex-1">
        {scenario.shortSteps.map((step, idx) => (
          <li key={step} className="flex items-start gap-2 text-xs text-slate-700 leading-snug">
            <span className="flex-shrink-0 w-4 h-4 rounded-full bg-[var(--color-action-soft)] text-[var(--color-action)] text-[9px] font-extrabold flex items-center justify-center border border-teal-200 mt-0.5">
              {idx + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <div className="flex items-center justify-between pt-3 border-t border-dashed border-slate-200">
        <span className="text-xs font-bold text-[var(--color-action)]">
          {isExpanded ? "Згорнути ▲" : "Детальний маршрут"}
        </span>
        {!isExpanded ? <ArrowRight className="w-4 h-4 text-[var(--color-action)]" /> : null}
      </div>
    </button>
  );
};

export const ScenarioCardLink = ({ scenario, href }: { scenario: Scenario; href: string }) => (
  <Link to={href} className="contents">
    <ScenarioCard scenario={scenario} isExpanded={false} onToggle={() => {}} />
  </Link>
);
