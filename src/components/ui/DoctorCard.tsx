import { Link } from "react-router-dom";
import { cn } from "./Button";
import type { DoctorProfile } from "../../data/site";

export type DoctorCardProps = {
  doctor: DoctorProfile;
  href?: string;
  className?: string;
};

export const DoctorCard = ({ doctor, href, className }: DoctorCardProps) => {
  const initials = doctor.name.split(" ").slice(0, 2).map((s) => s[0]).join("");

  const inner = (
    <>
      <div className="aspect-[4/5] bg-gradient-to-br from-slate-300 to-slate-500 relative">
        {doctor.photo ? (
          <img src={doctor.photo} alt={doctor.name} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl text-white opacity-50" aria-hidden="true">
            {initials}
          </div>
        )}
        <span className="absolute top-2.5 left-2.5 bg-[var(--color-brand-deep)]/85 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-wide rounded px-2 py-0.5">
          {doctor.direction}
        </span>
      </div>
      <div className="p-3.5">
        <div className="font-bold text-sm text-[var(--color-brand-deep)] leading-tight">{doctor.name}</div>
        <div className="text-[11px] font-bold text-[var(--color-action)] mt-0.5">{doctor.title}</div>
        <div className="text-[11px] text-slate-600 mt-1 leading-snug line-clamp-2">{doctor.department}</div>
      </div>
    </>
  );

  const baseClass = cn(
    "block bg-white border border-slate-200 rounded-[var(--radius-md)] overflow-hidden transition-all",
    href ? "hover:border-[var(--color-action-ring)] hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5 cursor-pointer" : "",
    className
  );

  if (href) {
    return (
      <Link to={href} className={baseClass}>
        {inner}
      </Link>
    );
  }
  return <div className={baseClass}>{inner}</div>;
};
