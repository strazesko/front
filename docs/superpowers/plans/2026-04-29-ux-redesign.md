# UX Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Реалізувати редизайн головної сторінки сайту Інституту Стражеска у тоні B (теплий емпатичний) з компонентною системою, переписати Layout, перенести реальний контент з легаci-архіву, не зламавши існуючі сторінки.

**Architecture:** Tailwind v4 `@theme {}` як єдине джерело токенів (palette, radius, shadow, typography). UI-примітиви в `src/components/ui/` приймають типизовані props із `src/data/*.ts`. `Home.tsx` стає оркестратором, який композує секції з компонентів і даних. Існуючі дані (`DOCTORS`, `DEPARTMENTS`, `ADMIN_MEMBERS`) у `src/data/site.ts` використовуються as-is — без рефакторингу в окремі файли в межах цього плану. Внутрішні сторінки не перекроюються — стилі оновлюються через токени і `@layer base`.

**Tech Stack:** React 19 + TypeScript 5.8 + Vite 6 + Tailwind v4 (через `@tailwindcss/vite`, без config-файлів) + React Router 7 + framer-motion + lucide-react. Існуючий cn-утил у `src/components/ui/Button.tsx` (`clsx` + `tailwind-merge`).

**Spec:** `docs/superpowers/specs/2026-04-29-ux-redesign-design.md`

---

## Conventions

**Verification gate** (замість TDD-циклу — у проекті немає тестової інфраструктури, CLAUDE.md: «Тестов нет»):

Кожен Task завершується:
1. **Typecheck:** `npm run lint` (= `tsc --noEmit`) — має пройти без помилок.
2. **Visual:** `npm run dev` → відкрити `http://localhost:3000` → перевірити змінений блок, плюс smoke-обхід основних сторінок (`/`, `/patients/appointment`, `/contacts`, `/nszu`).
3. **Commit:** атомарно, з conventional-commit-стилем (`feat:`, `refactor:`, `chore:`, `style:`).

**Якщо `git` не ініціалізований у проекті** (поточний стан — не git-репозиторій), почніть з Task 0.1.

**Якщо хочете додати unit-тести** — Task 0.2 опційний; решта плану працює і без тестів.

**Розміри файлів:** ціль для нових компонентів — 50-150 рядків. Якщо файл росте більше 200 — розбийте на 2 (наприклад, `Hero.tsx` + `HeroContactStrip.tsx`).

**Імпорти:** використовуйте псевдонім `@/` (вказує на корінь проекту) тільки якщо він уже використовується в сусідніх файлах. Поточні файли використовують **відносні імпорти** (`../../components/ui/Button`) — дотримуємося.

---

## File Structure

### Створюється

```
src/components/ui/
├── Section.tsx              [новий]
├── Eyebrow.tsx              [новий]
├── EyebrowSerif.tsx         [новий]
├── Badge.tsx                [новий]
├── Stat.tsx                 [новий]
├── StatStrip.tsx            [новий]
├── Hero.tsx                 [новий]
├── ScenarioCard.tsx         [новий]
├── ScenarioDetail.tsx       [новий]
├── DoctorCard.tsx           [новий]
├── PhotoMosaic.tsx          [новий]
├── NszuBanner.tsx           [новий]
├── AffiliationStrip.tsx     [новий]
└── FaqAccordion.tsx         [новий, опційно]

src/data/
├── scenarios.ts             [новий]
├── stats.ts                 [новий]
├── nszu.ts                  [новий]
├── photos.ts                [новий]
├── affiliations.ts          [новий]
└── faq.ts                   [новий, опційно]

public/img/
├── clinic/                  [нові WebP-фото з legacy]
└── doctors/                 [placeholder-и + real photos]

public/docs/
└── license.pdf              [перенесений з legacy]
```

### Модифікується

```
src/index.css                              [токени + типографіка + Lora import]
src/components/ui/Button.tsx               [+варіанти pill-primary, pill-secondary]
src/components/layout/Layout.tsx           [спрощений Header + новий Footer]
src/components/layout/MobileNav.tsx        [нові токени]
src/components/layout/MobileBottomPanel.tsx[нові токени]
src/pages/Home.tsx                         [повне переписування — оркестратор]
```

### Не змінюється

`src/App.tsx`, `vite.config.ts`, `tsconfig.json`, `package.json` (окрім якщо обираєте Task 0.2 із тестами), всі решта `src/pages/*.tsx`.

---

## Этап 0: Підготовка

### Task 0.1: Ініціалізація git (якщо ще не зроблено)

**Files:** репо-корінь.

- [ ] **Step 1: Перевірити чи це git-репо**

Run: `git status`
Якщо отримуєте `fatal: not a git repository` — продовжуйте до Step 2. Інакше — пропустіть task.

- [ ] **Step 2: Ініціалізувати**

```bash
git init
git add .gitignore .superpowers package.json src public README.md vite.config.ts tsconfig.json
echo ".superpowers/" >> .gitignore
git add .gitignore
git commit -m "chore: initial commit on existing AI Studio scaffold"
```

- [ ] **Step 3: Перевірити**

Run: `git log --oneline`
Expected: один commit `chore: initial commit on existing AI Studio scaffold`.

---

### Task 0.2: (Опційно) Налаштування vitest для unit-тестів

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`
- Create: `src/test/setup.ts`

Пропустіть, якщо тести не потрібні. План повністю працездатний без цього.

- [ ] **Step 1: Встановити пакети**

```bash
npm install -D vitest @testing-library/react @testing-library/jest-dom jsdom @types/jsdom
```

- [ ] **Step 2: Створити `vitest.config.ts`**

```ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';
import path from 'node:path';

export default defineConfig({
  plugins: [react()],
  resolve: { alias: { '@': path.resolve(__dirname, '.') } },
  test: {
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    globals: true,
  },
});
```

- [ ] **Step 3: Створити `src/test/setup.ts`**

```ts
import '@testing-library/jest-dom/vitest';
```

- [ ] **Step 4: Додати скрипт у `package.json`**

У `"scripts"` додати: `"test": "vitest"`.

- [ ] **Step 5: Verify**

Run: `npm run test -- --run`
Expected: «No test files found» (тестів ще немає, нормально).

- [ ] **Step 6: Commit**

```bash
git add package.json package-lock.json vitest.config.ts src/test/
git commit -m "chore: add vitest + RTL infrastructure"
```

---

## Этап 1: Токени і типографіка

### Task 1.1: Оновити `src/index.css` — токени і базові стилі

**Files:**
- Modify: `src/index.css`

- [ ] **Step 1: Замінити вміст `src/index.css` повністю**

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900&display=swap');
@import url('https://fonts.googleapis.com/css2?family=Lora:ital,wght@0,500;1,500&display=swap');
@import "tailwindcss";

@theme {
  /* Бренд (navy) */
  --color-brand: #1e3a8a;
  --color-brand-deep: #0f1f4a;
  --color-brand-soft: #dde6f6;

  /* Дія (teal) */
  --color-action: #0d9488;
  --color-action-hover: #0f766e;
  --color-action-ring: #5eead4;
  --color-action-soft: #f0fdfa;

  /* Статус */
  --color-success: #16a34a;
  --color-warning: #d97706;
  --color-danger: #dc2626;

  /* Поверхні і текст */
  --color-surface: #f8fafc;
  --color-text-main: #0f172a;
  --color-text-muted: #64748b;

  /* Радіус */
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-pill: 9999px;

  /* Тіні */
  --shadow-soft: 0 4px 12px -2px rgb(13 148 136 / .12);
  --shadow-cta:  0 8px 18px -6px rgb(13 148 136 / .45);
  --shadow-card: 0 1px 3px rgb(15 23 42 / .06), 0 4px 14px -4px rgb(15 23 42 / .08);

  /* Шрифти */
  --font-sans: "Inter", ui-sans-serif, system-ui, sans-serif;
  --font-serif: "Lora", Georgia, serif;

  /* Зворотна сумісність зі старими сторінками */
  --color-medical-blue: var(--color-brand);
  --color-medical-blue-hover: var(--color-brand-deep);
  --color-medical-teal: var(--color-action);
  --color-medical-teal-hover: var(--color-action-hover);
}

@layer base {
  body {
    @apply font-sans antialiased bg-slate-50 text-[var(--color-text-main)];
  }

  h1 {
    @apply text-3xl sm:text-4xl lg:text-[40px] font-extrabold tracking-tight text-[var(--color-brand)] mb-6 leading-tight;
    letter-spacing: -1.2px;
  }
  h2 {
    @apply text-2xl sm:text-[28px] font-bold tracking-tight text-[var(--color-brand)] mb-4 leading-tight;
    letter-spacing: -.6px;
  }
  h3 {
    @apply text-xl font-bold tracking-tight text-[var(--color-text-main)] mb-3;
  }
}

@utility pb-safe {
  padding-bottom: env(safe-area-inset-bottom);
}
```

