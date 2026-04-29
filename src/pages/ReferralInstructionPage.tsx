import { Link } from "react-router-dom";
import { ArrowLeft, Smartphone, FileText, CheckSquare } from "lucide-react";
import { Button } from "../components/ui/Button";

export const ReferralInstructionPage = () => {
  return (
    <div className="bg-slate-50 min-h-screen pb-16">
      <div className="bg-white border-b sticky top-0 z-30">
        <div className="container mx-auto px-4 py-4 flex items-center">
          <Link to="/nszu" className="text-slate-500 hover:text-blue-700 transition-colors flex items-center gap-2 font-medium">
            <ArrowLeft className="w-5 h-5" /> Назад до НСЗУ
          </Link>
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-3xl mt-12 text-slate-800">
        <div className="mb-10 text-center">
          <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Як отримати електронне направлення</h1>
          <p className="text-lg text-slate-600">Покрокова інструкція для пацієнтів</p>
        </div>

        <div className="space-y-8">
          {/* Step 1 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                1
              </div>
              <div className="pt-2">
                <h2 className="text-xl font-bold text-slate-900 mb-2">Зверніться до сімейного лікаря</h2>
                <p className="text-slate-600 font-medium leading-relaxed">
                  Зателефонуйте своєму сімейному лікарю, з яким у вас укладено декларацію, або запишіться на прийом. Ви також можете звернутися до кардіолога у вашій місцевій поліклініці.
                </p>
              </div>
            </div>
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex items-center justify-center mb-2">
               <FileText className="w-16 h-16 text-slate-300" />
            </div>
          </div>

          {/* Step 2 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                2
              </div>
              <div className="pt-2">
                <h2 className="text-xl font-bold text-slate-900 mb-2">Попросіть направлення на консультацію</h2>
                <p className="text-slate-600 font-medium leading-relaxed">
                  Повідомте лікаря, що вам потрібна консультація кардіолога або ревматолога в Інституті кардіології, клінічної та регенеративної медицини імені М.Д.Стражеско. Лікар має створити електронне направлення в системі eHealth.
                </p>
              </div>
            </div>
          </div>

          {/* Step 3 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-start gap-4 mb-6">
              <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                3
              </div>
              <div className="pt-2">
                <h2 className="text-xl font-bold text-slate-900 mb-2">Отримайте СМС з кодом (16 цифр/букв)</h2>
                <p className="text-slate-600 font-medium leading-relaxed">
                  Після створення направлення, на ваш мобільний телефон, прив'язаний до декларації, прийде SMS-повідомлення зі спеціальним 16-значним кодом (наприклад, <code>XXXX-XXXX-XXXX-XXXX</code>).
                </p>
              </div>
            </div>
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-6 flex flex-col md:flex-row items-center gap-6 justify-center">
               <Smartphone className="w-20 h-20 text-blue-300 flex-shrink-0" />
               <div className="bg-white p-4 rounded-lg shadow-sm border border-slate-200 text-sm font-mono text-slate-600 max-w-[250px]">
                 <p className="mb-2 font-sans font-bold text-slate-900">eHealth повідомлення</p>
                 <p>Вам створено направлення на консультацію кардіолога.</p>
                 <p className="mt-2 text-blue-700 font-bold bg-blue-50 p-1 text-center border border-dashed border-blue-200 rounded">59GA-1B4M-X82V-P2Q0</p>
               </div>
            </div>
          </div>

          {/* Step 4 */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
            <div className="flex items-start gap-4 mb-2">
              <div className="bg-blue-100 text-blue-700 w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl flex-shrink-0">
                4
              </div>
              <div className="pt-2">
                <h2 className="text-xl font-bold text-slate-900 mb-2">Запишіться на прийом</h2>
                <p className="text-slate-600 font-medium leading-relaxed">
                  Зателефонуйте в реєстратуру або запишіться онлайн. Під час запису повідомте номер електронного направлення, або покажіть СМС адміністратору в день прийому.
                </p>
              </div>
            </div>
            <div className="mt-6 flex justify-center pb-2">
               <Link to="/patients/appointment">
                 <Button size="lg" className="flex items-center gap-2"><CheckSquare className="w-5 h-5"/> Перейти до запису на прийом</Button>
               </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};
