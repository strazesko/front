import { AFFILIATIONS, type Affiliation } from "../../data/affiliations";

export const AffiliationStrip = () => {
  const visible = AFFILIATIONS.filter((a) => !a.pendingVerification);
  return (
    <div className="rounded-[var(--radius-md)] border border-dashed border-slate-300 bg-white py-6 px-5">
      <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold text-center mb-3">
        У партнерстві та під регуляцією
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {visible.map((a) => <AffiliationLogo key={a.id} aff={a} />)}
      </div>
    </div>
  );
};

const AffiliationLogo = ({ aff }: { aff: Affiliation }) => {
  const content = (
    <span className="px-3.5 py-1.5 bg-slate-50 rounded-md text-[11px] font-bold text-slate-600 border border-slate-200 transition-colors hover:border-[var(--color-action-ring)] hover:text-[var(--color-action)]">
      {aff.label}
    </span>
  );
  if (aff.href) {
    return (
      <a href={aff.href} target="_blank" rel="noreferrer">
        {content}
      </a>
    );
  }
  return content;
};