- [ ] **Step 2: Запустити dev і перевірити що нічого не зламалося**

Run: `npm run dev`
Expected: сервер стартує на `http://localhost:3000`. Відкрийте `/`, `/patients/appointment`, `/prices`, `/contacts` — все рендериться. Старі `text-[var(--color-medical-blue)]` ще працюють (через алиаси).

- [ ] **Step 3: Typecheck**

Run: `npm run lint`
Expected: 0 помилок.

- [ ] **Step 4: Commit**

```bash
git add src/index.css
git commit -m "style: add tone-B design tokens + Lora typeface"
```

---

### Task 1.2: Перевірка регресій по всіх існуючих сторінках

**Files:** none (manual sweep).

- [ ] **Step 1: Список маршрутів для перевірки**

З `src/App.tsx`:
- `/` (Home)
- `/patients/appointment`
- `/patients/hospitalization`
- `/patients/route`
- `/prices`
- `/contacts`
- `/administration`
- `/services`
- `/services/:slug` (наприклад `/services/aritmologii`)
- `/doctors`
- `/professionals`
- `/education`
- `/about`
- `/about/history`
- `/about/news`
- `/faq`
- `/nszu`
- `/nszu/referral-instruction` (поза Layout)

- [ ] **Step 2: Обхід кожної сторінки**

`npm run dev`. Відкрити кожен маршрут. Очікуване — сторінки рендеряться без layout-розламів. Можуть змінитися кольори/розміри заголовків через нову `@layer base` — це нормально і входить в обсяг.

- [ ] **Step 3: Якщо знайшли регресію** — створіть TODO-нотатку у файлі `docs/superpowers/redesign-regressions.md` із описом і скріншотом. **Не виправляйте зараз** — обсяг плану дозволяє це робити в Этапах 6-8.

- [ ] **Step 4: Commit (якщо створили regressions-файл)**

```bash
git add docs/superpowers/redesign-regressions.md
git commit -m "chore: log regressions found after token rollout"
```

---

## Этап 2: UI-примітиви

### Task 2.1: Розширити `Button.tsx` — додати pill-варіанти

**Files:**
- Modify: `src/components/ui/Button.tsx`

- [ ] **Step 1: Замінити вміст файлу**

```tsx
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
```

- [ ] **Step 2: Verify**

```bash
npm run lint
```
Expected: 0 помилок.

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/Button.tsx
git commit -m "feat(ui): add pill-primary and pill-secondary variants to Button"
```

---

### Task 2.2: Створити `Section.tsx`

**Files:**
- Create: `src/components/ui/Section.tsx`

- [ ] **Step 1: Створити файл**

```tsx
import * as React from "react";
import { cn } from "./Button";

type Tone = "default" | "soft" | "navy" | "gradient";

