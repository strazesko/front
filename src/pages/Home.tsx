import { useState } from "react";
import { Link } from "react-router-dom";
import { Hero } from "../components/ui/Hero";
import { Section } from "../components/ui/Section";
import { Eyebrow } from "../components/ui/Eyebrow";
import { ScenarioCard } from "../components/ui/ScenarioCard";
import { ScenarioDetail } from "../components/ui/ScenarioDetail";
import { NszuBanner } from "../components/ui/NszuBanner";
import { StatStrip } from "../components/ui/StatStrip";
import { DoctorCard } from "../components/ui/DoctorCard";
import { PhotoMosaic } from "../components/ui/PhotoMosaic";
import { AffiliationStrip } from "../components/ui/AffiliationStrip";
import { Button } from "../components/ui/Button";

import { SCENARIOS } from "../data/scenarios";
import { HOMEPAGE_STATS } from "../data/stats";
import { CLINIC_PHOTOS } from "../data/photos";
import { DOCTORS } from "../data/site";

const FEATURED_DOCTORS = DOCTORS.slice(0, 4);

export const Home = () => {
  const [expandedScenarioId, setExpandedScenarioId] = useState<string | null>(null);
  const expandedScenario = SCENARIOS.find((s) => s.id === expandedScenarioId);

  return (
    <>
      <Hero
        primaryCta={{ label: "Записатися на консультацію", href: "/patients/appointment" }}
        secondaryCtas={[
          { label: "Госпіталізація", href: "/patients/hospitalization" },
          { label: "Діагностика КТ/МРТ", href: "https://likari.in.ua/" },
          { label: "Платні послуги та ціни", href: "/prices" },
        ]}
        photoBanner={{ src: "/img/clinic/building.webp", alt: "Будівля Інституту Стражеска" }}
      />

      <Section tone="gradient">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <Eyebrow className="mb-2">Маршрут пацієнта</Eyebrow>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[var(--color-brand-deep)] mb-2">
            Знайдіть свою <span className="text-[var(--color-action)]">ситуацію</span> — побачите маршрут
          </h2>
          <p className="text-sm md:text-base text-slate-600">
            Шість найчастіших сценаріїв. Натисніть, щоб побачити кроки, документи й тривалість.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
          {SCENARIOS.map((s) => (
            <ScenarioCard
              key={s.id}
              scenario={s}
              isExpanded={expandedScenarioId === s.id}
              onToggle={() => setExpandedScenarioId(expandedScenarioId === s.id ? null : s.id)}
            />
          ))}
        </div>

        {expandedScenario ? (
          <div className="mt-4">
            <ScenarioDetail scenario={expandedScenario} />
          </div>
        ) : null}
      </Section>

      <Section>
        <NszuBanner />
      </Section>

      <Section tone="default" className="py-10 md:py-12">
        <StatStrip items={HOMEPAGE_STATS} />
      </Section>

      <Section tone="soft">
        <div className="text-center max-w-xl mx-auto mb-8">
          <Eyebrow className="mb-2">Команда</Eyebrow>
          <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight text-[var(--color-brand-deep)]">
            Наші лікарі та науковці
          </h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {FEATURED_DOCTORS.map((d) => (
            <DoctorCard key={d.name} doctor={d} href={d.serviceSlug ? `/services/${d.serviceSlug}` : undefined} />
          ))}
        </div>
        <div className="text-center mt-7">
          <Link to="/doctors">
            <Button variant="pill-secondary">Усі лікарі — {DOCTORS.length}+ →</Button>
          </Link>
        </div>
      </Section>

      <Section>
        <div className="mb-7 flex items-center gap-4">
          <h2 className="text-2xl font-bold text-[var(--color-brand-deep)] whitespace-nowrap mb-0">Інститут зсередини</h2>
          <div className="h-px w-full bg-slate-200" />
          <Link to="/about/media" className="text-sm font-bold text-[var(--color-action)] whitespace-nowrap">
            Уся медіагалерея →
          </Link>
        </div>
        <PhotoMosaic photos={CLINIC_PHOTOS} />
      </Section>

      <Section tone="default" className="py-12">
        <AffiliationStrip />
      </Section>
    </>
  );
};
