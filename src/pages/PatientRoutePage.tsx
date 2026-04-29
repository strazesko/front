import { FileText, CreditCard, Activity, HelpCircle, AlertOctagon } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";

export const PatientRoutePage = () => {
  return (
    <div className="container mx-auto px-4 max-w-5xl py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)] mb-8 text-center">Оберіть вашу ситуацію</h1>
      <p className="text-lg text-slate-600 mb-12 text-center max-w-2xl mx-auto">
        Ми допоможемо вам знайти правильний алгоритм дій залежно від вашої потреби.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-start hover:shadow-md transition-shadow">
          <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center text-[var(--color-medical-blue)] mb-4">
            <FileText className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold mb-2 text-slate-800">Я маю направлення від лікаря</h2>
          <p className="text-slate-600 mb-6 flex-1">
            Підготуйте документи, запишіться на консультацію та прийдіть у визначений час.
            Консультація за направленням може бути безоплатною (за програмою НСЗУ).
          </p>
          <Link to="/patients/appointment" className="w-full">
            <Button className="w-full">Що робити далі</Button>
          </Link>
        </div>

        <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-start hover:shadow-md transition-shadow">
          <div className="bg-teal-50 w-12 h-12 rounded-xl flex items-center justify-center text-[var(--color-medical-teal)] mb-4">
            <CreditCard className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold mb-2 text-slate-800">Я хочу платну консультацію</h2>
          <p className="text-slate-600 mb-6 flex-1">
            Ви можете звернутися без медичного направлення, якщо бажана послуга надається платно 
            згідно з тарифами Інституту.
          </p>
          <Link to="/prices" className="w-full">
            <Button variant="outline" className="w-full">Записатися платно</Button>
          </Link>
        </div>

        <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-start hover:shadow-md transition-shadow">
          <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center text-[var(--color-medical-blue)] mb-4">
            <Activity className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold mb-2 text-slate-800">Мене направляють на госпіталізацію</h2>
          <p className="text-slate-600 mb-6 flex-1">
            Дізнайтеся, як проходить планова госпіталізація, які документи та аналізи 
            потрібні для оформлення у стаціонар.
          </p>
          <Link to="/patients/hospitalization" className="w-full">
            <Button className="w-full">Інструкція з госпіталізації</Button>
          </Link>
        </div>

        <div className="bg-white border rounded-xl p-6 shadow-sm flex flex-col items-start hover:shadow-md transition-shadow">
          <div className="bg-slate-100 w-12 h-12 rounded-xl flex items-center justify-center text-slate-600 mb-4">
            <HelpCircle className="w-6 h-6" />
          </div>
          <h2 className="text-xl font-bold mb-2 text-slate-800">Я не знаю, до якого лікаря звернутися</h2>
          <p className="text-slate-600 mb-6 flex-1">
            Зателефонуйте до реєстратури або залиште заявку онлайн, і наші фахівці допоможуть вам обрати правильний напрям.
          </p>
          <Link to="/contacts" className="w-full">
            <Button variant="outline" className="w-full">Зв’язатися</Button>
          </Link>
        </div>
      </div>

      <div className="mt-6 bg-red-50 border border-red-200 rounded-xl p-6 flex flex-col sm:flex-row items-center sm:items-start gap-4">
        <div className="bg-red-100 w-12 h-12 rounded-full flex items-center justify-center text-red-600 flex-shrink-0">
          <AlertOctagon className="w-6 h-6" />
        </div>
        <div className="text-center sm:text-left flex-1">
          <h2 className="text-xl font-bold mb-2 text-red-800">Мені потрібна невідкладна допомога</h2>
          <p className="text-red-700 mb-4">
            Якщо ваш стан гострий, раптовий (наприклад, сильний біль у серці, задишка) або 
            терміново загрожує життю, негайно звертайтеся до екстреної медичної допомоги.
          </p>
          <a href="tel:103">
            <Button className="bg-red-600 hover:bg-red-700 text-white w-full sm:w-auto">Викликати швидку (103)</Button>
          </a>
        </div>
      </div>
    </div>
  );
};
