import * as React from "react";
import { cn } from "./Button";

type BadgeVariant = "success" | "info" | "warning" | "neutral" | "urgent";

const VARIANT_CLASS: Record<BadgeVariant, string> = {
  success: "bg-emerald-100 text-emerald-800",
  info: "bg-teal-100 text-teal-900",
  warning: "bg-amber-100 text-amber-800",
  neutral: "bg-slate-200 text-slate-700",
  urgent: "bg-red-100 text-red-800",
};

export interface BadgeProps {
  variant?: BadgeVariant;
  icon?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
}

export const Badge = ({ variant = "neutral", icon, className, children, ...rest }: BadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider",
      VARIANT_CLASS[variant],
      className
    )}
    {...rest}
  >
    {icon}
    {children}
  </span>
);
