import { BriefcaseBusiness, Mail, Phone, ShieldCheck, Stethoscope, UserRound } from "lucide-react";
import { ContactPhoneMenu } from "../components/ContactPhoneMenu";
import { ADMIN_MEMBERS, SITE_CONTACTS, type AdminMember } from "../data/site";

const GROUPS: Array<{
  id: AdminMember["group"];
  title: string;
  description: string;
  icon: typeof ShieldCheck;
}> = [
  {
    id: "executive",
    title: "Керівництво установи",
    description: "Стратегічне, науково-клінічне та організаційне управління центром.",
    icon: ShieldCheck,
  },
  {
    id: "medical",
    title: "Медичне керівництво",
    description: "Організація медичної допомоги, поліклінічної роботи та маршруту пацієнта.",
    icon: Stethoscope,
  },
  {
    id: "operations",
    title: "Адміністративні служби",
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
  const size = featured ? "h-40 w-32 md:h-48 md:w-40" : "h-24 w-20";

  if (member.photo) {
    return (
      <img
        src={member.photo}
        alt={member.name}
        className={`${size} rounded-xl object-cover object-top bg-slate-100 shadow-sm ring-1 ring-slate-200`}
        loading="lazy"
      />
    );
  }

  return (
    <div className={`${size} rounded-xl bg-blue-50 text-blue-700 shadow-sm ring-1 ring-blue-100 flex items-center justify-center`}>
      <div className="text-center">
        <UserRound className="w-7 h-7 mx-auto mb-2" />
        <span className="font-black text-lg">{initials(member.name)}</span>
      </div>
    </div>
  );
};

const AdminCard = ({ member }: { member: AdminMember }) => (
  <article className="bg-white border border-slate-200 rounded-xl shadow-sm p-5 hover:shadow-md hover:border-blue-200 transition-all">
    <div className="flex gap-4">
      <AdminPhoto member={member} />
      <div className="min-w-0 flex-1">
        <h3 className="text-lg font-bold text-slate-950 leading-snug mb-2">{member.name}</h3>
        <p className="text-sm text-slate-600 leading-relaxed">{member.role}</p>
        {member.phone && (
          <a href={`tel:${member.phone.replace(/[^0-9]/g, "")}`} className="mt-4 inline-flex items-center gap-2 text-blue-700 font-bold hover:underline">
            <Phone className="w-4 h-4" />
            {member.phone}
          </a>
        )}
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
      <section className="bg-white border-b border-slate-200">
        <div className="container mx-auto px-4 max-w-6xl py-12">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-8 items-stretch">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-[var(--color-medical-blue)] mb-4">Адміністрація</h1>
              <p className="text-lg text-slate-600 leading-relaxed max-w-3xl">
                Керівництво Інституту кардіології, клінічної та регенеративної медицини імені М.Д.Стражеско НАМН України.
                Дані та фото перенесено зі старого сайту інституту та структуровано для нового розділу.
              </p>
            </div>

            <div className="bg-blue-700 text-white rounded-xl p-6 shadow-sm">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-100 mb-3">Контакти центру</p>
              <div className="space-y-3">
                <ContactPhoneMenu className="font-bold text-white hover:text-blue-100" iconClassName="w-5 h-5" menuAlign="left" showIcon />
                <a href={`mailto:${SITE_CONTACTS.email}`} className="flex items-center gap-3 font-bold hover:underline">
                  <Mail className="w-5 h-5" />
                  {SITE_CONTACTS.email}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="container mx-auto px-4 max-w-6xl py-10 space-y-10">
        <section className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-[220px_1fr]">
            <div className="bg-slate-100 p-6 md:p-8 flex items-center justify-center">
              <AdminPhoto member={director} featured />
            </div>
            <div className="p-6 md:p-8 flex flex-col justify-center">
              <p className="text-sm font-bold uppercase tracking-widest text-blue-700 mb-3">В.о. генерального директора</p>
              <h2 className="text-2xl md:text-3xl font-black text-slate-950 mb-4">{director.name}</h2>
              <p className="text-slate-700 leading-relaxed max-w-2xl">{director.role}</p>
            </div>
          </div>
        </section>

        {groupedMembers.map((group) => {
          const Icon = group.icon;

          if (group.members.length === 0) {
            return null;
          }

          return (
            <section key={group.id}>
              <div className="flex items-start gap-4 mb-5">
                <div className="w-11 h-11 rounded-xl bg-blue-50 text-blue-700 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-2xl font-bold text-slate-950 mb-1">{group.title}</h2>
                  <p className="text-slate-600">{group.description}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {group.members.map((member) => (
                  <div key={member.name}>
                    <AdminCard member={member} />
                  </div>
                ))}
              </div>
            </section>
          );
        })}

        <section className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-sm text-amber-900 leading-relaxed">
          <p className="font-bold mb-1">Редакційна примітка</p>
          <p>
            Старий сайт містив частину архівних даних і placeholder-зображення для окремих посад. Перед публікацією потрібно підтвердити актуальні посади, телефони та фото у відповідальних співробітників.
          </p>
        </section>
      </div>
    </div>
  );
};
