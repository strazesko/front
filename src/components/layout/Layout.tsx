import { Outlet, Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { MobileNav } from "./MobileNav";
import { MobileBottomPanel } from "./MobileBottomPanel";
import { ContactPhoneMenu } from "../ContactPhoneMenu";
import { Button } from "../ui/Button";
import { SITE_CONTACTS } from "../../data/site";

const Header = () => (
  <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
    <div className="container mx-auto max-w-7xl px-4 py-3 flex items-center justify-between gap-4">
      <Link to="/" className="flex items-center gap-2.5 flex-shrink-0" aria-label="На головну сторінку">
        <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--color-brand)] to-[var(--color-action)] flex-shrink-0" aria-hidden="true" />
        <span className="hidden sm:flex flex-col leading-tight">
          <span className="font-extrabold text-[13px] text-[var(--color-brand-deep)]">Інститут кардіології</span>
          <span className="text-[11px] text-slate-500">ім. М.Д. Стражеска</span>
        </span>
      </Link>

      <nav className="hidden lg:flex items-center gap-6 text-[13px] font-semibold text-[var(--color-text-main)]">
        <Link to="/" className="hover:text-[var(--color-action)]">Головна</Link>
        <div className="relative group">
          <button className="hover:text-[var(--color-action)] inline-flex items-center gap-1">Пацієнтам ▾</button>
          <div className="absolute top-full left-0 hidden group-hover:block w-60 bg-white shadow-lg border border-slate-200 rounded-[var(--radius-md)] py-2 text-sm z-50 mt-1">
            <Link to="/patients/appointment" className="block px-4 py-2 hover:bg-slate-50">Як потрапити на прийом</Link>
            <Link to="/patients/hospitalization" className="block px-4 py-2 hover:bg-slate-50">Госпіталізація</Link>
            <Link to="/prices" className="block px-4 py-2 hover:bg-slate-50">Платні послуги та ціни</Link>
            <Link to="/faq" className="block px-4 py-2 hover:bg-slate-50">Часті питання</Link>
          </div>
        </div>
        <Link to="/services" className="hover:text-[var(--color-action)]">Послуги</Link>
        <Link to="/doctors" className="hover:text-[var(--color-action)]">Лікарі</Link>
        <Link to="/nszu" className="hover:text-[var(--color-action)]">НСЗУ</Link>
        <Link to="/about" className="hover:text-[var(--color-action)]">Про нас</Link>
        <Link to="/contacts" className="hover:text-[var(--color-action)]">Контакти</Link>
      </nav>

      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 pr-3 border-r border-slate-200">
          <Phone className="w-4 h-4 text-[var(--color-action)]" />
          <a href={SITE_CONTACTS.phoneHref} className="text-[13px] font-bold text-[var(--color-brand-deep)]">
            {SITE_CONTACTS.phone}
          </a>
        </div>
        <Link to="/patients/appointment" className="hidden md:block">
          <Button variant="pill-primary">Записатися →</Button>
        </Link>
        <div className="hidden lg:flex gap-1 text-[10px] uppercase tracking-widest font-bold text-slate-400">
          <button className="text-[var(--color-text-main)]">УКР</button>
          <span>/</span>
          <button className="hover:text-[var(--color-text-main)]">EN</button>
        </div>
        <MobileNav />
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-[var(--color-brand-deep)] text-slate-300 mt-auto">
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-base font-bold mb-3">Інститут Стражеска</h3>
          <p className="text-sm leading-relaxed">
            Національний науковий центр НАМН України · з 1936
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {["НАМН", "НСЗУ", "МОЗ"].map((a) => (
              <span key={a} className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold">{a}</span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-3 text-sm">Пацієнтам</h4>
          <ul className="space-y-1.5 text-sm">
            <li><Link to="/patients/appointment" className="hover:text-white">Запис</Link></li>
            <li><Link to="/patients/hospitalization" className="hover:text-white">Госпіталізація</Link></li>
            <li><Link to="/prices" className="hover:text-white">Ціни</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-3 text-sm">Про нас</h4>
          <ul className="space-y-1.5 text-sm">
            <li><Link to="/administration" className="hover:text-white">Адміністрація</Link></li>
            <li><Link to="/about/history" className="hover:text-white">Історія</Link></li>
            <li><Link to="/about/news" className="hover:text-white">Новини</Link></li>
            <li><Link to="/education" className="hover:text-white">Освіта і наука</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-3 text-sm">Контакти</h4>
          <ul className="space-y-1.5 text-sm">
            <li>{SITE_CONTACTS.address}</li>
            <li>{SITE_CONTACTS.cityLine}</li>
            <li>
              <ContactPhoneMenu className="text-slate-300 hover:text-white" iconClassName="mr-0" menuAlign="left" />
            </li>
            <li>{SITE_CONTACTS.schedule}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-5 mt-8 text-xs opacity-70 flex flex-col md:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} ННЦ Інститут кардіології ім. М.Д. Стражеска</span>
        <span>Політика конфіденційності · Карта сайту</span>
      </div>
    </div>

    <div className="bg-[var(--color-action)] text-white">
      <div className="container mx-auto max-w-6xl px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
        <span className="flex items-center gap-2 font-medium">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-200 animate-pulse" />
          Приймальне відділення працює <b>24/7</b>
        </span>
        <span>Невідкладна допомога: <a href="tel:103" className="font-extrabold underline-offset-2 hover:underline">103</a></span>
      </div>
    </div>
  </footer>
);

export const Layout = () => (
  <div className="min-h-screen flex flex-col bg-white">
    <Header />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
    <MobileBottomPanel />
  </div>
);
