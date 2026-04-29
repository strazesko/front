# Реализация кнопок главной страницы в WordPress 6.7.4

Документ описывает, как повторить в WordPress логику главной страницы текущего React-сайта: 5 основных кнопок маршрута и 6 карточек-ситуаций, а также страницы, которые открываются по этим кнопкам.

## 1. Что должно работать

На главной странице есть два навигационных блока:

- 5 крупных кнопок в hero-блоке.
- 6 карточек "Оберіть вашу ситуацію".

Логика простая: внутренние кнопки ведут на отдельные страницы WordPress, а кнопка диагностики ведет на внешний сервис Likary.

## 2. Карта маршрутов

### 5 основных кнопок

| Кнопка на главной | Куда ведет сейчас | Как сделать в WordPress |
|---|---:|---|
| Записатися на консультацію | `/patients/appointment` | Страница `Записатися на консультацію`, родитель `Пацієнтам`, slug `appointment` |
| Як потрапити на прийом | `/patients/route` | Страница `Як потрапити на прийом`, родитель `Пацієнтам`, slug `route` |
| Платні послуги та ціни | `/prices` | Страница `Платні послуги та ціни`, slug `prices` |
| Госпіталізація | `/patients/hospitalization` | Страница `Госпіталізація`, родитель `Пацієнтам`, slug `hospitalization` |
| Діагностика: КТ, МРТ, Денситометрія | `https://likari.in.ua/city/3/list?institution_id=772&division_id=35794&specialization_id=298` | Внешняя ссылка в блоке Button |

### 6 ситуаций

| Карточка | CTA | Куда ведет | Страница WordPress |
|---|---|---:|---|
| Записатися на консультацію | Записатися | `/patients/appointment` | `Пацієнтам > Записатися на консультацію` |
| Я маю направлення | Інструкція | `/patients/appointment` | Та же страница записи, с блоком про направление |
| Мені потрібна госпіталізація | Про госпіталізацію | `/patients/hospitalization` | `Пацієнтам > Госпіталізація` |
| Хочу дізнатися ціни | Прайс-лист | `/prices` | `Платні послуги та ціни` |
| Як доїхати | Маршрут | `/contacts` | `Контакти` |
| Часті питання (FAQ) | Відповіді | `/faq` | `Часті питання` |

## 3. Подготовка WordPress

1. Установить WordPress 6.7.4 и современную block theme, желательно дочернюю тему для института.
2. В админке открыть `Settings > Permalinks`.
3. Выбрать структуру `Post name`, чтобы URL были человекочитаемыми.
4. Создать главную страницу `Головна`.
5. Открыть `Settings > Reading`.
6. В поле `Your homepage displays` выбрать `A static page`.
7. В качестве Homepage указать страницу `Головна`.

## 4. Структура страниц

Создать такие страницы:

| Заголовок страницы | Parent | Slug | Итоговый URL |
|---|---|---|---|
| Пацієнтам | нет | `patients` | `/patients/` |
| Записатися на консультацію | `Пацієнтам` | `appointment` | `/patients/appointment/` |
| Як потрапити на прийом | `Пацієнтам` | `route` | `/patients/route/` |
| Госпіталізація | `Пацієнтам` | `hospitalization` | `/patients/hospitalization/` |
| Платні послуги та ціни | нет | `prices` | `/prices/` |
| Контакти | нет | `contacts` | `/contacts/` |
| Часті питання | нет | `faq` | `/faq/` |

Страницу `/patients/` можно сделать обзорной или настроить редирект на `/patients/appointment/`.

## 5. Как собрать 5 основных кнопок без кода

В редакторе страницы `Головна`:

1. Добавить блок `Group`.
2. Внутри добавить `Heading` с названием института.
3. Добавить `Paragraph` с кратким описанием.
4. Добавить блок `Columns` на 5 колонок или `Group` с layout `Grid`, если тема поддерживает grid-layout.
5. В каждую колонку добавить блок `Button`.
6. Для кнопок указать URL:

```text
/patients/appointment/
/patients/route/
/prices/
/patients/hospitalization/
https://likari.in.ua/city/3/list?institution_id=772&division_id=35794&specialization_id=298
```

