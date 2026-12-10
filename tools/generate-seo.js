"use strict";

const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { localizeHtml } = require("./localize-html");
const PRODUCTS = require("./product-config");
const ARTICLES = require("./articles-data");
const PRODUCT_COPY = Object.assign(
  {},
  require("./product-copy-1"),
  require("./product-copy-2"),
  require("./product-copy-3"),
  require("./product-copy-4"),
  require("./product-copy-5"),
);

const root = path.resolve(__dirname, "..");
const srcDir = path.join(root, "src");
const htmlDir = path.join(srcDir, "html");

function loadGlobal(file, name) {
  const code = fs.readFileSync(path.join(srcDir, "js", file), "utf8");
  const sandbox = { window: {} };
  vm.runInNewContext(code, sandbox, { filename: file });
  if (!sandbox.window[name]) throw new Error(`Missing window.${name} in ${file}`);
  return sandbox.window[name];
}

const I18N = loadGlobal("i18n.js", "BUC_I18N");
const FOODS = loadGlobal("foods.js", "BUC_FOODS");
const TABLE_TEMPLATE = fs.readFileSync(path.join(htmlDir, "_food-table.html"), "utf8");

const TABLE_URLS = {
  uk: "https://breadunits.top/tablytsia-khlibnykh-odynyts/",
  en: "https://breadunits.top/en/bread-unit-table/",
  es: "https://breadunits.top/es/tabla-unidades-de-pan/",
};

const PREVIEW_IDS = [
  "white-bread",
  "rye-bread",
  "borodino-bread",
  "bran-bread",
  "crispbread",
  "buckwheat-dry",
  "rice-dry",
  "rice-cooked",
  "oatmeal-dry",
  "potato-boiled",
  "potato-jacket",
  "mashed-potato",
  "french-fries",
  "apple",
  "pear",
  "banana",
  "orange",
  "milk",
  "kefir",
  "plain-yogurt",
];

const PAGES = {
  uk: {
    htmlLang: "uk",
    ogLocale: "uk_UA",
    root: "",
    homeUrl: "https://breadunits.top/",
    file: path.join(srcDir, "tablytsia-khlibnykh-odynyts", "index.html"),
  },
  en: {
    htmlLang: "en",
    ogLocale: "en_US",
    root: "/en",
    homeUrl: "https://breadunits.top/en/",
    file: path.join(srcDir, "en", "bread-unit-table", "index.html"),
  },
  es: {
    htmlLang: "es",
    ogLocale: "es_ES",
    root: "/es",
    homeUrl: "https://breadunits.top/es/",
    file: path.join(srcDir, "es", "tabla-unidades-de-pan", "index.html"),
  },
};

const PRODUCT_PATHS = { uk: "produkty", en: "foods", es: "alimentos" };
const PRODUCT_LAST_MOD = "2026-12-10";
const ARTICLE_BY_ID = ARTICLES.reduce((map, article) => {
  map[article.id] = article;
  return map;
}, {});
const PRODUCT_BY_ID = PRODUCTS.reduce((map, product) => {
  map[product.id] = product;
  return map;
}, {});
const FOOD_BY_ID = FOODS.reduce((map, food) => {
  map[food.id] = food;
  return map;
}, {});

function productUrl(lang, id) {
  const product = PRODUCT_BY_ID[id];
  if (!product) throw new Error(`Unknown product page id: ${id}`);
  const prefix = lang === "uk" ? "" : `${lang}/`;
  return `https://breadunits.top/${prefix}${PRODUCT_PATHS[lang]}/${product.slug[lang]}/`;
}

