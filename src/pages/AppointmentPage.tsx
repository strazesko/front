import { useState, type FormEvent } from "react";
import { Button } from "../components/ui/Button";
import { ContactPhoneMenu } from "../components/ContactPhoneMenu";
import { CheckCircle2, AlertTriangle, MapPin, Phone, Clock, ExternalLink } from "lucide-react";
import { Link } from "react-router-dom";
import { SITE_CONTACTS } from "../data/site";

const LIKARI_APPOINTMENT_URL = "https://likari.in.ua/";

export const AppointmentPage = () => {
  const [showCallbackForm, setShowCallbackForm] = useState(false);
  const [callbackData, setCallbackData] = useState({ name: "", phone: "" });
  const [isCallbackSubmitted, setIsCallbackSubmitted] = useState(false);

  const handleCallbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsCallbackSubmitted(true);
  };

  const handleLikariRedirect = () => {
    window.location.href = LIKARI_APPOINTMENT_URL;
  };

  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)] mb-8">Як потрапити на прийом</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-2 space-y-10">
          <section className="bg-blue-50 border border-blue-100 rounded-xl p-6 text-[var(--color-medical-blue)]">
            <p className="text-lg leading-relaxed">
              У консультативній поліклініці Інституту приймають лікарі-кардіологи, лікарі-ревматологи 
              та наукові співробітники. Прийом проводиться для дорослих пацієнтів від 18 років.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6">Як записатися</h2>
            <div className="space-y-4">
              <div className="flex bg-white border rounded-xl p-4 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-[var(--color-medical-blue)] font-bold flex items-center justify-center flex-shrink-0 mr-4">1</div>
                <div>
                  <h3 className="font-semibold text-lg">Оберіть напрям</h3>
                  <p className="text-slate-600">Кардіологія або ревматологія.</p>
                </div>
              </div>
              <div className="flex bg-white border rounded-xl p-4 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-[var(--color-medical-blue)] font-bold flex items-center justify-center flex-shrink-0 mr-4">2</div>
                <div>
                  <h3 className="font-semibold text-lg">Запишіться</h3>
                  <p className="text-slate-600">Онлайн або за телефоном реєстратури.</p>
                </div>
              </div>
              <div className="flex bg-white border rounded-xl p-4 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-[var(--color-medical-blue)] font-bold flex items-center justify-center flex-shrink-0 mr-4">3</div>
                <div>
                  <h3 className="font-semibold text-lg">Підготуйте документи</h3>
                  <p className="text-slate-600">Зберіть медичну документацію та направлення.</p>
                </div>
              </div>
              <div className="flex bg-white border rounded-xl p-4 shadow-sm">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-[var(--color-medical-blue)] font-bold flex items-center justify-center flex-shrink-0 mr-4">4</div>
                <div>
                  <h3 className="font-semibold text-lg">Прийдіть на консультацію</h3>
                  <p className="text-slate-600">За 15–20 хвилин до призначеного часу для оформлення картки.</p>
                </div>
              </div>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6">Що взяти з собою</h2>
            <ul className="space-y-3 bg-white border rounded-xl p-6 shadow-sm">
              {[
                "Паспорт громадянина України.",
                "Направлення на обстеження або консультацію.",
                "Медична документація.",
                "Виписки з лікарень, якщо є.",
                "Результати ЕКГ, ЕхоКГ, КТ, МРТ, УЗД, якщо є.",
                "Рентгенографія органів грудної порожнини, якщо вона потрібна.",
                "Результати загального аналізу крові, біохімії, ревмопроб — для ревматологічного напряму."
              ].map((item, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <CheckCircle2 className="w-6 h-6 text-green-500 flex-shrink-0 mt-0.5" />
                  <span className="text-slate-700 leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <div className="flex gap-4">
              <AlertTriangle className="w-8 h-8 text-amber-500 flex-shrink-0" />
              <div>
                <h3 className="font-bold text-amber-800 text-lg mb-2">Увага: важливі обмеження</h3>
                <ul className="list-disc pl-5 space-y-2 text-amber-900">
                  <li>Прийом проводиться тільки для дорослих пацієнтів <strong>від 18 років</strong>.</li>
                  <li>Консультація вагітних проводиться виключно <strong>до 20 тижнів</strong> вагітності.</li>
                </ul>
              </div>
            </div>
          </section>
        </div>

        <div className="lg:col-span-1">
          <div className="sticky top-24 space-y-8">
            <div className="bg-white border rounded-xl shadow-sm p-6">
              <h3 className="text-xl font-bold mb-6">Контакти поліклініки</h3>
              <div className="space-y-4 mb-8 text-slate-700">
                <div className="flex items-start">
                  <Clock className="w-5 h-5 text-blue-700 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Графік роботи</p>
                    <p>{SITE_CONTACTS.schedule}</p>
                  </div>
                </div>
                <div className="flex items-start">
                  <Phone className="w-5 h-5 text-blue-700 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Телефон</p>
                    <ContactPhoneMenu className="mt-1 text-blue-700 hover:underline font-semibold" menuAlign="left" />
                  </div>
                </div>
                <div className="flex items-start">
                  <MapPin className="w-5 h-5 text-blue-700 mr-3 mt-1 flex-shrink-0" />
                  <div>
                    <p className="font-medium">Адреса</p>
                    <p>{SITE_CONTACTS.address}, м. Київ</p>
                  </div>
                </div>
              </div>
              <Link to="/contacts" className="block w-full mb-3">
                <Button variant="outline" className="w-full">Прокласти маршрут</Button>
              </Link>
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl shadow-sm p-6" id="booking-form">
              <h3 className="text-xl font-bold mb-6">Заявка на запис</h3>
              <div className="space-y-4">
                <div className="bg-white border border-slate-200 rounded-lg p-4">
                  <p className="font-semibold text-slate-900 mb-2">Онлайн-запис через Likary</p>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Натисніть кнопку нижче, щоб перейти на сервіс онлайн-запису. Дані для запису заповнюються безпосередньо на стороні сервісу.
                  </p>
                </div>
                <Button type="button" className="w-full mt-2 gap-2" onClick={handleLikariRedirect}>
                  Записатися через likari.in.ua
                  <ExternalLink className="w-4 h-4" />
                </Button>
                <p className="text-xs text-slate-500 leading-relaxed">
                  Якщо сервіс недоступний, зателефонуйте до реєстратури:{" "}
                  <ContactPhoneMenu className="font-bold text-blue-700 hover:underline" menuAlign="right" />
                  .
                </p>
              </div>
            </div>

            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 shadow-sm text-center">
              <h3 className="font-bold text-slate-800 text-lg mb-2">Не зручно заповнювати?</h3>
              <p className="text-slate-600 mb-5 text-sm">
                Зателефонуйте <ContactPhoneMenu className="font-bold text-blue-700 hover:underline" menuAlign="right" /> - відповімо за хвилину
              </p>
              
              {!showCallbackForm && !isCallbackSubmitted ? (
                <Button variant="outline" className="w-full border-blue-200 text-blue-800 bg-white hover:bg-blue-100 transition-colors" onClick={() => setShowCallbackForm(true)}>Замовити дзвінок</Button>
              ) : isCallbackSubmitted ? (
                <div className="bg-green-100 text-green-800 p-3 rounded-lg text-sm font-medium">
                  Дякуємо! Ми зателефонуємо вам найближчим часом.
                </div>
              ) : (
                <form onSubmit={handleCallbackSubmit} className="space-y-3 text-left">
                  <div>
                    <label htmlFor="cb_name" className="sr-only">Ім'я</label>
                    <input id="cb_name" required type="text" placeholder="Ваше ім'я" className="w-full border border-blue-200 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-shadow" value={callbackData.name} onChange={e => setCallbackData({...callbackData, name: e.target.value})} />
                  </div>
                  <div>
                    <label htmlFor="cb_phone" className="sr-only">Телефон</label>
                    <input id="cb_phone" required type="tel" placeholder="Номер телефону" className="w-full border border-blue-200 rounded-md p-2 text-sm focus:ring-2 focus:ring-blue-500 outline-none transition-shadow" value={callbackData.phone} onChange={e => setCallbackData({...callbackData, phone: e.target.value})} />
                  </div>
                  <div className="flex gap-2">
                    <Button type="submit" className="flex-1 bg-blue-700 hover:bg-blue-800 text-white">Відправити</Button>
                    <Button type="button" variant="ghost" className="px-3 text-slate-600 hover:bg-blue-100" onClick={() => setShowCallbackForm(false)}>✕</Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
