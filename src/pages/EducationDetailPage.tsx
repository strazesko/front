import { useMemo } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ExternalLink,
  FileText,
  GraduationCap,
  Info,
  ListChecks,
  Sparkles,
  Tag,
  Globe,
  ScrollText,
  Phone,
  BookOpen,
} from "lucide-react";
import { Button } from "../components/ui/Button";
import { ContactPhoneMenu } from "../components/ContactPhoneMenu";
import {
  EDUCATION_CATEGORIES,
  EDUCATION_SECTIONS,
  type EducationDocument,
} from "../data/site";

const KIND_LABEL: Record<NonNullable<EducationDocument["kind"]>, string> = {
  pdf: "PDF-документ",
  external: "Зовнішнє посилання",
  page: "Архівна сторінка",
};

const KIND_ICON: Record<NonNullable<EducationDocument["kind"]>, typeof FileText> = {
  pdf: FileText,
  external: Globe,
  page: ScrollText,
};

const KIND_ORDER: NonNullable<EducationDocument["kind"]>[] = ["pdf", "external", "page"];

const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-zа-яіїєґ0-9]+/giu, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60) || "block";

export const EducationDetailPage = () => {
  const { slug } = useParams();
  const section = EDUCATION_SECTIONS.find((item) => item.slug === slug);

  const blocksWithIds = useMemo(
    () => (section ? section.blocks.map((block, index) => ({ ...block, anchor: `block-${index}-${slugify(block.title)}` })) : []),
    [section]
  );

  const documentGroups = useMemo<{ label: string; Icon: typeof FileText; docs: EducationDocument[] }[]>(() => {
    if (!section?.documents || section.documents.length === 0) return [];
    if (section.groupDocumentsBy === "topic") {
      const order: string[] = [];
      const grouped = new Map<string, EducationDocument[]>();
      for (const doc of section.documents) {
        const topic = doc.topic ?? "Інші матеріали";
        if (!grouped.has(topic)) {
          grouped.set(topic, []);
          order.push(topic);
        }
        grouped.get(topic)!.push(doc);
      }
      return order.map((topic) => ({ label: topic, Icon: BookOpen, docs: grouped.get(topic)! }));
    }
    const grouped = new Map<NonNullable<EducationDocument["kind"]>, EducationDocument[]>();
    for (const doc of section.documents) {
      const kind = (doc.kind ?? "page") as NonNullable<EducationDocument["kind"]>;
      if (!grouped.has(kind)) grouped.set(kind, []);
      grouped.get(kind)!.push(doc);
    }
    return KIND_ORDER.filter((k) => grouped.has(k)).map((k) => ({
      label: KIND_LABEL[k],
      Icon: KIND_ICON[k],
      docs: grouped.get(k)!,
    }));
  }, [section]);

  const relatedSections = useMemo(() => {
    if (!section) return [];
    return EDUCATION_SECTIONS.filter(
      (item) => item.category === section.category && item.slug !== section.slug
    ).slice(0, 4);
  }, [section]);

  const category = section
    ? EDUCATION_CATEGORIES.find((cat) => cat.id === section.category)
    : undefined;

  if (!section) {
    return (
      <div className="container mx-auto px-4 max-w-3xl py-16">
        <Link
          to="/education"
          className="inline-flex items-center gap-2 text-[var(--color-action)] font-semibold mb-8 hover:underline"
        >
          <ArrowLeft className="w-4 h-4" />
          До розділу освіти
        </Link>
        <h1 className="mb-4">Напрям не знайдено</h1>
        <p className="text-slate-600 mb-6">
          Можливо, сторінка була перенесена або ще не додана до нового сайту.
        </p>
        <Link to="/education">
          <Button>Переглянути всі напрями</Button>
        </Link>
      </div>
    );
  }

  const totalDocs = section.documents?.length ?? 0;

  return (
    <div>
      <section className="bg-gradient-to-b from-blue-50 via-white to-white border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-6xl pt-10 pb-12">
          <nav aria-label="Хлібні крихти" className="text-sm text-slate-500 mb-6 flex flex-wrap items-center gap-x-2 gap-y-1">
            <Link to="/" className="hover:text-[var(--color-brand)] hover:underline">
              Головна
            </Link>
            <span className="text-slate-300">/</span>
            <Link to="/education" className="hover:text-[var(--color-brand)] hover:underline">
              Освіта та наука
            </Link>
            {category && (
              <>
                <span className="text-slate-300">/</span>
                <a
                  href={`/education#${category.id}`}
                  className="hover:text-[var(--color-brand)] hover:underline"
                >
                  {category.title}
                </a>
              </>
            )}
            <span className="text-slate-300">/</span>
            <span aria-current="page" className="text-slate-700 font-semibold">
              {section.title}
            </span>
          </nav>

          <div className="flex items-start gap-4 mb-5">
            <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 text-[var(--color-brand)] flex items-center justify-center flex-shrink-0 shadow-sm">
              <GraduationCap className="w-7 h-7" aria-hidden="true" />
            </div>
            <div>
              {category && (
                <p className="text-xs uppercase tracking-[0.2em] font-bold text-[var(--color-action)] mb-2">
                  {category.eyebrow} · {category.title}
                </p>
              )}
              <h1 className="mb-0">{section.title}</h1>
            </div>
          </div>

          <p className="text-lg text-slate-700 leading-relaxed max-w-3xl mb-5">{section.summary}</p>

          <p className="inline-flex items-start gap-2 bg-blue-50 border border-blue-100 text-[var(--color-brand-deep)] text-sm font-semibold px-4 py-2 rounded-full">
            <Tag className="w-4 h-4 mt-0.5 flex-shrink-0" aria-hidden="true" />
            <span>{section.audience}</span>
          </p>

          {section.stats && section.stats.length > 0 && (
            <dl className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-3">
              {section.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="bg-white border border-slate-200 rounded-xl p-4"
                >
                  <dt className="text-xs uppercase tracking-wider text-slate-500 font-bold mb-1">
                    {stat.label}
                  </dt>
                  <dd className="text-base lg:text-lg font-bold text-[var(--color-brand)] leading-snug">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl py-12">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-10">
          <article className="min-w-0">
            <section
              id="highlights"
              aria-labelledby="highlights-heading"
              className="bg-white border border-slate-200 rounded-2xl p-6 md:p-7 mb-8 shadow-[var(--shadow-card)] scroll-mt-24"
            >
              <div className="flex items-center gap-3 mb-4">
                <Sparkles className="w-5 h-5 text-[var(--color-action)]" aria-hidden="true" />
                <h2 id="highlights-heading" className="mb-0 text-xl">
                  Ключова інформація
                </h2>
              </div>
              <ul className="space-y-3">
                {section.highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-slate-700 leading-relaxed">
                    <Info
                      className="w-5 h-5 text-[var(--color-action)] flex-shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="space-y-6">
              {blocksWithIds.map((block) => (
                <section
                  key={block.anchor}
                  id={block.anchor}
                  aria-labelledby={`${block.anchor}-heading`}
                  className="bg-white border border-slate-200 rounded-2xl p-6 md:p-7 scroll-mt-24"
                >
                  <div className="flex items-center gap-3 mb-4">
                    <ListChecks className="w-5 h-5 text-[var(--color-brand)]" aria-hidden="true" />
                    <h2 id={`${block.anchor}-heading`} className="mb-0 text-xl">
                      {block.title}
                    </h2>
                  </div>
                  <ul className="space-y-2.5 text-slate-700">
                    {block.items.map((item) => (
                      <li
                        key={item}
                        className="pl-4 border-l-2 border-blue-100 leading-relaxed"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </section>
              ))}
            </div>

            {section.documents && section.documents.length > 0 && (
              <section
                id="documents"
                aria-labelledby="documents-heading"
                className="mt-8 bg-white border border-slate-200 rounded-2xl p-6 md:p-7 scroll-mt-24"
              >
                <div className="flex items-center gap-3 mb-2">
                  <FileText className="w-5 h-5 text-[var(--color-brand)]" aria-hidden="true" />
                  <h2 id="documents-heading" className="mb-0 text-xl">
                    Документи і посилання
                  </h2>
                </div>
                <p className="text-sm text-slate-500 mb-5">
                  Усього {totalDocs} {pluralizeDocs(totalDocs)}, згруповано {section.groupDocumentsBy === "topic" ? "за клінічною темою" : "за типом джерела"}.
                </p>

                <div className="space-y-6">
                  {documentGroups.map(({ label, Icon: GroupIcon, docs }) => {
                    return (
                      <div key={label}>
                        <div className="flex items-center gap-2 mb-3">
                          <GroupIcon className="w-4 h-4 text-slate-500" aria-hidden="true" />
                          <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wider mb-0">
                            {label}
                          </h3>
                          <span className="text-xs text-slate-400 font-semibold">{docs.length}</span>
                        </div>
                        <ul className="space-y-2">
                          {docs.map((document) => (
                            <li key={`${document.title}-${document.href ?? "no-href"}`}>
                              {document.href ? (
                                <a
                                  href={document.href}
                                  target="_blank"
                                  rel="noreferrer"
                                  className="flex gap-3 rounded-xl border border-slate-200 p-4 hover:border-[var(--color-action-ring)] hover:bg-blue-50/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action-ring)] focus-visible:ring-offset-2 transition-colors cursor-pointer group"
                                >
                                  {document.kind === "external" ? (
                                    <ExternalLink
                                      className="w-5 h-5 text-[var(--color-action)] flex-shrink-0 mt-0.5"
                                      aria-hidden="true"
                                    />
                                  ) : (
                                    <FileText
                                      className="w-5 h-5 text-[var(--color-action)] flex-shrink-0 mt-0.5"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span className="flex-1">
                                    <span className="flex items-center gap-2 flex-wrap">
                                      <span className="text-sm font-bold text-slate-800 group-hover:text-[var(--color-brand)] transition-colors">
                                        {document.title}
                                      </span>
                                      {document.year && (
                                        <span className="text-[11px] uppercase tracking-wider font-bold text-[var(--color-brand)] bg-blue-50 px-2 py-0.5 rounded-full">
                                          {document.year}
                                        </span>
                                      )}
                                    </span>
                                    {document.note && (
                                      <span className="mt-1.5 block text-xs leading-relaxed text-slate-500">
                                        {document.note}
                                      </span>
                                    )}
                                  </span>
                                  <ArrowRight
                                    className="w-4 h-4 text-slate-300 mt-1 flex-shrink-0 group-hover:text-[var(--color-action)] group-hover:translate-x-0.5 transition-all"
                                    aria-hidden="true"
                                  />
                                </a>
                              ) : (
                                <div className="flex gap-3 rounded-xl border border-dashed border-slate-300 p-4 bg-slate-50">
                                  <FileText
                                    className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5"
                                    aria-hidden="true"
                                  />
                                  <div className="flex-1">
                                    <p className="text-sm font-bold text-slate-700">{document.title}</p>
                                    {document.note && (
                                      <p className="text-xs leading-relaxed text-slate-500 mt-1.5">
                                        {document.note}
                                      </p>
                                    )}
                                  </div>
                                </div>
                              )}
                            </li>
                          ))}
                        </ul>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

            {relatedSections.length > 0 && (
              <section
                aria-labelledby="related-heading"
                className="mt-10 pt-10 border-t border-slate-200"
              >
                <h2 id="related-heading" className="text-xl mb-1">
                  Дивіться також
                </h2>
                <p className="text-sm text-slate-500 mb-6">
                  Інші напрями розділу «{category?.title ?? "Освіта та наука"}»
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {relatedSections.map((related) => (
                    <Link
                      key={related.slug}
                      to={`/education/${related.slug}`}
                      className="flex items-start gap-3 p-4 bg-white border border-slate-200 rounded-xl hover:border-[var(--color-action-ring)] hover:bg-blue-50/40 transition-colors cursor-pointer group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-blue-50 text-[var(--color-brand)] flex items-center justify-center flex-shrink-0">
                        <ArrowRight className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-bold text-slate-900 leading-tight mb-1 group-hover:text-[var(--color-brand)] transition-colors">
                          {related.title}
                        </p>
                        <p className="text-xs text-slate-500 line-clamp-2">{related.audience}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>
            )}
          </article>

          <aside className="space-y-5 lg:sticky lg:top-24 lg:self-start lg:max-h-[calc(100vh-7rem)] lg:overflow-y-auto">
            <nav
              aria-label="Зміст сторінки"
              className="bg-white border border-slate-200 rounded-2xl p-5 hidden lg:block"
            >
              <h2 className="text-sm uppercase tracking-widest font-bold text-slate-500 mb-3">
                На сторінці
              </h2>
              <ul className="space-y-2 text-sm">
                <li>
                  <a
                    href="#highlights"
                    className="block py-1.5 px-2 rounded-lg text-slate-700 hover:bg-blue-50 hover:text-[var(--color-brand)] transition-colors"
                  >
                    Ключова інформація
                  </a>
                </li>
                {blocksWithIds.map((block) => (
                  <li key={block.anchor}>
                    <a
                      href={`#${block.anchor}`}
                      className="block py-1.5 px-2 rounded-lg text-slate-700 hover:bg-blue-50 hover:text-[var(--color-brand)] transition-colors"
                    >
                      {block.title}
                    </a>
                  </li>
                ))}
                {totalDocs > 0 && (
                  <li>
                    <a
                      href="#documents"
                      className="block py-1.5 px-2 rounded-lg text-slate-700 hover:bg-blue-50 hover:text-[var(--color-brand)] transition-colors"
                    >
                      Документи і посилання
                      <span className="ml-1.5 text-xs text-slate-400 font-semibold">({totalDocs})</span>
                    </a>
                  </li>
                )}
              </ul>
            </nav>

            <div className="bg-[var(--color-brand)] text-white rounded-2xl p-6 shadow-[var(--shadow-card)]">
              <div className="flex items-center gap-2 mb-3">
                <Phone className="w-5 h-5 text-[var(--color-action-ring)]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-white mb-0">Потрібне уточнення?</h2>
              </div>
              <p className="text-blue-100 text-sm leading-relaxed mb-4">
                Для вступу, документів або офіційних строків краще уточнити інформацію в інституті перед
                поданням.
              </p>
              <ContactPhoneMenu
                label="Зателефонувати"
                className="w-full justify-center rounded-xl bg-white px-4 py-3 text-sm font-bold text-[var(--color-brand-deep)] hover:bg-blue-50"
                menuAlign="right"
              />
            </div>

            <div className="bg-slate-50 border border-slate-200 rounded-xl p-5 flex gap-3">
              <FileText className="w-5 h-5 text-slate-400 flex-shrink-0 mt-0.5" aria-hidden="true" />
              <span className="text-xs text-slate-600 leading-relaxed">
                Контент структуровано зі старого WordPress-розділу. Архівне джерело:{" "}
                <span className="font-mono text-[11px] text-slate-700">{section.sourceSlug}</span>
              </span>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
};

function pluralizeDocs(count: number): string {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return "матеріал";
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return "матеріали";
  return "матеріалів";
}
