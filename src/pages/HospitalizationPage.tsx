import { Link } from "react-router-dom";
import { CheckCircle2, ExternalLink, FileText, Info } from "lucide-react";

const officialDocuments = [
  {
    title: "Порядок направлення пацієнтів",
    description:
      "Наказ МОЗ України від 28.02.2020 № 586. Чинний порядок направлення пацієнтів до закладів охорони здоров'я та ФОП, які надають медичну допомогу відповідного виду.",
    href: "https://zakon.rada.gov.ua/go/z0235-20",
  },
  {
    title: "Перелік платних медичних послуг",
    description:
      "Постанова Кабінету Міністрів України від 17.09.1996 № 1138. Офіційний перелік платних послуг у державних і комунальних закладах охорони здоров'я.",
    href: "https://zakon.rada.gov.ua/go/1138-96-%D0%BF",
  },
  {
    title: "Договори за Програмою медичних гарантій",
    description:
      "Офіційний дашборд НСЗУ з укладеними договорами про медичне обслуговування населення за Програмою медичних гарантій.",
    href: "https://edata.e-health.gov.ua/e-data/dashboard/pmg-contracts",
  },
];

export const HospitalizationPage = () => {
  return (
    <div className="container mx-auto px-4 max-w-4xl py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)] mb-8">Госпіталізація</h1>
      
      <div className="space-y-12 text-slate-800">
        <section className="bg-blue-50 border border-blue-100 rounded-xl p-6 text-[var(--color-medical-blue)]">
          <p className="text-lg leading-relaxed">
            Госпіталізація може бути плановою або невідкладною. Планова госпіталізація зазвичай відбувається 
            після консультації лікаря Інституту та за наявності необхідних документів.
          </p>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">Як проходить планова госпіталізація</h2>
          <div className="space-y-4">
            {[
              "Отримайте направлення від лікаря.",
              "Запишіться на консультацію до фахівця Інституту.",
              "Пройдіть консультацію спеціаліста.",
              "Отримайте рішення щодо госпіталізації.",
              "Підготуйте документи та необхідні актуальні аналізи.",
              "Прибудьте у приймальне відділення у визначену дату."
            ].map((step, i) => (
              <div key={i} className="flex bg-white border rounded-xl p-4 shadow-sm items-center">
                <div className="w-10 h-10 rounded-full bg-blue-100 text-[var(--color-medical-blue)] font-bold flex items-center justify-center flex-shrink-0 mr-4">
                  {i + 1}
                </div>
                <p className="font-medium text-lg">{step}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-bold mb-6">Що взяти на госпіталізацію</h2>
          <div className="bg-white border rounded-xl p-6 shadow-sm">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {[
                "Паспорт громадянина України",
                "Електронне або паперове направлення",
                "Декларація з сімейним лікарем (якщо потрібно)",
                "Результати аналізів (згідно з переліком)",
                "Попередні медичні виписки",
                "Список ліків, які пацієнт приймає постійно",
                "Результати інструментальних обстежень (ЕКГ, ЕхоКГ тощо)",
                "Особисті речі (одяг, взуття, предмети гігієни)"
              ].map((item, i) => (
                <li key={i} className="flex gap-3 items-start">
                  <CheckCircle2 className="w-5 h-5 text-[var(--color-medical-teal)] flex-shrink-0 mt-0.5" />
                  <span className="font-medium">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-green-50 border border-green-200 rounded-xl p-6">
            <h3 className="font-bold text-green-900 text-xl mb-4">Що безоплатно</h3>
            <p className="text-green-800 leading-relaxed mb-4">
              Частина медичних послуг може надаватися безоплатно відповідно до чинних договорів, 
              державних програм або програми медичних гарантій (за пакетами НСЗУ).
            </p>
            <p className="text-green-800 leading-relaxed font-medium">
              Умови залежать від виду допомоги, наявності електронного направлення та актуальних правил фінансування на момент госпіталізації.
            </p>
          </div>

          <div className="bg-amber-50 border border-amber-200 rounded-xl p-6">
            <h3 className="font-bold text-amber-900 text-xl mb-4">Що може бути платним</h3>
            <ul className="space-y-2 text-amber-800 list-disc pl-5 font-medium">
              <li>Послуги без медичного направлення;</li>
              <li>Послуги, що не входять до програми медичних гарантій НСЗУ;</li>
              <li>Перебування в покращених палатах стаціонару (за бажанням);</li>
              <li>Додаткові обстеження та аналізи за бажанням пацієнта (поза протоколом лікування основного захворювання).</li>
            </ul>
            <div className="mt-4 pt-4 border-t border-amber-200">
              <Link to="/prices" className="text-[var(--color-medical-blue)] hover:underline font-semibold flex items-center">
                <FileText className="w-4 h-4 mr-1" /> Дивитися ціни та тарифи
              </Link>
            </div>
          </div>
        </section>

        <section className="mt-16 pt-8 border-t border-slate-200 pb-16">
          <h2 className="text-xl font-bold mb-4 flex items-center text-slate-600">
            <Info className="w-5 h-5 mr-2" /> Офіційні документи та нормативні підстави
          </h2>
          <div className="bg-slate-50 rounded-lg p-4 text-sm text-slate-600 space-y-3">
            {officialDocuments.map((document) => (
              <a
                key={document.href}
                href={document.href}
                target="_blank"
                rel="noreferrer"
                className="block rounded-lg border border-slate-200 bg-white p-4 transition-colors hover:border-blue-300 hover:bg-blue-50"
              >
                <span className="mb-1 flex items-center gap-2 font-bold text-[var(--color-medical-blue)]">
                  {document.title}
                  <ExternalLink className="h-4 w-4" />
                </span>
                <span className="block leading-relaxed">{document.description}</span>
              </a>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};
