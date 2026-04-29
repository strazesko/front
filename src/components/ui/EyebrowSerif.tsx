import * as React from "react";
import { cn } from "./Button";

export const EyebrowSerif = ({ children, className, ...rest }: React.HTMLAttributes<HTMLSpanElement>) => (
  <span
    className={cn(
      "inline-block font-[var(--font-serif)] italic text-base text-[var(--color-action-hover)]",
      className
    )}
    {...rest}
  >
    {children}
  </span>
);
