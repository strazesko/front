import * as React from "react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "outline" | "ghost" | "link" | "secondary" | "pill-primary" | "pill-secondary";
  size?: "default" | "sm" | "lg" | "icon";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "default", ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center whitespace-nowrap rounded-xl text-sm font-bold ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action-ring)] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 cursor-pointer",
          {
            // Старі варіанти (зворотна сумісність)
            "bg-blue-700 text-white hover:bg-blue-800 shadow-lg shadow-blue-100": variant === "default",
            "bg-blue-900 text-white hover:bg-slate-800 shadow-sm": variant === "secondary",
            "border-2 border-slate-200 bg-white hover:border-blue-300 text-slate-800": variant === "outline",
            "hover:bg-slate-100 text-slate-700": variant === "ghost",
            "text-blue-700 underline-offset-4 hover:underline": variant === "link",

            // Нові варіанти (тон B)
            "bg-[var(--color-action)] text-white hover:bg-[var(--color-action-hover)] shadow-[var(--shadow-cta)] rounded-full":
              variant === "pill-primary",
            "bg-white text-[var(--color-brand)] border-[1.5px] border-slate-200 hover:border-[var(--color-action-ring)] hover:text-[var(--color-action)] rounded-full":
              variant === "pill-secondary",

            // Розміри
            "h-10 px-4 py-2": size === "default",
            "h-9 rounded-lg px-3": size === "sm",
            "h-12 rounded-xl px-8 text-base": size === "lg",
            "h-10 w-10": size === "icon",
          },
          className
        )}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button };
