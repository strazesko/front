import {
  Award,
  BriefcaseBusiness,
  CheckCircle2,
  ListChecks,
  Mail,
  Phone,
  ShieldCheck,
  Stethoscope,
  UserRound,
} from "lucide-react";
import { ContactPhoneMenu } from "../components/ContactPhoneMenu";
import { ADMIN_MEMBERS, SITE_CONTACTS, type AdminMember } from "../data/site";

const GROUPS: Array<{
  id: AdminMember["group"];
  title: string;
  eyebrow: string;
  description: string;
  icon: typeof ShieldCheck;
}> = [
  {
    id: "executive",
    title: "Керівництво установи",
    eyebrow: "Керівництво",
    description: "Стратегічне, науково-клінічне та організаційне управління центром.",
    icon: ShieldCheck,
  },
  {
    id: "medical",
    title: "Медичне керівництво",
    eyebrow: "Клініка",
    description: "Організація медичної допомоги, поліклінічної роботи та маршруту пацієнта.",
    icon: Stethoscope,
  },
  {
    id: "operations",
    title: "Адміністративні служби",
    eyebrow: "Адміністрація",
    description: "Фінанси, господарська робота, бухгалтерія та кадрові питання.",
    icon: BriefcaseBusiness,
  },
];

const initials = (name: string) =>
  name
    .split(" ")
    .slice(0, 2)
    .map((part) => part[0])
    .join("");

const AdminPhoto = ({ member, featured = false }: { member: AdminMember; featured?: boolean }) => {
  const size = featured ? "h-44 w-36 md:h-56 md:w-44" : "h-28 w-24";

  if (member.photo) {
    return (
      <img
        src={member.photo}
        alt={`Фото: ${member.name}, ${member.position}`}
        className={`${size} rounded-xl object-cover object-top bg-slate-100 shadow-sm ring-1 ring-slate-200`}
        loading="lazy"
      />
    );
  }

  return (
    <div
      className={`${size} rounded-xl bg-blue-50 text-[var(--color-brand)] shadow-sm ring-1 ring-blue-100 flex items-center justify-center`}
      role="img"
      aria-label={`Заглушка для фото: ${member.name}`}
    >
      <div className="text-center">
        <UserRound className="w-7 h-7 mx-auto mb-1" aria-hidden="true" />
        <span className="font-black text-base">{initials(member.name)}</span>
      </div>
    </div>
  );
};

const ContactRow = ({ member }: { member: AdminMember }) => {
  const items: { icon: typeof Phone; label: string; href: string }[] = [];
  if (member.phone) items.push({ icon: Phone, label: member.phone, href: `tel:${member.phone.replace(/[^0-9+]/g, "")}` });
  if (member.email) items.push({ icon: Mail, label: member.email, href: `mailto:${member.email}` });

  if (items.length === 0) return null;

  return (
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
      {items.map(({ icon: Icon, label, href }) => (
        <a
          key={label}
          href={href}
          className="inline-flex items-center gap-2 text-sm font-bold text-[var(--color-action)] hover:text-[var(--color-action-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action-ring)] focus-visible:ring-offset-2 rounded-md"
        >
          <Icon className="w-4 h-4" aria-hidden="true" />
          {label}
        </a>
      ))}
    </div>
  );
};

