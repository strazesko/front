import { cn } from "./Button";

export type StatItem = {
  value: string;       // "88", "50K+", "142"
  label: string;       // "років роботи"
  caption?: string;    // "з 1936"
};

export const Stat = ({ value, label, caption, className }: StatItem & { className?: string }) => (
  <div className={cn("text-center px-2", className)}>
    <div className="text-4xl md:text-[38px] font-extrabold leading-none tracking-tighter text-[var(--color-action)]">
      {value}
    </div>
    <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-slate-600">{label}</div>
    {caption ? <div className="mt-1 text-[10px] text-slate-500">{caption}</div> : null}
  </div>
);