export interface SectionProps extends React.HTMLAttributes<HTMLElement> {
  tone?: Tone;
  /** Контейнер всередині секції. За замовчуванням — `max-w-6xl`. */
  contained?: boolean;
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
```

- [ ] **Step 2: Verify** — `npm run lint` (0 помилок).

- [ ] **Step 3: Commit**

```bash
git add src/components/ui/Section.tsx
git commit -m "feat(ui): add Section primitive with tone variants"
```

---

### Task 2.3: Створити `Eyebrow.tsx` і `EyebrowSerif.tsx`

**Files:**
- Create: `src/components/ui/Eyebrow.tsx`
- Create: `src/components/ui/EyebrowSerif.tsx`

- [ ] **Step 1: `Eyebrow.tsx`**

```tsx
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
```

- [ ] **Step 2: `EyebrowSerif.tsx`**

```tsx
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
```

- [ ] **Step 3: Verify і commit**

```bash
npm run lint
git add src/components/ui/Eyebrow.tsx src/components/ui/EyebrowSerif.tsx
git commit -m "feat(ui): add Eyebrow and EyebrowSerif primitives"
```

---

### Task 2.4: Створити `Badge.tsx`

**Files:**
- Create: `src/components/ui/Badge.tsx`

- [ ] **Step 1: Створити файл**

```tsx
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

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  icon?: React.ReactNode;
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
```

- [ ] **Step 2: Verify і commit**

```bash
npm run lint
git add src/components/ui/Badge.tsx
git commit -m "feat(ui): add Badge primitive"
```

---

### Task 2.5: Створити `Stat.tsx` і `StatStrip.tsx`

**Files:**
- Create: `src/components/ui/Stat.tsx`
- Create: `src/components/ui/StatStrip.tsx`

- [ ] **Step 1: `Stat.tsx`**

```tsx
import { cn } from "./Button";

export type StatItem = {
  value: string;       // "88", "50K+", "142"
  label: string;       // "років роботи"
  caption?: string;    // "з 1936"
};

export const Stat = ({ value, label, caption, className }: StatItem & { className?: string }) => (
  <div className={cn("text-center px-2", className)}>
    <div className="text-4xl md:text-[38px] font-extrabold leading-none tracking-tighter text-[var(--color-action)]">
      {value}
    </div>
    <div className="mt-2 text-[11px] font-bold uppercase tracking-wider text-slate-600">{label}</div>
    {caption ? <div className="mt-1 text-[10px] text-slate-500">{caption}</div> : null}
  </div>
);
```

- [ ] **Step 2: `StatStrip.tsx`**

```tsx
import { Stat, type StatItem } from "./Stat";

export const StatStrip = ({ items }: { items: readonly StatItem[] }) => (
  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 rounded-[var(--radius-lg)] bg-[var(--color-action-soft)] py-8 px-4">
    {items.map((it, idx) => (
      <div
        key={it.label}
        className={
          idx < items.length - 1
            ? "md:border-r md:border-dashed md:border-teal-300"
            : ""
        }
      >
        <Stat {...it} />
      </div>
    ))}
  </div>
);
```

- [ ] **Step 3: Verify і commit**

```bash
npm run lint
git add src/components/ui/Stat.tsx src/components/ui/StatStrip.tsx
git commit -m "feat(ui): add Stat and StatStrip primitives"
```

---

## Этап 3: Дані-структури

### Task 3.1: Створити `src/data/scenarios.ts`

**Files:**
- Create: `src/data/scenarios.ts`

- [ ] **Step 1: Створити файл повністю**

```ts
export type PaymentMode = "free" | "paid" | "mixed" | "247";

export type ScenarioStep = { title: string; desc?: string };

export type ScenarioCta = {
  label: string;
  href: string;
  variant: "primary" | "secondary";
};

export type Scenario = {
  id: string;
  icon: string;              // emoji або lucide-name
  title: string;
  duration: string;
  paymentMode: PaymentMode;
  urgent?: boolean;
  shortSteps: string[];      // 3-4 елементи для прев'ю-картки
  fullSteps: ScenarioStep[]; // для розгорнутого вигляду
  docs: string[];            // "Що взяти з собою"
  ctas: ScenarioCta[];
};

export const SCENARIOS: readonly Scenario[] = [
  {
    id: "first-consultation",
    icon: "🩺",
    title: "Перша консультація",
    duration: "~45 хв",
    paymentMode: "free",
    shortSteps: [
      "Запис онлайн або (044) 249-70-17",
      "Зібрати документи й виписки",
      "Прийти за 15 хв до прийому",
      "Консультація + рекомендації",
    ],
    fullSteps: [
      { title: "Оберіть напрям", desc: "Кардіологія або ревматологія." },
      { title: "Запишіться", desc: "Онлайн через likari.in.ua або за телефоном реєстратури." },
      { title: "Підготуйте документи", desc: "Паспорт, направлення (за наявності), виписки попередніх лікарів." },
      { title: "Прийдіть за 15-20 хвилин", desc: "Реєстрація на 1 поверсі. Назвіть лікаря і час прийому." },
      { title: "Консультація + план", desc: "Лікар видасть рекомендації або направлення на госпіталізацію." },
    ],
    docs: [
      "Паспорт громадянина України або ID-картка",
      "Направлення (форма 057/о), якщо є",
      "Виписки з попередніх лікарень",
      "Результати ЕКГ, ЕхоКГ, КТ, МРТ, УЗД, якщо є",
    ],
    ctas: [
      { label: "Записатися", href: "/patients/appointment", variant: "primary" },
      { label: "Що взяти з собою", href: "/patients/route", variant: "secondary" },
    ],
  },
  {
    id: "nszu-referral",
    icon: "📋",
    title: "Я маю направлення НСЗУ",
    duration: "~30 хв",
    paymentMode: "free",
    shortSteps: [
      "Перевірити, що направлення для нашого центру",
      "Записатися (онлайн / телефон)",
      "Узяти направлення + паспорт",
      "Реєстрація → консультація",
    ],
    fullSteps: [
      { title: "Перевірте направлення", desc: "Має бути виписане на «ННЦ Інститут кардіології ім. М.Д. Стражеска»." },
      { title: "Запишіться на консультацію", desc: "Онлайн через likari.in.ua або (044) 249-70-17." },
      { title: "Підготуйте пакет документів", desc: "Паспорт, направлення, виписки, попередні обстеження." },
      { title: "Прийдіть за 15-20 хвилин", desc: "Реєстрація на 1 поверсі." },
      { title: "Консультація + план", desc: "Лікар видасть рекомендації або направлення на госпіталізацію." },
    ],
    docs: [
      "Паспорт або ID-картка",
      "Електронне направлення (роздруковане або в Дії)",
      "Виписки попередніх обстежень, якщо є",
      "Результати ЕКГ/ЕхоКГ за останні 6 міс.",
    ],
    ctas: [
      { label: "Записатися", href: "/patients/appointment", variant: "primary" },
      { label: "Що таке НСЗУ", href: "/nszu", variant: "secondary" },
    ],
  },
  {
    id: "planned-hospitalization",
    icon: "🏨",
    title: "Планова госпіталізація",
    duration: "5 кроків",
    paymentMode: "free",
    shortSteps: [
      "Направлення від лікаря",
      "Узгодження дати з відділенням",
      "Передопераційні обстеження",
      "Госпіталізація (3-7 днів)",
    ],
    fullSteps: [
      { title: "Направлення від кардіолога/ревматолога", desc: "За результатами амбулаторної консультації." },
      { title: "Узгодження дати", desc: "З координатором відділення за телефоном (044) 249-70-17." },
      { title: "Передопераційні обстеження", desc: "Аналізи, ЕКГ, рентген — частково можна зробити в нас." },
      { title: "Госпіталізація", desc: "Прибуття у відділення в призначений день з 9:00." },
      { title: "Лікування + виписка", desc: "Курс лікування 3-7 днів залежно від діагнозу." },
    ],
    docs: [
      "Паспорт або ID-картка",
      "Направлення на госпіталізацію",
      "Усі попередні виписки і результати обстежень",
      "Поточні препарати в оригінальній упаковці",
    ],
    ctas: [
      { label: "Деталі госпіталізації", href: "/patients/hospitalization", variant: "primary" },
      { label: "Зателефонувати", href: "tel:+380442497017", variant: "secondary" },
    ],
  },
  {
    id: "paid-diagnostics",
    icon: "🩻",
    title: "Платна діагностика",
    duration: "КТ · МРТ · Ехо",
    paymentMode: "paid",
    shortSteps: [
      "Записатися без направлення",
      "Підготовка (натще, без металу)",
      "Дослідження ~30-60 хв",
      "Висновок за 1-2 дні",
    ],
    fullSteps: [
      { title: "Запис", desc: "Через сайт likari.in.ua або за телефоном — без направлення." },
      { title: "Підготовка", desc: "Для МРТ — без металевих предметів. Для КТ серця — натще, без кави." },
      { title: "Дослідження", desc: "Тривалість 30-60 хвилин залежно від типу." },
      { title: "Висновок", desc: "Готовий за 1-2 робочі дні; видається в електронному вигляді або на руки." },
    ],
    docs: [
      "Паспорт або ID-картка",
      "Попередні знімки (для порівняння)",
      "Список поточних препаратів",
    ],
    ctas: [
      { label: "Записатися на КТ/МРТ", href: "https://likari.in.ua/", variant: "primary" },
      { label: "Ціни", href: "/prices", variant: "secondary" },
    ],
  },
  {
    id: "follow-up",
    icon: "🔄",
    title: "Контрольний прийом",
    duration: "~30 хв",
    paymentMode: "free",
    shortSteps: [
      "Ви вже наш пацієнт",
      "Запис до того ж лікаря",
      "Свіжі результати з собою",
    ],
    fullSteps: [
      { title: "Запис до свого лікаря", desc: "Онлайн або через реєстратуру." },
      { title: "Підготовка результатів", desc: "Свіжі аналізи, ЕКГ, висновки інших лікарів." },
      { title: "Контрольний огляд", desc: "Корекція терапії, динаміка показників." },
    ],
    docs: [
      "Паспорт",
      "Попередня виписка / висновки",
      "Свіжі аналізи (якщо призначені)",
    ],
    ctas: [
      { label: "Записатися", href: "/patients/appointment", variant: "primary" },
    ],
  },
  {
    id: "emergency",
    icon: "🚑",
    title: "Цілодобова допомога",
    duration: "приймальне 24/7",
    paymentMode: "247",
    urgent: true,
    shortSteps: [
      "При гострому стані — викликайте 103",
      "Адреса: вул. Святослава Хороброго, 5",
      "Чергова бригада на місці",
    ],
    fullSteps: [
      { title: "Невідкладна допомога — 103", desc: "При гострому коронарному синдромі, інсульті, тяжкій аритмії." },
      { title: "Самостійне звернення в приймальне", desc: "вул. Святослава Хороброго, 5, цілодобово." },
      { title: "Огляд черговим лікарем", desc: "Стабілізація → переведення у відповідне відділення." },
    ],
    docs: [
      "Паспорт (за можливості)",
      "Поточні препарати",
      "Документи попередніх госпіталізацій",
    ],
    ctas: [
      { label: "Як доїхати", href: "/contacts", variant: "primary" },
      { label: "103", href: "tel:103", variant: "secondary" },
    ],
  },
];
```

- [ ] **Step 2: Verify і commit**

```bash
npm run lint
git add src/data/scenarios.ts
git commit -m "feat(data): add patient scenarios"
```

---

### Task 3.2: Створити `src/data/stats.ts`, `nszu.ts`, `affiliations.ts`, `photos.ts`

**Files:**
- Create: `src/data/stats.ts`
- Create: `src/data/nszu.ts`
- Create: `src/data/affiliations.ts`
- Create: `src/data/photos.ts`

> Числа в `stats.ts` юридично значущі. До узгодження з адміністрацією — позначені TODO.

- [ ] **Step 1: `stats.ts`**

```ts
import type { StatItem } from "../components/ui/Stat";

/**
 * TODO(content): узгодити числа з адміністрацією інституту перед публікацією.
 * Джерело: річний звіт НАМН, статистичний бюлетень.
 */
export const HOMEPAGE_STATS: readonly StatItem[] = [
  { value: "88", label: "років роботи", caption: "з 1936" },
  { value: "12", label: "наукових відділень", caption: "кардіологія + ревматологія" },
  { value: "50K+", label: "пацієнтів", caption: "щороку (TODO: уточнити)" },
  { value: "142", label: "статті у Scopus", caption: "2020-2024 (TODO: уточнити)" },
];
```

- [ ] **Step 2: `nszu.ts`**

```ts
export type NszuService = {
  title: string;
  description: string;
};

export const NSZU_SERVICES: readonly NszuService[] = [
  { title: "Консультація", description: "Кардіолог, ревматолог" },
  { title: "Діагностика", description: "ЕКГ, ЕхоКГ, добове моніторування" },
  { title: "Госпіталізація", description: "Планова та невідкладна" },
];

export const NSZU_DETAILS_HREF = "/nszu";
export const NSZU_FULL_LIST_HREF = "/nszu#послуги";
```

- [ ] **Step 3: `affiliations.ts`**

```ts
export type Affiliation = {
  id: string;
  label: string;
  /** TODO(content): додати реальний svg-лого або зображення */
  logo?: string;
  /** Якщо потребує верифікації — true; на сайт виходить тільки після підтвердження */
  pendingVerification?: boolean;
  href?: string;
};

export const AFFILIATIONS: readonly Affiliation[] = [
  { id: "namn", label: "НАМН України", href: "https://amnu.gov.ua/" },
  { id: "nszu", label: "НСЗУ · ПМГ", href: "https://nszu.gov.ua/" },
  { id: "moz", label: "МОЗ України", href: "https://moz.gov.ua/" },
  { id: "license", label: "Ліцензія МОЗ" /* TODO(content): № і дата ліцензії */ },
  { id: "esc", label: "ESC partner", pendingVerification: true /* TODO(content): підтвердити статус */ },
];
```

- [ ] **Step 4: `photos.ts`**

```ts
export type ClinicPhoto = {
  src: string;       // /img/clinic/...
  alt: string;
  caption: string;
};

/** Перенесені з legacy у public/img/clinic/ — див. Task 7.1. До цього — placeholder-и. */
export const CLINIC_PHOTOS: readonly ClinicPhoto[] = [
  { src: "/img/clinic/building.webp", alt: "Будівля інституту", caption: "Будівля інституту" },
  { src: "/img/clinic/operating-room.webp", alt: "Операційна", caption: "Операційна" },
  { src: "/img/clinic/mri.webp", alt: "МРТ кабінет", caption: "МРТ" },
  { src: "/img/clinic/ward.webp", alt: "Палата", caption: "Палата" },
  { src: "/img/clinic/reception.webp", alt: "Реєстратура", caption: "Реєстратура" },
];
```

- [ ] **Step 5: Verify і commit**

```bash
npm run lint
git add src/data/stats.ts src/data/nszu.ts src/data/affiliations.ts src/data/photos.ts
git commit -m "feat(data): add stats, nszu, affiliations, photos data"
```

---

## Этап 4: Контент-компоненти

### Task 4.1: Створити `Hero.tsx` (варіант B — centered)

**Files:**
- Create: `src/components/ui/Hero.tsx`

- [ ] **Step 1: Створити файл**

```tsx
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

