import { Calendar, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { ContactPhoneMenu } from "../ContactPhoneMenu";

export const MobileBottomPanel = () => {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 p-2 flex justify-around items-center z-50 md:hidden pb-safe text-xs font-medium pb-4 pt-3">
      <ContactPhoneMenu
        label="Підзвонити"
        className="flex-col justify-center text-slate-600 hover:text-blue-800 w-1/3 text-xs"
        iconClassName="w-6 h-6 mb-1"
        menuAlign="left"
        menuSide="top"
        showIcon
      />
      <Link to="/patients/appointment" className="flex flex-col items-center justify-center text-blue-600 w-1/3">
        <Calendar className="w-6 h-6 mb-1" />
        <span>Записатися</span>
      </Link>
      <Link to="/contacts" className="flex flex-col items-center justify-center text-slate-600 hover:text-blue-800 w-1/3">
        <MapPin className="w-6 h-6 mb-1" />
        <span>Маршрут</span>
      </Link>
    </div>
  );
};