Рекомендация: первые 4 кнопки открывать в текущей вкладке, внешнюю кнопку Likary можно открыть в новой вкладке, если это согласовано с пользователем сайта. В текущем React-сайте она открывается в текущей вкладке.

## 6. Как собрать 6 ситуаций без кода

Под блоком основных кнопок:

1. Добавить `Heading`: `Оберіть вашу ситуацію`.
2. Добавить `Columns` 3 колонки на desktop.
3. В каждую колонку добавить `Group` или `Card`-блок, если он есть в теме.
4. Внутри каждой карточки добавить:
   - `Heading` уровня H3.
   - короткий `Paragraph`.
   - текстовую ссылку или кнопку.

Ссылки:

```text
Записатися на консультацію -> /patients/appointment/
Я маю направлення -> /patients/appointment/
Мені потрібна госпіталізація -> /patients/hospitalization/
Хочу дізнатися ціни -> /prices/
Як доїхати -> /contacts/
Часті питання (FAQ) -> /faq/
```

## 7. Что должно быть на страницах

### `/patients/appointment/`

Назначение: запись на консультацию.

Рекомендуемая структура:

- H1: `Записатися на консультацію`.
- Блок записи через Likary.
- Кнопка: `Записатися через likari.in.ua`.
- Ссылка: `https://likari.in.ua/`.
- Блок `Як записатися`: 4 шага.
- Блок `Що взяти з собою`: документы, направление, выписки, результаты обследований.
- Контактный блок регистратуры.

Для карточки `Я маю направлення` на этой же странице должен быть отдельный якорный блок:

```text
/patients/appointment/#referral
```

Если нужен более точный маршрут, можно поменять ссылку карточки `Я маю направлення` с `/patients/appointment/` на `/patients/route/`.

### `/patients/route/`

Назначение: объяснить пациенту, как попасть на прием.

Структура:

- H1: `Як потрапити на прийом`.
- Шаги: записаться, подготовить документы, прийти в регистратуру, пройти консультацию.
- Отдельный блок для пациентов с электронным направлением.
- Блок телефонов и карты.

### `/prices/`

Назначение: показать платные услуги и стоимость.

Минимальная реализация:

- H1: `Платні послуги та ціни`.
- Текст: когда услуга платная.
- Таблицы по категориям.
- Колонки: код, название услуги, единица, стоимость.

Рекомендуемая реализация:

- Создать custom post type `price_service`.
- Создать taxonomy `price_category`.
- Поля услуги: `code`, `title`, `unit`, `price`, `category`, `sort_order`.
- На странице `/prices/` вывести фильтры категорий и таблицу.

Так прайс можно обновлять без редактирования HTML.

### `/patients/hospitalization/`

Назначение: объяснить госпитализацию.

Структура:

- H1: `Госпіталізація`.
- Плановая госпитализация: условия, документы, порядок действий.
- Экстренная помощь: куда обращаться.
- Бесплатно/платно: краткое объяснение по НСЗУ.
- Официальные документы с реальными ссылками.
- CTA: `Зателефонувати` и `Дивитися ціни та тарифи`.

### `/contacts/`

Назначение: адрес, телефоны, карта.

Структура:

- H1: `Контакти`.
- Адрес: `вул. Святослава Хороброго, 5, Київ`.
- Телефон: `+38 (044) 249-70-17`.
- График работы.
- Google Map iframe с меткой института.
- Кнопка `Прокласти маршрут`.

### `/faq/`

Назначение: быстро ответить на частые вопросы.

Структура:

- H1: `Часті питання`.
- Блоки Accordion/Details:
  - Чи потрібне направлення?
  - Чи можна отримати консультацію без направлення?
  - Які документи взяти?
  - Як оплатити платні послуги?
  - Як записатися на діагностику?

## 8. Реализация через паттерн темы

Если нужно, чтобы редакторы не собирали блоки вручную, лучше добавить block pattern в тему.

Файл:

```text
/wp-content/themes/institute-theme/patterns/home-routes.php
```

Пример:

