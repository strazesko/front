import { Link } from "react-router-dom";
import { Button } from "../components/ui/Button";
import { ContactPhoneMenu } from "../components/ContactPhoneMenu";
import { SITE_CONTACTS } from "../data/site";

const FAQS = [
  {
    category: "Загальні питання та запис",
    questions: [
      {
        q: "Чи потрібне направлення?",
        a: "Для отримання консультації бажано мати направлення від сімейного або лікуючого лікаря. За наявності електронного направлення можливе часткове або повне покриття послуг програмою медичних гарантій (НСЗУ)."
      },
      {
        q: "Чи можна звернутися без направлення?",
        a: "Так, ви можете звернутися без направлення, але в такому випадку всі консультативні та діагностичні послуги будуть надаватися на платній основі згідно з тарифами Інституту."
      },
      {
        q: "Як записатися онлайн?",
        a: "Ви можете залишити заявку на сторінці 'Контакти' або 'Як потрапити на прийом'. Після цього адміністратор зв’яжеться з вами для підтвердження дати та часу. Також ви завжди можете записатися за телефоном реєстратури."
      },
      {
        q: "Як перенести запис?",
        a: `Для перенесення або скасування запису, будь ласка, зателефонуйте до реєстратури: ${SITE_CONTACTS.phone}.`
      },
      {
        q: "Чи приймає Інститут дітей?",
        a: "Ні, консультативна поліклініка та стаціонар Інституту здійснюють прийом виключно дорослих пацієнтів (від 18 років)."
      },
      {
        q: "Чи приймають вагітних?",
        a: "Консультація вагітних жінок проводиться нашими спеціалістами виключно до 20 тижнів вагітності."
      }
    ]
  },
  {
    category: "Документи та підготовка",
    questions: [
      {
        q: "Які документи потрібно взяти на консультацію?",
        a: "Вам обов'язково знадобляться: паспорт громадянина України, направлення (якщо є), а також медична документація (виписки, результати попередніх аналізів, ЕКГ, ЕхоКГ)."
      },
      {
        q: "Які обстеження бажано мати з собою?",
        a: "Для кардіолога бажано мати свіжу ЕКГ (до 1 міс.), УЗД серця (до 6 міс.), аналізи крові. Для ревматолога — загальний аналіз крові, біохімію, ревмопроби, рентген уражених суглобів."
      },
      {
        q: "Як підготуватися до госпіталізації?",
        a: "Для госпіталізації вам знадобиться направлення, паспорт та результати стандартного переліку аналізів. Детальну інформацію дивіться на сторінці 'Госпіталізація'."
      },
      {
        q: "Чи можна отримати висновок лікаря після консультації?",
        a: "Так, після кожної консультації пацієнту видається офіційний консультативний висновок із рекомендаціями щодо подальшої діагностики та лікування."
      }
    ]
  },
  {
    category: "Організаційні питання",
    questions: [
      {
        q: "Чи можна отримати допомогу безоплатно?",
        a: "Частина послуг може надаватися безоплатно в рамках програми медичних гарантій (договорів з НСЗУ) за умови наявності електронного направлення та актуального фінансування."
      },
      {
        q: "Де подивитися ціни?",
        a: "Всі тарифи на платні послуги розміщені на сторінці 'Платні послуги та ціни'. Їх можна переглянути онлайн або завантажити."
      },
      {
        q: "Чи можна приїхати без попереднього запису?",
        a: "Ми наполегливо рекомендуємо записуватися заздалегідь, щоб уникнути черг і гарантувати прийом. Прийом без запису можливий лише за наявності вільних місць у лікаря."
      },
      {
        q: "Де знаходиться консультативна поліклініка?",
        a: `Ми знаходимося за адресою: ${SITE_CONTACTS.address}, ${SITE_CONTACTS.cityLine}. Детальну карту та маршрути можна знайти в розділі 'Контакти'.`
      },
      {
        q: "Куди звертатися зі скаргою або пропозицією?",
        a: "Офіційні звернення, скарги чи пропозиції приймаються у приймальні адміністрації Інституту (в письмовій або електронній формі)."
      }
    ]
  }
];

export const FaqPage = () => {
  return (
    <div className="container mx-auto px-4 max-w-4xl py-12">
      <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)] mb-4 text-center md:text-left">Часті питання</h1>
      <p className="text-lg text-slate-600 mb-10 text-center md:text-left">
        Відповіді на найбільш поширені питання пацієнтів.
      </p>

      <div className="space-y-10">
        {FAQS.map((group, groupIdx) => (
          <section key={groupIdx}>
            <h2 className="text-2xl font-bold mb-6 pb-2 border-b">{group.category}</h2>
            <div className="space-y-4">
              {group.questions.map((faq, idx) => (
                <details key={idx} className="group border rounded-xl bg-white shadow-sm [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer items-center justify-between gap-1.5 p-5 font-semibold text-slate-800">
                    <span className="text-lg">{faq.q}</span>
                    <span className="shrink-0 transition duration-300 group-open:-rotate-180 bg-blue-50 text-[var(--color-medical-blue)] rounded-full p-1 border">
                      <svg xmlns="http://www.w3.org/2000/svg" className="size-5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 010-1.414z" clipRule="evenodd" />
                      </svg>
                    </span>
                  </summary>

                  <div className="px-5 pb-5 pt-0 text-slate-600 leading-relaxed font-medium">
                    <p>{faq.a}</p>
                  </div>
                </details>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-16 bg-blue-50 border border-blue-100 rounded-xl p-8 text-center flex flex-col items-center">
        <h3 className="text-xl font-bold mb-3 text-[var(--color-medical-blue)]">Не знайшли відповіді на своє питання?</h3>
        <p className="text-slate-600 mb-6 max-w-lg">
          Наші адміністратори завжди готові допомогти вам розібратися у всіх деталях перебування в Інституті.
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link to="/contacts">
            <Button>Зв'язатися з реєстратурою</Button>
          </Link>
          <ContactPhoneMenu
            label={`Зателефонувати: ${SITE_CONTACTS.phone}`}
            className="h-10 rounded-xl border-2 border-slate-200 bg-white px-4 py-2 text-sm font-bold text-slate-800 hover:border-blue-300"
            menuAlign="right"
          />
        </div>
      </div>
    </div>
  );
};
