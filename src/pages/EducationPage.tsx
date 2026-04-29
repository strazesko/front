import { Link } from "react-router-dom";
import { ArrowRight, BookOpen, FileText, GraduationCap } from "lucide-react";
import { EDUCATION_SECTIONS } from "../data/site";

export const EducationPage = () => {
  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10 mb-10 items-end">
        <div>
          <p className="text-sm uppercase tracking-widest font-bold text-blue-700 mb-3">Освітні та наукові матеріали</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)] mb-4">Освіта та наука</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Розділ перенесено зі старого сайту і розкладено на окремі сторінки. Кожен напрям має короткий опис, ключові вимоги, документи та примітки для редакторської перевірки.
          </p>
        </div>
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
          <div className="flex items-center gap-3 mb-3">
            <div className="w-10 h-10 rounded-lg bg-white text-blue-700 flex items-center justify-center">
              <GraduationCap className="w-6 h-6" />
            </div>
            <h2 className="font-bold text-slate-900">Навігація</h2>
          </div>
          <p className="text-sm text-slate-600">Обирайте напрям, щоб відкрити структуровану сторінку з матеріалами старого WordPress-архіву.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {EDUCATION_SECTIONS.map((section) => (
          <Link
            to={`/education/${section.slug}`}
            key={section.slug}
            className="group bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:border-blue-300 hover:shadow-md transition-all"
          >
            <div className="flex items-start gap-4">
              <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center flex-shrink-0">
                {section.slug.includes("dokument") || section.slug.includes("rekomend") ? <FileText className="w-6 h-6" /> : <BookOpen className="w-6 h-6" />}
              </div>
              <div className="min-w-0">
                <h2 className="text-lg font-bold text-slate-900 mb-2">{section.title}</h2>
                <p className="text-sm text-slate-600 leading-relaxed mb-4">{section.summary}</p>
                <span className="inline-flex items-center gap-2 text-blue-700 text-sm font-bold group-hover:gap-3 transition-all">
                  Відкрити сторінку
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};
