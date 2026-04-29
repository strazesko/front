# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Новая версия сайта **Національного наукового центру «Інститут кардіології імені академіка М.Д. Стражеска» НАМН України** (Київ). Контент — украинский. Заготовка приехала из Google AI Studio (см. `README.md`, `vite.config.ts`).

## Commands

```bash
npm install
npm run dev       # Vite dev server, port 3000, host 0.0.0.0
npm run build     # vite build → dist/
npm run preview   # vite preview (после build)
npm run lint      # tsc --noEmit (только typecheck, ESLint нет)
npm run clean     # rm -rf dist
```

Тестов нет. «Линтер» — это только TypeScript noEmit-проверка.

## Stack

- React 19 + TypeScript + Vite 6
- React Router v7 (`react-router-dom`)
- **Tailwind CSS v4** через `@tailwindcss/vite` (не v3!): подключение `@import "tailwindcss"` в `src/index.css`, токены темы — в директиве `@theme {}`. Никакого `tailwind.config.js`/`postcss.config.js` — конфигурации нет.
- Framer Motion / `motion`, `lucide-react`, `clsx` + `tailwind-merge` (через `cn()` в `components/ui/Button.tsx`)
- Установлены, но **в коде ещё не используются**: `react-hook-form` + `zod` + `@hookform/resolvers`, `@google/genai`, `express`, `tsx`, `dotenv`. Формы на страницах сейчас на `useState` без валидации и без бэкенда — `handleSubmit` просто ставит `isSubmitted=true`.

## Env / Vite

- `vite.config.ts` инжектит `GEMINI_API_KEY` в клиентский бандл через `define: { 'process.env.GEMINI_API_KEY': ... }`. Доступ из кода — `process.env.GEMINI_API_KEY`. См. `.env.example`.
- `DISABLE_HMR=true` отключает HMR (использует AI Studio во избежание мерцания при правках агентом).
- Алиас `@/*` указывает на **корень проекта**, не на `src/` (`tsconfig.json` + `vite.config.ts`).

## Architecture

Точка входа `src/main.tsx` → `src/App.tsx`. Все маршруты определены в `App.tsx`:

- `/` (Home), `/patients/appointment`, `/patients/hospitalization`, `/patients/route`, `/prices`, `/contacts`, `/administration`, `/faq`, `/nszu` — рендерятся внутри `<Layout />` (Header + Footer + липкая bottom-toolbar + мобильная нижняя панель).
- `/nszu/referral-instruction` — **вне Layout**, отдельная страница без шапки/подвала. Печатная инструкция; учитывать при правках навигации.
- Catch-all `path="*"` ведёт на `Home`. Шапка/футер в `Layout.tsx` ссылаются на `/services`, `/doctors`, `/professionals`, `/education`, `/about` — этих страниц **нет**, клик ведёт на Home через catch-all.

Слои:

- `src/components/layout/` — `Layout.tsx` (Header с двумя уровнями навигации: верхняя инфо-полоса + основное меню desktop, сшитое с мобильным), `MobileNav.tsx` (бургер с framer-motion), `MobileBottomPanel.tsx` (фиксированная панель «Подзвонити / Записатися / Маршрут» только для `<md`).
- `src/components/ui/Button.tsx` — единственный shared-компонент, варианты `default | outline | ghost | link | secondary`, размеры `default | sm | lg | icon`. Экспортирует также утилиту `cn()`. Других UI-примитивов в репо нет — для новых элементов либо используем нативный Tailwind, либо расширяем этот файл.
- `src/pages/*.tsx` — самодостаточные страницы; общих хуков/сервисов/типов пока нет. Данные (списки администрации, цены, FAQ и т.п.) лежат **захардкоженными константами в самих файлах страниц** — см., например, `ADMIN_MEMBERS` в `AdministrationPage.tsx`. Любые «реальные» фото в `AdministrationPage` сейчас — placeholder с unsplash.com.

## Theme / стиль

`src/index.css` использует Tailwind v4 `@theme` для токенов:

