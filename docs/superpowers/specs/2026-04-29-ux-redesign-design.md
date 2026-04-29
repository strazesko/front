# UX-редизайн сайту Інституту Стражеска

**Дата:** 2026-04-29
**Автор узгодження:** dr.batsakai@gmail.com
**Підхід реалізації:** №3 — компонентна система + міграція реального контенту з легаси-архіву `institut/`

---

## 1. Контекст і обсяг

Сайт ННЦ «Інститут кардіології, клінічної та регенеративної медицини імені М.Д. Стражеска» НАМН України. Заготовка приїхала з Google AI Studio. Контент — українська. Стек: React 19 + TypeScript + Vite 6 + Tailwind v4 (через `@tailwindcss/vite`, без config-файлів) + React Router v7. Тестів немає, лінт — лише `tsc --noEmit`.

**Скоуп редизайну (B+):** редизайн ключових блоків головної сторінки + перебудова шапки/футера + введення компонентної системи + перенос реальних даних і фото з легаси-архіву `institut/strazhesko.org.ua/` у `src/data/` та `public/img/`. Внутрішні сторінки (`Appointment`, `Hospitalization`, `Prices`, `Contacts`, `NSZU` тощо) не перекроюємо за layout — вони отримують візуальне оновлення автоматично через нові токени теми та переписане кореневе `Layout`. Фото-архів `institut/wp-content/uploads/` (~2 ГБ) **не** тягнемо в бандл — вибираємо ~30-50 файлів.

**Out of scope:**
- Створення нових сторінок (`/services`, `/doctors` як повна сторінка, `/professionals`, `/education`, `/about` повна) — наразі вони ведуть на Home через catch-all і так залишаються.
- Інтеграція форм із бекендом (`react-hook-form` + `zod` встановлені, але форми залишаються на `useState` з `isSubmitted=true`).
- Інтеграція `@google/genai` чи будь-яка LLM-логіка.
- Повна міграція контенту WordPress (новини, статті, документи) — лише ті дані, що потрібні для нових блоків головної.

---

## 2. Пріоритети пацієнта (підтверджено замовником)

Послідовність CTA на головній: **A → C → B → E → D / F / G**.

1. **A.** Записатися на консультацію — primary CTA скрізь
2. **C.** НСЗУ (закриває страх «це платно?») — окремий банер, eyebrow-бейдж у hero
3. **B.** Госпіталізація — secondary CTA в hero, окремий сценарій, лінк
4. **E.** Платні послуги та ціни — secondary CTA в hero
5. Решта (маршрут, авторитет, історія) — нижче в потоці

**Hero обовʼязково тримає 4 CTA з ієрархією**: «Записатися на консультацію» (primary teal-pill), «Госпіталізація» / «Діагностика КТ/МРТ» / «Платні послуги та ціни» (secondary white-pill).

---

## 3. Дизайн-вектор: тон B (теплий, емпатичний)

- Navy `#1e3a8a` лишається як основа авторитету (заголовки, шапка, бренд).
- **Teal `#0d9488` стає кольором дії** — CTA, лінки, акценти, ring у focus-станах.
- Mint `#f0fdfa` — мʼяке тло секцій, hover-стани.
- Радіуси мʼякші (pill для CTA, 14-20px для карток).
- Тіні з кольоровим rgba (теплий `rgb(13 148 136 / .12-.45)`).
- Шрифт: Inter як основний + Lora italic для 1-2 акцентів («з 1936 року»).
- Звертання до пацієнта як до людини, без формальної лексики.

**Trust-сигнали (підтверджено):** числа інституту, лікарі з обличчям і регаліями, реальні фото клініки, афіліації (НАМН/НСЗУ/МОЗ/ESC), великий блок НСЗУ, наука/публікації. **Не використовуємо:** відгуки пацієнтів (етика/GDPR), новинна стрічка (тільки якщо редакція реально оновлює).

---

## 4. Дизайн-токени (`src/index.css`)

Розширюємо блок `@theme {}`. Поточні `--color-medical-blue` / `--color-medical-teal` лишаємо як **алиаси** для зворотної сумісності — щоб не зламати існуючі сторінки, що використовують ці змінні в `text-[var(--color-medical-blue)]`.

