import { Calendar, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { ContactPhoneMenu } from "../ContactPhoneMenu";

export const MobileBottomPanel = () => (
  <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[var(--shadow-card)] p-2 flex justify-around items-center z-50 md:hidden pb-safe text-xs font-semibold pb-4 pt-3">
    <ContactPhoneMenu
      label="Подзвонити"
      className="flex-col justify-center text-[var(--color-text-main)] hover:text-[var(--color-action)] w-1/3 text-xs"
      iconClassName="w-6 h-6 mb-1 text-[var(--color-action)]"
      menuAlign="left"
      menuSide="top"
      showIcon
    />
    <Link
      to="/patients/appointment"
      className="flex flex-col items-center justify-center w-1/3 text-white bg-[var(--color-action)] hover:bg-[var(--color-action-hover)] rounded-[var(--radius-md)] py-1.5 mx-1 transition-colors"
    >
      <Calendar className="w-6 h-6 mb-1" />
      <span>Записатися</span>
    </Link>
    <Link to="/contacts" className="flex flex-col items-center justify-center w-1/3 text-[var(--color-text-main)] hover:text-[var(--color-action)]">
      <MapPin className="w-6 h-6 mb-1 text-[var(--color-action)]" />
      <span>Маршрут</span>
    </Link>
  </div>
);