- `--color-medical-blue` (#1e3a8a, slate-blue-900) — основной фирменный синий
- `--color-medical-teal` (#1d4ed8, blue-700) — акцент (бывший teal, переназначен в синий)
- `--color-surface`, `--color-text-main`, `--color-text-muted`
- `--font-sans: "Inter"` (грузится с Google Fonts в `index.html` и `index.css`)

В коде эти токены используются как `text-[var(--color-medical-blue)]`. **Не надо** заводить свой config-файл Tailwind — все темы добавляются в `@theme` в `index.css`. Также в `index.css` лежит глобальная типографика для `h1/h2/h3` через `@layer base` — новые страницы могут просто писать `<h1>`/`<h2>` без классов.

Контактные константы, повторяющиеся по всему сайту: телефон **(044) 275-66-22**, адрес **вул. Народного Ополчення, 5, Київ, 03151**, график **Пн-Пт 8:00-18:00**.

## Папка `institut/` — это легаси-архив, не код

`institut/strazhesko.org.ua/` — это **HTTrack-зеркало старого WordPress-сайта** (см. `hts-log.txt`, `hts-cache/`, статичные `index*.html`). Используем как **источник реального контента** для новой версии: фотографии, видео, PDF, тексты разделов, состав администрации, структура отделений, история и т.д. Не редактировать, не запускать дев-сервер из неё, не путать со `src/`.

Полезные точки входа в архиве:

- `administratsiya/index.html` — реальный состав администрации (заменить мок `ADMIN_MEMBERS` в `AdministrationPage.tsx`).
- `naukovo-klinichni-pidrozdili/` — 12 научно-клинических подразделений с подкаталогами (отделение аритмий сердца, дислипидемий, атеросклероза и ИБС, интервенционной кардиологии и реперфузионной терапии, некоронарных болезней сердца и ревматологии, реанимации и интенсивной терапии, сердечной недостаточности, симптоматических гипертензий, гипертонической болезни, инфаркта миокарда и восстановительного лечения, клинической фармакологии и фармакотерапии, клинической физиологии и генетики).
- `klinika-tsentru/`, `konsultativna-poliklinika/` — клиника и консультативная поликлиника.
- `istoriya/`, `contacts/`, `kontakti-dlya-zvernennya/`, `fotogalereya/` — история, контакты, фотогалерея.
- `aspirantura/`, `internatura/`, `metodichni-rekomendatsiyi/`, `vidavnicha-diyalnist/`, `spetsializovana-vchena-rada/` — образовательная и научная активность.
- `dokumenti/`, `litsenziya/`, `polozhennya/`, `normativni-dokumenti/`, `publichna-informatsiya/`, `antikoruptsijna-politika/` — официальные документы.
- `programa-medichnih-garantij/` — НСЗУ / ПМГ (используется новой страницей `NszuPage`).
- `wp-content/uploads/{YYYY}/{MM}/` — все медиа (~2 ГБ): JPG/PNG-фотографии, PDF-документы, видео; разложены по году и месяцу публикации. При импорте ассетов в новый сайт — копировать только нужное в `public/` (сейчас папки `public/` нет), не тащить весь архив в бандл.
- `wp-content/themes/`, `wp-content/plugins/`, `wp-admin/`, `wp-includes/`, `wp-json/` — сервисные WordPress-каталоги, контента в них почти нет; игнорировать.
- HTML-файлы со случайными хешами в имени (`indexXXXX.html`) — это HTTrack-нормализация query-string-страниц WordPress, как правило это пагинация/архивы; смотреть `index.html` в каждом каталоге.

При переносе данных из легаси HTML — обращать внимание, что верхняя «шапка» сайта раньше называлась **«Інститут кардіології, клінічної та регенеративної медицини імені академіка М.Д. Стражеска»** (см. `<title>` в `institut/strazhesko.org.ua/index.html`); в новой версии используется укороченное название «Інститут кардіології імені академіка М.Д. Стражеска» — согласовывать с заказчиком, какое оставить.