```css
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

  /* Зворотна сумісність */
  --color-medical-blue: var(--color-brand);
  --color-medical-blue-hover: var(--color-brand-deep);
  --color-medical-teal: var(--color-action);
  --color-medical-teal-hover: var(--color-action-hover);
}
```

`@layer base` оновити: глобальні стилі для `h1`–`h3` повʼязати з новою шкалою (див. секцію 5). Додати імпорт Lora через Google Fonts.

---

## 5. Типографічна шкала

| Рівень | Розмір/Висота | Вага | Letter | Призначення |
|---|---|---|---|---|
| `display` | 56/64 | Inter 800 | -2px | Тільки hero h1 на головній. **Один на сайт.** |
| `h1` | 40/44 | Inter 800 | -1.2px | Заголовок сторінки. Один на сторінку. |
| `h2` | 28/34 | Inter 700 | -.6px | Заголовки секцій. |
| `h3` | 20/26 | Inter 700 | – | Заголовки карток (сценарії, лікарі, послуги). |
| `h4` / overline | 16/22 | Inter 700 uppercase | +.5px | «Документи з собою», розділи всередині картки. |
| `body-lg` | 18/30 | Inter 400 | – | Lead-параграф під h1, intro в секціях. |
| `body` | 16/26 | Inter 400 | – | **Все інше. Мінімум 16px** для аудиторії 50–75 років. |
| `body-sm` | 14/22 | Inter 400 | – | Підписи, форми, метадані. |
| `label` / kicker | 11/16 | Inter 700 uppercase teal | +.8px | Eyebrow над h2, статуси, бейджі. |
| `eyebrow-serif` | 16/22 | Lora italic 500 | – | 1-2 рази на головну (hero, історія). |

**Правила:**
- `line-height: 1.65` для довгих абзаців.
- Контраст: основний текст `slate-900` на білому, muted — `slate-600`, не світліше.
- Заборонено: uppercase для абзаців, letter-spacing у body, текст на градієнті без overlay.

---

## 6. Каркас головної сторінки (11 блоків зверху вниз)

Послідовність затверджена замовником.

| # | Блок | Тип | Мета |
|---|---|---|---|
| 0 | HEADER | core | Спрощуємо — один ряд, sticky, біла. |
| 1 | HERO | must | Hero вар. **B (centered)** + 4 CTA + бейдж НСЗУ + контактна стрічка. |
| 2 | СЦЕНАРІЇ ПАЦІЄНТА | **must** | 6 карток у сітці 3×2 з розгортанням на місці. **Ключовий блок довіри.** |
| 3 | НСЗУ banner | must | Великий блок «За направленням НСЗУ — безкоштовно» з градієнтом navy→teal. |
| 4 | ЦИФРИ | must | Тонка стрічка: 88 років / 12 відділень / 50K+ пацієнтів / 142 публікації. |
| 5 | ЛІКАРІ preview | must | 4 ключових лікарі з фото, бейджем спеціалізації, регаліями. CTA «Усі лікарі →». |
| 6 | ФОТО клініки | must | Mosaic 5 фото (будівля, операційна, МРТ, палата, реєстратура). |
| 7 | АФІЛІАЦІЇ | must | Тонка пунктирна стрічка: НАМН, НСЗУ, МОЗ, ліцензія, ESC. |
| 8 | НАУКА (опц.) | optional | Можна обʼєднати з блоком 4. Лінк на `/education`. |
| 9 | FAQ (опц.) | optional | 5-7 акордеонів. Чи потрібне направлення? Скільки чекати? Ввімкнути після узгодження тексту. |
| 10 | FOOTER | core | Темно-navy, 4 колонки, teal-смуга «Приймальне 24/7 · Невідкладна 103». |

---

## 7. HERO (варіант B — centered)