const PRODUCT_UI = {
  uk: {
    home: "Головна",
    table: "Таблиця ХО",
    breadcrumbLabel: "Навігаційний ланцюжок",
    fileLabel: "Довідка про продукт",
    answerEyebrow: "Коротка відповідь",
    answerTitle: "Скільки ХО містить цей продукт",
    lead: "Довідкові цифри з бази BreadUnits: вуглеводи, хлібні одиниці та глікемічний індекс.",
    stat100: (liquid) => (liquid ? "ХО у 100 мл" : "ХО у 100 г"),
    statAmount: (liquid) => (liquid ? "мл напою на 1 ХО" : "г продукту на 1 ХО"),
    statPiece: "ХО в 1 шт.",
    pieceNote: (piece) => `1 шт ≈ ${piece} г`,
    statServing: "ХО в 1 порції",
    servingNote: (piece) => `1 порція ≈ ${piece} г`,
    dataTitle: "Дані продукту",
    colMetric: "Показник",
    colCarbs: (liquid) => (liquid ? "Вуглеводи / 100 мл" : "Вуглеводи / 100 г"),
    colAmount: "Кількість на 1 ХО",
    colGi: "Глікемічний індекс",
    colValue: "Значення",
    giNoData: "немає даних",
    giLow: "низький",
    giMid: "середній",
    giHigh: "високий",
    unit: "ХО",
    carbs: (food) => (food.liquid ? `${food.carbs} г / 100 мл` : `${food.carbs} г`),
    note: "Цифри довідкові й наближені: вони залежать від сорту, стиглості та способу приготування. 1 ХО = 12 г вуглеводів; якщо лікар рекомендує 10 г, виберіть цю норму у великому калькуляторі.",
    calcTitle: "Перевірте свою порцію",
    calcIntro: "Вкажіть вагу або об'єм порції — розрахунок оновиться для вибраної норми.",
    weightLabel: (liquid) => (liquid ? "Об'єм порції, мл" : "Вага порції, г"),
    normLabel: "1 ХО дорівнює",
    resultLabel: "Отримано",
    calcButton: "Відкрити у великому калькуляторі",
    articleTitle: (name) => `Як ${name} впливає на цукор: порції та поєднання`,
    faqTitle: "Питання про продукт",
    relatedTitle: "Схожі продукти",
    relatedGuidesTitle: "Корисні гайди до цього продукту",
    relatedMore: "Уся таблиця ХО",
    disclaimer: "Дані на сторінці довідкові й не замінюють консультацію лікаря.",
    disclaimerLink: "Медичне застереження",
    title: (name) =>
      name.length <= 22
        ? `${name}: скільки ХО, вуглеводи на 100 г і ГІ`
        : `${name}: скільки ХО, вуглеводи і ГІ`,
    description: (food, unit, bu100, amount, giText, pieceNote) =>
      `${food.name.uk}: ${bu100} ХО на 100 ${unit} (${food.carbs} г вуглеводів), ${amount} ${unit} на 1 ХО. ГІ: ${giText}.${pieceNote} Калькулятор порцій на 10, 12 і 15 г.`,
    h1: (loc, prep) => `Скільки хлібних одиниць ${prep} ${loc}`,
    faq: (lang, food, gen, loc, prep, unit, bu100, bu10, amount, giText, giBandLabel) => [
      {
        q: `Скільки ХО в 100 ${unit} ${gen}?`,
        a: `У 100 ${unit} ${gen} — ${food.carbs} г вуглеводів. Це ${fmt(bu100, lang)} ХО за норми 12 г або ${fmt(bu10, lang)} ХО за норми 10 г.`,
      },
      {
        q: `Скільки ${unit} ${gen} відповідає 1 ХО?`,
        a: `За норми 12 г вуглеводів 1 ХО відповідає ${fmt(amount, lang)} ${unit} ${gen}. За норми 10 г — ${fmt((10 * 100) / food.carbs, lang)} ${unit}.`,
      },
      {
        q: `Який глікемічний індекс ${prep} ${loc}?`,
        a: giBandLabel
          ? `ГІ цього продукту — ${food.gi} (${giBandLabel}). Показник є орієнтовним і не є індивідуальною рекомендацією.`
          : `Для цього продукту достовірне значення ГІ в базі відсутнє — у таблиці вказано «немає даних».`,
      },
    ],
  },
  en: {
    home: "Home",
    table: "BU table",
    breadcrumbLabel: "Breadcrumb",
    fileLabel: "Food reference",
    answerEyebrow: "Quick answer",
    answerTitle: "Bread units in this food",
    lead: "Reference figures from the BreadUnits food database: carbs, bread units and glycemic index.",
    stat100: (liquid) => (liquid ? "BU per 100 ml" : "BU per 100 g"),
    statAmount: (liquid) => (liquid ? "ml of drink per 1 BU" : "g of food per 1 BU"),
    statPiece: "BU per piece",
    pieceNote: (piece) => `1 piece ≈ ${piece} g`,
    statServing: "BU per serving",
    servingNote: (piece) => `1 serving ≈ ${piece} g`,
    dataTitle: "Food data",
    colMetric: "Metric",
    colCarbs: (liquid) => (liquid ? "Carbs / 100 ml" : "Carbs / 100 g"),
    colAmount: "Amount per 1 BU",
    colGi: "Glycemic index",
    colValue: "Value",
    giNoData: "no data",
    giLow: "low",
    giMid: "medium",
    giHigh: "high",
    unit: "BU",
    carbs: (food) => (food.liquid ? `${food.carbs} g / 100 ml` : `${food.carbs} g`),
    note: "The figures are approximate reference values and vary with variety, ripeness and preparation. 1 BU equals 12 g of carbs; if your doctor uses 10 g, select that norm in the full calculator.",
    calcTitle: "Check your portion",
    calcIntro: "Enter the portion weight or volume and the result updates for the selected norm.",
    weightLabel: (liquid) => (liquid ? "Portion volume, ml" : "Portion weight, g"),
    normLabel: "1 BU equals",
    resultLabel: "Result",
    calcButton: "Open in the full calculator",
    articleTitle: (subject, plural) => `How ${subject} ${plural ? "affect" : "affects"} blood sugar: portions and pairings`,
    faqTitle: "Questions about this food",
    relatedTitle: "Related foods",
    relatedGuidesTitle: "Related guides for this food",
    relatedMore: "Full BU table",
    disclaimer: "The figures on this page are for reference only and do not replace medical advice.",
    disclaimerLink: "Medical disclaimer",
    title: (name) =>
      name.length <= 24
        ? `${name}: Bread Units (BU), Carbs & GI`
        : `${name}: Bread Units, Carbs & GI`,
    description: (food, unit, bu100, amount, giText, pieceNote) =>
      `${food.name.en}: ${bu100} BU per 100 ${unit} (${food.carbs} g carbs), ${amount} ${unit} per 1 BU. GI: ${giText}.${pieceNote} 10, 12 & 15 g portion calculator.`,
    h1: (subject) => `How many bread units in ${subject}`,
    faq: (lang, food, phrase, plural, unit, bu100, bu10, amount, giText, giBandLabel) => [
      {
        q: `How many BU are in 100 ${unit} of ${phrase}?`,
        a: `100 ${unit} of ${phrase} contains ${food.carbs} g of carbs. That is ${fmt(bu100, lang)} BU at the 12 g norm or ${fmt(bu10, lang)} BU at the 10 g norm.`,
      },
      {
        q: plural ? `How many ${phrase} make 1 BU?` : `How much ${phrase} makes 1 BU?`,
        a: `At the 12 g carb norm, 1 BU corresponds to ${fmt(amount, lang)} ${unit} of ${phrase}. At 10 g it is ${fmt((10 * 100) / food.carbs, lang)} ${unit}.`,
      },
      {
        q: `What is the glycemic index of ${phrase}?`,
        a: giBandLabel
          ? `The GI listed for this food is ${food.gi} (${giBandLabel}). It is an approximate reference value, not an individual recommendation.`
          : `A reliable GI value is not available for this food in our database — the table shows “no data”.`,
      },
    ],
  },
  es: {
    home: "Inicio",
    table: "Tabla de UP",
    breadcrumbLabel: "Ruta de navegación",
    fileLabel: "Ficha del alimento",
    answerEyebrow: "Respuesta rápida",
    answerTitle: "Unidades de pan en este alimento",
    lead: "Cifras de referencia de la base de alimentos BreadUnits: hidratos, unidades de pan e índice glucémico.",
    stat100: (liquid) => (liquid ? "UP por 100 ml" : "UP por 100 g"),
    statAmount: (liquid) => (liquid ? "ml de bebida por 1 UP" : "g de alimento por 1 UP"),
    statPiece: "UP por pieza",
    pieceNote: (piece) => `1 pieza ≈ ${piece} g`,
    statServing: "UP por ración",
    servingNote: (piece) => `1 ración ≈ ${piece} g`,
    dataTitle: "Datos del alimento",
    colMetric: "Dato",
    colCarbs: (liquid) => (liquid ? "Hidratos / 100 ml" : "Hidratos / 100 g"),
    colAmount: "Cantidad por 1 UP",
    colGi: "Índice glucémico",
    colValue: "Valor",
    giNoData: "sin datos",
    giLow: "bajo",
    giMid: "medio",
    giHigh: "alto",
    unit: "UP",
    carbs: (food) => (food.liquid ? `${food.carbs} g / 100 ml` : `${food.carbs} g`),
    note: "Las cifras son orientativas y dependen de la variedad, la maduración y la preparación. 1 UP equivale a 12 g de hidratos; si tu médico usa 10 g, elige esa norma en la calculadora completa.",
    calcTitle: "Comprueba tu ración",
    calcIntro: "Indica el peso o el volumen de la ración: el resultado se actualiza según la norma elegida.",
    weightLabel: (liquid) => (liquid ? "Volumen de la ración, ml" : "Peso de la ración, g"),
    normLabel: "1 UP equivale a",
    resultLabel: "Resultado",
    calcButton: "Abrir en la calculadora completa",
    articleTitle: (subject, plural) => `Cómo ${plural ? "influyen" : "influye"} ${subject} en el azúcar: raciones y combinaciones`,
    faqTitle: "Preguntas sobre este alimento",
    relatedTitle: "Alimentos similares",
    relatedGuidesTitle: "Guías relacionadas con este alimento",
    relatedMore: "Tabla completa de UP",
    disclaimer: "Los datos de esta página son orientativos y no sustituyen la consulta médica.",
    disclaimerLink: "Aviso médico",
    title: (name) =>
      name.length <= 20
        ? `${name}: unidades de pan (UP), hidratos e IG`
        : `${name}: unidades de pan (UP) e IG`,
    description: (food, unit, bu100, amount, giText, pieceNote) =>
      `${food.name.es}: ${bu100} UP por 100 ${unit} (${food.carbs} g de hidratos), ${amount} ${unit} por 1 UP. IG: ${giText}.${pieceNote} Calculadora de 10, 12 y 15 g.`,
    h1: (subject, plural) => `Cuántas unidades de pan ${plural ? "tienen" : "tiene"} ${subject}`,
    faq: (lang, food, form, unit, bu100, bu10, amount, giText, giBandLabel) => {
      const { phrase, plural } = form;
      const feminine = esFeminine(form);
      const howMuch = plural ? (feminine ? "Cuántas" : "Cuántos") : feminine ? "Cuánta" : "Cuánto";
      // "de" + definite article: del pan blanco, de la manzana, de las uvas
      const ofThe = plural ? (feminine ? "de las" : "de los") : feminine ? "de la" : "del";
      return [
        {
          q: `¿Cuántas UP hay en 100 ${unit} de ${phrase}?`,
          a: `100 ${unit} de ${phrase} aportan ${food.carbs} g de hidratos. Son ${fmt(bu100, lang)} UP con la norma de 12 g o ${fmt(bu10, lang)} UP con la de 10 g.`,
        },
        {
          q: `¿${howMuch} ${phrase} ${plural ? "equivalen" : "equivale"} a 1 UP?`,
          a: `Con la norma de 12 g de hidratos, 1 UP corresponde a ${fmt(amount, lang)} ${unit} de ${phrase}. Con 10 g, a ${fmt((10 * 100) / food.carbs, lang)} ${unit}.`,
        },
        {
          q: `¿Cuál es el índice glucémico ${ofThe} ${phrase}?`,
          a: giBandLabel
            ? `El IG indicado para este alimento es ${food.gi} (${giBandLabel}). Es una cifra orientativa, no una recomendación individual.`
            : `No hay un valor fiable de IG para este alimento en nuestra base de datos: la tabla indica «sin datos».`,
        },
      ];
    },
  },
};

// Grammatical gender of a Spanish food name, read from the article of its
// subject form in foods.js ("la manzana", "las uvas", "un plátano").
// "el azúcar" stays masculine, as used with "cuánto" and "del".
function esFeminine(form) {
  return /^(la|las|una|unas)\s/i.test(form.subject || "");
}

