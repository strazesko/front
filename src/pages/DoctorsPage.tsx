import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Filter, Microscope, Stethoscope, UserRound } from "lucide-react";
import { Button } from "../components/ui/Button";
import { DOCTORS, type DoctorProfile } from "../data/site";

const filters = ["Усі", "Кардіологія", "Ревматологія", "Кардіоонкологія", "Реабілітація", "Невідкладна допомога"] as const;

const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

const DoctorPhoto = ({ doctor }: { doctor: DoctorProfile }) => {
  if (doctor.photo) {
    return (
      <img
        src={doctor.photo}
        alt={doctor.name}
        className="h-40 w-32 rounded-xl object-cover object-top bg-slate-100 ring-1 ring-slate-200"
        loading="lazy"
      />
    );
  }

  return (
    <div className="h-40 w-32 rounded-xl bg-blue-50 text-blue-700 ring-1 ring-blue-100 flex items-center justify-center">
      <div className="text-center">
        <UserRound className="w-8 h-8 mx-auto mb-2" />
        <span className="font-black text-lg">{initials(doctor.name)}</span>
      </div>
    </div>
  );
};

const DoctorCard = ({ doctor }: { doctor: DoctorProfile }) => (
  <article className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 hover:border-blue-200 hover:shadow-md transition-all">
    <div className="flex gap-4 items-start">
      <DoctorPhoto doctor={doctor} />
      <div className="min-w-0 flex-1">
        <div className="flex flex-wrap gap-2 mb-3">
          <span className="inline-flex items-center rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">
            {doctor.direction}
          </span>
          {doctor.title.toLowerCase().includes("науков") && (
            <span className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-bold text-slate-600">
              <Microscope className="w-3 h-3" />
              науковий профіль
            </span>
          )}
        </div>
        <h2 className="text-xl font-black text-slate-950 leading-tight mb-2">{doctor.name}</h2>
        <p className="text-sm text-slate-700 leading-relaxed mb-4">{doctor.title}</p>
        <div className="flex items-start gap-2 text-sm text-slate-600 mb-4">
          <Stethoscope className="w-4 h-4 text-blue-700 mt-0.5 flex-shrink-0" />
          <span>{doctor.department}</span>
        </div>
        <div className="flex flex-wrap gap-2 mb-5">
          {doctor.tags.map((tag) => (
            <span key={tag} className="rounded-md bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-600 ring-1 ring-slate-200">
              {tag}
            </span>
          ))}
        </div>
        {doctor.serviceSlug ? (
          <Link to={`/services/${doctor.serviceSlug}`}>
            <Button variant="outline" size="sm">Перейти до відділення</Button>
          </Link>
        ) : (
          <span className="text-xs text-slate-500">Архівне джерело: {doctor.sourceSlug}</span>
        )}
      </div>
    </div>
  </article>
);

export const DoctorsPage = () => {
  const [activeFilter, setActiveFilter] = useState<(typeof filters)[number]>("Усі");
  const visibleDoctors = useMemo(
    () => (activeFilter === "Усі" ? DOCTORS : DOCTORS.filter((doctor) => doctor.direction === activeFilter)),
    [activeFilter]
  );

  return (
    <div className="container mx-auto px-4 max-w-6xl py-12">
      <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 mb-10 items-end">
        <div>
          <p className="text-sm uppercase tracking-widest font-bold text-blue-700 mb-3">Архівний каталог</p>
          <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)] mb-4">Лікарі та наукові співробітники</h1>
          <p className="text-lg text-slate-600 leading-relaxed">
            Дані перенесені зі сторінок старого сайту: клінічні відділення, експертні центри та консультативні напрями. Фото взяті з архіву WordPress і прив'язані до профільних підрозділів.
          </p>
        </div>
        <div className="bg-blue-50 border border-blue-100 rounded-xl p-5">
          <p className="text-3xl font-black text-blue-900">{DOCTORS.length}</p>
          <p className="text-sm font-semibold text-slate-700">профілів перенесено з архіву</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 mb-8">
        <div className="inline-flex items-center gap-2 text-sm font-bold text-slate-600 mr-2 py-2">
          <Filter className="w-4 h-4" />
          Напрям
        </div>
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            onClick={() => setActiveFilter(filter)}
            className={`rounded-lg px-4 py-2 text-sm font-bold transition-colors ${
              activeFilter === filter ? "bg-blue-700 text-white" : "bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-blue-50 hover:text-blue-700"
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {visibleDoctors.map((doctor) => (
          <div key={`${doctor.name}-${doctor.department}`}>
            <DoctorCard doctor={doctor} />
          </div>
        ))}
      </div>

      <div className="mt-8 bg-blue-50 border border-blue-100 rounded-xl p-6 flex flex-col md:flex-row gap-5 md:items-center md:justify-between">
        <div>
          <h2 className="text-xl font-bold text-blue-950 mb-2">Не знаєте, до кого звернутися?</h2>
          <p className="text-slate-700">Опишіть ситуацію у заявці, і адміністратор допоможе обрати напрям консультації.</p>
        </div>
        <Link to="/patients/appointment">
          <Button>Записатися</Button>
        </Link>
      </div>
    </div>
  );
};