**Структура зверху вниз:**
1. Бейдж «✓ безкоштовно за направленням НСЗУ» (success-badge, pill).
2. Eyebrow «Київ, з 1936 року» — Lora italic, teal-700.
3. `display`-заголовок — `«Турбота про серце, якій можна довіряти»` з teal-вкрапленням на частині фрази.
4. `body-lg` lead-параграф — командна суть, ~2 рядки.
5. Ряд із 4 CTA: primary teal-pill «Записатися на консультацію →», три secondary white-pill з navy-текстом (на hover — teal-рамка). На mobile — колонка, primary першою.
6. **Фото-стрічка знизу** на повну ширину (висота ~120-180px) — реальна будівля інституту/команда.
7. Контактна метастрічка над фото (на білому): Реєстратура `(044) 275-66-22` · Графік `Пн–Пт 8:00–18:00` · Приймальне `24/7` (з зеленим animate-pulse).

**Тло:** `linear-gradient(180deg, #f0fdfa 0%, #fff 50%)` — мʼякий перехід mint→white.

---

## 8. Сценарії пацієнта — `<ScenarioCard />` + `<ScenarioDetail />`

**Шість сценаріїв:**
1. Перша консультація (~45 хв · за НСЗУ)
2. Я маю направлення НСЗУ (~30 хв · безкоштовно)
3. Планова госпіталізація (5 кроків · за НСЗУ)
4. Платна діагностика (КТ · МРТ · Ехо · платно)
5. Контрольний прийом (~30 хв · за НСЗУ)
6. Цілодобова допомога (приймальне 24/7) — візуально відрізняється: червона іконка-плашка, urgency-tag

**Анатомія картки:**
- Іконка в плашці `44×44` радіус-12 — teal-100 для звичайних, red-100 для urgent.
- `h3` заголовок (16-18px).
- Бейджі: тривалість + платно/безкоштовно/24/7.
- 3-4 короткі кроки з нумерацією (teal-кружки 16×16).
- CTA-стрілка «Детальний маршрут →» внизу, з teal-анімацією на hover.

**Поведінка:**
- Hover: рамка `--color-action-ring`, тінь `--shadow-soft`, `translateY(-2px)`.
- Клік: розгортається на повну ширину сітки (`grid-column: span 3`) — компонент `<ScenarioDetail />`. Усередині: повна назва, lead-абзац, бокс «Що взяти з собою», 5 пронумерованих кроків з підзаголовками, 2 CTA.
- На мобільному: 1 колонка, розгортання — accordion-стиль.

**Тип даних:**

```ts
// src/data/scenarios.ts
export type PaymentMode = 'free' | 'paid' | 'mixed' | '24/7';

export type Scenario = {
  id: string;
  icon: string;             // emoji або lucide-name
  title: string;
  duration: string;         // "~45 хв" / "5 кроків"
  paymentMode: PaymentMode;
  urgent?: boolean;
  shortSteps: string[];     // 3-4 елементи для preview
  fullSteps: Array<{ title: string; desc: string }>;  // для розгорнутого
  docs: string[];           // "Що взяти з собою"
  ctas: Array<{ label: string; href: string; variant: 'primary' | 'secondary' }>;
};
```

---

## 9. Решта блоків — деталі компонентів

### 9.1 `<NszuBanner />`
Градієнт `linear-gradient(135deg, #0f1f4a 0%, #0d9488 100%)`, велика декоративна `✓` з opacity .07 справа. Eyebrow «Програма медичних гарантій» (Lora italic). H2 з teal-вкрапленням «безкоштовно». Lead-параграф (~2 рядки). Сітка 3 плашки на `rgba(255,255,255,.1)` + backdrop-blur — Консультація / Діагностика / Госпіталізація. 2 CTA: white-pill primary + ghost-pill з прозорою рамкою. Дані: `src/data/nszu.ts` (масив послуг ПМГ + лінк на повну сторінку `/nszu`).

### 9.2 `<StatStrip />`
4 показники в горизонтальному ряду на `bg-[--color-action-soft]`, розділювачі — `border-r border-dashed teal-300`. Число — Inter 800 38px teal-600 letter -1.4px. Лейбл — uppercase 11px slate-600. Підпис — 10px slate-500 («з 1936», «щороку», «2020-2024»). Дані: `src/data/stats.ts`. **⚠ Юридично значущі заявлення — узгодити числа з адміністрацією перед публікацією.** До узгодження — використовувати TODO-маркери.