function esc(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fmt(value, lang) {
  const numeric = Number(String(value).replace(",", "."));
  return numeric.toFixed(1).replace(".", lang === "en" ? "." : ",");
}

function giBand(gi) {
  if (gi == null || isNaN(gi)) return null;
  if (gi <= 55) return "low";
  if (gi <= 69) return "mid";
  return "high";
}

function buildRows(lang, t, ids, homeUrl) {
  const carbsUnit = t("calc.carbs.suffix");
  const liquidCarbsUnit = t("calc.carbs.liquid.suffix");
  const weightUnit = t("calc.weight.suffix").split("/")[1].trim();

  return ids.map((id) => {
    const food = FOODS.filter((item) => item.id === id)[0];
    if (!food) throw new Error(`Unknown food id in table preview: ${id}`);
    const amount = fmt((100 * 12) / food.carbs, lang);
    const name = esc(food.name[lang]);
    const cat = esc(t("cat." + food.cat));
    const band = giBand(food.gi);
    const bandLabel = band ? esc(t("gi." + band)) : "";
    const giCell = band
      ? `<span class="gi-badge gi-badge--${band}" title="${food.gi} · ${bandLabel}" aria-label="${food.gi} · ${bandLabel}">${food.gi}</span>`
      : `<span class="gi-badge gi-badge--na">${esc(t("table.gi.noData"))}</span>`;
    const pieceLine = food.piece
      ? `<span class="food-table__piece">${esc(
          t("table.piece")
            .replace("{bu}", fmt((food.piece * food.carbs) / 100 / 12, lang))
            .replace("{g}", String(food.piece)),
        )}</span>`
      : "";
    const unit = food.liquid ? weightUnit : carbsUnit;
    const carbsLabel = food.liquid ? t("table.col.carbs.liquid") : t("table.col.carbs");
    const carbsValue = food.liquid ? `${food.carbs} ${liquidCarbsUnit}` : `${food.carbs} ${carbsUnit}`;
    const action = homeUrl
      ? `<a class="link-btn" href="${esc(homeUrl)}#food=${encodeURIComponent(food.id)}">${esc(t("table.use"))}</a>`
      : `<button type="button" class="link-btn" data-use="${esc(food.id)}">${esc(t("table.use"))}</button>`;
    const nameHtml = PRODUCT_BY_ID[food.id]
      ? `<a class="food-table__link" href="${esc(productUrl(lang, food.id))}">${name}</a>`
      : name;

    return [
      `        <tr id="food-${esc(food.id)}" data-food="${esc(food.id)}" data-cat="${esc(food.cat)}" data-gi="${band || "na"}">`,
      `          <td class="food-table__product" data-label="${esc(t("table.col.product"))}" data-cat-label="${cat}">${nameHtml}${pieceLine}</td>`,
      `          <td data-label="${esc(t("table.col.amount"))}" data-amount-cell>${amount} ${esc(unit)}</td>`,
      `          <td data-label="${esc(carbsLabel)}">${esc(carbsValue)}</td>`,
      `          <td data-label="${esc(t("table.col.gi"))}">${giCell}</td>`,
      `          <td class="food-table__action">${action}</td>`,
      "        </tr>",
    ].join("\n");
  }).join("\n");
}

function renderTable(lang, t, fullPage, homeUrl) {
  const popularLinks = PRODUCTS.map((p) => {
    const f = FOOD_BY_ID[p.id];
    if (!f) return "";
    return `      <a class="table-popular__link" href="${esc(productUrl(lang, p.id))}">${esc(f.name[lang])}</a>`;
  }).filter(Boolean).join("\n");

  const more = fullPage
    ? ""
    : [
        '  <div class="table-more" data-reveal>',
        `    <a class="table-full-link" href="${TABLE_URLS[lang]}" data-i18n-attr="aria-label:table.viewFull">`,
        `      <span data-i18n="table.viewFull">${esc(t("table.viewFull"))}</span>`,
        '      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"',
        '        stroke-linejoin="round" aria-hidden="true"><path d="M5 12h13m-5-5 5 5-5 5"/></svg>',
        "    </a>",
        "  </div>",
        '  <div class="table-popular" data-reveal>',
        `    <p class="table-popular__label" data-i18n="table.popularLabel">${esc(t("table.popularLabel"))}</p>`,
        '    <div class="table-popular__links">',
        popularLinks,
        "    </div>",
        "  </div>",
      ].join("\n");

  const normControl = fullPage
    ? [
        '    <div class="table-norm">',
        `      <span class="table-norm__label" data-i18n="calc.norm">${esc(t("calc.norm"))}</span>`,
        `      <div class="table-norm__group" role="group" data-i18n-attr="aria-label:calc.norm.aria" aria-label="${esc(t("calc.norm.aria"))}">`,
        `        <button type="button" class="chip" data-set-norm="10" aria-pressed="false" data-i18n="calc.norm.10">${esc(t("calc.norm.10"))}</button>`,
        `        <button type="button" class="chip is-active" data-set-norm="12" aria-pressed="true" data-i18n="calc.norm.12">${esc(t("calc.norm.12"))}</button>`,
        `        <button type="button" class="chip" data-set-norm="15" aria-pressed="false" data-i18n="calc.norm.15">${esc(t("calc.norm.15"))}</button>`,
        "      </div>",
        "    </div>",
      ].join("\n")
    : "";

  const leadKey = fullPage ? "table.lead" : "table.leadPreview";
  const ids = fullPage ? FOODS.map((food) => food.id) : PREVIEW_IDS;

  return TABLE_TEMPLATE
    .split("@@FULL_ATTR@@").join(fullPage ? "data-table-full" : "")
    .split("@@WRAP_REVEAL_ATTR@@").join(fullPage ? "" : " data-reveal")
    .split("@@NORM_CONTROL@@").join(normControl)
    .split("@@LEAD_KEY@@").join(leadKey)
    .split("@@LEAD@@").join(esc(t(leadKey)))
    .split("@@ACTION@@").join(esc(t("table.col.action")))
    .split("@@ROWS@@").join(buildRows(lang, t, ids, fullPage ? homeUrl : ""))
    .split("@@EMPTY@@").join(esc(t("table.empty")))
    .split("@@MORE@@").join(more);
}

function renderTablePage(lang, t) {
  const config = PAGES[lang];
  const q = (key) => esc(t(key));
  const faq = [1, 2, 3].map((n) => [
    "      <details>",
    `        <summary data-i18n="tablePage.faq${n}q">${q("tablePage.faq" + n + "q")}</summary>`,
    `        <p data-i18n="tablePage.faq${n}a">${q("tablePage.faq" + n + "a")}</p>`,
    "      </details>",
  ].join("\n")).join("\n");

  const guidesItems = ARTICLES.map((article, idx) => [
    "    <li>",
    `      <a href="${esc(articleUrl(lang, article))}">`,
    `        <span class="guides-grid__num" aria-hidden="true">${String(idx + 1).padStart(2, "0")}</span>`,
    `        <h3>${q(`guides.g${idx + 1}.title`)}</h3>`,
    `        <p>${q(`guides.g${idx + 1}.desc`)}</p>`,
    "      </a>",
    "    </li>",
  ].join("\n")).join("\n");

  return [
    '<section class="container table-hero" aria-labelledby="page-title">',
    '  <ul class="breadcrumbs breadcrumbs__print-hide" aria-label="' + q("breadcrumb.home") + '">',
    `    <li><a href="${config.homeUrl}" data-i18n="breadcrumb.home">${q("breadcrumb.home")}</a></li>`,
    '    <li class="breadcrumbs__sep" aria-hidden="true">/</li>',
    `    <li aria-current="page">${q("tablePage.breadcrumb")}</li>`,
    "  </ul>",
    '  <div class="section-head">',
    `    <h1 id="page-title" data-i18n="tablePage.h1">${q("tablePage.h1")}</h1>`,
    `    <p data-i18n="tablePage.lead">${q("tablePage.lead")}</p>`,
    '    <div class="table-hero__actions">',
    `      <button class="btn print-button" id="table-print" type="button" data-i18n="tablePage.print">${q("tablePage.print")}</button>`,
    `      <a class="btn btn--ghost" href="${config.homeUrl}" data-i18n="tablePage.back">${q("tablePage.back")}</a>`,
    "    </div>",
    "  </div>",
    "</section>",
    "",
    renderTable(lang, t, true, config.homeUrl),
    "",
    '<section class="container table-disclaimer">',
    `  <p><span data-i18n="tablePage.disclaimer">${q("tablePage.disclaimer")}</span> <a href="${config.root}/disclaimer/" data-i18n="tablePage.disclaimerLink">${q("tablePage.disclaimerLink")}</a></p>`,
    "</section>",
    "",
    '<section class="container guides-section" aria-labelledby="table-guides-title">',
    '  <div class="section-head" data-reveal>',
    `    <h2 id="table-guides-title" data-i18n="guides.h2">${q("guides.h2")}</h2>`,
    `    <p data-i18n="guides.lead">${q("guides.lead")}</p>`,
    "  </div>",
    '  <ol class="guides-grid" data-reveal>',
    guidesItems,
    "  </ol>",
    "</section>",
    "",
    '<section class="faq-container container" aria-labelledby="table-faq-title">',
    '  <div class="faq-layout">',
    '    <div class="section-head" data-reveal>',
    '      <h2 id="table-faq-title" data-i18n="faq.h2">' + q("faq.h2") + "</h2>",
    "    </div>",
    '    <div class="faq" data-reveal>',
    faq,
    "    </div>",
    "  </div>",
    "</section>",
    "",
  ].join("\n");
}

function lowerFirst(value) {
  return String(value).charAt(0).toLowerCase() + String(value).slice(1);
}

function ukPrep(loc) {
  return /^[аеєиіїоуюяАЕЄИІЇОУЮЯ]/.test(loc) ? "в" : "у";
}

function unitFor(lang, liquid) {
  if (!liquid) return lang === "uk" ? "г" : "g";
  return lang === "uk" ? "мл" : "ml";
}

function jsonLd(value) {
  return JSON.stringify(value).replace(/</g, "\\u003c").replace(/>/g, "\\u003e");
}

function relatedProducts(food) {
  const same = PRODUCTS.filter((p) => FOOD_BY_ID[p.id] && FOOD_BY_ID[p.id].cat === food.cat);
  const sameIdx = same.findIndex((p) => p.id === food.id);
  const picked = [];
  const seenIds = new Set([food.id]);

  // Rotate through category siblings so every programmatic page receives incoming contextual links.
  if (same.length > 1 && sameIdx !== -1) {
    const maxSame = Math.min(4, same.length - 1);
    for (let step = 1; step <= maxSame; step++) {
      const item = same[(sameIdx + step) % same.length];
      if (!seenIds.has(item.id)) {
        seenIds.add(item.id);
        picked.push(item);
      }
    }
  }

  // Fill remaining slots up to 6 by rotating across the full product catalog.
  const allIdx = PRODUCTS.findIndex((p) => p.id === food.id);
  const start = allIdx === -1 ? 0 : allIdx;
  for (let step = 1; step < PRODUCTS.length && picked.length < 6; step++) {
    const item = PRODUCTS[(start + step) % PRODUCTS.length];
    if (FOOD_BY_ID[item.id] && !seenIds.has(item.id)) {
      seenIds.add(item.id);
      picked.push(item);
    }
  }

  return picked;
}

function productFacts(lang, food, copy) {
  const ui = PRODUCT_UI[lang];
  const forms = food.forms;
  const required = [
    ["uk.loc", forms && forms.uk && forms.uk.loc],
    ["uk.gen", forms && forms.uk && forms.uk.gen],
    ["en.phrase", forms && forms.en && forms.en.phrase],
    ["en.subject", forms && forms.en && forms.en.subject],
    ["es.phrase", forms && forms.es && forms.es.phrase],
    ["es.subject", forms && forms.es && forms.es.subject],
  ];
  required.forEach(([key, value]) => {
    if (typeof value !== "string" || !value.trim()) throw new Error(`Missing explicit ${key} form for ${food.id}`);
  });
  if (!forms.en || typeof forms.en.plural !== "boolean") throw new Error(`Missing explicit en.plural form for ${food.id}`);
  if (!forms.es || typeof forms.es.plural !== "boolean") throw new Error(`Missing explicit es.plural form for ${food.id}`);

  const name = food.name[lang];
  const liquid = Boolean(food.liquid);
  const band = giBand(food.gi);
  const bandKey = band ? { low: "giLow", mid: "giMid", high: "giHigh" }[band] : null;
  const bandLabel = bandKey ? ui[bandKey] : "";
  const unit = unitFor(lang, liquid);
  const bu100 = fmt(food.carbs / 12, lang);
  const bu10 = fmt(food.carbs / 10, lang);
  const bu15 = fmt(food.carbs / 15, lang);
  const amount = fmt((100 * 12) / food.carbs, lang);
  const amount10 = fmt((100 * 10) / food.carbs, lang);
  const amount15 = fmt((100 * 15) / food.carbs, lang);
  const giText = band ? `${food.gi} (${bandLabel})` : ui.giNoData;
  const isServing = Boolean(PRODUCT_BY_ID[food.id] && PRODUCT_BY_ID[food.id].serving);
  const pieceBu = food.piece ? fmt((food.piece * food.carbs) / 100 / 12, lang) : "";

  let h1;
  let articleTitle;
  let baseFaq;
  let directLead;
  let pieceDescNote = "";
  if (lang === "uk") {
    const prep = ukPrep(forms.uk.loc);
    h1 = ui.h1(forms.uk.loc, prep);
    articleTitle = (copy.title && copy.title[lang]) || ui.articleTitle(lowerFirst(name));
    baseFaq = ui.faq(lang, food, forms.uk.gen, forms.uk.loc, prep, unit, bu100, bu10, amount, giText, bandLabel);
    const pieceLabel = isServing ? "порція" : "шт";
    const pieceClause = food.piece ? ` (1 ${pieceLabel} ≈ ${food.piece} ${unit} = ${pieceBu} ХО)` : "";
    if (food.piece) pieceDescNote = ` 1 ${pieceLabel} (${food.piece} ${unit}) ≈ ${pieceBu} ХО.`;
    directLead = `У 100 ${unit} ${forms.uk.gen} — ${food.carbs} г вуглеводів: це ${bu100} ХО за норми 12 г (${bu10} ХО за 10 г або ${bu15} ХО за 15 г). На 1 ХО припадає ${amount} ${unit}${pieceClause}; ГІ — ${giText}.`;
  } else if (lang === "en") {
    h1 = ui.h1(forms.en.subject);
    articleTitle = (copy.title && copy.title[lang]) || ui.articleTitle(forms.en.subject, forms.en.plural);
    baseFaq = ui.faq(lang, food, forms.en.phrase, forms.en.plural, unit, bu100, bu10, amount, giText, bandLabel);
    const pieceLabel = isServing ? "serving" : "piece";
    const pieceClause = food.piece ? ` (1 ${pieceLabel} ≈ ${food.piece} ${unit} = ${pieceBu} BU)` : "";
    if (food.piece) pieceDescNote = ` 1 ${pieceLabel} (${food.piece} ${unit}) ≈ ${pieceBu} BU.`;
    directLead = `100 ${unit} of ${forms.en.phrase} contains ${food.carbs} g of carbs: ${bu100} BU at the 12 g norm (${bu10} BU at 10 g, ${bu15} BU at 15 g). One bread unit equals ${amount} ${unit}${pieceClause}; glycemic index: ${giText}.`;
  } else {
    h1 = ui.h1(forms.es.subject, forms.es.plural);
    articleTitle = (copy.title && copy.title[lang]) || ui.articleTitle(forms.es.subject, forms.es.plural);
    baseFaq = ui.faq(lang, food, forms.es, unit, bu100, bu10, amount, giText, bandLabel);
    const pieceLabel = isServing ? "ración" : "pieza";
    const pieceClause = food.piece ? ` (1 ${pieceLabel} ≈ ${food.piece} ${unit} = ${pieceBu} UP)` : "";
    if (food.piece) pieceDescNote = ` 1 ${pieceLabel} (${food.piece} ${unit}) ≈ ${pieceBu} UP.`;
    directLead = `100 ${unit} de ${forms.es.phrase} aportan ${food.carbs} g de hidratos: ${bu100} UP con la norma de 12 g (${bu10} raciones de 10 g o ${bu15} UP de 15 g). 1 UP equivale a ${amount} ${unit}${pieceClause}; IG: ${giText}.`;
  }
  const customFaq = copy.faq && Array.isArray(copy.faq[lang]) ? copy.faq[lang] : [];
  const faq = customFaq.length ? [...customFaq, baseFaq[0]] : baseFaq;

  validateProductCopy(lang, food, copy, faq);

  return {
    ui,
    name,
    lowerName: lowerFirst(name),
    liquid,
    unit,
    carbGram: lang === "uk" ? "г" : "g",
    bu100,
    bu10,
    bu15,
    amount,
    amount10,
    amount15,
    band,
    bandLabel,
    giText,
    h1,
    directLead,
    articleTitle,
    faq,
    metaTitle: ui.title(name),
    metaDescription: ui.description(food, unit, bu100, amount, giText, pieceDescNote),
    paragraphs: copy[lang],
  };
}

function validateProductCopy(lang, food, copy, faq) {
  const paras = copy[lang];
  if (!Array.isArray(paras) || paras.length < 3) {
    throw new Error(`Expected >= 3 paragraphs for ${food.id} (${lang})`);
  }
  const fullText = paras.join(" ") + " " + faq.map((item) => item.q + " " + item.a).join(" ");
  if (!fullText.includes(String(food.carbs))) {
    throw new Error(`Product copy for ${food.id} (${lang}) does not mention carbs value ${food.carbs}`);
  }
  if (food.piece) {
    const expectedPieceBu = fmt((food.piece * food.carbs) / 100 / 12, lang);
    if (!fullText.includes(expectedPieceBu)) {
      throw new Error(`Product copy for ${food.id} (${lang}) missing expected piece BU ${expectedPieceBu}`);
    }
    const tenthBug = ((food.piece * food.carbs) / 1000 / 12).toFixed(1).replace(".", lang === "en" ? "." : ",");
    const unitPattern = lang === "uk" ? "ХО" : lang === "en" ? "BU" : "UP";
    const bugRegex = new RegExp(`(^|[^\\d.,])${tenthBug.replace(".", "\\.")}\\s*${unitPattern}\\b`);
    if (tenthBug !== expectedPieceBu && bugRegex.test(fullText)) {
      throw new Error(`Product copy for ${food.id} (${lang}) contains 10x-smaller piece BU bug (${tenthBug} ${unitPattern})`);
    }
  }
}

const COMPLEX_FOOD_IDS = new Set([
  "pizza", "big-mac", "pelmeni", "pancake", "french-fries",
  "buckwheat-dry", "rice-dry", "oatmeal-dry", "barley-dry", "millet-dry", "pasta-dry",
  "borscht", "buckwheat-cooked", "oatmeal-cooked", "rice-cooked", "pasta-cooked",
  "dumplings-potato", "dumplings-curd", "syrnik", "plov", "holubtsi", "olivier-salad",
  "paella", "tortilla-espanola", "gazpacho", "salmorejo", "croquetas",
  "patatas-bravas", "lentejas-estofadas", "empanada", "churros", "arroz-con-leche",
]);
const NORM_STAPLE_IDS = new Set([
  "white-bread", "rye-bread", "bagel", "sugar", "honey",
  "banana", "grapes", "orange-juice", "potato-boiled", "mashed-potato", "corn-boiled",
]);

function selectGuidesForFood(food) {
  const ids = [];
  const add = (id) => {
    if (ARTICLE_BY_ID[id] && !ids.includes(id)) ids.push(id);
  };

  if (typeof food.gi === "number" && food.gi >= 56) {
    add("gi-and-gl");
  }
  if (COMPLEX_FOOD_IDS.has(food.id)) {
    add("complex-dishes");
  }
  if (food.cat === "dairy" || (food.cat === "fruits" && food.carbs <= 12)) {
    add("zero-bu-foods");
    add("gi-and-gl");
  }
  if (NORM_STAPLE_IDS.has(food.id)) {
    add("bu-norms");
  }
  if (typeof food.gi === "number" && food.gi < 56) {
    add("gi-and-gl");
  }
  add("how-to-count");
  add("daily-norm");
  add("bu-norms");

  return ids.slice(0, 3).map((id) => ARTICLE_BY_ID[id]);
}

function formatArticleDate(lang, isoDate) {
  const parts = String(isoDate || "").split("-").map(Number);
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  const months = {
    uk: ["січня", "лютого", "березня", "квітня", "травня", "червня", "липня", "серпня", "вересня", "жовтня", "листопада", "грудня"],
    en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
    es: ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"],
  };
  const m = (months[lang] || months.en)[month - 1];
  if (lang === "uk") return `Оновлено: ${day} ${m} ${year}`;
  if (lang === "es") return `Actualizado: ${day} de ${m} de ${year}`;
  return `Updated: ${m} ${day}, ${year}`;
}

function renderProductBody(lang, food, facts) {
  const { ui } = facts;
  const config = PAGES[lang];
  const q = (value) => esc(value);

  const rows = [
    `        <tr><th scope="row">${q(ui.colCarbs(facts.liquid))}</th><td>${q(ui.carbs(food))}</td></tr>`,
    `        <tr><th scope="row">${q(ui.statAmount(facts.liquid))}</th><td>${facts.amount} ${facts.unit}</td></tr>`,
    `        <tr><th scope="row">${q(ui.normLabel)} 10 ${facts.carbGram}</th><td>${facts.amount10} ${facts.unit}</td></tr>`,
    `        <tr><th scope="row">${q(ui.normLabel)} 15 ${facts.carbGram}</th><td>${facts.amount15} ${facts.unit}</td></tr>`,
    `        <tr><th scope="row">${q(ui.colGi)}</th><td>${q(facts.giText)}</td></tr>`,
  ];
  if (food.piece) {
    const isServing = Boolean(PRODUCT_BY_ID[food.id] && PRODUCT_BY_ID[food.id].serving);
    const pieceLabel = isServing ? ui.statServing : ui.statPiece;
    const pieceNote = isServing ? ui.servingNote(food.piece) : ui.pieceNote(food.piece);
    rows.push(
      `        <tr><th scope="row">${q(pieceLabel)}</th><td>${fmt((food.piece * food.carbs) / 100 / 12, lang)} ${ui.unit} · ${q(pieceNote)}</td></tr>`,
    );
  }

  const faqHtml = facts.faq.map((item) => [
    "        <details>",
    `          <summary>${q(item.q)}</summary>`,
    `          <p>${q(item.a)}</p>`,
    "        </details>",
  ].join("\n")).join("\n");

  const relatedHtml = relatedProducts(food).map((product) => {
    const relatedFood = FOOD_BY_ID[product.id];
    return `        <li><a href="${q(productUrl(lang, product.id))}"><span>${q(relatedFood.name[lang])}</span><span aria-hidden="true">&#8594;</span></a></li>`;
  }).join("\n");

  const relatedGuidesHtml = selectGuidesForFood(food).map((article) => (
    `        <li><a href="${q(articleUrl(lang, article))}"><span>${q(article[lang].h1)}</span><span aria-hidden="true">&#8594;</span></a></li>`
  )).join("\n");

  const breadcrumbLd = jsonLd({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ui.home, item: config.homeUrl },
      { "@type": "ListItem", position: 2, name: ui.table, item: TABLE_URLS[lang] },
      { "@type": "ListItem", position: 3, name: facts.name, item: productUrl(lang, food.id) },
    ],
  });
  const faqLd = jsonLd({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: facts.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  });

  return [
    '<section class="container product-hero" aria-labelledby="product-title">',
    '  <ul class="breadcrumbs breadcrumbs__print-hide" aria-label="' + q(ui.breadcrumbLabel) + '">',
    `    <li><a href="${config.homeUrl}">${q(ui.home)}</a></li>`,
    '    <li class="breadcrumbs__sep" aria-hidden="true">/</li>',
    `    <li><a href="${TABLE_URLS[lang]}">${q(ui.table)}</a></li>`,
    '    <li class="breadcrumbs__sep" aria-hidden="true">/</li>',
    `    <li aria-current="page">${q(facts.name)}</li>`,
    "  </ul>",
    `  <span class="eyebrow">${q(ui.fileLabel)}</span>`,
    `  <h1 id="product-title">${q(facts.h1)}</h1>`,
    `  <p class="product-hero__lead">${q(facts.directLead)}</p>`,
    "</section>",
    "",
    '<section class="container product-answer" id="product-answer" aria-labelledby="product-answer-title">',
    '  <div class="section-head">',
    `    <span class="eyebrow">${q(ui.answerEyebrow)}</span>`,
    `    <h2 id="product-answer-title">${q(ui.answerTitle)}</h2>`,
    "  </div>",
    '  <dl class="product-stats">',
    `    <div><dt>${q(ui.stat100(facts.liquid))}</dt><dd><strong>${facts.bu100}</strong> <span>${ui.unit}</span></dd></div>`,
    `    <div><dt>${q(ui.statAmount(facts.liquid))}</dt><dd><strong>${facts.amount}</strong> <span>${facts.unit}</span></dd></div>`,
    `    <div><dt>${q(ui.colGi)}</dt><dd><strong>${facts.band ? food.gi : "&#8212;"}</strong> <span>${q(facts.bandLabel || ui.giNoData)}</span></dd></div>`,
    "  </dl>",
    `  <p class="product-answer__note">${q(ui.note)}</p>`,
    "</section>",
    "",
    '<section class="container product-sheet" aria-labelledby="product-sheet-title">',
    '  <div class="section-head">',
    `    <h2 id="product-sheet-title">${q(ui.dataTitle)}</h2>`,
    "  </div>",
    '  <div class="table-wrap">',
    '    <table class="product-table">',
    "      <thead>",
    `        <tr><th scope="col">${q(ui.colMetric)}</th><th scope="col">${q(ui.colValue)}</th></tr>`,
    "      </thead>",
    "      <tbody>",
    rows.join("\n"),
    "      </tbody>",
    "    </table>",
    "  </div>",
    "</section>",
    "",
    '<section class="container product-calc" aria-labelledby="product-calc-title">',
    '  <div class="section-head">',
    `    <h2 id="product-calc-title">${q(ui.calcTitle)}</h2>`,
    `    <p>${q(ui.calcIntro)}</p>`,
    "  </div>",
    `  <div class="example mini-calc" data-mini-calc data-carbs="${food.carbs}">`,
    '    <div class="mini-calc__controls">',
    `      <label for="mini-weight-${food.id}">${q(ui.weightLabel(facts.liquid))}</label>`,
    `      <input class="mini-calc__input" id="mini-weight-${food.id}" type="number" min="1" step="${facts.liquid ? 10 : 1}" value="100" inputmode="decimal" data-mini-weight>`,
    '      <fieldset class="mini-calc__norm">',
    `        <legend>${q(ui.normLabel)}</legend>`,
    `        <button type="button" class="chip" data-mini-norm="10" aria-pressed="false">10 ${facts.carbGram}</button>`,
    `        <button type="button" class="chip is-active" data-mini-norm="12" aria-pressed="true">12 ${facts.carbGram}</button>`,
    `        <button type="button" class="chip" data-mini-norm="15" aria-pressed="false">15 ${facts.carbGram}</button>`,
    "      </fieldset>",
    "    </div>",
    '    <div class="mini-calc__result" aria-live="polite">',
    `      <strong data-mini-result>${facts.bu100}</strong><span>${ui.unit}</span>`,
    "    </div>",
    `    <a class="link-btn" href="${config.homeUrl}#food=${encodeURIComponent(food.id)}">${q(ui.calcButton)}</a>`,
    "  </div>",
    "</section>",
    "",
    '<section class="container product-article" aria-labelledby="product-article-title">',
    '  <div class="section-head">',
    `    <h2 id="product-article-title">${q(facts.articleTitle)}</h2>`,
    "  </div>",
    '  <div class="product-article__body prose">',
    facts.paragraphs.map((paragraph) => `    <p>${q(paragraph)}</p>`).join("\n"),
    "  </div>",
    "</section>",
    "",
    '<section class="faq-container container product-faq" aria-labelledby="product-faq-title">',
    '  <div class="faq-layout">',
    '    <div class="section-head">',
    `      <h2 id="product-faq-title">${q(ui.faqTitle)}</h2>`,
    "    </div>",
    '    <div class="faq">',
    faqHtml,
    "    </div>",
    "  </div>",
    "</section>",
    "",
    '<section class="container product-related" aria-labelledby="product-related-title">',
    '  <div class="section-head">',
    `    <h2 id="product-related-title">${q(ui.relatedTitle)}</h2>`,
    "  </div>",
    '  <ol class="product-related__list">',
    relatedHtml,
    "  </ol>",
    `  <h3 class="product-related__subhead">${q(ui.relatedGuidesTitle)}</h3>`,
    '  <ol class="product-related__list">',
    relatedGuidesHtml,
    "  </ol>",
    `  <a class="btn btn--ghost" href="${TABLE_URLS[lang]}">${q(ui.relatedMore)}</a>`,
    "</section>",
    "",
    '<section class="container product-disclaimer">',
    '  <div class="disclaimer">',
    `    <h2>${q(ui.disclaimerLink)}</h2>`,
    `    <p>${q(ui.disclaimer)} <a href="${config.root}/disclaimer/">${q(ui.disclaimerLink)}</a></p>`,
    "  </div>",
    "</section>",
    "",
    '  <script type="application/ld+json">',
    `  ${breadcrumbLd}`,
    "  </script>",
    '  <script type="application/ld+json">',
    `  ${faqLd}`,
    "  </script>",
  ].join("\n");
}