```php
<?php
/**
 * Title: Home routes and patient situations
 * Slug: institute/home-routes
 * Categories: call-to-action
 */
?>

<!-- wp:group {"className":"home-routes","layout":{"type":"constrained"}} -->
<div class="wp-block-group home-routes">
	<!-- wp:buttons {"className":"home-main-actions","layout":{"type":"flex","justifyContent":"center"}} -->
	<div class="wp-block-buttons home-main-actions">
		<!-- wp:button {"className":"is-style-fill"} -->
		<div class="wp-block-button is-style-fill"><a class="wp-block-button__link wp-element-button" href="/patients/appointment/">Записатися на консультацію</a></div>
		<!-- /wp:button -->

		<!-- wp:button {"className":"is-style-outline"} -->
		<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="/patients/route/">Як потрапити на прийом</a></div>
		<!-- /wp:button -->

		<!-- wp:button {"className":"is-style-outline"} -->
		<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="/prices/">Платні послуги та ціни</a></div>
		<!-- /wp:button -->

		<!-- wp:button {"className":"is-style-outline"} -->
		<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="/patients/hospitalization/">Госпіталізація</a></div>
		<!-- /wp:button -->

		<!-- wp:button {"className":"is-style-outline"} -->
		<div class="wp-block-button is-style-outline"><a class="wp-block-button__link wp-element-button" href="https://likari.in.ua/city/3/list?institution_id=772&division_id=35794&specialization_id=298">Діагностика: КТ, МРТ, Денситометрія</a></div>
		<!-- /wp:button -->
	</div>
	<!-- /wp:buttons -->
</div>
<!-- /wp:group -->
```

После добавления файла паттерн появится в редакторе блоков: `Patterns > Call to action`.

## 9. CSS для похожего поведения

Добавить в `style.css` дочерней темы:

```css
.home-main-actions {
	display: grid;
	grid-template-columns: repeat(5, minmax(140px, 1fr));
	gap: 16px;
}

.home-main-actions .wp-block-button__link {
	align-items: center;
	border-radius: 12px;
	display: flex;
	font-weight: 700;
	justify-content: center;
	min-height: 88px;
	padding: 16px;
	text-align: center;
	width: 100%;
}

@media (max-width: 900px) {
	.home-main-actions {
		grid-template-columns: repeat(2, minmax(0, 1fr));
	}
}

@media (max-width: 560px) {
	.home-main-actions {
		grid-template-columns: 1fr;
	}
}
```

## 10. Навигационное меню

В `Appearance > Editor > Navigation` или в блоке `Navigation` добавить пункты:

- Головна -> `/`
- Пацієнтам -> `/patients/appointment/`
- Послуги та відділення -> `/services/`
- Лікарі -> `/doctors/`
- Ціни -> `/prices/`
- НСЗУ -> `/nszu/`
- Контакти -> `/contacts/`

Во вторичном меню можно добавить:

- Фахівцям -> `/professionals/`
- Освіта та наука -> `/education/`
- Про інститут -> `/about/`

## 11. Редиректы и защита от битых ссылок

Рекомендуемые редиректы:

```text
/patients/ -> /patients/appointment/
/appointment/ -> /patients/appointment/
/hospitalization/ -> /patients/hospitalization/
```

Это можно сделать плагином Redirection или кодом в теме/плагине.

Пример для `functions.php`:

```php
add_action('template_redirect', function () {
	if (is_page('patients')) {
		wp_safe_redirect(home_url('/patients/appointment/'), 301);
		exit;
	}
});
```

## 12. Проверка после настройки

Проверить:

- На главной видны все 5 основных кнопок.
- На мобильном кнопки не слипаются и имеют крупную область нажатия.
- Все внутренние кнопки открывают нужные WordPress-страницы.
- Кнопка диагностики открывает Likary.
- Все 6 ситуаций ведут на правильные страницы.
- URL страниц совпадают с таблицей маршрутов.
- В меню нет черновиков и пустых страниц.
- Страница `/patients/` не показывает пустую заглушку.
- Телефон кликабельный.
- На странице контактов есть карта и кнопка маршрута.

## 13. Источники WordPress

- WordPress 6.7.4: https://wordpress.org/documentation/wordpress-version/version-6-7-4/
- Static front page: https://wordpress.org/documentation/article/create-a-static-front-page/
- Create pages: https://wordpress.org/documentation/article/create-pages/
- Navigation block: https://wordpress.org/documentation/article/navigation-block/
- Block patterns: https://developer.wordpress.org/block-editor/reference-guides/block-api/block-patterns/
- Block theme templates: https://developer.wordpress.org/themes/core-concepts/templates/