      {/* Контактна стрічка над фото */}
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

      {/* Фото-смуга */}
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
```

- [ ] **Step 2: Verify і commit**

```bash
npm run lint
git add src/components/ui/Hero.tsx
git commit -m "feat(ui): add Hero (centered variant) with NSZU badge and contact strip"
```

---

### Task 4.2: Створити `ScenarioCard.tsx`

**Files:**
- Create: `src/components/ui/ScenarioCard.tsx`

- [ ] **Step 1: Створити файл**

```tsx
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Badge } from "./Badge";
import type { Scenario, PaymentMode } from "../../data/scenarios";
import { cn } from "./Button";

const PAYMENT_BADGE: Record<PaymentMode, { label: string; variant: "success" | "warning" | "neutral" | "urgent" }> = {
  free: { label: "за НСЗУ", variant: "success" },
  paid: { label: "платно", variant: "warning" },
  mixed: { label: "змішано", variant: "neutral" },
  "247": { label: "приймальне 24/7", variant: "urgent" },
};

export type ScenarioCardProps = {
  scenario: Scenario;
  isExpanded: boolean;
  onToggle: () => void;
};

export const ScenarioCard = ({ scenario, isExpanded, onToggle }: ScenarioCardProps) => {
  const payment = PAYMENT_BADGE[scenario.paymentMode];
  const iconWrapClass = scenario.urgent
    ? "bg-red-100 text-red-700"
    : "bg-[var(--color-action-soft)] text-[var(--color-action)]";

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-expanded={isExpanded}
      className={cn(
        "text-left flex flex-col rounded-[var(--radius-md)] border-[1.5px] bg-white p-5 transition-all duration-150",
        "hover:border-[var(--color-action-ring)] hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5",
        isExpanded
          ? "border-[var(--color-action)] bg-[var(--color-action-soft)]"
          : "border-slate-200"
      )}
    >
      <div className={cn("w-11 h-11 rounded-xl flex items-center justify-center text-xl mb-3", iconWrapClass)}>
        <span aria-hidden="true">{scenario.icon}</span>
      </div>

      <h3 className="text-base font-bold text-[var(--color-brand-deep)] leading-snug mb-2">{scenario.title}</h3>

      <div className="flex flex-wrap gap-1.5 mb-3">
        <Badge variant="info">{scenario.duration}</Badge>
        <Badge variant={payment.variant}>{payment.label}</Badge>
      </div>

      <ol className="space-y-1.5 mb-4 flex-1">
        {scenario.shortSteps.map((step, idx) => (
          <li key={step} className="flex items-start gap-2 text-xs text-slate-700 leading-snug">
            <span className="flex-shrink-0 w-4 h-4 rounded-full bg-[var(--color-action-soft)] text-[var(--color-action)] text-[9px] font-extrabold flex items-center justify-center border border-teal-200 mt-0.5">
              {idx + 1}
            </span>
            <span>{step}</span>
          </li>
        ))}
      </ol>

      <div className="flex items-center justify-between pt-3 border-t border-dashed border-slate-200">
        <span className="text-xs font-bold text-[var(--color-action)]">
          {isExpanded ? "Згорнути ▲" : "Детальний маршрут"}
        </span>
        {!isExpanded ? <ArrowRight className="w-4 h-4 text-[var(--color-action)]" /> : null}
      </div>
    </button>
  );
};

// Окрема обгортка для use-cases, де треба перейти на сторінку, не розгортати
export const ScenarioCardLink = ({ scenario, href }: { scenario: Scenario; href: string }) => (
  <Link to={href} className="contents">
    <ScenarioCard scenario={scenario} isExpanded={false} onToggle={() => {}} />
  </Link>
);
```

- [ ] **Step 2: Verify і commit**

```bash
npm run lint
git add src/components/ui/ScenarioCard.tsx
git commit -m "feat(ui): add ScenarioCard"
```

---

### Task 4.3: Створити `ScenarioDetail.tsx`

**Files:**
- Create: `src/components/ui/ScenarioDetail.tsx`

- [ ] **Step 1: Створити файл**

```tsx
import { Link } from "react-router-dom";
import { Button } from "./Button";
import { Eyebrow } from "./Eyebrow";
import type { Scenario } from "../../data/scenarios";

