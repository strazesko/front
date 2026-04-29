import { Outlet, Link } from "react-router-dom";
import { MapPin } from "lucide-react";
import { MobileNav } from "./MobileNav";
import { MobileBottomPanel } from "./MobileBottomPanel";
import { ContactPhoneMenu } from "../ContactPhoneMenu";
import { SITE_CONTACTS } from "../../data/site";

const Header = () => {
  return (
    <header className="bg-white border-b sticky top-0 z-40">
      {/* Top info bar */}
      <div className="bg-slate-800 text-white px-4 md:px-8 py-2 flex justify-between items-center text-sm font-medium">
        <div className="container mx-auto flex justify-between items-center flex-wrap gap-2">
          <div className="flex gap-6">
            <span className="flex items-center gap-2"><MapPin className="w-4 h-4 text-blue-400" /> {SITE_CONTACTS.address}</span>
            <ContactPhoneMenu
              className="hidden md:inline-flex text-white hover:text-blue-300"
              iconClassName="text-blue-400"
              menuAlign="left"
              showIcon
            />
          </div>
          <div className="flex gap-6 items-center">
            <span className="hidden lg:block">{SITE_CONTACTS.schedule}</span>
            <div className="flex space-x-2 text-[10px] uppercase tracking-widest font-bold border-r pr-4 border-slate-600">
              <button className="text-white">УКР</button>
              <span className="text-slate-500">|</span>
              <button className="text-slate-400 hover:text-white">ENG</button>
            </div>
            <Link to="/administration" className="hover:text-blue-300 transition-colors hidden sm:block text-xs uppercase tracking-wider font-bold">Адміністрація</Link>
            <Link to="/patients/appointment" className="bg-blue-600 px-4 py-1 rounded text-xs uppercase tracking-wider font-bold hover:bg-blue-500 hidden sm:block">Онлайн-запис</Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav className="relative bg-gradient-to-r from-blue-950 via-blue-900 to-sky-700 border-b border-blue-800 px-4 md:px-8 py-4 flex justify-between items-center shadow-sm">
        <div className="container mx-auto flex items-center justify-between">
          <Link to="/" className="flex flex-shrink-0 items-center mr-8" aria-label="На головну сторінку">
            <img
              src="/institut/strazhesko.org.ua/wp-content/uploads/2023/03/logotype.png"
              alt="Інститут кардіології, клінічної та регенеративної медицини імені М.Д. Стражеска"
              className="h-12 w-auto max-w-[286px] object-contain"
            />
            <span className="sr-only">Інститут кардіології, клінічної та регенеративної медицини імені М.Д.Стражеско</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden lg:flex flex-col items-end gap-2 flex-1">
            <div className="flex gap-6 text-[13px] font-bold text-white">
              <Link to="/" className="hover:text-blue-100">Головна</Link>
              <div className="relative group">
                <button className="hover:text-blue-100 inline-flex items-center">Пацієнтам</button>
                <div className="absolute top-full left-0 hidden group-hover:block w-56 bg-white shadow-lg border rounded-md py-2 text-sm z-50">
                  <Link to="/patients/appointment" className="block px-4 py-2 hover:bg-slate-50 text-slate-700">Як потрапити на прийом</Link>
                  <Link to="/patients/hospitalization" className="block px-4 py-2 hover:bg-slate-50 text-slate-700">Госпіталізація</Link>
                  <Link to="/prices" className="block px-4 py-2 hover:bg-slate-50 text-slate-700">Платні послуги та ціни</Link>
                  <Link to="/faq" className="block px-4 py-2 hover:bg-slate-50 text-slate-700">Часті питання</Link>
                </div>
              </div>
              <Link to="/services" className="hover:text-blue-100">Послуги та відділення</Link>
              <Link to="/doctors" className="hover:text-blue-100">Лікарі</Link>
              <Link to="/prices" className="hover:text-blue-100">Ціни</Link>
              <Link to="/nszu" className="hover:text-blue-100">НСЗУ</Link>
              <Link to="/contacts" className="text-red-100 hover:text-white">Контакти</Link>
            </div>
            <div className="flex gap-4 text-[10px] uppercase tracking-widest font-semibold text-blue-100 border-t pt-1 border-white/20">
              <Link to="/professionals" className="hover:text-white italic">Фахівцям</Link>
              <Link to="/education" className="hover:text-white italic">Освіта та наука</Link>
              <Link to="/about" className="hover:text-white italic">Про інститут</Link>
            </div>
          </div>

          <MobileNav />
        </div>
      </nav>
    </header>
  );
};

