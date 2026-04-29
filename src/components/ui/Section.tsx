import * as React from "react";
import { cn } from "./Button";

type Tone = "default" | "soft" | "navy" | "gradient";

export interface SectionProps {
  tone?: Tone;
  /** Контейнер всередині секції. За замовчуванням — `max-w-6xl`. */
  contained?: boolean;
  className?: string;
  children?: React.ReactNode;
  id?: string;
  style?: React.CSSProperties;
  "aria-label"?: string;
  "aria-labelledby"?: string;
}

const TONE_CLASS: Record<Tone, string> = {
  default: "bg-white",
  soft: "bg-[var(--color-action-soft)]",
  navy: "bg-[var(--color-brand-deep)] text-white",
  gradient: "bg-gradient-to-b from-[var(--color-action-soft)] via-white to-white",
};

export const Section = ({ tone = "default", contained = true, className, children, ...rest }: SectionProps) => {
  return (
    <section className={cn("py-16 md:py-20", TONE_CLASS[tone], className)} {...rest}>
      {contained ? <div className="container mx-auto max-w-6xl px-4">{children}</div> : children}
    </section>
  );
};