### 9.3 `<DoctorCard />`
- Сітка 4 на десктопі, 2 на планшеті, 1 на мобільному.
- Фото 4:5 з overlay-бейджем спеціалізації (top-left, navy 85% + backdrop-blur).
- Plate: ФІО (Inter 700 14px navy), ступінь (teal 700 11px), фокус-області (slate-600 11px).
- Hover: рамка teal, тінь, lift -2px.
- CTA-row під сіткою: secondary-pill «Усі лікарі — N+ →» (число динамічно з `doctors.ts`).
- Дані: `src/data/doctors.ts`. Фото з `institut/administratsiya/` + `wp-content/uploads/` → `public/img/doctors/`.

```ts
// src/data/doctors.ts
export type Doctor = {
  id: string;
  fullName: string;
  degree: string;          // "д.мед.н., професор"
  position?: string;       // "завідувач відділення"
  specializations: string[];  // ["кардіологія", "інтервенційна кардіологія"]
  primaryBadge: string;    // одна — для бейджа на фото
  focus: string;           // 1 рядок до 60 символів
  photo?: string;          // /img/doctors/ivanenko.webp
  isFeaturedHome?: boolean;  // для preview на головній (4-6 шт.)
};
```

### 9.4 `<PhotoMosaic />`
CSS-grid `grid-template-columns: 2fr 1fr 1fr; grid-template-rows: 1fr 1fr; gap: 8px`. Велика фотографія `grid-row: span 2` — будівля. 4 малі — операційна, МРТ, палата, реєстратура. Кожне фото — затемнення `linear-gradient(180deg, transparent 60%, rgb(15 31 74 / .6) 100%)` + caption ліворуч-знизу. Фото — WebP, max 1600px, lazy-load. Лінк «Уся медіагалерея →» на `/about/media`. Дані: `src/data/photos.ts` (масив із `caption`, `src`, `alt`).

### 9.5 `<AffiliationStrip />`
Тонка пунктирна полоса. Маленький eyebrow «У партнерстві та під регуляцією». 5 плашок `bg-slate-50 border slate-200`. На MVP — текстові, потім svg-лого. Дані: `src/data/affiliations.ts`. **⚠ ESC partnership — потребує верифікації перед публікацією як логотип.**

### 9.6 `<FaqAccordion />`
Опційно. 5-7 питань. Стиль: white card border slate-200 radius-md, кнопка-розгортання з `lucide:chevron-down` 90° rotate. Дані: `src/data/faq.ts`. **Включаємо, коли тексти узгоджені з адміністрацією — інакше пропускаємо в MVP.**

---

## 10. Header / Footer

### 10.1 `<Header />` — спрощуємо

**Поточний стан:** двоярусна шапка — чорна інфо-смуга `bg-slate-800` зверху + основне меню на градієнті `from-blue-950 via-blue-900 to-sky-700`, плюс sticky bottom toolbar (desktop only).

**Новий стан:** один ряд, біла, sticky, `border-b slate-200`.

- **Ліво:** лого 32×32 (gradient navy→teal mark) + назва в 2 рядки `«Інститут кардіології · ім. М.Д. Стражеска»`.
- **Центр:** меню (7 пунктів — Головна, Пацієнтам ▾, Послуги, Лікарі, НСЗУ, Про нас, Контакти). Inter 600 12px navy. Hover: teal.
- **Право:** компактний phone-block `«Реєстратура · (044) 275-66-22»` + primary CTA-pill «Записатися →» + перемикач мови `УКР / EN`.
- **Адресу і графік виносимо в hero** — на головній все одно дублюється, у header лишається тільки телефон.
- **Прибираємо** sticky bottom toolbar (`<div className="sticky bottom-0 ...">` у `Layout.tsx:131-151`) — на mobile це робить `<MobileBottomPanel />`, на desktop — header. Дублювання.

### 10.2 `<MobileNav />` — оновлюємо стилі, не структуру

Лишається `framer-motion`-овий бургер. Меню перекрашуємо в нові токени — biйй фон, navy текст, teal акценти, primary-CTA внизу з `--shadow-cta`.