const Footer = () => {
  return (
    <>
      <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <h3 className="text-white text-lg font-bold mb-4">Інститут кардіології, клінічної та регенеративної медицини імені М.Д.Стражеско</h3>
            <p className="text-sm">Консультації, діагностика, лікування та госпіталізація пацієнтів із серцево-судинними та ревматологічними захворюваннями.</p>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Пацієнтам</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/patients/appointment" className="hover:text-white">Як потрапити на прийом</Link></li>
              <li><Link to="/patients/hospitalization" className="hover:text-white">Госпіталізація</Link></li>
              <li><Link to="/prices" className="hover:text-white">Платні послуги та ціни</Link></li>
              <li><Link to="/faq" className="hover:text-white">Часті питання</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Про інститут</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="hover:text-white">Про нас</Link></li>
              <li><Link to="/about/history" className="hover:text-white">Історія</Link></li>
              <li><Link to="/about/news" className="hover:text-white">Новини</Link></li>
              <li><Link to="/about/media" className="hover:text-white">Медіагалерея</Link></li>
              <li><Link to="/administration" className="hover:text-white">Адміністрація</Link></li>
              <li><Link to="/education" className="hover:text-white">Освіта та наука</Link></li>
              <li><Link to="/contacts" className="hover:text-white">Контакти</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-4">Контакти</h4>
            <ul className="space-y-2 text-sm">
              <li className="flex items-start"><MapPin className="w-4 h-4 mr-2 mt-0.5" /> {SITE_CONTACTS.address}, {SITE_CONTACTS.cityLine}</li>
              <li>
                <ContactPhoneMenu
                  className="text-slate-300 hover:text-white"
                  iconClassName="mr-0"
                  menuAlign="left"
                  showIcon
                />
              </li>
            </ul>
          </div>
        </div>
        <div className="container mx-auto px-4 mt-8 pt-8 border-t border-slate-800 text-sm text-slate-500 flex flex-col md:flex-row justify-between items-center">
          <p>&copy; {new Date().getFullYear()} Інститут кардіології, клінічної та регенеративної медицини імені М.Д.Стражеско НАМН України.</p>
        </div>
      </footer>
      
      {/* Sticky Footer Toolbar */}
      <div className="sticky bottom-0 z-50 bg-white border-t border-slate-200 px-4 md:px-8 py-3 flex flex-col sm:flex-row justify-between items-center gap-4 hidden md:flex">
        <div className="flex items-center gap-2">
           <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
           <span className="text-xs font-bold text-slate-500 uppercase tracking-tighter">Поліклініка працює: приймальне відділення 24/7</span>
        </div>
        <div className="flex gap-4">
           <ContactPhoneMenu
             label="Зателефонувати"
             className="gap-2 px-4 py-2 bg-blue-50 text-blue-700 rounded-full text-xs font-bold transition-colors hover:bg-blue-100"
             iconClassName="w-4 h-4"
             menuAlign="right"
             menuSide="top"
             showIcon
           />
           <Link to="/contacts" className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-full text-xs font-bold transition-colors hover:bg-slate-800">
             <MapPin className="w-4 h-4" />
             Прокласти маршрут
           </Link>
        </div>
      </div>
    </>
  );
};

export const Layout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-white">
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
      <MobileBottomPanel />
    </div>
  );
};
