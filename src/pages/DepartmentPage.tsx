import { Link, useParams } from "react-router-dom";
import { ArrowLeft, CheckCircle2, FileText, ImageIcon, Stethoscope } from "lucide-react";
import { Button } from "../components/ui/Button";
import { ContactPhoneMenu } from "../components/ContactPhoneMenu";
import { DEPARTMENTS, SITE_CONTACTS } from "../data/site";

const categoryLabel = {
  clinical: "Клінічне відділення",
  expert: "Експертний центр",
  science: "Науковий відділ",
};

export const DepartmentPage = () => {
  const { slug } = useParams();
  const department = DEPARTMENTS.find((item) => item.slug === slug);

  if (!department) {
    return (
      <div className="container mx-auto px-4 max-w-3xl py-16">
        <Link to="/services" className="inline-flex items-center gap-2 text-blue-700 font-semibold mb-8 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          До відділень
        </Link>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Підрозділ не знайдено</h1>
        <p className="text-slate-600 mb-6">Можливо, сторінка була перенесена або ще не додана до нового сайту.</p>
        <Link to="/services">
          <Button>Переглянути всі відділення</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <Link to="/services" className="inline-flex items-center gap-2 text-blue-700 font-semibold mb-8 hover:underline">
        <ArrowLeft className="w-4 h-4" />
        До відділень
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10">
        <article className="min-w-0">
          <section className="grid grid-cols-1 md:grid-cols-[1fr_300px] gap-8 items-start mb-10">
            <div>
              <p className="text-sm uppercase tracking-widest font-bold text-blue-700 mb-3">{categoryLabel[department.category]}</p>
              <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)] mb-5">{department.title}</h1>
              <p className="text-lg text-slate-700 leading-relaxed">{department.summary}</p>
            </div>

            {department.heroImage && (
              <figure className="rounded-xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm">
                <img src={department.heroImage} alt={department.title} className="w-full h-72 object-cover" loading="eager" />
              </figure>
            )}
          </section>

          {department.head && (
            <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mb-8">
              <p className="text-sm text-blue-800 font-bold mb-1">Керівник / науковий керівник</p>
              <p className="font-bold text-slate-900">{department.head}</p>
            </div>
          )}

          {department.facts && (
            <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              {department.facts.map((fact) => (
                <div key={`${fact.label}-${fact.value}`} className="bg-white border border-slate-200 rounded-xl p-4">
                  <p className="text-xs uppercase tracking-wider font-bold text-slate-500 mb-2">{fact.label}</p>
                  <p className="text-lg font-bold text-slate-900">{fact.value}</p>
                </div>
              ))}
            </section>
          )}

          <section className="bg-white border border-slate-200 rounded-xl p-6 mb-8">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-700 flex items-center justify-center">
                <Stethoscope className="w-5 h-5" />
              </div>
              <h2 className="text-xl font-bold text-slate-900">Основні напрями</h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(department.focusAreas ?? []).map((item) => (
                <div key={item} className="flex gap-3 text-slate-700">
                  <CheckCircle2 className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {department.diagnostics && (
              <section className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Діагностика</h2>
                <ul className="space-y-3 text-slate-700">
                  {department.diagnostics.map((item) => (
                    <li key={item} className="pl-4 border-l-2 border-blue-200">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {department.treatments && (
              <section className="bg-slate-50 border border-slate-200 rounded-xl p-6">
                <h2 className="text-xl font-bold text-slate-900 mb-4">Лікування і супровід</h2>
                <ul className="space-y-3 text-slate-700">
                  {department.treatments.map((item) => (
                    <li key={item} className="pl-4 border-l-2 border-blue-200">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {department.gallery && department.gallery.length > 0 && (
            <section className="mb-8">
              <div className="flex items-center gap-3 mb-4">
                <ImageIcon className="w-5 h-5 text-blue-700" />
                <h2 className="text-xl font-bold text-slate-900">Фото з архіву відділення</h2>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {department.gallery.map((image, index) => (
                  <img
                    key={image}
                    src={image}
                    alt={`${department.title}: фото ${index + 1}`}
                    className="w-full aspect-[4/3] object-cover rounded-xl border border-slate-200 bg-slate-50"
                    loading="lazy"
                  />
                ))}
              </div>
            </section>
          )}

          <section className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Як звернутися</h2>
            <ol className="space-y-3 text-slate-700">
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0">1</span>
                <span>Зателефонуйте до реєстратури або залиште заявку на консультацію.</span>
              </li>
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0">2</span>
                <span>Підготуйте направлення, паспорт та наявну медичну документацію.</span>
              </li>
              <li className="flex gap-3">
                <span className="w-7 h-7 rounded-full bg-blue-100 text-blue-700 font-bold flex items-center justify-center flex-shrink-0">3</span>
                <span>Адміністратор допоможе уточнити профіль консультації та доступні дати.</span>
              </li>
            </ol>
          </section>
        </article>

        <aside className="space-y-5">
          <div className="bg-blue-700 text-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4 text-white">Запис до фахівця</h2>
            <p className="text-blue-50 mb-5">Для вибору правильного підрозділу краще мати направлення або короткий опис скарг.</p>
            <Link to="/patients/appointment" className="block">
              <Button className="w-full bg-white text-blue-800 hover:bg-blue-50 shadow-none">Записатися на консультацію</Button>
            </Link>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6">
            <h2 className="text-lg font-bold text-slate-900 mb-4">Контакти</h2>
            <div className="mb-3">
              <ContactPhoneMenu className="text-blue-700 font-bold hover:underline" iconClassName="w-5 h-5" menuAlign="left" showIcon />
            </div>
            <p className="text-sm text-slate-600">{SITE_CONTACTS.schedule}</p>
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex gap-3">
            <FileText className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-slate-600">
              Контент перенесено й скорочено зі старого сайту. Архівне джерело: <span className="font-mono text-xs">{department.sourceSlug}</span>
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};