### 10.3 `<MobileBottomPanel />` — оновлюємо стилі

3 кнопки: «Подзвонити» (link), «Записатися» (primary teal-pill), «Маршрут» (secondary). `pb-safe` лишаємо. Перефарбовуємо.

### 10.4 `<Footer />`

Темно-navy `#0f1f4a` (замість поточного `slate-900`). 4 колонки grid. Внизу — teal-стрічка (`bg-[--color-action]`) з повідомленням `«🟢 Приймальне відділення працює 24/7 · Невідкладна допомога: 103»`. Animate-pulse зелений індикатор.

---

## 11. Компонентний API

Усі нові компоненти живуть у `src/components/ui/`. Кожен — окремий файл, експортує named-export. Стилі — Tailwind classes через `cn()` з `Button.tsx`. Без додаткових залежностей.

```
src/components/ui/
├── Button.tsx              [існує — додаємо variant: "pill-primary" | "pill-secondary"]
├── Section.tsx             [новий] — обгортка для секції з consistent padding/max-width
├── Eyebrow.tsx             [новий] — uppercase teal label
├── EyebrowSerif.tsx        [новий] — Lora italic
├── Badge.tsx               [новий] — варіанти: success/info/warn/neutral/urgent
├── Stat.tsx                [новий] — одна цифра з лейблом і підписом
├── ScenarioCard.tsx        [новий]
├── ScenarioDetail.tsx      [новий] — розгорнута картка
├── DoctorCard.tsx          [новий]
├── PhotoMosaic.tsx         [новий]
├── NszuBanner.tsx          [новий]
├── StatStrip.tsx           [новий] — 4×Stat в ряд
├── AffiliationStrip.tsx    [новий]
├── FaqAccordion.tsx        [новий — опційно для MVP]
└── Hero.tsx                [новий] — hero блок головної (вар. B)
```

**Принципи:**
- Компонент приймає типизовані пропси з `src/data/*.ts`-типів.
- Без власного state, окрім `ScenarioDetail` (розгорнутий стан) і `FaqAccordion`.
- Без `any`. Без `as` cast'ів.
- A11y: всі інтерактивні картки — `<button>` або `<Link>` (не `<div onClick>`). `aria-label` для іконкових CTA.

---

## 12. Дані — `src/data/*.ts`

Усі контент-залежні масиви виносимо в типизовані модулі. Замовник може правити тексти без JSX.

```
src/data/
├── site.ts                 [існує — телефон, адреса, графік]
├── scenarios.ts            [новий] — 6 сценаріїв пацієнта
├── doctors.ts              [новий] — ~30-60 лікарів, з них isFeaturedHome=true для головної
├── stats.ts                [новий] — 4 числа з примітками-джерелами (TODO до узгодження)
├── nszu.ts                 [новий] — список послуг ПМГ, лінк на повну сторінку
├── photos.ts               [новий] — масив фото для головної + галерея
├── affiliations.ts         [новий] — НАМН, НСЗУ, МОЗ, ESC, ліцензія
└── faq.ts                  [новий — якщо включаємо FAQ-секцію]
```

Кожен файл експортує:
- `type Foo = { ... }` — структура одного елемента
- `export const FOO_LIST: readonly Foo[] = [...] as const;`

---

## 13. Міграція контенту з легаси-архіву

**Папка `institut/strazhesko.org.ua/` — HTTrack-зеркало WordPress-сайту, не код.** Витягуємо вибірково:

| З архіву | У проект | Що саме |
|---|---|---|
| `institut/administratsiya/index.html` | `src/data/doctors.ts` (керівництво) + `public/img/doctors/` | Реальні ФІО, посади, фото керівництва (5-10 чоловік) |
| `institut/naukovo-klinichni-pidrozdili/*/` | `src/data/departments.ts` *(якщо буде час)* | 12 наукових підрозділів — назви, керівники |
| `institut/wp-content/uploads/{2023,2024}/` | `public/img/clinic/` | ~10-15 фото будівлі, операційних, обладнання, палат |
| `institut/fotogalereya/` | `public/img/gallery/` | 20-30 фото для медіагалереї (не для головної — для `/about/media`) |
| `institut/programa-medichnih-garantij/` | `src/data/nszu.ts` | Перелік послуг ПМГ, тарифи, FAQ |
| `institut/litsenziya/*.pdf` | `public/docs/license.pdf` + посилання у `affiliations.ts` | Ліцензія МОЗ |
| `institut/contacts/`, `kontakti-dlya-zvernennya/` | `src/data/site.ts` (якщо щось доповнюється) | Контакти всіх структур |

