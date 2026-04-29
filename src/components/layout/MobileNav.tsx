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
      <button onClick={toggle} className="p-2 text-white focus:outline-none" aria-label="Меню">
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b shadow-lg p-4 z-40"
          >
            <nav className="flex flex-col space-y-4">
              <Link to="/patients/route" onClick={toggle} className="text-lg font-medium">Пацієнтам</Link>
              <Link to="/patients/appointment" onClick={toggle} className="text-slate-600 ml-4">Записатися на прийом</Link>
              <Link to="/prices" onClick={toggle} className="text-slate-600 ml-4">Ціни</Link>
              <Link to="/services" onClick={toggle} className="text-lg font-medium">Послуги та відділення</Link>
              <Link to="/doctors" onClick={toggle} className="text-slate-600 ml-4">Лікарі</Link>
              <Link to="/contacts" onClick={toggle} className="text-lg font-medium">Контакти</Link>
              
              <div className="h-px bg-slate-100 my-2"></div>
              
              <Link to="/professionals" onClick={toggle} className="text-slate-600">Фахівцям</Link>
              <Link to="/about" onClick={toggle} className="text-slate-600">Про інститут</Link>
              
              <Link to="/patients/appointment" onClick={toggle} className="mt-4">
                <Button className="w-full">Записатися онлайн</Button>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
