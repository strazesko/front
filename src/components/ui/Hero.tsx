import { Link } from "react-router-dom";
import { Phone, Clock, Activity } from "lucide-react";
import { Button } from "./Button";
import { EyebrowSerif } from "./EyebrowSerif";
import { Badge } from "./Badge";
import { SITE_CONTACTS } from "../../data/site";

type HeroCta = { label: string; href: string };

export type HeroProps = {
  primaryCta: HeroCta;
  secondaryCtas: readonly HeroCta[];
  /** Фото-смуга знизу. Якщо undefined — фото блоку немає. */
  photoBanner?: { src: string; alt: string };
};

export const Hero = ({ primaryCta, secondaryCtas, photoBanner }: HeroProps) => {
  return (
    <section className="bg-gradient-to-b from-[var(--color-action-soft)] via-white to-white">
      <div className="container mx-auto max-w-4xl px-4 pt-12 md:pt-16 pb-6 text-center">
        <Badge variant="success" className="mb-3">
          ✓ безкоштовно за направленням НСЗУ
        </Badge>

        <div className="mb-2">
          <EyebrowSerif>Київ, з 1936 року</EyebrowSerif>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-[56px] font-extrabold tracking-[-0.04em] leading-[1.05] text-[var(--color-brand-deep)] mb-4">
          Турбота про серце, якій <span className="text-[var(--color-action)]">можна довіряти</span>
        </h1>

        <p className="mx-auto max-w-2xl text-base md:text-lg leading-relaxed text-slate-700 mb-8">
          Команда кардіологів і ревматологів допоможе вам пройти шлях від консультації до одужання. У межах НСЗУ — без оплати.
        </p>

        <div className="flex flex-wrap justify-center gap-3 mb-10">
          <Link to={primaryCta.href}>
            <Button variant="pill-primary" size="lg">{primaryCta.label} →</Button>
          </Link>
          {secondaryCtas.map((cta) => (
            <Link key={cta.label} to={cta.href}>
              <Button variant="pill-secondary" size="lg">{cta.label}</Button>
            </Link>
          ))}
        </div>
      </div>

      <div className="container mx-auto max-w-5xl px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-white rounded-[var(--radius-lg)] shadow-[var(--shadow-soft)] p-5 border border-slate-100">
          <div className="flex items-start gap-3">
            <Phone className="w-5 h-5 text-[var(--color-action)] mt-0.5" />
            <div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Реєстратура</div>
              <a href={SITE_CONTACTS.phoneHref} className="font-bold text-[var(--color-brand-deep)]">
                {SITE_CONTACTS.phone}
              </a>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-[var(--color-action)] mt-0.5" />
            <div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Графік</div>
              <div className="font-bold text-[var(--color-brand-deep)]">{SITE_CONTACTS.schedule}</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <Activity className="w-5 h-5 text-[var(--color-action)] mt-0.5" />
            <div>
              <div className="text-[10px] uppercase tracking-wider text-slate-500 font-bold">Приймальне</div>
              <div className="font-bold text-[var(--color-brand-deep)] flex items-center gap-1.5">
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                24/7
              </div>
            </div>
          </div>
        </div>
      </div>

      {photoBanner ? (
        <div className="mt-6 h-32 md:h-44 w-full bg-slate-300 overflow-hidden">
          <img src={photoBanner.src} alt={photoBanner.alt} className="w-full h-full object-cover" loading="eager" />
        </div>
      ) : (
        <div className="mt-6 h-32 md:h-44 w-full bg-gradient-to-br from-slate-300 to-slate-500" aria-hidden="true" />
      )}
    </section>
  );
};
