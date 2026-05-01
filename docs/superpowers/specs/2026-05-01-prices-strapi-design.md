# Prices page → Strapi CMS integration — design

- **Date:** 2026-05-01
- **Status:** Design approved, awaiting implementation plan
- **Scope:** Move data behind `/prices` page (`src/data/prices.ts`) from a hardcoded TS file into a Strapi CMS so a non-technical editor can manage prices without code changes.
- **Out of scope (this iteration):** All other content types (administration, departments, FAQ, doctors, news, site-wide settings). Production hosting of Strapi. i18n.

## 1. Goals

- Editor can change individual tariff prices, names, units, VAT flags through Strapi admin UI.
- Editor can bulk-replace tariffs from a fresh price sheet (`Послуги.xlsx` → CSV → import).
- Editor can manage the list of categories (add, rename, reorder, remove).
- Editor can update the "effective from" date and source-file label.
- Public site keeps its current static-deploy behavior on Firebase Hosting — no runtime dependency on Strapi being up.
- Editor changes propagate to the live site without a developer touching the codebase (after the rebuild webhook is configured in production).

## 2. Architecture

```
┌──────────────┐     local edit      ┌─────────────────┐
│   Editor     │ ─────────────────►  │  Strapi admin   │
│  (browser)   │                     │  localhost:1337 │
└──────────────┘                     └────────┬────────┘
                                              │ REST API (read-only public)
                                              ▼
                          ┌──────────────────────────────┐
                          │ scripts/fetch-prices.mjs     │
                          │ (frontend repo, build step)  │
                          └────────┬─────────────────────┘
                                   │ overwrites
                                   ▼
                          ┌──────────────────┐
                          │ src/data/        │
                          │  prices.ts       │ ← regenerated, committed
                          └────────┬─────────┘
                                   │
                                   ▼
                          ┌──────────────────┐
                          │ vite build → dist│
                          │ → firebase deploy│
                          └──────────────────┘
```

Data flow is **build-time pull**, not runtime fetch. `src/data/prices.ts` becomes a generated artifact; `PricesPage.tsx` stays unchanged.

### Why build-time

- Current site is on Firebase Hosting (static) — keeps that deploy story intact.
- Prices change rarely; a few-minute deploy delay is acceptable.
- No runtime dependency on Strapi → site stays up if Strapi is down or asleep on a free tier.
- Zero new runtime dependencies in the React bundle.

## 3. Project layout

Sibling-folders approach (Approach 1 from brainstorming):

```
institut/
├── strazesko_cite/    ← existing React/Vite frontend
└── strazesko_cms/     ← new Strapi v5 project (independent npm install)
```

Two independent npm projects. Run as two terminals during development. Deploy to two different hosts in production (Firebase + Render/Railway/etc.).

## 4. Strapi content types

### 4.1 Collection type — `Category`

| field | type | constraints | notes |
|---|---|---|---|
| name | Text (short) | required, unique | e.g., "Консультації лікарів" |
| slug | UID (target: name) | required | URL-safe |
| order | Integer | default 0 | manual sort |

Draft/Publish: **on**.

### 4.2 Collection type — `Tariff`

| field | type | constraints | notes |
|---|---|---|---|
| code | Text (short) | required, unique | e.g., "111" — stable identifier |
| name | Text (long) | required | full service name |
| shortName | Text (short) | optional | short label |
| unit | Text (short) | required | e.g., "послуга" |
| price | Decimal | required | UAH |
| priceWithoutVat | Decimal | optional (nullable) | |
| vat | Decimal | optional (nullable) | |
| hasVat | Boolean | default false | |
| category | Relation many-to-one → Category | required | |

Draft/Publish: **on**.

### 4.3 Single type — `Prices Settings`

| field | type | constraints | notes |
|---|---|---|---|
| effectiveDate | Date | required | replaces `TARIFF_EFFECTIVE_DATE` |
| sourceFile | Text (short) | optional | replaces `TARIFF_SOURCE_FILE` |

