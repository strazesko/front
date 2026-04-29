import { Link } from "react-router-dom";
import { ContactPhoneMenu } from "../components/ContactPhoneMenu";
import { SITE_CONTACTS } from "../data/site";

export const Home = () => {
  return (
    <>
      <section className="bg-white py-12 md:py-20 border-b border-slate-100">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Інститут кардіології, клінічної та регенеративної медицини імені <span className="text-blue-700">М.Д.Стражеско</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 mb-10 leading-relaxed max-w-2xl mx-auto">
              Консультації, діагностика, лікування та госпіталізація пацієнтів із серцево-судинними та ревматологічними захворюваннями.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-4 mb-12">
              <Link to="/patients/appointment" className="flex">
                <button className="w-full min-h-[88px] bg-blue-700 text-white py-4 px-2 rounded-xl font-bold shadow-lg shadow-blue-100 hover:bg-blue-800 transition-colors">Записатися на консультацію</button>
              </Link>
              <Link to="/patients/route" className="flex">
                <button className="w-full min-h-[88px] bg-white border-2 border-slate-200 text-slate-800 py-4 px-2 rounded-xl font-bold hover:border-blue-300 transition-colors">Як потрапити на прийом</button>
              </Link>
              <Link to="/prices" className="flex">
                <button className="w-full min-h-[88px] bg-white border-2 border-slate-200 text-slate-800 py-4 px-2 rounded-xl font-bold hover:border-blue-300 transition-colors">Платні послуги та ціни</button>
              </Link>
              <Link to="/patients/hospitalization" className="flex">
                <button className="w-full min-h-[88px] bg-white border-2 border-slate-200 text-slate-800 py-4 px-2 rounded-xl font-bold hover:border-blue-300 transition-colors">Госпіталізація</button>
              </Link>
              <a href="https://likari.in.ua/city/3/list?institution_id=772&division_id=35794&specialization_id=298" className="flex">
                <button className="w-full min-h-[88px] bg-white border-2 border-slate-200 text-slate-800 py-4 px-2 rounded-xl font-bold hover:border-blue-300 transition-colors">Діагностика: КТ, МРТ, Денситометрія</button>
              </a>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col sm:flex-row gap-6 md:gap-12">
              <div>
                <p className="text-sm text-slate-500 mb-1">Реєстратура</p>
                <ContactPhoneMenu className="font-semibold text-lg text-slate-900" />
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Адреса</p>
                <p className="font-semibold text-lg">{SITE_CONTACTS.address}</p>
              </div>
              <div>
                <p className="text-sm text-slate-500 mb-1">Графік</p>
                <p className="font-semibold text-lg">{SITE_CONTACTS.schedule}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-slate-50 flex-grow">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="mb-6 flex items-center gap-4">
            <h2 className="text-2xl font-bold text-slate-900 whitespace-nowrap">Оберіть вашу ситуацію</h2>
            <div className="h-px w-full bg-slate-200"></div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between min-h-[160px]">
              <div>
                <h3 className="font-bold text-blue-800 text-lg mb-2">Записатися на консультацію</h3>
                <p className="text-sm text-slate-600">
                  Оберіть напрям, дату та залиште контакти. Адміністратор підтвердить запис.
                </p>
              </div>
              <Link to="/patients/appointment" className="mt-4 text-blue-600 font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">
                Записатися &rarr;
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between min-h-[160px]">
              <div>
                <h3 className="font-bold text-blue-800 text-lg mb-2">Я маю направлення</h3>
                <p className="text-sm text-slate-600">
                  Дізнайтеся, які документи взяти та як пройти консультацію за направленням.
                </p>
              </div>
              <Link to="/patients/appointment" className="mt-4 text-blue-600 font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">
                Інструкція &rarr;
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between min-h-[160px]">
              <div>
                <h3 className="font-bold text-blue-800 text-lg mb-2">Мені потрібна госпіталізація</h3>
                <p className="text-sm text-slate-600">
                  Як проходить планова госпіталізація, які документи потрібні та куди звертатися.
                </p>
              </div>
              <Link to="/patients/hospitalization" className="mt-4 text-blue-600 font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">
                Про госпіталізацію &rarr;
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between min-h-[160px]">
              <div>
                <h3 className="font-bold text-blue-800 text-lg mb-2">Хочу дізнатися ціни</h3>
                <p className="text-sm text-slate-600">
                  Перегляньте тарифи на платні послуги, консультації, діагностику та палати.
                </p>
              </div>
              <Link to="/prices" className="mt-4 text-blue-600 font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">
                Прайс-лист &rarr;
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between min-h-[160px]">
              <div>
                <h3 className="font-bold text-blue-800 text-lg mb-2">Як доїхати</h3>
                <p className="text-sm text-slate-600">
                  Адреса, карта, маршрут громадським транспортом, вхід до консультативної поліклініки.
                </p>
              </div>
              <Link to="/contacts" className="mt-4 text-blue-600 font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">
                Маршрут &rarr;
              </Link>
            </div>

            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between border-dashed border-2 min-h-[160px]">
              <div>
                <h3 className="font-bold text-slate-400 text-lg mb-2">Часті питання (FAQ)</h3>
                <p className="text-sm text-slate-500">
                  Чи потрібне направлення? Чи можна безкоштовно? Які аналізи взяти?
                </p>
              </div>
              <Link to="/faq" className="mt-4 text-slate-400 font-bold flex items-center gap-2 hover:translate-x-1 transition-transform">
                Відповіді &rarr;
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
