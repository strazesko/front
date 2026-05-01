# Firebase Hosting deploy

## Что нужно

- Node.js и npm.
- Доступ к Firebase-проекту в Google Cloud.
- Включенный Firebase Hosting в проекте.
- Авторизация Firebase CLI: `npm run firebase:login`.
- Project ID из Firebase Console.

## Первый деплой

```powershell
$env:FIREBASE_PROJECT_ID="your-project-id"
npm run deploy:firebase
```

Скрипт последовательно выполняет:

1. `npm run lint`
2. `npm run build`
3. `node scripts/copy-legacy-assets.mjs` — копирует только реально используемые файлы из `institut/` в `dist/institut/` (~38 МБ из 2 ГБ архива)
4. проверку `dist/index.html` и `dist/institut/`
5. `npx firebase-tools deploy --only hosting --project <project-id>`

## Preview-деплой

```powershell
$env:FIREBASE_PROJECT_ID="your-project-id"
$env:FIREBASE_CHANNEL_ID="review"
npm run deploy:firebase:preview
```

Preview-канал создается на 7 дней.

## Проверка после деплоя

Если хотите, чтобы скрипт сам проверил опубликованный сайт:

```powershell
$env:FIREBASE_PROJECT_ID="your-project-id"
$env:FIREBASE_HOSTING_URL="https://your-project-id.web.app/"
npm run deploy:firebase
```

Проверка ожидает HTTP 200 и наличие React root-элемента в HTML.

## Важное для SPA

`firebase.json` настроен с rewrite `** -> /index.html`, чтобы прямые ссылки вроде `/patients/appointment` и `/services/arytmiyi-sertsya` не отдавали 404 на Firebase Hosting.
