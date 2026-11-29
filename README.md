# 🌾 Bread Units Calculator (ХО / XE)

&gt; Безкоштовний онлайн-калькулятор хлібних одиниць — швидкий розрахунок ХО для будь-якої порції їжі. Працює повністю в браузері, без реєстрації та без надсилання даних.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-breadunits.top-0d9488?style=for-the-badge)](https://breadunits.top/)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-f7df1e?style=for-the-badge&logo=javascript&logoColor=000)](https://developer.mozilla.org/ru/docs/Web/JavaScript)
[![Gulp](https://img.shields.io/badge/Build-Gulp%204-CF4647?style=for-the-badge&logo=gulp)](https://gulpjs.com/)
[![Netlify](https://img.shields.io/badge/Deploy-Netlify-00C7B7?style=for-the-badge&logo=netlify)](https://www.netlify.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)](./LICENSE)

---

## 📸 Скріншоти

<img width="1837" height="1007" alt="image" src="https://github.com/user-attachments/assets/ae393efc-9880-4db5-b433-8a723416059f" />

Demo >>>  <a href="https://breadunits.top/" target="_blank">https://breadunits.top/</a>

## ✨ Можливості

- 🧮 **Калькулятор ХО** — два режими: за продуктом зі списку або з ручним вводом вуглеводів
- ⚖️ **Гнучка норма** — облік 10 або 12 г вуглеводів на одну ХО
- 📊 **Довідкова таблиця** — кількість продукту на 1 ХО, вуглеводи на 100 г і глікемічний індекс (ГІ)
- 📱 **Повна адаптивність** — зручна робота на смартфоні, планшеті та десктопі
- 🔒 **Приватність** — усі розрахунки виконуються локально в браузері, дані нікуди не надсилаються
- 🆓 **Без реєстрації** — жодних облікових записів чи підписок
- 🎨 **Сучасний UI** — чистий інтуїтивний інтерфейс з миттєвим результатом

## 🛠️ Технології

| Категорія | Стек |
|-----------|------|
| Мова | Vanilla JavaScript (ES6+) |
| Стилi | SCSS (Sass), Autoprefixer |
| Збірка | Gulp 4, Browser Sync |
| Оптимізація | CleanCSS, Terser, Imagemin |
| Деплой | Netlify |

## 🚀 Швидкий старт

```bash
# 1. Клонувати репозиторій
git clone https://github.com/ponidevito/breadunits.git
cd breadunits

# 2. Встановити залежності
npm install

# 3. Запустити dev-режим (з hot-reload через Browser Sync)
npm run dev

# 4. Збірка для продакшну
npm run build
```

## 📁 Структура проєкту

```
breadunits/
├── src/                    # Вихідний код та згенеровані SEO-сторінки
│   ├── html/               # HTML-шаблони й паршіали (частина генерується автоматично)
│   ├── scss/               # Стилі (компілюються у build/css/style.min.css)
│   ├── js/                 # foods.js, i18n.js (джерело), main.js, scripts.js, lite.js
│   ├── img/                # Локалізовані інфографіки та скриншоти (.webp)
│   └── fonts/              # Локальні варіативні шрифти Inter (.woff2)
├── tools/                  # Node.js-генератор SEO-сторінок і локалізації
│   ├── generate-seo.js     # Генерація таблиць, 90 продуктових сторінок, 9 гайдів, sitemap.xml та i18n-runtime.js
│   ├── localize-html.js    # Build-time локалізація HTML-атрибутів і мета-тегів
│   ├── product-config.js   # Конфіг 30 продуктових SEO-сторінок (слаги uk/en/es)
│   ├── product-copy-*.js   # Унікальні тексти й FAQ для продуктових сторінок
│   └── articles-data.js    # Дані 3 локалізованих гайдів
├── gulpfile.js             # Конфігурація Gulp-збірки
├── netlify.toml            # Конфігурація деплою та кешування на Netlify
└── package.json
```

### ⚠️ Ручні vs згенеровані файли

Під час `npm run dev` або `npm run build` скрипт `tools/generate-seo.js` автоматично створює та оновлює всередині `src/`:
- `src/html/_food-table-{uk,en,es}.html`, `src/html/_table-page-{uk,en,es}.html`
- `src/html/_product-*-{uk,en,es}.html` та сторінки у `src/produkty/`, `src/en/foods/`, `src/es/alimentos/`
- `src/html/_article-*-{uk,en,es}.html` та сторінки гайдів (`yak-rakhuvaty-khlibni-odynytsi`, `skilky-khlibnykh-odynyts-v-den`, `khlibni-odynytsi` і їх EN/ES аналоги)
- `src/tablytsia-khlibnykh-odynyts/`, `src/en/bread-unit-table/`, `src/es/tabla-unidades-de-pan/`
- `src/js/product-slugs.js`, `src/js/i18n-runtime.js`, `src/sitemap.xml`

Не редагуйте ці файли вручну — вносьте зміни у `src/js/foods.js`, `src/js/i18n.js`, `src/html/_food-table.html` або у файли в `tools/`.

## 🌐 Деплой

Проєкт автоматично деплоється на **Netlify** (див. `netlify.toml`).

## ⚠️ Дисклеймер

&gt; Калькулятор надається виключно в інформаційних та освітніх цілях. Він не є медичним пристроєм і не діагностує, не лікує та не запобігає жодним захворюванням. Результати є приблизними оцінками й не можуть замінювати пораду кваліфікованого медичного фахівця.

## 🤝 Пов'язані проєкти

- [diabet-info](https://github.com/ponidevito/diabet-info) — довідкова інформація про діабет і харчування ([diabet-info.top](https://diabet-info.top/))
- [insulin-tracker](https://github.com/ponidevito/insulin-tracker) — Telegram-бот для обліку ін'єкцій інсуліну

## 📄 Ліцензія

Розповсюджується за ліцензією [MIT](./LICENSE).
