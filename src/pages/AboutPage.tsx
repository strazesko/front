import { Link } from "react-router-dom";
import { Activity, Building2, Clock3 } from "lucide-react";
import { Button } from "../components/ui/Button";
import { CLINIC_PROFILE } from "../data/site";
import { AboutTabs } from "./AboutSectionPages";

export const AboutPage = () => {
  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <AboutTabs />
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-10 items-start">
        <div className="lg:col-span-2">
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)] mb-6">{CLINIC_PROFILE.title}</h1>
          <p className="text-xl text-slate-700 leading-relaxed mb-8">{CLINIC_PROFILE.summary}</p>
          <div className="space-y-5 text-slate-700 leading-relaxed">
            {CLINIC_PROFILE.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>

        <aside className="bg-blue-50 border border-blue-100 rounded-xl p-6">
          <h2 className="text-xl font-bold text-blue-950 mb-5">Ключові факти</h2>
          <div className="space-y-4">
            {CLINIC_PROFILE.stats.map((stat) => (
              <div key={stat.label} className="bg-white rounded-lg border border-blue-100 p-4">
                <p className="text-3xl font-black text-blue-800">{stat.value}</p>
                <p className="text-sm text-slate-600 font-semibold">{stat.label}</p>
              </div>
            ))}
          </div>
        </aside>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-14">
        <Link to="/services" className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-200 hover:shadow-sm transition-all">
          <Building2 className="w-8 h-8 text-blue-700 mb-4" />
          <h2 className="text-lg font-bold text-slate-900 mb-2">Підрозділи</h2>
          <p className="text-sm text-slate-600">Клінічні відділення, експертні центри та наукові відділи.</p>
        </Link>
        <Link to="/patients/route" className="bg-white border border-slate-200 rounded-xl p-5 hover:border-blue-200 hover:shadow-sm transition-all">
          <Activity className="w-8 h-8 text-blue-700 mb-4" />
          <h2 className="text-lg font-bold text-slate-900 mb-2">Маршрут пацієнта</h2>
          <p className="text-sm text-slate-600">Як потрапити на прийом, що взяти з собою та коли звертатися.</p>
        </Link>
        <div className="bg-white border border-slate-200 rounded-xl p-5">
          <Clock3 className="w-8 h-8 text-blue-700 mb-4" />
          <h2 className="text-lg font-bold text-slate-900 mb-2">Невідкладна допомога</h2>
          <p className="text-sm text-slate-600 mb-4">Кардіологічна допомога при гострих станах працює цілодобово.</p>
          <a href="tel:103">
            <Button variant="outline" size="sm">Викликати 103</Button>
          </a>
        </div>
      </section>
    </div>
  );
};