function productPagePath(lang, slug) {
  if (lang === "uk") return path.join(srcDir, "produkty", slug, "index.html");
  return path.join(srcDir, lang, PRODUCT_PATHS[lang], slug, "index.html");
}

function productSitemapPath(lang, product) {
  const prefix = lang === "uk" ? "" : lang + "/";
  return `/${prefix}${PRODUCT_PATHS[lang]}/${product.slug[lang]}/`;
}

function writeProductPages() {
  if (PRODUCTS.length < 30) throw new Error(`Expected at least 30 product pages, got ${PRODUCTS.length}`);
  const slugs = {};

  PRODUCTS.forEach((product) => {
    const food = FOOD_BY_ID[product.id];
    if (!food) throw new Error(`Unknown food id for product page: ${product.id}`);
    const copy = PRODUCT_COPY[product.id];
    if (!copy) throw new Error(`Missing product copy for ${product.id}`);
    slugs[product.id] = product.slug;

    ["uk", "en", "es"].forEach((lang) => {
      const config = PAGES[lang];
      const facts = productFacts(lang, food, copy);
      const includePath = path
        .relative(path.dirname(productPagePath(lang, product.slug[lang])), path.join(htmlDir, "_product-document.html"))
        .split(path.sep)
        .join("/");

      write(path.join(htmlDir, `_product-${product.id}-${lang}.html`), renderProductBody(lang, food, facts) + "\n");

      const params = [
        `"htmlLang":"${config.htmlLang}"`,
        `"ogLocale":"${config.ogLocale}"`,
        `"root":"${config.root}"`,
        `"canonical":${JSON.stringify(productUrl(lang, product.id))}`,
        `"metaTitle":${JSON.stringify(facts.metaTitle)}`,
        `"metaDescription":${JSON.stringify(facts.metaDescription)}`,
        `"appName":${JSON.stringify(I18N[lang]["hero.h1"])}`,
        `"altUk":${JSON.stringify(productUrl("uk", product.id))}`,
        `"altEn":${JSON.stringify(productUrl("en", product.id))}`,
        `"altEs":${JSON.stringify(productUrl("es", product.id))}`,
        `"homeLabel":${JSON.stringify(I18N[lang]["breadcrumb.home"])}`,
        `"homeUrl":"${config.homeUrl}"`,
        `"breadcrumbLabel":${JSON.stringify(facts.ui.breadcrumbLabel)}`,
        `"skipTarget":"#product-answer"`,
        `"foodId":${JSON.stringify(product.id)}`,
        `"bodyPartial":${JSON.stringify(`_product-${product.id}-${lang}.html`)}`,
      ].join(",");

      write(productPagePath(lang, product.slug[lang]), `@@include('${includePath}',{${params}})\n`);
    });
  });

  write(path.join(srcDir, "js", "product-slugs.js"), `window.BUC_PRODUCT_SLUGS = ${JSON.stringify(slugs, null, 2)};\n`);
}

