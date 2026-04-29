import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { Button } from "../components/ui/Button";
import { ContactPhoneMenu } from "../components/ContactPhoneMenu";
import { SITE_CONTACTS } from "../data/site";

export const ContactsPage = () => {
  const mapAddress = `${SITE_CONTACTS.cityLine}, ${SITE_CONTACTS.address}`;
  const mapEmbedUrl = `https://maps.google.com/maps?hl=uk&q=${encodeURIComponent(mapAddress)}&z=16&output=embed`;

  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)] mb-8">Контакти</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          <div className="bg-white border rounded-xl shadow-sm p-8 space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 text-[var(--color-medical-blue)]">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Адреса</h3>
                <p className="text-slate-600">{SITE_CONTACTS.address}<br/>{SITE_CONTACTS.cityLine}</p>
                <a href={SITE_CONTACTS.mapHref} target="_blank" rel="noopener noreferrer" className="inline-block mt-2 text-[var(--color-medical-teal)] font-medium hover:underline">Відкрити на карті</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 text-[var(--color-medical-blue)]">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Телефон реєстратури</h3>
                <ContactPhoneMenu className="text-slate-600 text-lg font-medium hover:text-[var(--color-medical-blue)] hover:underline" menuAlign="left" />
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 text-[var(--color-medical-blue)]">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Email</h3>
                <a href={`mailto:${SITE_CONTACTS.email}`} className="text-slate-600 hover:text-[var(--color-medical-blue)] hover:underline">{SITE_CONTACTS.email}</a>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0 text-[var(--color-medical-blue)]">
                <Clock className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg mb-1">Графік роботи</h3>
                <p className="text-slate-600">{SITE_CONTACTS.schedule}<br/>Субота - Неділя: вихідні</p>
              </div>
            </div>
            
            <div className="pt-4 border-t">
              <Button className="w-full flex items-center justify-center" onClick={() => window.open(SITE_CONTACTS.mapHref, "_blank")}><MapPin className="w-4 h-4 mr-2" /> Прокласти маршрут</Button>
            </div>
          </div>
        </div>

        <div>
          <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
            <div className="p-6 border-b">
              <h2 className="text-2xl font-bold mb-2">Карта проїзду</h2>
              <p className="text-slate-600">
                Інститут кардіології, клінічної та регенеративної медицини імені М.Д.Стражеско
              </p>
            </div>
            <div className="h-[440px] bg-slate-100">
              <iframe
                src={mapEmbedUrl}
                title="Google карта розташування інституту"
                width="100%"
                height="100%"
                className="h-full w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
            <div className="p-5 border-t flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
              <div className="flex items-start gap-3 text-sm text-slate-600">
                <MapPin className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
                <span>
                  {SITE_CONTACTS.address}, {SITE_CONTACTS.cityLine}
                </span>
              </div>
              <Button className="sm:w-auto w-full" onClick={() => window.open(SITE_CONTACTS.mapHref, "_blank")}>
                Відкрити в Google Maps
              </Button>
            </div>
          </div>
        </div>
      </div>

      <section>
        <h2 className="text-2xl font-bold mb-6">Куди звертатися з питаннями?</h2>
        <div className="bg-white border rounded-xl overflow-hidden shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-slate-50 border-b">
                  <th className="p-4 font-semibold text-slate-700">Питання пацієнта</th>
                  <th className="p-4 font-semibold text-slate-700">Відділ / Підрозділ</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b hover:bg-slate-50">
                  <td className="p-4 font-medium text-[var(--color-medical-blue)]">Записатися на консультацію</td>
                  <td className="p-4 text-slate-700 font-bold">Реєстратура</td>
                </tr>
                <tr className="border-b hover:bg-slate-50">
                  <td className="p-4 font-medium text-[var(--color-medical-blue)]">Перенести запис</td>
                  <td className="p-4 text-slate-700 font-bold">Реєстратура</td>
                </tr>
                <tr className="border-b hover:bg-slate-50">
                  <td className="p-4 font-medium text-[var(--color-medical-blue)]">Питання щодо госпіталізації</td>
                  <td className="p-4 text-slate-700">Консультативна поліклініка / профільне відділення</td>
                </tr>
                <tr className="border-b hover:bg-slate-50">
                  <td className="p-4 font-medium text-[var(--color-medical-blue)]">Питання щодо оплати та тарифів</td>
                  <td className="p-4 text-slate-700">Каса / Бухгалтерія</td>
                </tr>
                <tr className="border-b hover:bg-slate-50">
                  <td className="p-4 font-medium text-[var(--color-medical-blue)]">Питання щодо медичної документації та довідок</td>
                  <td className="p-4 text-slate-700">Реєстратура</td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="p-4 font-medium text-[var(--color-medical-blue)]">Питання щодо офіційного звернення або скарги</td>
                  <td className="p-4 text-slate-700">Приймальня адміністрації</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
};
