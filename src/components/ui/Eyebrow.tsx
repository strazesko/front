import * as React from "react";
import { cn } from "./Button";

export const Eyebrow = ({ children, className, ...rest }: React.HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={cn(
      "inline-block text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--color-action)]",
      className
    )}
    {...rest}
  >
    {children}
  </span>
);