const ARTICLE_UI = {
  uk: {
    home: "Головна",
    breadcrumbLabel: "Навігаційний ланцюжок",
    skipLabel: "До статті",
    quickAnswer: "Коротка відповідь",
    tocTitle: "Зміст статті",
    authorName: "Олег Кравчук",
    authorMeta: "Автор і редактор медичного контенту · BreadUnits",
    updatedLabel: "Оновлено: 29 листопада 2026",
    ctaCalc: "Відкрити калькулятор ХО",
    ctaTable: "Повна таблиця ХО",
    faqTitle: "Часті запитання",
    moreGuidesTitle: "Інші корисні гайди",
    relatedProductsTitle: "Продукти зі статті",
    disclaimerTitle: "Медичне застереження",
    disclaimerText: "Матеріал має інформаційно-освітній характер, підготовлений на основі особистого досвіду та відкритих джерел і не замінює консультацію ендокринолога.",
    disclaimerLink: "Повний текст застереження",
  },
  en: {
    home: "Home",
    breadcrumbLabel: "Breadcrumb",
    skipLabel: "Skip to article",
    quickAnswer: "Quick answer",
    tocTitle: "On this page",
    authorName: "Oleg Kravchuk",
    authorMeta: "Author and medical content editor · BreadUnits",
    updatedLabel: "Updated: November 29, 2026",
    ctaCalc: "Open BU calculator",
    ctaTable: "Full BU table",
    faqTitle: "Frequently asked questions",
    moreGuidesTitle: "More practical guides",
    relatedProductsTitle: "Foods mentioned in this guide",
    disclaimerTitle: "Medical disclaimer",
    disclaimerText: "This guide is for informational and educational purposes, written from lived experience and public sources, and does not replace advice from your endocrinologist.",
    disclaimerLink: "Full medical disclaimer",
  },
  es: {
    home: "Inicio",
    breadcrumbLabel: "Ruta de navegación",
    skipLabel: "Ir al artículo",
    quickAnswer: "Respuesta rápida",
    tocTitle: "Contenido del artículo",
    authorName: "Oleg Kravchuk",
    authorMeta: "Autor y editor de contenido médico · BreadUnits",
    updatedLabel: "Actualizado: 29 de noviembre de 2026",
    ctaCalc: "Abrir calculadora de UP",
    ctaTable: "Tabla completa de UP",
    faqTitle: "Preguntas frecuentes",
    moreGuidesTitle: "Otras guías prácticas",
    relatedProductsTitle: "Alimentos citados en esta guía",
    disclaimerTitle: "Aviso médico",
    disclaimerText: "Este contenido es informativo y educativo, elaborado desde la experiencia personal y fuentes públicas, y no sustituye la consulta con un endocrinólogo.",
    disclaimerLink: "Aviso médico completo",
  },
};