const AdminCard = ({ member }: { member: AdminMember }) => (
  <article
    aria-labelledby={`admin-${member.name}`}
    className="bg-white border border-slate-200 rounded-2xl shadow-[var(--shadow-card)] p-5 md:p-6 hover:border-[var(--color-action-ring)] transition-colors"
  >
    <div className="flex gap-4 md:gap-5 mb-4">
      <AdminPhoto member={member} />
      <div className="min-w-0 flex-1">
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-[var(--color-action)] mb-1.5">
          {member.position}
        </p>
        <h3 id={`admin-${member.name}`} className="text-lg font-bold text-slate-950 leading-snug mb-2">
          {member.name}
        </h3>
        {member.credentials.length > 0 && (
          <ul className="flex flex-wrap gap-1.5">
            {member.credentials.map((cred) => (
              <li
                key={cred}
                className="text-[11px] uppercase tracking-wider font-bold text-[var(--color-brand)] bg-blue-50 px-2 py-0.5 rounded-full"
              >
                {cred}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>

    <p className="text-sm text-slate-700 leading-relaxed">{member.role}</p>

    {member.biography && member.biography.length > 0 && (
      <div className="mt-4 space-y-2">
        {member.biography.map((para) => (
          <p key={para} className="text-sm text-slate-600 leading-relaxed">
            {para}
          </p>
        ))}
      </div>
    )}

    {member.responsibilities && member.responsibilities.length > 0 && (
      <div className="mt-4">
        <p className="text-xs uppercase tracking-widest font-bold text-slate-500 mb-2 flex items-center gap-2">
          <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
          Зона відповідальності
        </p>
        <ul className="space-y-1.5">
          {member.responsibilities.map((item) => (
            <li key={item} className="flex gap-2 text-sm text-slate-700">
              <CheckCircle2 className="w-4 h-4 text-[var(--color-action)] mt-0.5 flex-shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    )}

    {member.achievements && member.achievements.length > 0 && (
      <div className="mt-4 rounded-xl bg-blue-50/70 border border-blue-100 p-3">
        <p className="text-xs uppercase tracking-widest font-bold text-[var(--color-brand)] mb-2 flex items-center gap-2">
          <Award className="w-3.5 h-3.5" aria-hidden="true" />
          Відзнаки і ролі
        </p>
        <ul className="space-y-1">
          {member.achievements.map((a) => (
            <li key={a} className="text-sm text-slate-700 leading-snug">
              {a}
            </li>
          ))}
        </ul>
      </div>
    )}

    <ContactRow member={member} />
  </article>
);

const DirectorCard = ({ member }: { member: AdminMember }) => (
  <article className="bg-white border border-slate-200 rounded-2xl shadow-[var(--shadow-card)] overflow-hidden">
    <div className="grid grid-cols-1 md:grid-cols-[260px_1fr]">
      <div className="bg-gradient-to-br from-blue-50 via-white to-blue-50 p-6 md:p-8 flex items-center justify-center">
        <AdminPhoto member={member} featured />
      </div>
      <div className="p-6 md:p-8">
        <p className="text-xs uppercase tracking-[0.2em] font-bold text-[var(--color-action)] mb-2">
          {member.position}
        </p>
        <h2 className="text-2xl md:text-3xl font-extrabold text-slate-950 mb-3 leading-tight">
          {member.name}
        </h2>
        {member.credentials.length > 0 && (
          <ul className="flex flex-wrap gap-1.5 mb-4">
            {member.credentials.map((cred) => (
              <li
                key={cred}
                className="text-[11px] uppercase tracking-wider font-bold text-[var(--color-brand)] bg-blue-50 px-2 py-1 rounded-full"
              >
                {cred}
              </li>
            ))}
          </ul>
        )}
        <p className="text-slate-700 leading-relaxed mb-5 max-w-2xl">{member.role}</p>

        {member.biography && member.biography.length > 0 && (
          <div className="mb-5 space-y-2.5 max-w-3xl">
            {member.biography.map((para) => (
              <p key={para} className="text-sm text-slate-600 leading-relaxed">
                {para}
              </p>
            ))}
          </div>
        )}

        {member.achievements && member.achievements.length > 0 && (
          <div className="mb-5">
            <p className="text-xs uppercase tracking-widest font-bold text-slate-500 mb-2 flex items-center gap-2">
              <Award className="w-3.5 h-3.5" aria-hidden="true" />
              Відзнаки
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {member.achievements.map((a) => (
                <li key={a} className="flex gap-2 text-sm text-slate-700">
                  <CheckCircle2 className="w-4 h-4 text-[var(--color-action)] mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span>{a}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {member.responsibilities && member.responsibilities.length > 0 && (
          <div>
            <p className="text-xs uppercase tracking-widest font-bold text-slate-500 mb-2 flex items-center gap-2">
              <ListChecks className="w-3.5 h-3.5" aria-hidden="true" />
              Зона відповідальності
            </p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-1.5">
              {member.responsibilities.map((item) => (
                <li key={item} className="flex gap-2 text-sm text-slate-700">
                  <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[var(--color-action)]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <ContactRow member={member} />
      </div>
    </div>
  </article>
);

export const AdministrationPage = () => {
  const director = ADMIN_MEMBERS[0];
  const groupedMembers = GROUPS.map((group) => ({
    ...group,
    members: ADMIN_MEMBERS.filter((member) => member.group === group.id && member !== director),
  }));

  return (
    <div className="bg-slate-50">
      <section className="bg-gradient-to-b from-blue-50 via-white to-slate-50 border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-6xl py-12 lg:py-14">
          <nav aria-label="Хлібні крихти" className="text-sm text-slate-500 mb-5">
            <a href="/" className="hover:text-[var(--color-brand)] hover:underline">
              Головна
            </a>
            <span className="mx-2 text-slate-300">/</span>
            <a href="/about" className="hover:text-[var(--color-brand)] hover:underline">
              Про нас
            </a>
            <span className="mx-2 text-slate-300">/</span>
            <span aria-current="page" className="text-slate-700">
              Адміністрація
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-start">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] font-bold text-[var(--color-action)] mb-3">
                Керівний склад інституту
              </p>
              <h1 className="mb-4">Адміністрація</h1>
              <p className="text-lg text-slate-700 leading-relaxed max-w-3xl">
                Керівний склад Інституту кардіології, клінічної та регенеративної медицини імені академіка
                М.Д. Стражеска НАМН України. Профілі підготовлено на основі офіційної сторінки
                «administratsiya» з архіву strazhesko.org.ua: посади, наукові ступені, телефони та фото
                переносяться без редакційних змін.
              </p>
            </div>

            <div className="bg-[var(--color-brand)] text-white rounded-2xl p-6 shadow-[var(--shadow-card)]">
              <p className="text-xs font-bold uppercase tracking-widest text-blue-100 mb-3">
                Контакти центру
              </p>
              <div className="space-y-3">
                <ContactPhoneMenu
                  className="font-bold text-white hover:text-blue-100"
                  iconClassName="w-5 h-5"
                  menuAlign="left"
                  showIcon
                />
                <a
                  href={`mailto:${SITE_CONTACTS.email}`}
                  className="flex items-center gap-3 font-bold hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action-ring)] focus-visible:ring-offset-2 rounded-md"
                >
                  <Mail className="w-5 h-5" aria-hidden="true" />
                  {SITE_CONTACTS.email}
                </a>
                <p className="text-sm text-blue-100 leading-relaxed">
                  {SITE_CONTACTS.address}, {SITE_CONTACTS.cityLine.replace(/^03151,\s*/, "")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl py-12 space-y-12">
        <DirectorCard member={director} />

        {groupedMembers.map((group) => {
          const Icon = group.icon;
          if (group.members.length === 0) return null;

          return (
            <section key={group.id} aria-labelledby={`group-${group.id}`} className="scroll-mt-24">
              <div className="flex items-start gap-4 mb-6">
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-[var(--color-brand)] flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] font-bold text-[var(--color-action)] mb-1">
                    {group.eyebrow}
                  </p>
                  <h2 id={`group-${group.id}`} className="mb-1">
                    {group.title}
                  </h2>
                  <p className="text-base text-slate-600 max-w-2xl">{group.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {group.members.map((member) => (
                  <AdminCard key={member.name} member={member} />
                ))}
              </div>
            </section>
          );
        })}

        <aside className="bg-amber-50 border border-amber-200 rounded-2xl p-5 text-sm text-amber-900 leading-relaxed">
          <p className="font-bold mb-1">Редакційна примітка</p>
          <p>
            Біографічні відомості, посади і телефони взято зі сторінки «Адміністрація» архіву strazhesko.org.ua,
            а додаткові факти (наукова рада, аспірантура, видавнича діяльність) — з відповідних розділів того ж
            архіву. Перед офіційною публікацією потрібно підтвердити актуальність даних і отримати свіжі
            фотографії від співробітників, для яких на старому сайті використано placeholder-зображення.
          </p>
        </aside>
      </div>
    </div>
  );
};