Draft/Publish: **on**.

### 4.4 Permissions

`Settings → Roles → Public`: enable `find` for `category`, `tariff`, `prices-settings`. Nothing else. All write operations require an authenticated admin user (the editor's Strapi login).

## 5. Frontend integration

### 5.1 New script — `scripts/fetch-prices.mjs`

A Node ESM script (Strapi has no SDK requirement; native `fetch` is enough). It:

1. Reads `STRAPI_URL` from env (default `http://localhost:1337`).
2. Fetches `GET /api/categories?sort=order:asc&pagination[pageSize]=100`.
3. Fetches `GET /api/tariffs?populate=category&pagination[pageSize]=1000` (with pagination loop in case >1000 entries).
4. Fetches `GET /api/prices-settings`.
5. Renders the result into the exact format `src/data/prices.ts` has today, then writes the file.
6. Exits non-zero on any HTTP error or schema mismatch (so CI fails loudly).

Output shape kept stable so `PricesPage.tsx` and any other consumer keep working unchanged:

```ts
export type Tariff = {
  // numeric `id` field DROPPED — `code` is the stable id now
  code: string;
  category: string;       // flattened from relation
  name: string;
  shortName: string;
  unit: string;
  price: number;
  priceWithoutVat: number | null;
  vat: number | null;
  hasVat: boolean;
};

export const TARIFF_EFFECTIVE_DATE = "..."; // from prices-settings
export const TARIFF_SOURCE_FILE   = "...";   // from prices-settings
export const PRICE_CATEGORIES: readonly string[] = [...];  // from categories, by order
export const TARIFFS: Tariff[] = [...];                    // from tariffs, by code asc
```

### 5.2 Tariff `id: number` removal

Current code may reference the numeric `id` (from `prices.ts`). Implementation step: grep for `Tariff` and `tariff.id` in the frontend; if any reference exists, switch to `code` (which is already unique and human-readable). If no consumer uses `id`, just drop it from the type.

### 5.3 package.json changes (frontend)

```json
"scripts": {
  "prices:fetch": "node scripts/fetch-prices.mjs",
  "build": "npm run prices:fetch && vite build"
}
```

`prices:fetch` runs only as part of `npm run build` (and CI). `npm run dev` does **not** run it — local dev keeps using the already-committed `src/data/prices.ts`, so the developer does not need Strapi running to start the frontend.

When `npm run build` runs and `STRAPI_URL` is unreachable, the script exits non-zero and fails the build. To do an emergency build without Strapi, run `npx vite build` directly (skipping the script). This is intentionally inconvenient — production builds should always be sourced from Strapi.

### 5.4 .env

`strazesko_cite/.env.local`:
```
STRAPI_URL=http://localhost:1337
```

### 5.5 Treat `src/data/prices.ts` as generated

Add a top-of-file banner comment when the script writes:
```ts
// AUTO-GENERATED by scripts/fetch-prices.mjs — do not edit by hand.
// Source of truth: Strapi at $STRAPI_URL.
```

The file remains committed (so the repo always builds without Strapi reachable), but hand-editing is forbidden.

## 6. Bulk Excel import workflow

### 6.1 Plugin

Install `strapi-plugin-import-export-entries` in `strazesko_cms`. Adds Import/Export tabs to each collection in admin UI.

### 6.2 Editor workflow when a fresh `Послуги.xlsx` arrives

1. In Excel: **File → Save As → CSV UTF-8** (`Послуги.csv`).
2. In Strapi admin: open `Tariffs` collection → **Import** tab → upload CSV.
3. Plugin shows a diff (new / changed / deleted rows). Editor confirms.
4. Imported rows land as **drafts**.
5. Editor reviews, clicks **Publish all** when satisfied.
6. **In production only** (after section 7 is implemented): the publish event fires a Strapi webhook → GitHub Actions → fetch + build + Firebase deploy. **In the first iteration (local-only)**: a developer manually runs `npm run prices:fetch && npm run deploy` to push the changes live.

### 6.3 Expected CSV columns

```
code,name,shortName,unit,price,priceWithoutVat,vat,hasVat,category
111,"Консультація лікаря-кардіолога, дмн","Консультація лікаря-кардіолога, дмн","послуга",870,870,,false,"Консультації лікарів"
```

The `category` column is the **name of an existing category**. Import fails for rows whose category does not yet exist — the editor must create new categories first via the Categories collection.

### 6.4 First-run seed

One-off script `strazesko_cms/scripts/seed-from-prices-ts.mjs`:

1. Reads `../strazesko_cite/src/data/prices.ts` via dynamic import (or parses the file).
2. POSTs all 29 categories (with `order` matching their position in `PRICE_CATEGORIES`) to `/api/categories`.
3. POSTs all tariffs to `/api/tariffs`, resolving `category` by name → id.
4. POSTs `effectiveDate` and `sourceFile` to `/api/prices-settings`.

Authenticates via a one-time admin API token created in Strapi `Settings → API Tokens`.

## 7. Production deployment (deferred — not part of first iteration)

Documented for context; will be implemented in a later plan.

- Host Strapi on Render/Railway free tier (or upgraded paid plan if cold-start latency is unacceptable for editors).
- Switch DB SQLite → PostgreSQL using `strapi transfer` to migrate data.
- Configure S3/Cloudinary upload provider (not critical for prices, but useful when later content types add images).
- In Strapi: `Settings → Webhooks` → POST to GitHub `repository_dispatch` endpoint on `entry.publish`, `entry.unpublish` for `tariff`, `category`, `prices-settings`.
- GitHub Actions workflow: install deps, `npm run prices:fetch`, `vite build`, `firebase deploy`.
- Frontend `.env` in CI: `STRAPI_URL` points to production Strapi URL.

## 8. Error handling

- `fetch-prices.mjs` fails the build (non-zero exit) on any of: HTTP error, missing required field, zero categories, zero tariffs, missing prices-settings entry.
- `PricesPage.tsx` is not modified — it relies on the committed `prices.ts` always being valid.
- Strapi public API only returns published entries; drafts never leak to the live site.

## 9. Security

- `.gitignore` in `strazesko_cms/`: `.env`, `database.db`, `.tmp/`, `public/uploads/`, `node_modules/`.
- Admin login uses Strapi's built-in auth (email + password set during first admin creation).
- Public read-only API exposes only the three collections — no other endpoints unlocked.
- No API token is committed; the seed script's token is regenerated locally and discarded after first run.

## 10. Open / deferred decisions

- **Production hosting** of Strapi (Render vs Railway vs Strapi Cloud vs VPS) — deferred until first iteration is working locally.
- **Native `.xlsx` upload** inside Strapi admin — current plan is CSV via plugin; if the CSV step proves annoying, build a custom admin page using the `xlsx` npm package (~1-2 days).
- **Multiple editors / role separation** — single editor role assumed for now.

## 11. Acceptance criteria

1. From a fresh clone, running the bootstrap (`npm install` in both folders, `npm run develop` in cms, `npm run dev` in frontend), an editor can:
   - Log in to Strapi admin at `localhost:1337/admin`.
   - See three collections: Categories, Tariffs, Prices Settings.
   - Edit a tariff price, click Publish, run `npm run prices:fetch` in the frontend, restart `npm run dev`, and see the new price on `/prices`.
2. The first-run seed script populates Strapi with all current data from `src/data/prices.ts` so the migrated state is byte-equivalent (modulo `id` field removal) to the pre-migration state.
3. CSV import of a fresh tariff sheet works end-to-end: upload → preview diff → confirm → drafts created → publish → frontend regenerated.
4. `PricesPage.tsx` source code is unchanged after the migration.