function articleUrl(lang, article) {
  const prefix = lang === "uk" ? "" : `${lang}/`;
  return `https://breadunits.top/${prefix}${article.slug[lang]}/`;
}

function articlePagePath(lang, slug) {
  if (lang === "uk") return path.join(srcDir, slug, "index.html");
  return path.join(srcDir, lang, slug, "index.html");
}

function articleSitemapPath(lang, article) {
  const prefix = lang === "uk" ? "" : `${lang}/`;
  return `/${prefix}${article.slug[lang]}/`;
}

function renderArticleBody(lang, article) {
  const ui = ARTICLE_UI[lang];
  const data = article[lang];
  const config = PAGES[lang];
  const q = (value) => esc(value);
  const canonical = articleUrl(lang, article);

  const tocHtml = data.sections
    .map((sec) => `      <li><a href="#${q(sec.id)}">${q(sec.heading)}</a></li>`)
    .join("\n");

  const sectionsHtml = data.sections
    .map((sec) => [
      `<section class="container article-section" id="${q(sec.id)}" aria-labelledby="heading-${q(sec.id)}">`,
      '  <div class="section-head">',
      `    <h2 id="heading-${q(sec.id)}">${q(sec.heading)}</h2>`,
      "  </div>",
      '  <div class="article-body prose">',
      sec.html.trim(),
      "  </div>",
      "</section>",
    ].join("\n"))
    .join("\n\n");

  const faqHtml = data.faq
    .map((item) => [
      "        <details>",
      `          <summary>${q(item.q)}</summary>`,
      `          <p>${q(item.a)}</p>`,
      "        </details>",
    ].join("\n"))
    .join("\n");

  const otherGuidesHtml = ARTICLES.filter((item) => item.id !== article.id)
    .map((item) => `        <li><a href="${q(articleUrl(lang, item))}"><span>${q(item[lang].h1)}</span><span aria-hidden="true">&#8594;</span></a></li>`)
    .join("\n");

  const relatedProductsHtml = (article.relatedProducts || [])
    .filter((id) => PRODUCT_BY_ID[id] && FOOD_BY_ID[id])
    .map((id) => `        <li><a href="${q(productUrl(lang, id))}"><span>${q(FOOD_BY_ID[id].name[lang])}</span><span aria-hidden="true">&#8594;</span></a></li>`)
    .join("\n");

  const articleLd = jsonLd({
    "@context": "https://schema.org",
    "@type": "Article",
    headline: data.h1,
    description: data.metaDescription,
    inLanguage: lang,
    datePublished: article.datePublished,
    dateModified: article.dateModified,
    mainEntityOfPage: { "@type": "WebPage", "@id": canonical },
    image: "https://breadunits.top/img/breadunits-banner.png",
    author: {
      "@type": "Person",
      name: ui.authorName,
      url: `https://breadunits.top${config.root}/about/`,
      sameAs: [
        "https://diabet-info.top/",
        "https://www.linkedin.com/in/oleh-kravchuk/",
        "https://t.me/Ponidevito",
      ],
    },
    publisher: {
      "@type": "Organization",
      name: "BreadUnits",
      url: "https://breadunits.top/",
      logo: { "@type": "ImageObject", url: "https://breadunits.top/favicon-512.png" },
    },
  });

  const breadcrumbLd = jsonLd({
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: ui.home, item: config.homeUrl },
      { "@type": "ListItem", position: 2, name: data.h1, item: canonical },
    ],
  });

  const faqLd = jsonLd({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: data.faq.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  });

  return [
    '<section class="container article-hero" aria-labelledby="article-title">',
    `  <ul class="breadcrumbs breadcrumbs__print-hide" aria-label="${q(ui.breadcrumbLabel)}">`,
    `    <li><a href="${config.homeUrl}">${q(ui.home)}</a></li>`,
    '    <li class="breadcrumbs__sep" aria-hidden="true">/</li>',
    `    <li aria-current="page">${q(data.h1)}</li>`,
    "  </ul>",
    `  <span class="eyebrow">${q(data.eyebrow)}</span>`,
    `  <h1 id="article-title">${q(data.h1)}</h1>`,
    `  <p class="article-hero__lead">${q(data.lead)}</p>`,
    '  <div class="article-byline">',
    `    <a class="article-byline__author" href="${config.root}/about/"><img src="/img/avatar.jpg" alt="${q(ui.authorName)}" width="32" height="32"><span>${q(ui.authorName)}</span></a>`,
    `    <span>${q(ui.authorMeta)}</span>`,
    `    <span>${q(formatArticleDate(lang, article.dateModified))}</span>`,
    `    <span>${q(data.readTime)}</span>`,
    "  </div>",
    "</section>",
    "",
    '<section class="container" aria-label="' + q(ui.quickAnswer) + '">',
    '  <div class="article-answer">',
    `    <p class="article-answer__label">${q(ui.quickAnswer)}</p>`,
    `    <p>${q(data.quickAnswer)}</p>`,
    "  </div>",
    '  <nav class="article-toc" aria-label="' + q(ui.tocTitle) + '">',
    `    <p class="article-toc__title">${q(ui.tocTitle)}</p>`,
    "    <ol>",
    tocHtml,
    "    </ol>",
    "  </nav>",
    "</section>",
    "",
    sectionsHtml,
    "",
    '<section class="container">',
    '  <div class="article-cta">',
    '    <div class="article-cta__text">',
    `      <h2>${q(data.ctaTitle)}</h2>`,
    `      <p>${q(data.ctaText)}</p>`,
    "    </div>",
    '    <div class="article-cta__actions">',
    `      <a class="btn" href="${config.homeUrl}#calculator">${q(ui.ctaCalc)}</a>`,
    `      <a class="btn btn--ghost" href="${TABLE_URLS[lang]}">${q(ui.ctaTable)}</a>`,
    "    </div>",
    "  </div>",
    "</section>",
    "",
    '<section class="faq-container container product-faq" aria-labelledby="article-faq-title">',
    '  <div class="faq-layout">',
    '    <div class="section-head">',
    `      <h2 id="article-faq-title">${q(ui.faqTitle)}</h2>`,
    "    </div>",
    '    <div class="faq">',
    faqHtml,
    "    </div>",
    "  </div>",
    "</section>",
    "",
    '<section class="container product-related" aria-labelledby="article-more-title">',
    '  <div class="section-head">',
    `    <h2 id="article-more-title">${q(ui.moreGuidesTitle)}</h2>`,
    "  </div>",
    '  <ol class="product-related__list">',
    otherGuidesHtml,
    "  </ol>",
    `  <h3 class="product-related__subhead">${q(ui.relatedProductsTitle)}</h3>`,
    '  <ol class="product-related__list">',
    relatedProductsHtml,
    "  </ol>",
    "</section>",
    "",
    '<section class="container product-disclaimer">',
    '  <div class="disclaimer">',
    `    <h2>${q(ui.disclaimerTitle)}</h2>`,
    `    <p>${q(ui.disclaimerText)} <a href="${config.root}/disclaimer/">${q(ui.disclaimerLink)}</a></p>`,
    "  </div>",
    "</section>",
    "",
    '  <script type="application/ld+json">',
    `  ${articleLd}`,
    "  </script>",
    '  <script type="application/ld+json">',
    `  ${breadcrumbLd}`,
    "  </script>",
    '  <script type="application/ld+json">',
    `  ${faqLd}`,
    "  </script>",
  ].join("\n");
}

