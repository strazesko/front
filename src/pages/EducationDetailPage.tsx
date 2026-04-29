import { Link, useParams } from "react-router-dom";
import { ArrowLeft, ExternalLink, FileText, GraduationCap, Info } from "lucide-react";
import { Button } from "../components/ui/Button";
import { ContactPhoneMenu } from "../components/ContactPhoneMenu";
import { EDUCATION_SECTIONS } from "../data/site";

export const EducationDetailPage = () => {
  const { slug } = useParams();
  const section = EDUCATION_SECTIONS.find((item) => item.slug === slug);

  if (!section) {
    return (
      <div className="container mx-auto px-4 max-w-3xl py-16">
        <Link to="/education" className="inline-flex items-center gap-2 text-blue-700 font-semibold mb-8 hover:underline">
          <ArrowLeft className="w-4 h-4" />
          До розділу освіти
        </Link>
        <h1 className="text-3xl font-bold text-slate-900 mb-4">Напрям не знайдено</h1>
        <p className="text-slate-600 mb-6">Можливо, сторінка була перенесена або ще не додана до нового сайту.</p>
        <Link to="/education">
          <Button>Переглянути всі напрями</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <Link to="/education" className="inline-flex items-center gap-2 text-blue-700 font-semibold mb-8 hover:underline">
        <ArrowLeft className="w-4 h-4" />
        До розділу освіти
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-10">
        <article>
          <section className="bg-blue-50 border border-blue-100 rounded-xl p-6 md:p-8 mb-8">
            <div className="flex items-start gap-4 mb-5">
              <div className="w-12 h-12 rounded-xl bg-white text-blue-700 flex items-center justify-center flex-shrink-0">
                <GraduationCap className="w-7 h-7" />
              </div>
              <div>
                <p className="text-sm uppercase tracking-widest font-bold text-blue-700 mb-2">Освіта та наука</p>
                <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)]">{section.title}</h1>
              </div>
            </div>
            <p className="text-lg text-slate-700 leading-relaxed mb-4">{section.summary}</p>
            <p className="text-sm font-semibold text-slate-600">{section.audience}</p>
          </section>

          <section className="bg-white border border-slate-200 rounded-xl p-6 mb-8">
            <h2 className="text-xl font-bold text-slate-900 mb-4">Ключова інформація</h2>
            <div className="space-y-3">
              {section.highlights.map((item) => (
                <div key={item} className="flex gap-3 text-slate-700">
                  <Info className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </section>

          <div className="space-y-6">
            {section.blocks.map((block) => (
              <section key={block.title} className="bg-white border border-slate-200 rounded-xl p-6">
                <h2 className="text-xl font-bold text-slate-900 mb-4">{block.title}</h2>
                <ul className="space-y-3 text-slate-700">
                  {block.items.map((item) => (
                    <li key={item} className="pl-4 border-l-2 border-blue-200">
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </article>

        <aside className="space-y-5">
          {section.documents && (
            <div className="bg-white border border-slate-200 rounded-xl p-6">
              <h2 className="text-lg font-bold text-slate-900 mb-4">Документи і посилання</h2>
              <div className="space-y-3">
                {section.documents.map((document) =>
                  document.href ? (
                    <a
                      key={`${document.title}-${document.href}`}
                      href={document.href}
                      target="_blank"
                      rel="noreferrer"
                      className="flex gap-3 rounded-lg border border-slate-200 p-3 hover:border-blue-300 hover:bg-blue-50 transition-colors"
                    >
                      {document.kind === "external" ? (
                        <ExternalLink className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
                      ) : (
                        <FileText className="w-5 h-5 text-blue-700 flex-shrink-0 mt-0.5" />
                      )}
                      <span>
                        <span className="block text-sm font-semibold text-slate-800">{document.title}</span>
                        {document.note && <span className="mt-1 block text-xs leading-relaxed text-slate-500">{document.note}</span>}
                      </span>
                    </a>
                  ) : (
                    <div key={document.title} className="flex gap-3 rounded-lg border border-slate-200 p-3 bg-slate-50">
                      <FileText className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="text-sm font-semibold text-slate-800">{document.title}</p>
                        {document.note && <p className="text-xs text-slate-500 mt-1">{document.note}</p>}
                      </div>
                    </div>
                  )
                )}
              </div>
            </div>
          )}

          <div className="bg-blue-700 text-white rounded-xl p-6 shadow-sm">
            <h2 className="text-xl font-bold mb-4 text-white">Потрібне уточнення?</h2>
            <p className="text-blue-50 mb-5">Для вступу, документів або офіційних строків краще уточнити інформацію в інституті перед поданням.</p>
            <ContactPhoneMenu
              label="Зателефонувати"
              className="w-full justify-center rounded-xl bg-white px-4 py-3 text-sm font-bold text-blue-800 shadow-none hover:bg-blue-50"
              menuAlign="right"
            />
          </div>

          <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex gap-3">
            <FileText className="w-5 h-5 text-slate-500 flex-shrink-0 mt-0.5" />
            <span className="text-sm text-slate-600">
              Контент структуровано зі старого WordPress-розділу. Архівне джерело: <span className="font-mono text-xs">{section.sourceSlug}</span>
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
};