**Правила:**
- Усі фото переконвертовуємо у **WebP, max 1600px по довшій стороні**, з оригіналу — до бандлу не тягнемо.
- HTML-парсинг — вручну (читаємо потрібні сторінки і копіюємо), **не пишемо парсер**. Це спеціфічний контент, парсити для автоматизації — overkill.
- Великі PDF — у `public/docs/`, не в JSON.
- Папки архіву **не видаляємо** — лишаються як джерело.

⚠ **Згоди на публікацію фото лікарів — окремий процес з адміністрацією інституту.** До отримання згоди — використовуємо placeholder-фото з gradient-плашкою + ініціалами.

---

## 14. Файли, що змінюються або створюються

### Змінюються
- `src/index.css` — нова палітра, токени, типографіка, `@layer base` для h1-h3, імпорт Lora.
- `src/components/layout/Layout.tsx` — спрощуємо Header (один ряд), Footer (тон B), прибираємо sticky bottom toolbar.
- `src/components/layout/MobileNav.tsx` — оновлення стилів під нові токени.
- `src/components/layout/MobileBottomPanel.tsx` — оновлення стилів.
- `src/components/ui/Button.tsx` — додаємо варіанти `"pill-primary"` і `"pill-secondary"`, оновлюємо існуючі під теплі тіні.
- `src/pages/Home.tsx` — повністю переписуємо як оркестратор, що компонує секції з нових UI-компонентів і даних.
- `src/data/site.ts` — мінорно (адреса/графік не змінюємо, але можемо додати `emergencyPhone: '103'`).

### Створюються (компоненти)
- `src/components/ui/Section.tsx`
- `src/components/ui/Eyebrow.tsx`
- `src/components/ui/EyebrowSerif.tsx`
- `src/components/ui/Badge.tsx`
- `src/components/ui/Stat.tsx`
- `src/components/ui/StatStrip.tsx`
- `src/components/ui/Hero.tsx`
- `src/components/ui/ScenarioCard.tsx`
- `src/components/ui/ScenarioDetail.tsx`
- `src/components/ui/DoctorCard.tsx`
- `src/components/ui/PhotoMosaic.tsx`
- `src/components/ui/NszuBanner.tsx`
- `src/components/ui/AffiliationStrip.tsx`
- `src/components/ui/FaqAccordion.tsx` (опційно)

### Створюються (дані)
- `src/data/scenarios.ts`
- `src/data/doctors.ts`
- `src/data/stats.ts`
- `src/data/nszu.ts`
- `src/data/photos.ts`
- `src/data/affiliations.ts`
- `src/data/faq.ts` (опційно)

### Створюються (контент)
- `public/img/doctors/*.webp` — фото лікарів (placeholder до отримання згод)
- `public/img/clinic/*.webp` — будівля, операційні, обладнання
- `public/img/gallery/*.webp` — медіагалерея
- `public/docs/license.pdf` — ліцензія МОЗ

### Не змінюються (вже працюють)
- `src/App.tsx` — маршрути лишаються як є.
- `src/pages/AppointmentPage.tsx`, `HospitalizationPage.tsx`, `PricesPage.tsx`, `ContactsPage.tsx`, `AdministrationPage.tsx`, `PatientRoutePage.tsx`, `FaqPage.tsx`, `NszuPage.tsx`, `ReferralInstructionPage.tsx` тощо — отримують нові стилі **автоматично через токени і базові h1-h3**, без правки розмітки в межах цього спеку. Якщо щось ламається після оновлення `index.css` — фіксимо як bug, не як редизайн.
- `vite.config.ts`, `tsconfig.json`, `package.json` — без змін.