function writeArticlePages() {
  ARTICLES.forEach((article) => {
    ["uk", "en", "es"].forEach((lang) => {
      const config = PAGES[lang];
      const ui = ARTICLE_UI[lang];
      const data = article[lang];
      const pagePath = articlePagePath(lang, article.slug[lang]);
      const includePath = path
        .relative(path.dirname(pagePath), path.join(htmlDir, "_article-document.html"))
        .split(path.sep)
        .join("/");

      write(path.join(htmlDir, `_article-${article.id}-${lang}.html`), renderArticleBody(lang, article) + "\n");

      const params = [
        `"htmlLang":"${config.htmlLang}"`,
        `"ogLocale":"${config.ogLocale}"`,
        `"root":"${config.root}"`,
        `"canonical":${JSON.stringify(articleUrl(lang, article))}`,
        `"metaTitle":${JSON.stringify(data.metaTitle)}`,
        `"metaDescription":${JSON.stringify(data.metaDescription)}`,
        `"altUk":${JSON.stringify(articleUrl("uk", article))}`,
        `"altEn":${JSON.stringify(articleUrl("en", article))}`,
        `"altEs":${JSON.stringify(articleUrl("es", article))}`,
        `"skipLabel":${JSON.stringify(ui.skipLabel)}`,
        `"bodyPartial":${JSON.stringify(`_article-${article.id}-${lang}.html`)}`,
      ].join(",");

      write(pagePath, `@@include('${includePath}',{${params}})\n`);
    });
  });
}

