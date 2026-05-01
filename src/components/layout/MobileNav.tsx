import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/Button";

export const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);

  return (
    <div className="lg:hidden">
      <button onClick={toggle} className="p-2 text-[var(--color-brand-deep)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action-ring)]" aria-label="Меню">
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-[var(--shadow-card)] p-5 z-40"
          >
            <nav className="flex flex-col space-y-3 text-[var(--color-brand-deep)]">
              <Link to="/" onClick={toggle} className="text-base font-bold">Головна</Link>
              <Link to="/patients/route" onClick={toggle} className="text-base font-bold">Пацієнтам</Link>
              <Link to="/patients/appointment" onClick={toggle} className="text-slate-600 ml-4 text-sm">Записатися на прийом</Link>
              <Link to="/patients/hospitalization" onClick={toggle} className="text-slate-600 ml-4 text-sm">Госпіталізація</Link>
              <Link to="/prices" onClick={toggle} className="text-slate-600 ml-4 text-sm">Ціни</Link>
              <Link to="/services" onClick={toggle} className="text-base font-bold">Підрозділи</Link>
              <Link to="/services#clinical" onClick={toggle} className="text-slate-600 ml-4 text-sm">Клінічні відділення</Link>
              <Link to="/services#expert" onClick={toggle} className="text-slate-600 ml-4 text-sm">Експертні центри</Link>
              <Link to="/services#diagnostic" onClick={toggle} className="text-slate-600 ml-4 text-sm">Діагностичні підрозділи</Link>
              <Link to="/services#science" onClick={toggle} className="text-slate-600 ml-4 text-sm">Наукові відділи</Link>
              <Link to="/doctors" onClick={toggle} className="text-slate-600 ml-4 text-sm">Лікарі</Link>
              <Link to="/nszu" onClick={toggle} className="text-base font-bold">НСЗУ</Link>
              <Link to="/education" onClick={toggle} className="text-base font-bold">Освіта та наука</Link>
              <Link to="/contacts" onClick={toggle} className="text-base font-bold">Контакти</Link>

              <div className="h-px bg-slate-100 my-2" />

              <Link to="/professionals" onClick={toggle} className="text-slate-600 text-sm">Фахівцям</Link>
              <Link to="/about" onClick={toggle} className="text-slate-600 text-sm">Про інститут</Link>

              <Link to="/patients/appointment" onClick={toggle} className="mt-3">
                <Button variant="pill-primary" className="w-full">Записатися онлайн →</Button>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