export const ScenarioDetail = ({ scenario }: { scenario: Scenario }) => {
  return (
    <article className="rounded-[var(--radius-md)] border-2 border-[var(--color-action)] bg-white p-6 md:p-7 shadow-[var(--shadow-soft)]">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_1.4fr] gap-7">
        <div>
          <div className="mb-2"><Eyebrow>{scenario.icon} Сценарій активний</Eyebrow></div>
          <h4 className="text-xl md:text-2xl font-extrabold text-[var(--color-brand-deep)] tracking-tight mb-3">
            {scenario.title}
          </h4>

          {scenario.docs.length > 0 ? (
            <div className="bg-slate-50 border border-slate-200 rounded-[var(--radius-sm)] p-4 mb-4">
              <h5 className="text-[11px] font-bold uppercase tracking-wider text-[var(--color-action)] mb-2">
                Що взяти з собою
              </h5>
              <ul className="list-disc pl-5 space-y-1 text-sm text-slate-700 leading-snug">
                {scenario.docs.map((doc) => <li key={doc}>{doc}</li>)}
              </ul>
            </div>
          ) : null}

          <div className="flex flex-wrap gap-2">
            {scenario.ctas.map((cta) => (
              <Link key={cta.label} to={cta.href}>
                <Button variant={cta.variant === "primary" ? "pill-primary" : "pill-secondary"}>
                  {cta.label}
                </Button>
              </Link>
            ))}
          </div>
        </div>

        <div>
          <div className="mb-3"><Eyebrow>Кроки маршруту</Eyebrow></div>
          <ol className="space-y-3">
            {scenario.fullSteps.map((step, idx) => (
              <li key={step.title} className="pl-9 relative pb-3 border-b border-dashed border-slate-100 last:border-b-0">
                <span className="absolute left-0 top-0.5 w-6 h-6 rounded-full bg-[var(--color-action)] text-white text-xs font-extrabold flex items-center justify-center">
                  {idx + 1}
                </span>
                <div className="font-bold text-[var(--color-brand-deep)] text-sm mb-0.5">{step.title}</div>
                {step.desc ? <div className="text-xs text-slate-600 leading-relaxed">{step.desc}</div> : null}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </article>
  );
};
```

- [ ] **Step 2: Verify і commit**

```bash
npm run lint
git add src/components/ui/ScenarioDetail.tsx
git commit -m "feat(ui): add ScenarioDetail expanded view"
```

---

### Task 4.4: Створити `DoctorCard.tsx` (адаптер для існуючого `DoctorProfile`)

**Files:**
- Create: `src/components/ui/DoctorCard.tsx`

> **Важливо:** використовуємо існуючий тип `DoctorProfile` з `src/data/site.ts`, а не вигадуємо новий. Spec згадує `Doctor` тип, але реальність проекту — `DoctorProfile` уже є і заповнений.

- [ ] **Step 1: Створити файл**

```tsx
import { Link } from "react-router-dom";
import { cn } from "./Button";
import type { DoctorProfile } from "../../data/site";

export type DoctorCardProps = {
  doctor: DoctorProfile;
  href?: string;       // якщо задано — клік веде на сторінку лікаря
  className?: string;
};

export const DoctorCard = ({ doctor, href, className }: DoctorCardProps) => {
  const Wrapper = href ? Link : "div";
  const wrapperProps = href ? { to: href } : {};

  return (
    <Wrapper
      {...(wrapperProps as object)}
      className={cn(
        "block bg-white border border-slate-200 rounded-[var(--radius-md)] overflow-hidden transition-all",
        href ? "hover:border-[var(--color-action-ring)] hover:shadow-[var(--shadow-soft)] hover:-translate-y-0.5 cursor-pointer" : "",
        className
      )}
    >
      <div className="aspect-[4/5] bg-gradient-to-br from-slate-300 to-slate-500 relative">
        {doctor.photo ? (
          <img src={doctor.photo} alt={doctor.name} className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-5xl text-white opacity-50" aria-hidden="true">
            {doctor.name.split(" ").slice(0, 2).map((s) => s[0]).join("")}
          </div>
        )}
        <span className="absolute top-2.5 left-2.5 bg-[var(--color-brand-deep)]/85 backdrop-blur-sm text-white text-[9px] font-bold uppercase tracking-wide rounded px-2 py-0.5">
          {doctor.direction}
        </span>
      </div>
      <div className="p-3.5">
        <div className="font-bold text-sm text-[var(--color-brand-deep)] leading-tight">{doctor.name}</div>
        <div className="text-[11px] font-bold text-[var(--color-action)] mt-0.5">{doctor.title}</div>
        <div className="text-[11px] text-slate-600 mt-1 leading-snug line-clamp-2">{doctor.department}</div>
      </div>
    </Wrapper>
  );
};
```

- [ ] **Step 2: Verify і commit**

```bash
npm run lint
git add src/components/ui/DoctorCard.tsx
git commit -m "feat(ui): add DoctorCard adapter for DoctorProfile"
```

---

### Task 4.5: Створити `PhotoMosaic.tsx`

**Files:**
- Create: `src/components/ui/PhotoMosaic.tsx`

- [ ] **Step 1: Створити файл**

```tsx
import type { ClinicPhoto } from "../../data/photos";

export type PhotoMosaicProps = {
  photos: readonly ClinicPhoto[];   // мінімум 5 — перше йде як big
};

export const PhotoMosaic = ({ photos }: PhotoMosaicProps) => {
  if (photos.length < 5) {
    // Захисний рендер: показуємо стільки, скільки є, без grid-row span.
    return (
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
        {photos.map((p) => (
          <PhotoTile key={p.src} photo={p} />
        ))}
      </div>
    );
  }
  const [first, ...rest] = photos.slice(0, 5);
  return (
    <div className="grid grid-cols-3 grid-rows-2 gap-2 h-72 md:h-96">
      <PhotoTile photo={first} className="row-span-2 col-span-1" />
      {rest.map((p) => (
        <PhotoTile key={p.src} photo={p} />
      ))}
    </div>
  );
};

const PhotoTile = ({ photo, className = "" }: { photo: ClinicPhoto; className?: string }) => (
  <figure className={`relative rounded-[var(--radius-sm)] overflow-hidden bg-slate-300 ${className}`}>
    <img src={photo.src} alt={photo.alt} className="w-full h-full object-cover" loading="lazy" />
    <figcaption className="absolute inset-0 bg-gradient-to-t from-[rgb(15_31_74/0.6)] to-transparent flex items-end p-2.5">
      <span className="text-white text-[11px] font-semibold">{photo.caption}</span>
    </figcaption>
  </figure>
);
```

- [ ] **Step 2: Verify і commit**

```bash
npm run lint
git add src/components/ui/PhotoMosaic.tsx
git commit -m "feat(ui): add PhotoMosaic"
```

---

### Task 4.6: Створити `NszuBanner.tsx`

**Files:**
- Create: `src/components/ui/NszuBanner.tsx`

- [ ] **Step 1: Створити файл**

```tsx
import { Link } from "react-router-dom";
import { Button } from "./Button";
import { EyebrowSerif } from "./EyebrowSerif";
import { NSZU_SERVICES, NSZU_DETAILS_HREF, NSZU_FULL_LIST_HREF } from "../../data/nszu";

export const NszuBanner = () => {
  return (
    <div className="relative overflow-hidden rounded-[var(--radius-lg)] p-7 md:p-9 bg-gradient-to-br from-[var(--color-brand-deep)] to-[var(--color-action)] text-white">
      <span
        aria-hidden="true"
        className="absolute -right-8 -top-12 text-[280px] leading-none font-black opacity-[0.07] select-none"
      >
        ✓
      </span>

      <div className="relative">
        <EyebrowSerif className="text-teal-200 mb-2">Програма медичних гарантій</EyebrowSerif>
        <h2 className="text-2xl md:text-3xl font-extrabold tracking-tight mb-3 text-white">
          За направленням НСЗУ — <span className="text-teal-100">безкоштовно</span>
        </h2>
        <p className="text-sm md:text-base leading-relaxed opacity-95 max-w-2xl mb-5">
          Консультації, ЕКГ, ЕхоКГ, госпіталізація — у межах ПМГ. Якщо ваш сімейний лікар видав направлення, ви не платите за послуги.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
          {NSZU_SERVICES.map((s) => (
            <div
              key={s.title}
              className="bg-white/10 border border-white/20 rounded-[var(--radius-sm)] p-3 backdrop-blur-sm"
            >
              <div className="font-bold text-sm">{s.title}</div>
              <div className="text-xs opacity-80 mt-0.5">{s.description}</div>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-2">
          <Link to={NSZU_DETAILS_HREF}>
            <Button variant="pill-primary" className="bg-white text-[var(--color-action)] hover:bg-slate-100">
              Дізнатися деталі →
            </Button>
          </Link>
          <Link to={NSZU_FULL_LIST_HREF}>
            <Button variant="pill-secondary" className="bg-transparent border-white/40 text-white hover:bg-white/10 hover:border-white/60 hover:text-white">
              Список послуг ПМГ
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};
```

- [ ] **Step 2: Verify і commit**

```bash
npm run lint
git add src/components/ui/NszuBanner.tsx
git commit -m "feat(ui): add NszuBanner"
```

---

### Task 4.7: Створити `AffiliationStrip.tsx`

**Files:**
- Create: `src/components/ui/AffiliationStrip.tsx`

- [ ] **Step 1: Створити файл**

```tsx
import { AFFILIATIONS, type Affiliation } from "../../data/affiliations";

export const AffiliationStrip = () => {
  // Не показуємо unverified-афіліації (наприклад ESC partner до підтвердження)
  const visible = AFFILIATIONS.filter((a) => !a.pendingVerification);
  return (
    <div className="rounded-[var(--radius-md)] border border-dashed border-slate-300 bg-white py-6 px-5">
      <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold text-center mb-3">
        У партнерстві та під регуляцією
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4">
        {visible.map((a) => <AffiliationLogo key={a.id} aff={a} />)}
      </div>
    </div>
  );
};

const AffiliationLogo = ({ aff }: { aff: Affiliation }) => {
  const content = (
    <span className="px-3.5 py-1.5 bg-slate-50 rounded-md text-[11px] font-bold text-slate-600 border border-slate-200 transition-colors hover:border-[var(--color-action-ring)] hover:text-[var(--color-action)]">
      {aff.label}
    </span>
  );
  if (aff.href) {
    return (
      <a href={aff.href} target="_blank" rel="noreferrer">
        {content}
      </a>
    );
  }
  return content;
};
```

- [ ] **Step 2: Verify і commit**

```bash
npm run lint
git add src/components/ui/AffiliationStrip.tsx
git commit -m "feat(ui): add AffiliationStrip"
```

---

## Этап 5: Збираємо головну

### Task 5.1: Переписати `Home.tsx` як оркестратор

**Files:**
- Modify: `src/pages/Home.tsx` (повне переписування)

> Ця задача збирає все попереднє в одну сторінку. Зберігає поведінку розгортання сценаріїв через `useState`.

- [ ] **Step 1: Замінити вміст `src/pages/Home.tsx` повністю**

```tsx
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

const FEATURED_DOCTORS = DOCTORS.slice(0, 4); // перші 4 для прев'ю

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

      {/* 2 · СЦЕНАРІЇ ПАЦІЄНТА */}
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

      {/* 3 · НСЗУ */}
      <Section>
        <NszuBanner />
      </Section>

      {/* 4 · ЦИФРИ */}
      <Section tone="default" className="py-10 md:py-12">
        <StatStrip items={HOMEPAGE_STATS} />
      </Section>

      {/* 5 · ЛІКАРІ */}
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

      {/* 6 · ФОТО КЛІНІКИ */}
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

      {/* 7 · АФІЛІАЦІЇ */}
      <Section tone="default" className="py-12">
        <AffiliationStrip />
      </Section>
    </>
  );
};
```

- [ ] **Step 2: Запустити dev і перевірити**

```bash
npm run dev
```

Відкрити `http://localhost:3000`. Очікуване:
- Hero з 4 CTA, бейджем НСЗУ, контактною стрічкою, фото-смугою (placeholder поки що).
- Секція сценаріїв 3×2 з можливістю розгортати картку.
- Banner НСЗУ з градієнтом navy→teal.
- Stat-стрічка з 4 цифрами.
- 4 картки лікарів (фото з legacy-архіву працюють — `DOCTORS[].photo` уже містить URL).
- Mosaic з placeholder-ами фото клініки.
- Афіліаційна смуга.

- [ ] **Step 3: Typecheck**

```bash
npm run lint
```
Expected: 0 помилок. Якщо є помилки про відсутні поля `DoctorProfile` — звірте з `src/data/site.ts` і скоригуйте `DoctorCard.tsx`.

- [ ] **Step 4: Commit**

```bash
git add src/pages/Home.tsx
git commit -m "feat(home): rewrite Home as section orchestrator (tone B)"
```

---

## Этап 6: Layout

### Task 6.1: Спростити Header у `Layout.tsx`

**Files:**
- Modify: `src/components/layout/Layout.tsx`

> Прибираємо подвійну темну смугу, робимо один білий ряд. Sticky bottom toolbar теж прибираємо.

- [ ] **Step 1: Замінити `Layout.tsx` повністю**

```tsx
import { Outlet, Link } from "react-router-dom";
import { Phone } from "lucide-react";
import { MobileNav } from "./MobileNav";
import { MobileBottomPanel } from "./MobileBottomPanel";
import { ContactPhoneMenu } from "../ContactPhoneMenu";
import { Button } from "../ui/Button";
import { SITE_CONTACTS } from "../../data/site";

const Header = () => (
  <header className="bg-white border-b border-slate-200 sticky top-0 z-40">
    <div className="container mx-auto max-w-7xl px-4 py-3 flex items-center justify-between gap-4">
      {/* Лого */}
      <Link to="/" className="flex items-center gap-2.5 flex-shrink-0" aria-label="На головну сторінку">
        <span className="w-9 h-9 rounded-lg bg-gradient-to-br from-[var(--color-brand)] to-[var(--color-action)] flex-shrink-0" aria-hidden="true" />
        <span className="hidden sm:flex flex-col leading-tight">
          <span className="font-extrabold text-[13px] text-[var(--color-brand-deep)]">Інститут кардіології</span>
          <span className="text-[11px] text-slate-500">ім. М.Д. Стражеска</span>
        </span>
      </Link>

      {/* Меню (desktop) */}
      <nav className="hidden lg:flex items-center gap-6 text-[13px] font-semibold text-[var(--color-text-main)]">
        <Link to="/" className="hover:text-[var(--color-action)]">Головна</Link>
        <div className="relative group">
          <button className="hover:text-[var(--color-action)] inline-flex items-center gap-1">Пацієнтам ▾</button>
          <div className="absolute top-full left-0 hidden group-hover:block w-60 bg-white shadow-lg border border-slate-200 rounded-[var(--radius-md)] py-2 text-sm z-50 mt-1">
            <Link to="/patients/appointment" className="block px-4 py-2 hover:bg-slate-50">Як потрапити на прийом</Link>
            <Link to="/patients/hospitalization" className="block px-4 py-2 hover:bg-slate-50">Госпіталізація</Link>
            <Link to="/prices" className="block px-4 py-2 hover:bg-slate-50">Платні послуги та ціни</Link>
            <Link to="/faq" className="block px-4 py-2 hover:bg-slate-50">Часті питання</Link>
          </div>
        </div>
        <Link to="/services" className="hover:text-[var(--color-action)]">Послуги</Link>
        <Link to="/doctors" className="hover:text-[var(--color-action)]">Лікарі</Link>
        <Link to="/nszu" className="hover:text-[var(--color-action)]">НСЗУ</Link>
        <Link to="/about" className="hover:text-[var(--color-action)]">Про нас</Link>
        <Link to="/contacts" className="hover:text-[var(--color-action)]">Контакти</Link>
      </nav>

      {/* Контакт + CTA + мова */}
      <div className="flex items-center gap-3">
        <div className="hidden md:flex items-center gap-2 pr-3 border-r border-slate-200">
          <Phone className="w-4 h-4 text-[var(--color-action)]" />
          <a href={SITE_CONTACTS.phoneHref} className="text-[13px] font-bold text-[var(--color-brand-deep)]">
            {SITE_CONTACTS.phone}
          </a>
        </div>
        <Link to="/patients/appointment" className="hidden md:block">
          <Button variant="pill-primary">Записатися →</Button>
        </Link>
        <div className="hidden lg:flex gap-1 text-[10px] uppercase tracking-widest font-bold text-slate-400">
          <button className="text-[var(--color-text-main)]">УКР</button>
          <span>/</span>
          <button className="hover:text-[var(--color-text-main)]">EN</button>
        </div>
        <MobileNav />
      </div>
    </div>
  </header>
);

const Footer = () => (
  <footer className="bg-[var(--color-brand-deep)] text-slate-300 mt-auto">
    <div className="container mx-auto max-w-6xl px-4 py-12">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        <div>
          <h3 className="text-white text-base font-bold mb-3">Інститут Стражеска</h3>
          <p className="text-sm leading-relaxed">
            Національний науковий центр НАМН України · з 1936
          </p>
          <div className="flex flex-wrap gap-1.5 mt-3">
            {["НАМН", "НСЗУ", "МОЗ"].map((a) => (
              <span key={a} className="bg-white/10 px-2 py-0.5 rounded text-[10px] font-bold">{a}</span>
            ))}
          </div>
        </div>
        <div>
          <h4 className="text-white font-bold mb-3 text-sm">Пацієнтам</h4>
          <ul className="space-y-1.5 text-sm">
            <li><Link to="/patients/appointment" className="hover:text-white">Запис</Link></li>
            <li><Link to="/patients/hospitalization" className="hover:text-white">Госпіталізація</Link></li>
            <li><Link to="/prices" className="hover:text-white">Ціни</Link></li>
            <li><Link to="/faq" className="hover:text-white">FAQ</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-3 text-sm">Про нас</h4>
          <ul className="space-y-1.5 text-sm">
            <li><Link to="/administration" className="hover:text-white">Адміністрація</Link></li>
            <li><Link to="/about/history" className="hover:text-white">Історія</Link></li>
            <li><Link to="/about/news" className="hover:text-white">Новини</Link></li>
            <li><Link to="/education" className="hover:text-white">Освіта і наука</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="text-white font-bold mb-3 text-sm">Контакти</h4>
          <ul className="space-y-1.5 text-sm">
            <li>{SITE_CONTACTS.address}</li>
            <li>{SITE_CONTACTS.cityLine}</li>
            <li>
              <ContactPhoneMenu className="text-slate-300 hover:text-white" iconClassName="mr-0" menuAlign="left" />
            </li>
            <li>{SITE_CONTACTS.schedule}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 pt-5 mt-8 text-xs opacity-70 flex flex-col md:flex-row justify-between gap-2">
        <span>© {new Date().getFullYear()} ННЦ Інститут кардіології ім. М.Д. Стражеска</span>
        <span>Політика конфіденційності · Карта сайту</span>
      </div>
    </div>

    {/* Teal-смуга 24/7 */}
    <div className="bg-[var(--color-action)] text-white">
      <div className="container mx-auto max-w-6xl px-4 py-3 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs sm:text-sm">
        <span className="flex items-center gap-2 font-medium">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-200 animate-pulse" />
          Приймальне відділення працює <b>24/7</b>
        </span>
        <span>Невідкладна допомога: <a href="tel:103" className="font-extrabold underline-offset-2 hover:underline">103</a></span>
      </div>
    </div>
  </footer>
);

export const Layout = () => (
  <div className="min-h-screen flex flex-col bg-white">
    <Header />
    <main className="flex-1">
      <Outlet />
    </main>
    <Footer />
    <MobileBottomPanel />
  </div>
);
```

- [ ] **Step 2: Verify**

```bash
npm run dev
```

Перевірити:
- Шапка одна біла смуга з лого, меню, телефоном, CTA «Записатися», перемикачем мови.
- На мобільному (<lg) меню згортається в гамбургер; CTA «Записатися» прихована (її роль тепер виконує MobileBottomPanel).
- Footer: navy фон, 4 колонки, teal-смуга «Приймальне 24/7 · 103» внизу.
- Sticky bottom toolbar (desktop) — прибраний.

- [ ] **Step 3: Typecheck і commit**

```bash
npm run lint
git add src/components/layout/Layout.tsx
git commit -m "feat(layout): simplify header to single row, navy tone-B footer with 24/7 strip"
```

---

### Task 6.2: Перефарбувати `MobileNav.tsx`

**Files:**
- Modify: `src/components/layout/MobileNav.tsx`

- [ ] **Step 1: Замінити вміст**

```tsx
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "../ui/Button";

export const MobileNav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const toggle = () => setIsOpen(!isOpen);

  return (
    <div className="lg:hidden">
      <button onClick={toggle} className="p-2 text-[var(--color-brand-deep)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-action-ring)]" aria-label="Меню">
        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-[var(--shadow-card)] p-5 z-40"
          >
            <nav className="flex flex-col space-y-3 text-[var(--color-brand-deep)]">
              <Link to="/" onClick={toggle} className="text-base font-bold">Головна</Link>
              <Link to="/patients/route" onClick={toggle} className="text-base font-bold">Пацієнтам</Link>
              <Link to="/patients/appointment" onClick={toggle} className="text-slate-600 ml-4 text-sm">Записатися на прийом</Link>
              <Link to="/patients/hospitalization" onClick={toggle} className="text-slate-600 ml-4 text-sm">Госпіталізація</Link>
              <Link to="/prices" onClick={toggle} className="text-slate-600 ml-4 text-sm">Ціни</Link>
              <Link to="/services" onClick={toggle} className="text-base font-bold">Послуги та відділення</Link>
              <Link to="/doctors" onClick={toggle} className="text-slate-600 ml-4 text-sm">Лікарі</Link>
              <Link to="/nszu" onClick={toggle} className="text-base font-bold">НСЗУ</Link>
              <Link to="/contacts" onClick={toggle} className="text-base font-bold">Контакти</Link>

              <div className="h-px bg-slate-100 my-2" />

              <Link to="/professionals" onClick={toggle} className="text-slate-600 text-sm">Фахівцям</Link>
              <Link to="/education" onClick={toggle} className="text-slate-600 text-sm">Освіта і наука</Link>
              <Link to="/about" onClick={toggle} className="text-slate-600 text-sm">Про інститут</Link>

              <Link to="/patients/appointment" onClick={toggle} className="mt-3">
                <Button variant="pill-primary" className="w-full">Записатися онлайн →</Button>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
```

- [ ] **Step 2: Verify і commit**

```bash
npm run lint
npm run dev    # перевірити мобільне меню на 375px
git add src/components/layout/MobileNav.tsx
git commit -m "style(layout): repaint MobileNav with tone-B tokens"
```

---

### Task 6.3: Перефарбувати `MobileBottomPanel.tsx`

**Files:**
- Modify: `src/components/layout/MobileBottomPanel.tsx`

- [ ] **Step 1: Замінити вміст**

```tsx
import { Calendar, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { ContactPhoneMenu } from "../ContactPhoneMenu";

export const MobileBottomPanel = () => (
  <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 shadow-[var(--shadow-card)] p-2 flex justify-around items-center z-50 md:hidden pb-safe text-xs font-semibold pb-4 pt-3">
    <ContactPhoneMenu
      label="Подзвонити"
      className="flex-col justify-center text-[var(--color-text-main)] hover:text-[var(--color-action)] w-1/3 text-xs"
      iconClassName="w-6 h-6 mb-1 text-[var(--color-action)]"
      menuAlign="left"
      menuSide="top"
      showIcon
    />
    <Link
      to="/patients/appointment"
      className="flex flex-col items-center justify-center w-1/3 text-white bg-[var(--color-action)] hover:bg-[var(--color-action-hover)] rounded-[var(--radius-md)] py-1.5 mx-1 transition-colors"
    >
      <Calendar className="w-6 h-6 mb-1" />
      <span>Записатися</span>
    </Link>
    <Link to="/contacts" className="flex flex-col items-center justify-center w-1/3 text-[var(--color-text-main)] hover:text-[var(--color-action)]">
      <MapPin className="w-6 h-6 mb-1 text-[var(--color-action)]" />
      <span>Маршрут</span>
    </Link>
  </div>
);
```

- [ ] **Step 2: Verify і commit**

```bash
npm run lint
npm run dev
# перевірити панель внизу на 375px
git add src/components/layout/MobileBottomPanel.tsx
git commit -m "style(layout): repaint MobileBottomPanel with tone-B tokens"
```

---

## Этап 7: Контент із legacy-архіву

### Task 7.1: Перенести фото клініки у `public/img/clinic/`

**Files:**
- Create: `public/img/clinic/*.webp` (5 файлів)

> Архів: `institut/strazhesko.org.ua/wp-content/uploads/{рік}/{міс}/`. Шукаємо реальні фото будівлі, операційних, МРТ, палат, реєстратури.

- [ ] **Step 1: Знайти джерела**

```bash
# Перейти у корінь проекту
ls institut/strazhesko.org.ua/fotogalereya/ 2>/dev/null
ls institut/strazhesko.org.ua/wp-content/uploads/2024/ 2>/dev/null
```

- [ ] **Step 2: Створити папку**

```bash
mkdir -p public/img/clinic
```

- [ ] **Step 3: Конвертувати у WebP (max 1600px)**

Якщо встановлений `cwebp` (з пакета webp):
```bash
cwebp -resize 1600 0 -q 82 institut/strazhesko.org.ua/wp-content/uploads/<рік>/<міс>/<file>.jpg -o public/img/clinic/building.webp
# повторити для operating-room, mri, ward, reception
```

Якщо `cwebp` немає — використовуйте онлайн-конвертер або тимчасово залиште `.jpg`-копію (правте посилання у `src/data/photos.ts` відповідно).

- [ ] **Step 4: Перевірити що файли працюють**

```bash
npm run dev
# відкрити /
# у DevTools → Network: перевірити що photos.ts посилання резолвляться
```

- [ ] **Step 5: Commit**

```bash
git add public/img/clinic
git commit -m "chore(content): import clinic photos from legacy archive"
```

> **Якщо реальних фото немає в архіві** — використати `lipsum.app/images/` placeholder-и або нейтральні фото з Unsplash тимчасово; додати TODO у `src/data/photos.ts`.

---

### Task 7.2: Доробити `affiliations.ts` реальними даними

**Files:**
- Modify: `src/data/affiliations.ts`
- Optional: `public/docs/license.pdf`

- [ ] **Step 1: Знайти ліцензію в архіві**

```bash
ls institut/strazhesko.org.ua/litsenziya/ 2>/dev/null
```

- [ ] **Step 2: Скопіювати pdf**

```bash
mkdir -p public/docs
cp institut/strazhesko.org.ua/litsenziya/<file>.pdf public/docs/license.pdf
```

- [ ] **Step 3: Оновити `affiliations.ts`** — додати реальний номер ліцензії і href:

```ts
{ id: "license", label: "Ліцензія МОЗ № АГ-602587", href: "/docs/license.pdf" },
```

(Замінити «АГ-602587» на реальний номер з PDF.)

- [ ] **Step 4: Verify і commit**

```bash
npm run lint
git add public/docs/license.pdf src/data/affiliations.ts
git commit -m "chore(content): add real MoH license + update affiliations"
```

---

## Этап 8: Фінальна перевірка

### Task 8.1: Production build і smoke test

**Files:** none

- [ ] **Step 1: Production build**

```bash
npm run build
```
Expected: бандл збирається без помилок. Розмір — порівняйте з попереднім (повинен бути ±10% від baseline).

- [ ] **Step 2: Preview**

```bash
npm run preview
```
Відкрийте URL який видасть vite (зазвичай `http://localhost:4173`).

- [ ] **Step 3: Smoke-обхід**

Пройдіть по всіх маршрутах із Task 1.2 список. Очікуване — кожна сторінка рендериться, новий header/footer присутній на всіх (окрім `/nszu/referral-instruction`, де Layout не використовується). Перевірка особливо для:
- `/` — повна нова композиція
- `/patients/appointment` — старі стилі, але h1/h2 у новій типографіці; primary `Button` лишається синім (бо variant="default")
- `/patients/hospitalization`, `/prices`, `/contacts`, `/administration`, `/services/<slug>` — чи нічого не «їде»

- [ ] **Step 4: Mobile sweep на 375px**

DevTools → toggle device → iPhone SE / 375px:
- Hero: всі 4 CTA stack-нуто колонкою, primary першою.
- Сценарії: 1 колонка.
- Header: гамбургер, логотип-mark + назва видні; CTA «Записатися» прихована — її роль виконує bottom-panel.
- Footer: вузький, стрічка 24/7 переходить у 2 рядки.
- MobileBottomPanel: telephone / запис (teal pill) / маршрут.

- [ ] **Step 5: Якщо знайшли регресію** — нотатки у `docs/superpowers/redesign-regressions.md` (якщо файл створено в Task 1.2). Виправлення — окремими коммітами `fix:` в межах цього ж плану.

- [ ] **Step 6: Final commit (якщо все ок)**

```bash
git commit --allow-empty -m "chore: ux redesign complete — tone B + scenario-driven home"
```

---

## Критерії готовності

- [ ] Усі компоненти з File Structure створені, без `any`-типів, без `as`-cast'ів.
- [ ] Усі дані з `src/data/*.ts` створені і підключені у Home.
- [ ] `npm run lint` (= `tsc --noEmit`) проходить без помилок.
- [ ] `npm run build` успішний.
- [ ] Усі маршрути з App.tsx відкриваються без 500/runtime-помилок.
- [ ] Mobile (375px) — головна не зламана, всі CTA достижимі.
- [ ] Контактний `tel:`-лінк (`SITE_CONTACTS.phoneHref`) працює скрізь.
- [ ] Числа в `Stats` мають TODO-маркер до фактичного узгодження.
- [ ] Фото лікарів — реальні (з `DOCTORS[].photo`); фото клініки — реальні з legacy або placeholder з TODO.
- [ ] Sticky bottom toolbar (desktop) прибраний з `Layout.tsx`.
- [ ] Header — один білий ряд замість двох тёмних смуг.

---

## Open Questions (не блокують план, але вимагають узгодження з адміністрацією)

1. **Числа в `stats.ts`** — підтвердити перед публікацією.
2. **Згоди на публікацію фото лікарів** — поточні `DOCTORS[].photo` посилаються на legacy-URL. Перевірити, чи всі лікарі дали згоду.
3. **ESC partnership** — лишається `pendingVerification: true`, доки немає офіційного підтвердження. На сайт не виходить.
4. **Назва інституту в `<title>`** — використовувати скорочену чи повну. Зараз скорочена.
5. **FAQ-секція** — якщо потрібна, створіть `src/data/faq.ts` + `FaqAccordion.tsx` за зразком інших компонентів. Не входить у MVP цього плану.