function write(file, content) {
  if (fs.existsSync(file) && fs.readFileSync(file, "utf8") === content) return;
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, content, "utf8");
}

function generateSitemap() {
  const groups = [
    { urls: ["/", "/en/", "/es/"], lastmod: "2026-12-10", changefreq: "monthly", priority: ["1.0", "0.9", "0.9"] },
    { urls: ["/about/", "/en/about/", "/es/about/"], lastmod: "2026-11-22", changefreq: "yearly", priority: ["0.4", "0.4", "0.4"] },
    { urls: ["/contact/", "/en/contact/", "/es/contact/"], lastmod: "2026-11-22", changefreq: "yearly", priority: ["0.3", "0.3", "0.3"] },
    { urls: ["/privacy/", "/en/privacy/", "/es/privacy/"], lastmod: "2026-11-22", changefreq: "yearly", priority: ["0.2", "0.2", "0.2"] },
    { urls: ["/disclaimer/", "/en/disclaimer/", "/es/disclaimer/"], lastmod: "2026-11-22", changefreq: "yearly", priority: ["0.3", "0.3", "0.3"] },
    {
      urls: [
        "/tablytsia-khlibnykh-odynyts/",
        "/en/bread-unit-table/",
        "/es/tabla-unidades-de-pan/",
      ],
      lastmod: "2026-12-10",
      changefreq: "monthly",
      priority: ["0.8", "0.8", "0.8"],
    },
    ...ARTICLES.map((article) => ({
      urls: ["uk", "en", "es"].map((lang) => articleSitemapPath(lang, article)),
      lastmod: article.dateModified,
      changefreq: "monthly",
      priority: ["0.8", "0.8", "0.8"],
    })),
    ...PRODUCTS.map((product) => ({
      urls: ["uk", "en", "es"].map((lang) => productSitemapPath(lang, product)),
      lastmod: product.lastmod && product.lastmod > PRODUCT_LAST_MOD ? product.lastmod : PRODUCT_LAST_MOD,
      changefreq: "monthly",
      priority: ["0.7", "0.7", "0.7"],
    })),
  ];

  const lines = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ];

  groups.forEach((group) => {
    const alternates = group.urls.map((url) => "https://breadunits.top" + url);
    group.urls.forEach((url, index) => {
      lines.push("<url>", `  <loc>https://breadunits.top${url}</loc>`, `  <lastmod>${group.lastmod}</lastmod>`, `  <changefreq>${group.changefreq}</changefreq>`, `  <priority>${group.priority[index]}</priority>`);
      alternates.forEach((alternate, altIndex) => {
        const hreflang = ["uk", "en", "es"][altIndex];
        lines.push(`  <xhtml:link rel="alternate" hreflang="${hreflang}" href="${alternate}"/>`);
      });
      lines.push(`  <xhtml:link rel="alternate" hreflang="x-default" href="${alternates[0]}"/>`, "</url>");
    });
  });

  lines.push("</urlset>", "");
  write(path.join(srcDir, "sitemap.xml"), lines.join("\n"));
}

const RUNTIME_I18N_KEYS = [
  "calc.food.placeholder",
  "calc.food.searchPlaceholder",
  "calc.food.recent",
  "calc.food.favorites",
  "calc.food.custom",
  "calc.food.all",
  "calc.food.empty",
  "calc.food.editCustomAria",
  "calc.carbs.suffix",
  "calc.weight.suffix",
  "calc.unit.g",
  "calc.unit.ml",
  "calc.piece",
  "calc.added",
  "calc.duplicate",
  "calc.result.unit",
  "calc.result.carbs",
  "calc.error.food",
  "calc.error.carbs",
  "calc.error.weight",
  "calc.formula",
  "calc.gi.label",
  "calc.gi.short",
  "calc.gl.short",
  "calc.fav.add",
  "calc.fav.remove",
  "calc.view.calc",
  "calc.view.meal",
  "pen.unit",
  "pen.empty",
  "pen.emptyMeal",
  "pen.formula",
  "pen.formulaExact",
  "pen.maxCap",
  "pen.inject",
  "pen.injecting",
  "pen.redial",
  "pen.injected",
  "pen.sound.mute",
  "pen.sound.unmute",
  "pen.warn.toast",
  "pen.hypo.stats",
  "gi.low",
  "gi.mid",
  "gi.high",
  "gl.low",
  "gl.mid",
  "gl.high",
  "meal.remove",
  "meal.edit",
  "meal.editWeight",
  "meal.manualItem",
  "meal.updated",
  "meal.saved.loaded",
  "meal.saved.deleted",
  "meal.saved.delAria",
  "meal.share.title",
  "meal.share.header",
  "meal.share.total",
  "meal.share.gl",
  "meal.share.copied",
  "meal.share.loaded",
  "savePlate.error.name",
  "savePlate.saved",
  "recipe.importMeal",
  "recipe.ingCarbs",
  "recipe.ingWeight",
  "recipe.ingRemove",
  "recipe.preview",
  "recipe.error.rows",
  "recipe.error.finalWeight",
  "recipe.error.overflow",
  "meal.glTip.low",
  "meal.glTip.mid",
  "meal.glTip.high",
  "scenarios.poll.thanks",
  "mealEdit.name.ph",
  "mealEdit.error.weight",
  "custom.title.add",
  "custom.title.edit",
  "custom.error.name",
  "custom.error.carbs",
  "custom.saved",
  "custom.deleted",
  "table.filter.all",
  "table.gi.all",
  "table.piece",
  "cat.bakery",
  "cat.cereals",
  "cat.pasta",
  "cat.veggies",
  "cat.legumes",
  "cat.fruits",
  "cat.juices",
  "cat.dairy",
  "cat.nuts",
  "cat.fastfood",
  "cat.other",
  "cat.custom",
];

function writeRuntimeI18n() {
  const slim = {};
  ["uk", "en", "es"].forEach((lang) => {
    slim[lang] = {};
    RUNTIME_I18N_KEYS.forEach((key) => {
      if (!(key in I18N[lang])) throw new Error(`Missing runtime i18n key ${key} for ${lang}`);
      slim[lang][key] = I18N[lang][key];
    });
  });
  const banner = "// Generated by tools/generate-seo.js — runtime-only UI strings for scripts.min.js.\n";
  write(path.join(srcDir, "js", "i18n-runtime.js"), `${banner}window.BUC_I18N = ${JSON.stringify(slim)};\n`);
}

function main() {
  if (FOODS.length < 167) {
    throw new Error(`Expected at least 167 foods, got ${FOODS.length}`);
  }

  writeRuntimeI18n();

  Object.keys(PAGES).forEach((lang) => {
    const config = PAGES[lang];
    const t = (key) => I18N[lang][key];
    const includePath = path.relative(path.dirname(config.file), path.join(htmlDir, "_seo-document.html")).split(path.sep).join("/");

    write(path.join(htmlDir, `_food-table-${lang}.html`), localizeHtml(renderTable(lang, t, false), lang) + "\n");
    write(path.join(htmlDir, `_table-page-${lang}.html`), localizeHtml(renderTablePage(lang, t), lang));

    const params = [
      `"htmlLang":"${config.htmlLang}"`,
      `"ogLocale":"${config.ogLocale}"`,
      `"root":"${config.root}"`,
      `"canonical":"${TABLE_URLS[lang]}"`,
      `"metaTitle":${JSON.stringify(t("tablePage.title"))}`,
      `"metaDescription":${JSON.stringify(t("tablePage.description"))}`,
      `"appName":${JSON.stringify(t("hero.h1"))}`,
      `"altUk":"${TABLE_URLS.uk}"`,
      `"altEn":"${TABLE_URLS.en}"`,
      `"altEs":"${TABLE_URLS.es}"`,
      `"homeLabel":${JSON.stringify(t("breadcrumb.home"))}`,
      `"homeUrl":"${config.homeUrl}"`,
      `"breadcrumbLabel":${JSON.stringify(t("tablePage.breadcrumb"))}`,
      `"skipTarget":"#page-title"`,
    ].join(",");

    write(config.file, `@@include('${includePath}',{${params}})\n`);
  });

  writeProductPages();
  writeArticlePages();
  generateSitemap();
  process.stdout.write(`[seo] generated 3 table pages, ${PRODUCTS.length * 3} product pages, ${ARTICLES.length * 3} article pages and sitemap.xml (${FOODS.length} foods)\n`);
}

main();