---

## 15. Етапи виконання (для writing-plans)

Цей spec передається у `writing-plans` для розкладки на конкретні кроки з тестовими гейтами. Орієнтовна структура:

1. **Етап 1 — токени і базис.** Оновити `src/index.css`, перевірити що жодна сторінка не зламалася (`npm run lint` + ручний перегляд кожної сторінки).
2. **Етап 2 — компонентна система (без даних).** Створити всі UI-компоненти зі статичними мок-даними всередині. Тривіальний smoke-import у Home.
3. **Етап 3 — типизовані дані.** Створити `src/data/*.ts` з типами + 1-2 mock-елементи кожен. Підключити до компонентів.
4. **Етап 4 — переписати Home.** Замінити поточний `Home.tsx` на оркестратор секцій.
5. **Етап 5 — оновити Layout.** Header (один ряд), Footer (тон B), прибрати sticky bottom toolbar, оновити Mobile-компоненти.
6. **Етап 6 — міграція контенту.** Перенести фото у `public/img/`, заповнити `data/*.ts` реальним вмістом з `institut/`.
7. **Етап 7 — перевірка.** Прохід по `/` + по всіх існуючих сторінках; перевірка що нічого не зламалося; lighthouse на головній.

Етапи 1-5 — основний обсяг (~1.5 тижня). Етап 6 — окремо, залежить від готовності замовника надати тексти і дозволи. Етап 7 — півдня.

---

## 16. Ризики і відкриті питання

1. **Згоди на публікацію фото лікарів** — без цього blok 5 не запускаємо в продакшен. До отримання — placeholder.
2. **Юридичні заяви в `Stats`** — числа «88 / 12 / 50K+ / 142» мають бути узгоджені з адміністрацією і мати джерело (звіт НАМН, статистичний бюлетень). До узгодження — TODO-плейсхолдери.
3. **ESC partnership** — заявляти на сайті можна тільки за наявності офіційної угоди. Інакше прибрати з афіліацій.
4. **Шапка раніше називалася** «Інститут кардіології, клінічної та регенеративної медицини імені академіка М.Д. Стражеска». В новій версії — скорочена. Заказчик має підтвердити, яку назву використовувати у `<title>` і у logo.
5. **FAQ-секція** включається після узгодження текстів. Інакше пропускаємо в MVP — мертва FAQ гірша за відсутність.
6. **Performance:** додавання Lora — +1 запит до Google Fonts. Якщо CWV-бюджет жорсткий, можна self-host Lora як WOFF2 у `public/fonts/` (~25 KB).
7. **Існуючі сторінки після оновлення токенів** — теоретично нічого не повинно зламатися (старі змінні лишаються як алиаси), але потрібен ручний прохід по всіх сторінках після етапу 1.
8. **Likari.in.ua інтеграція** — поточний `AppointmentPage` редиректить на зовнішній сервіс. Це лишаємо як є; primary CTA «Записатися» в hero веде на `/patients/appointment`, де користувач натискає «Записатися через likari.in.ua». Скорочення цього маршруту — поза спеком.

---

## 17. Критерії готовності

- [ ] Усі компоненти з секції 11 створені, типизовані, без `any`.
- [ ] Усі дані з секції 12 створені і підключені.
- [ ] Home.tsx переписаний; рендерить 11 блоків з секції 6.
- [ ] Layout.tsx оновлений; sticky bottom toolbar прибраний.
- [ ] `npm run lint` (тобто `tsc --noEmit`) проходить без помилок.
- [ ] `npm run build` успішний.
- [ ] Усі попередні маршрути (`/patients/*`, `/prices`, `/contacts` тощо) рендеряться без regressions.
- [ ] На мобільному (375px) головна не зламана, всі CTA достижимі великим пальцем.
- [ ] Контактний телефон `(044) 275-66-22` працює як `tel:`-лінк скрізь.
- [ ] Числа в `Stats` помічені TODO до фактичного узгодження.
- [ ] Фото лікарів — або реальні (зі згодами), або placeholder з ініціалами; немає unsplash на головній.
