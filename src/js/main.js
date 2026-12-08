/* Bread Units Calculator - app logic (vanilla JS, no dependencies).
   Bundled by gulp: foods.js + calc-v2-data.js + i18n-runtime.js + product-slugs.js + main.js
   -> build/js/scripts.min.js (calculator synced with diabetes-calculator v2.1.0) */
(function () {
  "use strict";

  var LANGS = ["uk", "en", "es"];
  var DEFAULT_LANG = "uk";
  var I18N = window.BUC_I18N || {};
  var BASE_FOODS = window.BUC_FOODS || [];
  var EXTRA_FOODS = window.BUC_CALC_EXTRA_FOODS || [];
  var CALC_PIECES = window.BUC_CALC_PIECES || {};
  var PRODUCT_SLUGS = window.BUC_PRODUCT_SLUGS || {};
  var PRODUCT_SECTIONS = {
    produkty: { en: "foods", es: "alimentos" },
    foods: { uk: "produkty", es: "alimentos" },
    alimentos: { uk: "produkty", en: "foods" }
  };
  var CATS = ["bakery", "cereals", "pasta", "veggies", "legumes", "fruits", "juices", "dairy", "nuts", "fastfood", "other"];

  var state = {
    lang: DEFAULT_LANG,
    theme: "light",
    norm: 12, // grams of carbohydrates per 1 BU: 10, 12, or 15
    mode: "food", // "food" = searchable food combobox, "manual" = type carbs per 100 g
    calcView: "calculator", // "calculator" | "meal"
    favorites: [],
    recent: [],
    customFoods: [],
    meal: [],
    savedPlates: [],
    penK1: 1,
    lastCalcBU: 0,
    lastMealBU: 0
  };

  function $(s, c) { return (c || document).querySelector(s); }
  function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
  function t(key, vars) {
    var d = I18N[state.lang] || I18N[DEFAULT_LANG] || {};
    var str = (key in d) ? d[key] : ((I18N[DEFAULT_LANG] && I18N[DEFAULT_LANG][key]) || key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        str = str.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
      });
    }
    return str;
  }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function readJSON(k, fallback) {
    try {
      var raw = localStorage.getItem(k);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : fallback;
    } catch (e) { return fallback; }
  }
  function storeJSON(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function num(v) { return parseFloat(String(v == null ? "" : v).replace(",", ".")); }
  function fmt(n) { return n.toFixed(1).replace(".", state.lang === "en" ? "." : ","); }
  function num1(n) { return String(Math.round(n * 10) / 10).replace(".", state.lang === "en" ? "." : ","); }
  function round1(n) { return Math.round(n * 10) / 10; }

  /* ---------------- foods data helpers ---------------- */
  function catalogFoods() {
    return BASE_FOODS.concat(EXTRA_FOODS);
  }
  function allFoods() {
    return state.customFoods.concat(BASE_FOODS, EXTRA_FOODS);
  }
  function getFood(id) {
    if (!id) return null;
    var list = allFoods();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }
  function foodName(f) {
    if (!f) return "";
    if (typeof f.name === "string") return f.name;
    return (f.name && (f.name[state.lang] || f.name.en || f.name.uk)) || f.id;
  }
  function calcPiece(f) {
    if (!f) return null;
    return f.piece || CALC_PIECES[f.id] || null;
  }
  function matchesQuery(f, q) {
    if (!q) return true;
    if (typeof f.name === "string") return f.name.toLowerCase().indexOf(q) > -1;
    return LANGS.some(function (l) {
      return (f.name && f.name[l] || "").toLowerCase().indexOf(q) > -1;
    });
  }
  function isFavorite(id) {
    return state.favorites.indexOf(id) > -1;
  }
  function toggleFavorite(id) {
    if (!id) return;
    var idx = state.favorites.indexOf(id);
    if (idx > -1) state.favorites.splice(idx, 1);
    else state.favorites.unshift(id);
    storeJSON("buc-favorites", state.favorites);
    updateCalcFavBtn();
  }
  function addRecent(id) {
    if (!id) return;
    state.recent = [id].concat(state.recent.filter(function (x) { return x !== id; })).slice(0, 6);
    storeJSON("buc-recent", state.recent);
  }

  /* ---------------- GI & GL ---------------- */
  // band for a numeric GI: "low" (<=55) | "mid" (56-69) | "high" (>=70) | null
  function giBand(gi) {
    if (gi == null || isNaN(gi)) return null;
    if (gi <= 55) return "low";
    if (gi <= 69) return "mid";
    return "high";
  }
  // band for Glycemic Load: "low" (<=10) | "mid" (11-19) | "high" (>=20) | null
  function glBand(gl) {
    if (gl == null || isNaN(gl)) return null;
    if (gl <= 10) return "low";
    if (gl <= 19) return "mid";
    return "high";
  }
  function giBadgeHtml(gi) {
    var band = giBand(gi);
    if (!band) return "";
    return '<span class="calc-badge calc-badge--' + band + '">' + esc(t("calc.gi.short", { gi: gi })) + "</span>";
  }

  /* ---------------- toast ---------------- */
  var toastTimer = null;
  function showToast(msg, isWarn) {
    var el = $("#app-toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.toggle("calc-toast--warn", !!isWarn);
    el.hidden = false;
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.hidden = true; }, isWarn ? 2600 : 1900);
  }

  /* ---------------- i18n ---------------- */
  function applyI18n() {
    document.documentElement.lang = state.lang;

    updateLangSwitch();

    if ($("#calculator")) {
      var selectedFood = getFood(($("#calc-food-id") || {}).value);
      var foodInput = $("#calc-food-input");
      if (selectedFood && foodInput) foodInput.value = foodName(selectedFood);
      renderPortionChips(state.mode === "food" ? selectedFood : null);
      updateCalcFavBtn();
      updateCalculation(false);
      renderMeal();
      updatePenK1UI();
      syncInsulinPen(false);
    }

    if ($("#food-tbody")) {
      updateTableNorm();
      rebuildTable();
    }
  }

  /* ---------------- language switch (custom listbox) ---------------- */
  function langCode(lang) { return lang === "uk" ? "UA" : lang.toUpperCase(); }

  function updateLangSwitch() {
    var wrap = $("#lang-switch");
    if (!wrap) return;
    var current = null;
    $all(".lang-switch__option", wrap).forEach(function (o) {
      var sel = o.getAttribute("data-lang") === state.lang;
      o.setAttribute("aria-selected", sel ? "true" : "false");
      if (sel) current = o;
    });
    if (!current) return;
    var flag = $("#lang-current-flag");
    var srcFlag = $(".lang-switch__flag", current);
    if (flag && srcFlag) flag.innerHTML = srcFlag.innerHTML;
    var code = $("#lang-current-code");
    if (code) code.textContent = langCode(state.lang);
  }

  function initLangSwitch() {
    var wrap = $("#lang-switch");
    if (!wrap) return;
    var toggle = $("#lang-toggle", wrap);
    var menu = $("#lang-menu", wrap);
    var opts = $all(".lang-switch__option", wrap);
    if (!toggle || !menu || !opts.length) return;

    function isOpen() { return wrap.classList.contains("is-open"); }

    function onDocPointer(e) { if (!wrap.contains(e.target)) close(false); }
    function onKey(e) {
      if (!isOpen()) return;
      var i = opts.indexOf(document.activeElement);
      switch (e.key) {
        case "Escape": e.preventDefault(); close(true); break;
        case "ArrowDown": e.preventDefault(); (opts[i + 1] || opts[0]).focus(); break;
        case "ArrowUp": e.preventDefault(); (opts[i - 1] || opts[opts.length - 1]).focus(); break;
        case "Home": e.preventDefault(); opts[0].focus(); break;
        case "End": e.preventDefault(); opts[opts.length - 1].focus(); break;
        case "Tab": close(false); break;
      }
    }

    function open() {
      wrap.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      var sel = opts.filter(function (o) { return o.getAttribute("aria-selected") === "true"; })[0] || opts[0];
      sel.focus();
      document.addEventListener("pointerdown", onDocPointer, true);
      document.addEventListener("keydown", onKey, true);
    }
    function close(focusToggle) {
      if (!isOpen()) { if (focusToggle) toggle.focus(); return; }
      wrap.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", onDocPointer, true);
      document.removeEventListener("keydown", onKey, true);
      if (focusToggle) toggle.focus();
    }
    function choose(o) {
      var lang = o.getAttribute("data-lang");
      close(true);
      if (lang && lang !== state.lang) setLang(lang);
    }

    toggle.addEventListener("click", function () { isOpen() ? close(false) : open(); });
    opts.forEach(function (o) {
      o.addEventListener("click", function () { choose(o); });
      o.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") { e.preventDefault(); choose(o); }
      });
    });
  }

  // Language lives in the URL path: "/" (uk) or "/en/", "/es/" as the first
  // segment, either flat ("/en/") or nested ("/en/about/").
  function detectLangFromPath() {
    var seg = window.location.pathname.replace(/index\.html$/, "").replace(/\/+$/, "").split("/").filter(Boolean)[0];
    return (seg === "en" || seg === "es") ? seg : DEFAULT_LANG;
  }
  var SEO_SLUGS = {
    "tablytsia-khlibnykh-odynyts": { en: "bread-unit-table", es: "tabla-unidades-de-pan" },
    "bread-unit-table": { uk: "tablytsia-khlibnykh-odynyts", es: "tabla-unidades-de-pan" },
    "tabla-unidades-de-pan": { uk: "tablytsia-khlibnykh-odynyts", en: "bread-unit-table" },
    "yak-rakhuvaty-khlibni-odynytsi": { en: "how-to-calculate-bread-units", es: "como-calcular-unidades-de-pan" },
    "how-to-calculate-bread-units": { uk: "yak-rakhuvaty-khlibni-odynytsi", es: "como-calcular-unidades-de-pan" },
    "como-calcular-unidades-de-pan": { uk: "yak-rakhuvaty-khlibni-odynytsi", en: "how-to-calculate-bread-units" },
    "skilky-khlibnykh-odynyts-v-den": { en: "daily-bread-units", es: "cuantas-unidades-de-pan-al-dia" },
    "daily-bread-units": { uk: "skilky-khlibnykh-odynyts-v-den", es: "cuantas-unidades-de-pan-al-dia" },
    "cuantas-unidades-de-pan-al-dia": { uk: "skilky-khlibnykh-odynyts-v-den", en: "daily-bread-units" },
    "khlibni-odynytsi": { en: "bread-units-guide", es: "unidades-de-pan" },
    "bread-units-guide": { uk: "khlibni-odynytsi", es: "unidades-de-pan" },
    "unidades-de-pan": { uk: "khlibni-odynytsi", en: "bread-units-guide" },
    "hlikemichnyi-indeks-i-navantazhennia": { en: "glycemic-index-and-load", es: "indice-y-carga-glucemica" },
    "glycemic-index-and-load": { uk: "hlikemichnyi-indeks-i-navantazhennia", es: "indice-y-carga-glucemica" },
    "indice-y-carga-glucemica": { uk: "hlikemichnyi-indeks-i-navantazhennia", en: "glycemic-index-and-load" },
    "produkty-z-0-kho": { en: "zero-bread-unit-foods", es: "alimentos-con-0-up" },
    "zero-bread-unit-foods": { uk: "produkty-z-0-kho", es: "alimentos-con-0-up" },
    "alimentos-con-0-up": { uk: "produkty-z-0-kho", en: "zero-bread-unit-foods" },
    "yak-rakhuvaty-kho-u-skladnykh-stravakh": { en: "bread-units-in-mixed-meals", es: "unidades-de-pan-platos-combinados" },
    "bread-units-in-mixed-meals": { uk: "yak-rakhuvaty-kho-u-skladnykh-stravakh", es: "unidades-de-pan-platos-combinados" },
    "unidades-de-pan-platos-combinados": { uk: "yak-rakhuvaty-kho-u-skladnykh-stravakh", en: "bread-units-in-mixed-meals" },
    "norma-kho-10-12-15-h": { en: "bread-unit-norms-10-12-15g", es: "normas-up-10-12-15-g" },
    "bread-unit-norms-10-12-15g": { uk: "norma-kho-10-12-15-h", es: "normas-up-10-12-15-g" },
    "normas-up-10-12-15-g": { uk: "norma-kho-10-12-15-h", en: "bread-unit-norms-10-12-15g" }
  };
  function urlForLang(lang) {
    var path = window.location.pathname.replace(/index\.html$/, "").replace(/\/+$/, "");
    var segs = path.split("/").filter(Boolean);
    var rest = (segs[0] === "en" || segs[0] === "es") ? segs.slice(1) : segs;
    if (rest.length && PRODUCT_SECTIONS[rest[0]] && PRODUCT_SECTIONS[rest[0]][lang]) {
      rest = [PRODUCT_SECTIONS[rest[0]][lang]].concat(rest.slice(1));
    }
    var foodId = document.body && document.body.getAttribute("data-food-id");
    if (foodId && rest.length > 1 && PRODUCT_SLUGS[foodId] && PRODUCT_SLUGS[foodId][lang]) {
      rest[1] = PRODUCT_SLUGS[foodId][lang];
    }
    if (rest.length && SEO_SLUGS[rest[0]] && SEO_SLUGS[rest[0]][lang]) {
      rest = [SEO_SLUGS[rest[0]][lang]].concat(rest.slice(1));
    }
    var out = (lang === DEFAULT_LANG ? [] : [lang]).concat(rest).join("/");
    return "/" + (out ? out + "/" : "");
  }
  function setLang(lang) {
    if (LANGS.indexOf(lang) === -1 || lang === state.lang) return;
    window.location.href = urlForLang(lang) + window.location.hash;
  }

  /* ---------------- theme ---------------- */
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme);
    var b = $("#theme-toggle");
    if (b) b.setAttribute("aria-pressed", state.theme === "dark" ? "true" : "false");
  }
  function setTheme(theme) {
    state.theme = theme === "dark" ? "dark" : "light";
    store("buc-theme", state.theme);
    applyTheme();
  }

  /* ---------------- searchable food combobox (v2.0) ---------------- */
  var comboboxOpen = false;
  var comboboxActiveIdx = -1;

  function openCombobox() {
    var box = $("#food-listbox");
    var input = $("#calc-food-input");
    if (!box || !input) return;
    comboboxOpen = true;
    comboboxActiveIdx = -1;
    input.setAttribute("aria-expanded", "true");
    renderComboboxOptions(input.value);
    box.hidden = false;
  }

  function closeCombobox() {
    if (!comboboxOpen) return false;
    var box = $("#food-listbox");
    var input = $("#calc-food-input");
    comboboxOpen = false;
    comboboxActiveIdx = -1;
    if (box) box.hidden = true;
    if (input) input.setAttribute("aria-expanded", "false");
    return true;
  }

  function highlightComboboxOption(nextIdx) {
    var box = $("#food-listbox");
    if (!box) return;
    var opts = $all("[data-pick-food]", box);
    if (!opts.length) { comboboxActiveIdx = -1; return; }
    comboboxActiveIdx = ((nextIdx % opts.length) + opts.length) % opts.length;
    opts.forEach(function (btn, idx) {
      btn.classList.toggle("is-active-opt", idx === comboboxActiveIdx);
    });
    if (opts[comboboxActiveIdx] && opts[comboboxActiveIdx].scrollIntoView) {
      opts[comboboxActiveIdx].scrollIntoView({ block: "nearest" });
    }
  }

  function renderFoodOption(f, selectedId) {
    var sel = f.id === selectedId ? " is-selected" : "";
    var itemBtn =
      '<button type="button" class="combobox__item' + sel + '" role="option" aria-selected="' + (f.id === selectedId ? "true" : "false") + '" data-pick-food="' + esc(f.id) + '">' +
        '<span class="combobox__item-name">' + esc(foodName(f)) + "</span>" +
        '<span class="combobox__item-meta">' +
          "<span>" + esc(num1(f.carbs)) + " " + esc(t("calc.unit.g")) + "</span>" +
          giBadgeHtml(f.gi) +
        "</span>" +
      "</button>";

    if (f.custom) {
      return (
        '<div class="combobox__item-row">' +
          itemBtn +
          '<button type="button" class="combobox__edit" data-edit-custom="' + esc(f.id) + '" aria-label="' + esc(t("calc.food.editCustomAria")) + '">&#9998;</button>' +
        "</div>"
      );
    }
    return itemBtn;
  }

  function renderComboboxOptions(rawQuery) {
    var box = $("#food-listbox");
    if (!box) return;
    var selectedId = ($("#calc-food-id") || {}).value;
    var selectedFood = getFood(selectedId);
    var q = (rawQuery || "").trim().toLowerCase();
    if (selectedFood && q === foodName(selectedFood).toLowerCase()) q = "";

    var html = "";
    var shown = {};

    function renderGroup(title, items) {
      var filtered = items.filter(function (f) { return f && !shown[f.id]; });
      if (!filtered.length) return;
      html += '<div class="combobox__group">' + esc(title) + "</div>";
      filtered.forEach(function (f) {
        shown[f.id] = true;
        html += renderFoodOption(f, selectedId);
      });
    }

    if (!q) {
      var favs = state.favorites.map(getFood).filter(Boolean);
      var recs = state.recent.map(getFood).filter(Boolean);
      renderGroup(t("calc.food.favorites"), favs.slice(0, 6));
      renderGroup(t("calc.food.recent"), recs.slice(0, 5));
      if (state.customFoods.length) renderGroup(t("calc.food.custom"), state.customFoods);
      var sortedAll = catalogFoods().slice().sort(function (a, b) {
        return foodName(a).localeCompare(foodName(b), state.lang);
      });
      renderGroup(t("calc.food.all"), sortedAll);
    } else {
      var matches = allFoods()
        .filter(function (f) { return matchesQuery(f, q); })
        .sort(function (a, b) {
          var an = foodName(a).toLowerCase();
          var bn = foodName(b).toLowerCase();
          var aStarts = an.indexOf(q) === 0 ? 0 : 1;
          var bStarts = bn.indexOf(q) === 0 ? 0 : 1;
          if (aStarts !== bStarts) return aStarts - bStarts;
          return an.localeCompare(bn, state.lang);
        });
      if (!matches.length) {
        html = '<div class="combobox__empty">' + esc(t("calc.food.empty")) + "</div>";
      } else {
        matches.slice(0, 50).forEach(function (f) {
          html += renderFoodOption(f, selectedId);
        });
      }
    }

    box.innerHTML = html;
  }

  function selectFood(id, autoFillWeight) {
    var f = getFood(id);
    var idEl = $("#calc-food-id");
    var inputEl = $("#calc-food-input");
    var clearBtn = $("#calc-food-clear");
    if (!f) {
      if (idEl) idEl.value = "";
      if (inputEl) inputEl.value = "";
      if (clearBtn) clearBtn.hidden = true;
      updateCalcFavBtn();
      renderPortionChips(null);
      updateCalculation(false);
      return;
    }

    if (idEl) idEl.value = f.id;
    if (inputEl) inputEl.value = foodName(f);
    if (clearBtn) clearBtn.hidden = false;

    var wEl = $("#calc-weight");
    var piece = calcPiece(f);
    if (wEl && (autoFillWeight || !num(wEl.value))) {
      wEl.value = piece || (f.liquid ? 200 : 100);
    }

    addRecent(f.id);
    updateCalcFavBtn();
    renderPortionChips(f);
    closeCombobox();
    showError("");
    updateCalculation(true);
  }

  function updateCalcFavBtn() {
    var btn = $("#calc-fav-btn");
    if (!btn) return;
    var id = ($("#calc-food-id") || {}).value;
    if (!id || state.mode !== "food") {
      btn.hidden = true;
      return;
    }
    var fav = isFavorite(id);
    btn.hidden = false;
    btn.classList.toggle("is-fav", fav);
    btn.setAttribute("aria-pressed", fav ? "true" : "false");
    btn.setAttribute("aria-label", t(fav ? "calc.fav.remove" : "calc.fav.add"));
  }

  /* ---------------- quick portion chips (v2.0) ---------------- */
  function renderPortionChips(food) {
    var wrap = $("#portion-chips");
    var unitEl = $("#calc-weight-unit");
    if (!wrap) return;
    var isLiq = !!(food && food.liquid);
    var u = isLiq ? t("calc.unit.ml") : t("calc.unit.g");
    if (unitEl) unitEl.textContent = food ? u : t("calc.weight.suffix");

    var chips = [];
    var piece = calcPiece(food);
    if (food && piece) {
      chips.push({ w: piece, label: t("calc.piece", { w: piece, u: u }), piece: true });
    }
    var presets = isLiq ? [100, 200, 250, 330] : [50, 100, 150, 200];
    presets.forEach(function (w) {
      if (!food || piece !== w) chips.push({ w: w, label: w + " " + u, piece: false });
    });

    wrap.innerHTML = chips.map(function (c) {
      return '<button type="button" class="portion-chip' + (c.piece ? " portion-chip--piece" : "") + '" data-set-weight="' + c.w + '">' + esc(c.label) + "</button>";
    }).join("");
  }

  /* ---------------- calculation (v2.0 live) ---------------- */
  function computeCarbs(carbsPer100, weight) {
    return (carbsPer100 / 100) * weight;
  }

  var animId = null;
  function animateResult(target) {
    var el = $("#calc-result-value");
    if (!el) return;
    if (animId) { cancelAnimationFrame(animId); animId = null; }
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = fmt(target);
      return;
    }
    var start = performance.now();
    var parsed = parseFloat(String(el.textContent).replace(",", "."));
    var from = isFinite(parsed) ? parsed : 0;
    var dur = 260;
    function step(now) {
      var p = Math.min(1, (now - start) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = p < 1 ? fmt(from + (target - from) * e) : fmt(target);
      if (p < 1) animId = requestAnimationFrame(step);
      else animId = null;
    }
    animId = requestAnimationFrame(step);
  }

  function showError(msg) {
    var box = $("#calc-error");
    if (!box) return;
    box.textContent = msg || "";
    box.hidden = !msg;
  }

  function currentInputs() {
    var weight = num(($("#calc-weight") || {}).value);
    var food = state.mode === "food" ? getFood(($("#calc-food-id") || {}).value) : null;
    var carbs = state.mode === "food" ? (food ? food.carbs : NaN) : num(($("#calc-carbs") || {}).value);
    return { food: food, carbs: carbs, weight: weight };
  }

  function inputsValid(v) {
    return !isNaN(v.carbs) && v.carbs > 0 && v.carbs <= 100 && !isNaN(v.weight) && v.weight > 0;
  }

  function clearResultUI() {
    if (animId) { cancelAnimationFrame(animId); animId = null; }
    var card = $("#calc-result");
    if (card) { card.classList.add("is-empty"); card.classList.remove("is-active", "pop"); }
    var val = $("#calc-result-value"); if (val) val.textContent = fmt(0);
    var carbsEl = $("#calc-result-carbs"); if (carbsEl) carbsEl.hidden = true;
    var badgesEl = $("#calc-badges"); if (badgesEl) badgesEl.hidden = true;
    var fEl = $("#calc-formula"); if (fEl) fEl.hidden = true;
    var capEl = $("#calc-caption"); if (capEl) capEl.hidden = false;
    var addBtn = $("#calc-add-meal"); if (addBtn) addBtn.disabled = true;
    state.lastCalcBU = 0;
    if (state.calcView === "calculator") syncInsulinPen(penReadyForAnim);
  }

  function updateCalculation(animate) {
    var card = $("#calc-result");
    if (!card) return;
    var v = currentInputs();
    if (!inputsValid(v)) {
      clearResultUI();
      return;
    }
    showError("");

    var totalCarbs = computeCarbs(v.carbs, v.weight);
    var bu = totalCarbs / state.norm;
    if (!isFinite(bu)) { clearResultUI(); return; }

    card.classList.remove("is-empty");
    card.classList.add("is-active");
    if (animate) {
      card.classList.add("pop");
      setTimeout(function () { card.classList.remove("pop"); }, 260);
      animateResult(bu);
    } else {
      if (animId) { cancelAnimationFrame(animId); animId = null; }
      var valEl = $("#calc-result-value");
      if (valEl) valEl.textContent = fmt(bu);
    }

    var carbsEl = $("#calc-result-carbs");
    if (carbsEl) {
      carbsEl.textContent = t("calc.result.carbs", { carbs: num1(totalCarbs) });
      carbsEl.hidden = false;
    }

    var badgesEl = $("#calc-badges");
    var giEl = $("#calc-gi");
    var glEl = $("#calc-gl");
    var gi = v.food && v.food.gi != null ? v.food.gi : null;
    var gBand = giBand(gi);
    if (gBand && badgesEl && giEl && glEl) {
      var gl = (gi * totalCarbs) / 100;
      var lBand = glBand(gl);
      giEl.className = "calc-badge calc-badge--" + gBand;
      giEl.textContent = t("calc.gi.short", { gi: gi }) + " · " + t("gi." + gBand);
      glEl.className = "calc-badge calc-badge--" + lBand;
      glEl.textContent = t("calc.gl.short", { gl: num1(gl) }) + " · " + t("gl." + lBand);
      badgesEl.hidden = false;
    } else if (badgesEl) {
      badgesEl.hidden = true;
    }

    var fEl = $("#calc-formula");
    if (fEl) {
      fEl.textContent = t("calc.formula", {
        carbs: num1(v.carbs),
        weight: num1(v.weight),
        norm: state.norm,
        result: fmt(bu)
      });
      fEl.hidden = false;
    }

    var capEl = $("#calc-caption");
    if (capEl) capEl.hidden = true;

    var addBtn = $("#calc-add-meal");
    if (addBtn) addBtn.disabled = false;
    state.lastCalcBU = bu;
    if (state.calcView === "calculator") syncInsulinPen(penReadyForAnim);
  }

  function setMode(mode, focus) {
    state.mode = mode === "manual" ? "manual" : "food";
    store("buc-mode", state.mode);
    var card = $("#calculator");
    if (card) card.setAttribute("data-mode", state.mode);

    $all("[data-calc-tab]").forEach(function (b) {
      var active = b.getAttribute("data-calc-tab") === state.mode;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
      b.tabIndex = active ? 0 : -1;
      if (active && focus) b.focus();
    });

    if (state.mode === "manual") {
      var f = getFood(($("#calc-food-id") || {}).value);
      var c = $("#calc-carbs");
      if (f && c && !num(c.value)) c.value = f.carbs;
      renderPortionChips(null);
    } else {
      renderPortionChips(getFood(($("#calc-food-id") || {}).value));
    }

    closeCombobox();
    updateCalcFavBtn();
    showError("");
    updateCalculation(false);
  }

  function setCalcView(view, focus) {
    state.calcView = view === "meal" ? "meal" : "calculator";
    var card = $("#calculator");
    if (card) card.setAttribute("data-calc-view", state.calcView);

    $all("[data-calc-panel]").forEach(function (el) {
      el.hidden = el.getAttribute("data-calc-panel") !== state.calcView;
    });
    $all("[data-calc-view-tab]").forEach(function (b) {
      var active = b.getAttribute("data-calc-view-tab") === state.calcView;
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-selected", active ? "true" : "false");
      b.tabIndex = active ? 0 : -1;
      if (active && focus) b.focus();
    });
    closeCombobox();
    syncInsulinPen(penReadyForAnim);
  }

  function resetCalc() {
    ["#calc-food-id", "#calc-food-input", "#calc-carbs", "#calc-weight"].forEach(function (s) {
      var el = $(s); if (el) el.value = "";
    });
    var clearBtn = $("#calc-food-clear"); if (clearBtn) clearBtn.hidden = true;
    showError("");
    updateCalcFavBtn();
    renderPortionChips(null);
    clearResultUI();
    resetPenSession();
    var focusEl = state.mode === "manual" ? $("#calc-carbs") : $("#calc-food-input");
    if (focusEl) focusEl.focus();
  }

  /* ---------------- MEAL PLATE (v2.1) ---------------- */
  var pendingManualItem = null;

  function normalizeName(str) {
    return String(str == null ? "" : str).trim().replace(/\s+/g, " ").toLowerCase();
  }

  function mealItemTitle(item) {
    if (!item) return "";
    if (item.name && String(item.name).trim()) return String(item.name).trim();
    var f = item.foodId ? getFood(item.foodId) : null;
    if (f) return foodName(f);
    return t("meal.manualItem", { carbs: num1(item.carbsPer100) });
  }

  function findMealDuplicate(candidate, excludeUid) {
    var candName = normalizeName(candidate.name);
    var candFood = candidate.foodId ? getFood(candidate.foodId) : null;
    var candFoodName = candFood ? normalizeName(foodName(candFood)) : "";

    for (var i = 0; i < state.meal.length; i++) {
      var item = state.meal[i];
      if (excludeUid && item.uid === excludeUid) continue;
      var itemTitleNorm = normalizeName(mealItemTitle(item));

      if (candidate.foodId && item.foodId && item.foodId === candidate.foodId) {
        return item;
      }
      if (candName && itemTitleNorm === candName) {
        return item;
      }
      if (!candName && candFoodName && itemTitleNorm === candFoodName) {
        return item;
      }
      if (!candidate.foodId && !candName && !item.foodId && !normalizeName(item.name) && item.carbsPer100 === candidate.carbsPer100) {
        return item;
      }
    }
    return null;
  }

  function pushMealItem(item) {
    state.meal.push(item);
    storeJSON("buc-meal", state.meal);
    renderMeal();
    showToast(t("calc.added"));
  }

  function addCurrentToMeal() {
    var v = currentInputs();
    if (!inputsValid(v)) {
      if (state.mode === "food" && !v.food) showError(t("calc.error.food"));
      else if (isNaN(v.carbs) || v.carbs <= 0 || v.carbs > 100) showError(t("calc.error.carbs"));
      else showError(t("calc.error.weight"));
      return;
    }

    if (state.mode === "manual") {
      openManualNameModal({
        carbsPer100: round1(v.carbs),
        weight: Math.round(v.weight)
      });
      return;
    }

    var candidate = {
      foodId: v.food ? v.food.id : null,
      name: null,
      carbsPer100: round1(v.carbs)
    };
    if (findMealDuplicate(candidate, null)) {
      showToast(t("calc.duplicate"), true);
      return;
    }

    pushMealItem({
      uid: "m-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      foodId: v.food ? v.food.id : null,
      name: null,
      carbsPer100: round1(v.carbs),
      weight: Math.round(v.weight),
      gi: v.food && v.food.gi != null ? v.food.gi : null,
      liquid: !!(v.food && v.food.liquid)
    });
  }

  /* ---------------- MANUAL ITEM NAME MODAL (v2.1) ---------------- */
  function openManualNameModal(pending) {
    var modal = $("#manual-name-modal");
    if (!modal || !pending) return;
    pendingManualItem = pending;

    var sumEl = $("#manual-name-summary");
    if (sumEl) {
      var u = t("calc.unit.g");
      var bu = computeCarbs(pending.carbsPer100, pending.weight) / state.norm;
      sumEl.textContent =
        num1(pending.carbsPer100) + " " + u + "/100 " + u + " · " +
        pending.weight + " " + u + " · " +
        fmt(bu) + " " + t("calc.result.unit");
    }

    var input = $("#manual-name-input");
    var clearBtn = $("#manual-name-clear");
    var errEl = $("#manual-name-error");
    if (input) input.value = "";
    if (clearBtn) clearBtn.hidden = true;
    if (errEl) { errEl.textContent = ""; errEl.hidden = true; }

    modal.hidden = false;
    setTimeout(function () { if (input) input.focus(); }, 30);
  }

  function closeManualNameModal() {
    var modal = $("#manual-name-modal");
    pendingManualItem = null;
    if (!modal || modal.hidden) return false;
    modal.hidden = true;
    return true;
  }

  function commitManualItem(rawName) {
    if (!pendingManualItem) return;
    var cleanName = (rawName || "").trim();
    var errEl = $("#manual-name-error");
    var candidate = {
      foodId: null,
      name: cleanName || null,
      carbsPer100: pendingManualItem.carbsPer100
    };

    if (findMealDuplicate(candidate, null)) {
      if (errEl) {
        errEl.textContent = t("calc.duplicate");
        errEl.hidden = false;
      }
      var input = $("#manual-name-input");
      if (input) input.focus();
      return;
    }

    var item = {
      uid: "m-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      foodId: null,
      name: cleanName || null,
      carbsPer100: pendingManualItem.carbsPer100,
      weight: pendingManualItem.weight,
      gi: null,
      liquid: false
    };
    closeManualNameModal();
    pushMealItem(item);
  }

  /* ---------------- MEAL ITEM EDIT MODAL (v2.1) ---------------- */
  function getMealItem(uid) {
    if (!uid) return null;
    for (var i = 0; i < state.meal.length; i++) {
      if (state.meal[i].uid === uid) return state.meal[i];
    }
    return null;
  }

  function renderMealEditChips(item) {
    var wrap = $("#meal-edit-chips");
    if (!wrap || !item) return;
    var f = item.foodId ? getFood(item.foodId) : null;
    var isLiq = !!item.liquid;
    var u = isLiq ? t("calc.unit.ml") : t("calc.unit.g");
    var chips = [];
    var piece = calcPiece(f);
    if (f && piece) {
      chips.push({ w: piece, label: t("calc.piece", { w: piece, u: u }), piece: true });
    }
    var presets = isLiq ? [100, 200, 250, 330] : [50, 100, 150, 200];
    presets.forEach(function (w) {
      if (!f || piece !== w) chips.push({ w: w, label: w + " " + u, piece: false });
    });
    wrap.innerHTML = chips.map(function (c) {
      return '<button type="button" class="portion-chip' + (c.piece ? " portion-chip--piece" : "") + '" data-edit-weight="' + c.w + '">' + esc(c.label) + "</button>";
    }).join("");
  }

  function updateMealEditPreview() {
    var prev = $("#meal-edit-preview");
    if (!prev) return;
    var item = getMealItem(($("#meal-edit-uid") || {}).value);
    var w = num(($("#meal-edit-weight") || {}).value);
    if (!item || isNaN(w) || w <= 0) {
      prev.hidden = true;
      return;
    }
    var c = computeCarbs(item.carbsPer100, w);
    var bu = c / state.norm;
    prev.textContent = fmt(bu) + " " + t("calc.result.unit") + " · " + t("calc.result.carbs", { carbs: num1(c) });
    prev.hidden = false;
  }

  function openMealEditModal(uid, focusField) {
    var modal = $("#meal-edit-modal");
    var item = getMealItem(uid);
    if (!modal || !item) return;

    var f = item.foodId ? getFood(item.foodId) : null;
    var nameInput = $("#meal-edit-name");
    var nameClear = $("#meal-edit-name-clear");
    var weightInput = $("#meal-edit-weight");
    var unitEl = $("#meal-edit-unit");
    var errEl = $("#meal-edit-error");

    $("#meal-edit-uid").value = item.uid;
    if (nameInput) {
      var initialName = item.name ? String(item.name).trim() : (f ? foodName(f) : "");
      nameInput.value = initialName;
      nameInput.setAttribute("placeholder", f ? foodName(f) : t("mealEdit.name.ph"));
      if (nameClear) nameClear.hidden = !initialName;
    }
    if (weightInput) weightInput.value = String(item.weight);
    if (unitEl) unitEl.textContent = item.liquid ? t("calc.unit.ml") : t("calc.unit.g");
    if (errEl) { errEl.textContent = ""; errEl.hidden = true; }

    renderMealEditChips(item);
    updateMealEditPreview();
    modal.hidden = false;

    setTimeout(function () {
      if (focusField === "weight" && weightInput) {
        weightInput.focus();
        if (typeof weightInput.select === "function") weightInput.select();
      } else if (nameInput) {
        nameInput.focus();
        if (typeof nameInput.select === "function") nameInput.select();
      }
    }, 30);
  }

  function closeMealEditModal() {
    var modal = $("#meal-edit-modal");
    if (!modal || modal.hidden) return false;
    modal.hidden = true;
    return true;
  }

  function saveMealEdit(e) {
    e.preventDefault();
    var uid = ($("#meal-edit-uid") || {}).value;
    var item = getMealItem(uid);
    if (!item) { closeMealEditModal(); return; }

    var errEl = $("#meal-edit-error");
    var weightInput = $("#meal-edit-weight");
    var nameInput = $("#meal-edit-name");
    var w = num(weightInput ? weightInput.value : "");
    if (isNaN(w) || w <= 0) {
      if (errEl) { errEl.textContent = t("mealEdit.error.weight"); errEl.hidden = false; }
      if (weightInput) weightInput.focus();
      return;
    }

    var cleanName = (nameInput ? nameInput.value : "").trim();
    var baseFood = item.foodId ? getFood(item.foodId) : null;
    var newName = null;
    if (item.foodId) {
      if (cleanName && (!baseFood || normalizeName(cleanName) !== normalizeName(foodName(baseFood)))) {
        newName = cleanName;
      }
    } else {
      newName = cleanName || null;
    }

    var candidate = {
      foodId: item.foodId,
      name: newName,
      carbsPer100: item.carbsPer100
    };
    if (findMealDuplicate(candidate, item.uid)) {
      if (errEl) { errEl.textContent = t("calc.duplicate"); errEl.hidden = false; }
      if (nameInput) nameInput.focus();
      return;
    }

    item.name = newName;
    item.weight = Math.max(1, Math.min(9999, Math.round(w)));
    storeJSON("buc-meal", state.meal);
    closeMealEditModal();
    renderMeal();
    showToast(t("meal.updated"));
  }

  function updateMealBadge() {
    var badge = $("#meal-badge");
    if (!badge) return;
    var n = state.meal.length;
    badge.textContent = String(n);
    badge.hidden = n === 0;
  }

  function renderMeal() {
    updateMealBadge();
    var listEl = $("#meal-list");
    var summaryEl = $("#meal-summary");
    var emptyEl = $("#meal-empty");
    var actionsEl = $("#meal-actions");
    var toolsEl = $("#meal-tools");
    var hintEl = $("#meal-hint");
    if (!listEl) return;

    renderSavedPlates();

    if (!state.meal.length) {
      listEl.innerHTML = "";
      if (summaryEl) summaryEl.hidden = true;
      if (emptyEl) emptyEl.hidden = false;
      if (actionsEl) actionsEl.hidden = true;
      if (toolsEl) toolsEl.hidden = true;
      if (hintEl) hintEl.hidden = true;
      state.lastMealBU = 0;
      if (state.calcView === "meal") syncInsulinPen(penReadyForAnim);
      return;
    }

    if (summaryEl) summaryEl.hidden = false;
    if (emptyEl) emptyEl.hidden = true;
    if (actionsEl) actionsEl.hidden = false;
    if (toolsEl) toolsEl.hidden = false;
    if (hintEl) hintEl.hidden = false;

    var totalCarbs = 0;
    var totalWeight = 0;
    var totalGL = 0;
    var hasGL = false;
    var unitBU = t("calc.result.unit");

    listEl.innerHTML = state.meal.map(function (item) {
      var title = mealItemTitle(item);
      var c = computeCarbs(item.carbsPer100, item.weight);
      var bu = c / state.norm;
      var u = item.liquid ? t("calc.unit.ml") : t("calc.unit.g");
      totalCarbs += c;
      totalWeight += item.weight;
      if (item.gi != null) {
        totalGL += (item.gi * c) / 100;
        hasGL = true;
      }

      return (
        '<div class="meal-item" data-meal-uid="' + esc(item.uid) + '">' +
          '<div class="meal-item__top">' +
            '<div class="meal-item__name" data-meal-name="' + esc(item.uid) + '" title="' + esc(title) + '">' + esc(title) + "</div>" +
            '<div class="meal-item__top-actions">' +
              '<button type="button" class="meal-item__edit" data-meal-edit="' + esc(item.uid) + '" aria-label="' + esc(t("meal.edit")) + '">&#9998;</button>' +
              '<button type="button" class="meal-item__del" data-meal-del="' + esc(item.uid) + '" aria-label="' + esc(t("meal.remove")) + '">&times;</button>' +
            "</div>" +
          "</div>" +
          '<div class="meal-item__bottom">' +
            '<div class="meal-item__meta">' + esc(num1(c)) + " " + esc(t("calc.unit.g")) + " · " + esc(num1(item.carbsPer100)) + "%</div>" +
            '<div class="meal-item__controls">' +
              '<div class="meal-item__stepper">' +
                '<button type="button" class="meal-item__step" data-meal-step="-10" aria-label="-10">&minus;</button>' +
                '<button type="button" class="meal-item__w" data-meal-edit-weight="' + esc(item.uid) + '" aria-label="' + esc(t("meal.editWeight")) + '">' + item.weight + " " + esc(u) + "</button>" +
                '<button type="button" class="meal-item__step" data-meal-step="10" aria-label="+10">+</button>' +
              "</div>" +
              '<div class="meal-item__bu">' + esc(fmt(bu)) + "</div>" +
            "</div>" +
          "</div>" +
        "</div>"
      );
    }).join("");

    var totalBU = totalCarbs / state.norm;
    var buEl = $("#meal-total-bu"); if (buEl) buEl.textContent = fmt(totalBU);
    var cEl = $("#meal-total-carbs"); if (cEl) cEl.textContent = num1(totalCarbs) + " " + t("calc.unit.g");
    var wEl = $("#meal-total-weight"); if (wEl) wEl.textContent = Math.round(totalWeight) + " " + t("calc.unit.g");

    var glWrap = $("#meal-gl-wrap");
    var glEl = $("#meal-total-gl");
    var glTip = $("#meal-gl-tip");
    if (glWrap && glEl) {
      if (hasGL) {
        var b = glBand(totalGL);
        glEl.textContent = num1(totalGL) + " (" + t("gl." + b) + ")";
        glWrap.hidden = false;
        if (glTip && b) {
          glTip.textContent = t("meal.glTip." + b);
          glTip.setAttribute("data-band", b);
          glTip.hidden = false;
        }
      } else {
        glWrap.hidden = true;
        if (glTip) glTip.hidden = true;
      }
    }
    $all("#meal-summary small").forEach(function (s) { s.textContent = unitBU; });
    state.lastMealBU = totalBU;
    if (state.calcView === "meal") syncInsulinPen(penReadyForAnim);
  }

  /* ---------------- INSULIN PEN VISUALIZER (Apidra SoloStar-inspired) ---------------- */
  var PEN_MAX_UNITS = 80;
  var PEN_K1_OPTIONS = [0.5, 1, 1.5, 2];
  var penReadyForAnim = false;
  var penDisplayed = 0;
  var penTarget = 0;
  var penSpinPx = 0;
  var penPlungerPct = 14;
  var penTimer = null;
  var penKnobPulseTimer = null;
  var penMode = "idle"; // "idle" | "ready" | "dialing" | "injecting" | "injected"
  var penLastInjected = 0;
  var penSessionInjects = 0;
  var penSessionUnits = 0;
  var penPendingRedial = false;
  var penSoundEnabled = true;
  var penAudioEl = null;

  function resetPenSession() {
    penSessionInjects = 0;
    penSessionUnits = 0;
    penPendingRedial = false;
  }

  function openPenHypoModal(fromRedial) {
    var modal = $("#pen-hypo-modal");
    if (!modal) return;
    var toast = $("#app-toast");
    if (toast) toast.hidden = true;
    penPendingRedial = !!fromRedial;
    var statsEl = $("#pen-hypo-stats");
    if (statsEl) {
      statsEl.textContent = t("pen.hypo.stats", {
        count: penSessionInjects,
        total: penSessionUnits,
        penUnit: t("pen.unit")
      });
    }
    modal.hidden = false;
    var resetBtn = $("#pen-hypo-reset");
    if (resetBtn) resetBtn.focus();
  }

  function closePenHypoModal() {
    var modal = $("#pen-hypo-modal");
    if (!modal || modal.hidden) return false;
    modal.hidden = true;
    penPendingRedial = false;
    return true;
  }

  function ensurePenAudio() {
    if (!penAudioEl && typeof Audio !== "undefined") {
      try {
        penAudioEl = new Audio("/audio/pen-inject.mp3");
        penAudioEl.preload = "auto";
        penAudioEl.volume = 0.85;
      } catch (e) {
        penAudioEl = null;
      }
    }
    return penAudioEl;
  }

  function playPenInjectSound() {
    if (!penSoundEnabled) return;
    var audio = ensurePenAudio();
    if (!audio) return;
    try {
      audio.currentTime = 0;
      var p = audio.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  function updatePenSoundUI() {
    var soundBtn = $("#pen-sound-btn");
    if (!soundBtn) return;
    soundBtn.setAttribute("aria-pressed", penSoundEnabled ? "true" : "false");
    var label = t(penSoundEnabled ? "pen.sound.mute" : "pen.sound.unmute");
    soundBtn.setAttribute("aria-label", label);
    soundBtn.setAttribute("title", label);
  }

  function prefersReducedMotion() {
    return !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }

  function penExtendPx(u) {
    if (u <= 0) return 0;
    return Math.min(36, Math.round((Math.min(u, 16) * 1.7 + Math.max(0, u - 16) * 0.14) * 10) / 10);
  }

  function renderPenHardware(units, dir) {
    var penEl = $("#insulin-pen");
    if (!penEl) return;
    var currEl = $("#pen-num-curr");
    var prevEl = $("#pen-num-prev");
    var nextEl = $("#pen-num-next");
    var valEl = $("#pen-units-val");
    if (currEl) currEl.textContent = String(units);
    if (prevEl) prevEl.textContent = units > 0 ? String(units - 1) : "";
    if (nextEl) nextEl.textContent = units < PEN_MAX_UNITS ? String(units + 1) : "";
    if (valEl) valEl.textContent = String(units);

    penEl.style.setProperty("--pen-extend", penExtendPx(units) + "px");
    penEl.style.setProperty("--pen-spin", penSpinPx + "px");
    penEl.style.setProperty("--pen-plunger", penPlungerPct + "%");

    if (dir !== 0 && !prefersReducedMotion()) {
      var drum = $("#pen-drum");
      if (drum) {
        drum.classList.remove("is-tick-up", "is-tick-down");
        void drum.offsetWidth;
        drum.classList.add(dir > 0 ? "is-tick-up" : "is-tick-down");
      }
      var knob = $(".pen-knob", penEl);
      if (knob) {
        knob.classList.add("is-clicking");
        if (penKnobPulseTimer) clearTimeout(penKnobPulseTimer);
        penKnobPulseTimer = setTimeout(function () {
          knob.classList.remove("is-clicking");
        }, 70);
      }
    }
  }

  function currentPenContext() {
    var activeBU = state.calcView === "meal" ? state.lastMealBU : state.lastCalcBU;
    var raw = activeBU > 0 ? activeBU * state.penK1 : 0;
    var clamped = raw > 0 ? Math.min(PEN_MAX_UNITS, Math.round(raw)) : 0;
    return { activeBU: activeBU, raw: raw, clamped: clamped };
  }

  function updatePenLabels() {
    var dock = $("#insulin-pen-dock");
    if (!dock) return;
    var ctx = currentPenContext();
    var penUnit = t("pen.unit");
    var buUnit = t("calc.result.unit");

    dock.setAttribute("data-pen-state", penMode);

    var formulaEl = $("#pen-formula");
    if (formulaEl) {
      if (penMode === "injected" && penLastInjected > 0) {
        formulaEl.textContent = t("pen.injected", { units: penLastInjected, penUnit: penUnit });
      } else if (ctx.activeBU <= 0) {
        formulaEl.textContent = t(state.calcView === "meal" ? "pen.emptyMeal" : "pen.empty");
      } else if (ctx.raw > PEN_MAX_UNITS) {
        formulaEl.textContent = t("pen.maxCap", { max: PEN_MAX_UNITS, penUnit: penUnit });
      } else {
        var key = Math.abs(ctx.raw - ctx.clamped) < 0.05 ? "pen.formulaExact" : "pen.formula";
        formulaEl.textContent = t(key, {
          bu: fmt(ctx.activeBU),
          buUnit: buUnit,
          k1: num1(state.penK1),
          units: ctx.clamped,
          penUnit: penUnit
        });
      }
    }

    var btn = $("#pen-inject-btn");
    var btnLabel = $("#pen-inject-label");
    if (btn && btnLabel) {
      if (penMode === "injecting") {
        btn.disabled = true;
        btnLabel.textContent = t("pen.injecting");
      } else if (penMode === "injected" && ctx.clamped > 0) {
        btn.disabled = false;
        btnLabel.textContent = t("pen.redial");
      } else {
        btn.disabled = ctx.clamped <= 0;
        btnLabel.textContent = t("pen.inject");
      }
    }
    updatePenSoundUI();
  }

  function stepPenTo(target, opts) {
    if (penTimer) { clearTimeout(penTimer); penTimer = null; }
    var animate = !!(opts && opts.animate) && !prefersReducedMotion();
    var injecting = !!(opts && opts.injecting);
    var onDone = opts && opts.onDone;

    if (!animate || penDisplayed === target) {
      var diff = target - penDisplayed;
      penDisplayed = target;
      penSpinPx += diff * 11;
      if (injecting && diff < 0) {
        penPlungerPct = Math.min(72, Math.round((penPlungerPct + Math.abs(diff) * 0.6) * 10) / 10);
      }
      renderPenHardware(penDisplayed, 0);
      if (onDone) onDone();
      return;
    }

    var totalSteps = Math.abs(target - penDisplayed);
    var dir = target > penDisplayed ? 1 : -1;
    var stepMs;
    if (injecting) {
      stepMs = Math.max(18, Math.min(62, Math.round(680 / totalSteps)));
    } else if (totalSteps <= 5) {
      stepMs = 92;
    } else if (totalSteps <= 12) {
      stepMs = 58;
    } else if (totalSteps <= 25) {
      stepMs = 34;
    } else {
      stepMs = Math.max(16, Math.round(880 / totalSteps));
    }

    function tick() {
      penDisplayed += dir;
      penSpinPx += dir * 11;
      if (injecting) {
        penPlungerPct = Math.min(72, Math.round((penPlungerPct + 0.65) * 10) / 10);
      }
      renderPenHardware(penDisplayed, dir);
      if (penDisplayed !== target) {
        penTimer = setTimeout(tick, stepMs);
      } else {
        penTimer = null;
        if (onDone) onDone();
      }
    }

    penTimer = setTimeout(tick, Math.min(stepMs, 55));
  }

  function syncInsulinPen(animate) {
    if (!$("#insulin-pen-dock")) return;
    var ctx = currentPenContext();
    penTarget = ctx.clamped;

    if (penPlungerPct >= 66 && penTarget > 0) {
      penPlungerPct = 14;
    }

    if (penTarget <= 0) {
      penMode = "idle";
      updatePenLabels();
      stepPenTo(0, { animate: !!animate, injecting: false });
      return;
    }

    penMode = (animate && penDisplayed !== penTarget) ? "dialing" : "ready";
    updatePenLabels();
    stepPenTo(penTarget, {
      animate: !!animate,
      injecting: false,
      onDone: function () {
        penMode = penTarget > 0 ? "ready" : "idle";
        updatePenLabels();
      }
    });
  }

  function handlePenInjectClick() {
    if (!$("#insulin-pen-dock")) return;
    if (penMode === "injecting") return;
    var ctx = currentPenContext();
    if (ctx.clamped <= 0) return;

    if (penMode === "injected") {
      if (penSessionInjects >= 2) {
        openPenHypoModal(true);
        return;
      }
      syncInsulinPen(true);
      return;
    }

    if (penTimer) { clearTimeout(penTimer); penTimer = null; }
    if (penDisplayed !== ctx.clamped) {
      penDisplayed = ctx.clamped;
      renderPenHardware(penDisplayed, 0);
    }

    penLastInjected = ctx.clamped;
    penMode = "injecting";
    updatePenLabels();
    playPenInjectSound();

    stepPenTo(0, {
      animate: true,
      injecting: true,
      onDone: function () {
        var drop = $("#pen-drop");
        if (drop && !prefersReducedMotion()) {
          drop.classList.remove("is-falling");
          void drop.offsetWidth;
          drop.classList.add("is-falling");
        }
        penSessionInjects += 1;
        penSessionUnits += penLastInjected;
        penMode = "injected";
        updatePenLabels();
        if (penSessionInjects === 2) {
          showToast(t("pen.warn.toast", {
            count: penSessionInjects,
            total: penSessionUnits,
            penUnit: t("pen.unit")
          }), true);
        } else if (penSessionInjects >= 3) {
          openPenHypoModal(false);
        }
      }
    });
  }

  function updatePenK1UI() {
    $all("[data-pen-k1]").forEach(function (btn) {
      var val = parseFloat(btn.getAttribute("data-pen-k1"));
      var active = Math.abs(val - state.penK1) < 0.001;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
      btn.textContent = num1(val);
    });
  }

  function initInsulinPen() {
    var dock = $("#insulin-pen-dock");
    if (!dock) return;

    var savedK1 = parseFloat(read("buc-pen-k1"));
    if (PEN_K1_OPTIONS.indexOf(savedK1) > -1) state.penK1 = savedK1;
    var savedSound = read("buc-pen-sound");
    if (savedSound === "0") penSoundEnabled = false;
    updatePenK1UI();
    updatePenSoundUI();

    var soundBtn = $("#pen-sound-btn");
    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        penSoundEnabled = !penSoundEnabled;
        store("buc-pen-sound", penSoundEnabled ? "1" : "0");
        updatePenSoundUI();
      });
    }

    $all("[data-pen-k1]", dock).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = parseFloat(btn.getAttribute("data-pen-k1"));
        if (PEN_K1_OPTIONS.indexOf(val) === -1) return;
        state.penK1 = val;
        store("buc-pen-k1", String(val));
        updatePenK1UI();
        syncInsulinPen(true);
      });
    });

    var injectBtn = $("#pen-inject-btn");
    if (injectBtn) {
      injectBtn.addEventListener("pointerenter", function () {
        if (penSoundEnabled) ensurePenAudio();
      }, { once: true });
      injectBtn.addEventListener("focus", function () {
        if (penSoundEnabled) ensurePenAudio();
      }, { once: true });
      injectBtn.addEventListener("click", handlePenInjectClick);
    }

    var hypoModal = $("#pen-hypo-modal");
    var hypoClose = $("#pen-hypo-close");
    var hypoReset = $("#pen-hypo-reset");
    var hypoContinue = $("#pen-hypo-continue");
    if (hypoClose) hypoClose.addEventListener("click", closePenHypoModal);
    if (hypoReset) {
      hypoReset.addEventListener("click", function () {
        resetPenSession();
        closePenHypoModal();
      });
    }
    if (hypoContinue) {
      hypoContinue.addEventListener("click", function () {
        var shouldRedial = penPendingRedial;
        closePenHypoModal();
        if (shouldRedial) syncInsulinPen(true);
      });
    }
    if (hypoModal) {
      hypoModal.addEventListener("click", function (e) {
        if (e.target === hypoModal) closePenHypoModal();
      });
    }
  }

  /* ---------------- SAVED & SHAREABLE MEAL PLATES (v2.2) ---------------- */
  function toBase64Url(str) {
    try {
      var bytes = encodeURIComponent(str).replace(/%([0-9A-F]{2})/g, function (_, p1) {
        return String.fromCharCode(parseInt(p1, 16));
      });
      return btoa(bytes).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
    } catch (e) { return ""; }
  }

  function fromBase64Url(b64) {
    try {
      var pad = b64.replace(/-/g, "+").replace(/_/g, "/");
      while (pad.length % 4) pad += "=";
      var bin = atob(pad);
      var hex = "";
      for (var i = 0; i < bin.length; i++) {
        hex += "%" + ("00" + bin.charCodeAt(i).toString(16)).slice(-2);
      }
      return decodeURIComponent(hex);
    } catch (e) { return null; }
  }

  function encodePlateHash() {
    var payload = {
      n: state.norm,
      i: state.meal.slice(0, 30).map(function (item) {
        var f = item.foodId ? getFood(item.foodId) : null;
        var isCatalog = !!(f && !f.custom);
        return [
          isCatalog ? item.foodId : "",
          isCatalog ? (item.name || "") : mealItemTitle(item),
          round1(item.carbsPer100),
          Math.round(item.weight),
          item.liquid ? 1 : 0,
          item.gi != null ? item.gi : null
        ];
      })
    };
    return "#plate=" + toBase64Url(JSON.stringify(payload));
  }

  function buildShareText() {
    var unitBU = t("calc.result.unit");
    var lines = [t("meal.share.header", { norm: state.norm })];
    var totalCarbs = 0;
    var totalGL = 0;
    var hasGL = false;

    state.meal.forEach(function (item) {
      var title = mealItemTitle(item);
      var c = computeCarbs(item.carbsPer100, item.weight);
      var bu = c / state.norm;
      var u = item.liquid ? t("calc.unit.ml") : t("calc.unit.g");
      totalCarbs += c;
      if (item.gi != null) {
        totalGL += (item.gi * c) / 100;
        hasGL = true;
      }
      lines.push("• " + title + " — " + item.weight + " " + u + " (" + fmt(bu) + " " + unitBU + ")");
    });

    var totalLine = t("meal.share.total", {
      bu: fmt(totalCarbs / state.norm),
      unit: unitBU,
      carbs: num1(totalCarbs)
    });
    if (hasGL) {
      var band = glBand(totalGL);
      totalLine += t("meal.share.gl", { gl: num1(totalGL) + " (" + t("gl." + band) + ")" });
    }
    lines.push(totalLine);
    return lines.join("\n");
  }

  function copyFallback(text) {
    try {
      var ta = document.createElement("textarea");
      ta.value = text;
      ta.setAttribute("readonly", "");
      ta.style.position = "fixed";
      ta.style.opacity = "0";
      document.body.appendChild(ta);
      ta.select();
      document.execCommand("copy");
      document.body.removeChild(ta);
      return true;
    } catch (e) { return false; }
  }

  function shareCurrentMeal() {
    if (!state.meal.length) return;
    var baseUrl = window.location.origin + window.location.pathname;
    var shareUrl = baseUrl + encodePlateHash();
    var text = buildShareText();
    var fullText = text + "\n" + shareUrl;

    if (navigator.share) {
      navigator.share({
        title: t("meal.share.title"),
        text: text,
        url: shareUrl
      }).catch(function (err) {
        if (err && err.name === "AbortError") return;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(fullText).then(function () {
            showToast(t("meal.share.copied"));
          }).catch(function () {
            if (copyFallback(fullText)) showToast(t("meal.share.copied"));
          });
        } else if (copyFallback(fullText)) {
          showToast(t("meal.share.copied"));
        }
      });
      return;
    }

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(fullText).then(function () {
        showToast(t("meal.share.copied"));
      }).catch(function () {
        if (copyFallback(fullText)) showToast(t("meal.share.copied"));
      });
    } else if (copyFallback(fullText)) {
      showToast(t("meal.share.copied"));
    }
  }

  function applyPlateFromUrl(shouldScroll) {
    if (!$("#calculator")) return false;
    var hash = window.location.hash || "";
    var match = hash.match(/^#plate=([A-Za-z0-9_-]+)/);
    if (!match) return false;
    var raw = fromBase64Url(match[1]);
    if (!raw) return false;
    var parsed;
    try { parsed = JSON.parse(raw); } catch (e) { return false; }
    if (!parsed || !Array.isArray(parsed.i) || !parsed.i.length) return false;

    if (parsed.n === 10 || parsed.n === 12 || parsed.n === 15) {
      state.norm = parsed.n;
      store("buc-norm", String(state.norm));
      $all("[data-set-norm]").forEach(function (b) {
        var bn = parseInt(b.getAttribute("data-set-norm"), 10);
        var active = bn === state.norm;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      updateTableNorm();
    }

    var now = Date.now();
    var restored = [];
    parsed.i.slice(0, 30).forEach(function (row, idx) {
      if (!Array.isArray(row) || row.length < 4) return;
      var fid = typeof row[0] === "string" && row[0] ? row[0] : null;
      var nm = typeof row[1] === "string" && row[1].trim() ? row[1].trim().slice(0, 60) : null;
      var c100 = parseFloat(row[2]);
      var w = parseInt(row[3], 10);
      if (isNaN(c100) || c100 <= 0 || c100 > 100) return;
      if (isNaN(w) || w < 1 || w > 9999) return;
      var catFood = fid ? getFood(fid) : null;
      restored.push({
        uid: "p-" + now + "-" + idx,
        foodId: catFood ? catFood.id : null,
        name: catFood ? (nm || null) : (nm || t("meal.manualItem")),
        carbsPer100: round1(c100),
        weight: w,
        liquid: row[4] ? true : !!(catFood && catFood.liquid),
        gi: row[5] != null && !isNaN(parseFloat(row[5])) ? parseFloat(row[5]) : (catFood && catFood.gi != null ? catFood.gi : null)
      });
    });

    if (!restored.length) return false;
    state.meal = restored;
    storeJSON("buc-meal", state.meal);
    setCalcView("meal");
    renderMeal();
    showToast(t("meal.share.loaded"));
    if (shouldScroll) {
      var calc = document.getElementById("calculator");
      if (calc) calc.scrollIntoView({ behavior: "auto", block: "start" });
    }
    return true;
  }

  function renderSavedPlates() {
    var wrap = $("#meal-saved");
    var list = $("#meal-saved-list");
    if (!wrap || !list) return;
    if (!state.savedPlates.length) {
      wrap.hidden = true;
      list.innerHTML = "";
      return;
    }
    wrap.hidden = false;
    var unitBU = t("calc.result.unit");
    list.innerHTML = state.savedPlates.map(function (pl) {
      var totalCarbs = 0;
      (pl.items || []).forEach(function (it) {
        totalCarbs += computeCarbs(it.carbsPer100, it.weight);
      });
      var bu = fmt(totalCarbs / state.norm);
      return (
        '<div class="saved-plate-chip">' +
          '<button type="button" class="saved-plate-chip__load" data-load-plate="' + esc(pl.id) + '">' +
            '<span class="saved-plate-chip__name">' + esc(pl.name) + "</span>" +
            '<span class="saved-plate-chip__bu">' + esc(bu) + " " + esc(unitBU) + "</span>" +
          "</button>" +
          '<button type="button" class="saved-plate-chip__del" data-del-plate="' + esc(pl.id) + '" aria-label="' + esc(t("meal.saved.delAria")) + '">&times;</button>' +
        "</div>"
      );
    }).join("");
  }

  function openSavePlateModal() {
    var modal = $("#save-plate-modal");
    if (!modal || !state.meal.length) return;
    var totalCarbs = 0;
    state.meal.forEach(function (it) { totalCarbs += computeCarbs(it.carbsPer100, it.weight); });
    var sumEl = $("#save-plate-summary");
    if (sumEl) {
      sumEl.textContent = t("meal.share.total", {
        bu: fmt(totalCarbs / state.norm),
        unit: t("calc.result.unit"),
        carbs: num1(totalCarbs)
      });
    }
    var inp = $("#save-plate-name");
    if (inp) inp.value = "";
    var err = $("#save-plate-error");
    if (err) err.hidden = true;
    modal.hidden = false;
    setTimeout(function () { if (inp) inp.focus(); }, 30);
  }

  function closeSavePlateModal() {
    var modal = $("#save-plate-modal");
    if (!modal || modal.hidden) return false;
    modal.hidden = true;
    return true;
  }

  function savePlatePreset(e) {
    e.preventDefault();
    var inp = $("#save-plate-name");
    var err = $("#save-plate-error");
    var name = (inp ? inp.value : "").trim().slice(0, 50);
    if (!name) {
      if (err) { err.textContent = t("savePlate.error.name"); err.hidden = false; }
      if (inp) inp.focus();
      return;
    }
    var itemsCopy = state.meal.map(function (it) {
      return {
        foodId: it.foodId || null,
        name: it.name || null,
        carbsPer100: it.carbsPer100,
        weight: it.weight,
        liquid: !!it.liquid,
        gi: it.gi != null ? it.gi : null
      };
    });
    var normKey = name.toLowerCase();
    state.savedPlates = state.savedPlates.filter(function (p) {
      return (p.name || "").toLowerCase() !== normKey;
    });
    state.savedPlates.unshift({
      id: "pl-" + Date.now(),
      name: name,
      items: itemsCopy
    });
    if (state.savedPlates.length > 12) state.savedPlates = state.savedPlates.slice(0, 12);
    storeJSON("buc-saved-plates", state.savedPlates);
    closeSavePlateModal();
    renderSavedPlates();
    showToast(t("savePlate.saved", { name: name }));
  }

  function loadSavedPlate(id) {
    var found = null;
    for (var i = 0; i < state.savedPlates.length; i++) {
      if (state.savedPlates[i].id === id) { found = state.savedPlates[i]; break; }
    }
    if (!found || !Array.isArray(found.items)) return;
    var now = Date.now();
    state.meal = found.items.map(function (it, idx) {
      return {
        uid: "m-" + now + "-" + idx,
        foodId: it.foodId || null,
        name: it.name || null,
        carbsPer100: it.carbsPer100,
        weight: it.weight,
        liquid: !!it.liquid,
        gi: it.gi != null ? it.gi : null
      };
    });
    storeJSON("buc-meal", state.meal);
    renderMeal();
    showToast(t("meal.saved.loaded", { name: found.name }));
  }

  function deleteSavedPlate(id) {
    state.savedPlates = state.savedPlates.filter(function (p) { return p.id !== id; });
    storeJSON("buc-saved-plates", state.savedPlates);
    renderSavedPlates();
    showToast(t("meal.saved.deleted"));
  }

  /* ---------------- CUSTOM FOOD & RECIPE POT MODAL (v2.2) ---------------- */
  var customModalMode = "label"; // "label" | "recipe"

  function setCustomModalMode(mode) {
    customModalMode = mode === "recipe" ? "recipe" : "label";
    var box = $("#custom-recipe-box");
    var carbsField = $("#custom-carbs-field");
    if (box) box.hidden = customModalMode !== "recipe";
    if (carbsField) carbsField.hidden = customModalMode === "recipe";
    $all("[data-custom-mode]").forEach(function (btn) {
      var active = btn.getAttribute("data-custom-mode") === customModalMode;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-selected", active ? "true" : "false");
      btn.setAttribute("tabindex", active ? "0" : "-1");
    });
    var err = $("#custom-error");
    if (err) err.hidden = true;
    if (customModalMode === "recipe") {
      updateRecipeImportBtn();
      var rowsWrap = $("#recipe-rows");
      if (rowsWrap && !rowsWrap.children.length) {
        addRecipeRow("", "", "");
        addRecipeRow("", "", "");
      }
      updateRecipePreview();
    }
  }

  function updateRecipeImportBtn() {
    var btn = $("#recipe-import-meal");
    if (!btn) return;
    if (state.meal.length > 0) {
      btn.textContent = t("recipe.importMeal", { n: state.meal.length });
      btn.hidden = false;
    } else {
      btn.hidden = true;
    }
  }

  function addRecipeRow(label, carbsVal, weightVal) {
    var rowsWrap = $("#recipe-rows");
    if (!rowsWrap) return;
    var row = document.createElement("div");
    row.className = "recipe-row";
    row.innerHTML =
      (label ? '<span class="recipe-row__tag" title="' + esc(label) + '">' + esc(label) + "</span>" : "") +
      '<div class="recipe-row__inputs">' +
        '<input type="number" class="recipe-row__carbs" inputmode="decimal" min="0.1" max="100" step="0.1" placeholder="' + esc(t("recipe.ingCarbs")) + '" value="' + esc(carbsVal) + '" aria-label="' + esc(t("recipe.ingCarbs")) + '">' +
        '<input type="number" class="recipe-row__weight" inputmode="numeric" min="1" max="20000" step="1" placeholder="' + esc(t("recipe.ingWeight")) + '" value="' + esc(weightVal) + '" aria-label="' + esc(t("recipe.ingWeight")) + '">' +
        '<button type="button" class="recipe-row__del" aria-label="' + esc(t("recipe.ingRemove")) + '">&times;</button>' +
      "</div>";
    rowsWrap.appendChild(row);
  }

  function importMealIntoRecipe() {
    var rowsWrap = $("#recipe-rows");
    if (!rowsWrap || !state.meal.length) return;
    rowsWrap.innerHTML = "";
    var sumW = 0;
    state.meal.forEach(function (it) {
      sumW += it.weight;
      addRecipeRow(mealItemTitle(it), String(it.carbsPer100), String(it.weight));
    });
    var finalEl = $("#recipe-final-weight");
    if (finalEl && !finalEl.value && sumW > 0) finalEl.value = String(Math.round(sumW));
    updateRecipePreview();
  }

  function computeRecipeMetrics() {
    var rows = $all(".recipe-row", $("#recipe-rows"));
    var totalCarbs = 0;
    var validRows = 0;
    rows.forEach(function (r) {
      var c = num(($(".recipe-row__carbs", r) || {}).value);
      var w = num(($(".recipe-row__weight", r) || {}).value);
      if (!isNaN(c) && c > 0 && c <= 100 && !isNaN(w) && w > 0) {
        totalCarbs += (c / 100) * w;
        validRows++;
      }
    });
    var finalWeight = num(($("#recipe-final-weight") || {}).value);
    var per100 = (validRows > 0 && !isNaN(finalWeight) && finalWeight > 0) ? (totalCarbs / finalWeight) * 100 : NaN;
    return { validRows: validRows, totalCarbs: totalCarbs, finalWeight: finalWeight, per100: per100 };
  }

  function updateRecipePreview() {
    var prev = $("#recipe-preview");
    if (!prev) return;
    var m = computeRecipeMetrics();
    if (!m.validRows || isNaN(m.per100) || m.per100 <= 0) {
      prev.hidden = true;
      prev.classList.remove("is-error");
      return;
    }
    if (m.per100 > 100) {
      prev.textContent = t("recipe.error.overflow");
      prev.classList.add("is-error");
      prev.hidden = false;
      return;
    }
    prev.classList.remove("is-error");
    var per100r = round1(m.per100);
    var bu100 = per100r / state.norm;
    prev.textContent = t("recipe.preview", {
      total: num1(m.totalCarbs),
      per100: num1(per100r),
      bu: fmt(bu100),
      unit: t("calc.result.unit")
    });
    prev.hidden = false;
    var carbsInput = $("#custom-carbs");
    if (carbsInput) carbsInput.value = String(per100r);
  }

  function openCustomModal(editId, initialMode, autoImportMeal) {
    var modal = $("#custom-modal");
    if (!modal) return;
    closeCombobox();
    var existing = editId ? getFood(editId) : null;
    $("#custom-id").value = existing ? existing.id : "";
    $("#custom-name").value = existing ? foodName(existing) : "";
    $("#custom-carbs").value = existing ? existing.carbs : "";
    $("#custom-piece").value = existing && existing.piece ? existing.piece : "";
    $("#custom-liquid").checked = !!(existing && existing.liquid);
    $("#custom-modal-title").textContent = t(existing ? "custom.title.edit" : "custom.title.add");
    $("#custom-delete").hidden = !existing;
    var tabsEl = $("#custom-mode-tabs");
    if (tabsEl) tabsEl.hidden = !!existing;
    var rowsWrap = $("#recipe-rows");
    if (rowsWrap) rowsWrap.innerHTML = "";
    var finalEl = $("#recipe-final-weight");
    if (finalEl) finalEl.value = "";
    var prev = $("#recipe-preview");
    if (prev) prev.hidden = true;

    setCustomModalMode(existing ? "label" : (initialMode || "label"));
    if (!existing && initialMode === "recipe" && autoImportMeal && state.meal.length) {
      importMealIntoRecipe();
    }

    var err = $("#custom-error"); if (err) err.hidden = true;
    modal.hidden = false;
    setTimeout(function () {
      var nameEl = $("#custom-name");
      if (nameEl) nameEl.focus();
    }, 30);
  }

  function closeCustomModal() {
    var modal = $("#custom-modal");
    if (!modal || modal.hidden) return false;
    modal.hidden = true;
    return true;
  }

  function saveCustomFood(e) {
    e.preventDefault();
    var errEl = $("#custom-error");
    var name = ($("#custom-name").value || "").trim();
    var carbs = num($("#custom-carbs").value);
    var piece = num($("#custom-piece").value);
    var liquid = $("#custom-liquid").checked;
    var editId = $("#custom-id").value;

    if (!name) { errEl.textContent = t("custom.error.name"); errEl.hidden = false; return; }
    if (customModalMode === "recipe" && !editId) {
      var m = computeRecipeMetrics();
      if (!m.validRows) { errEl.textContent = t("recipe.error.rows"); errEl.hidden = false; return; }
      if (isNaN(m.finalWeight) || m.finalWeight <= 0) { errEl.textContent = t("recipe.error.finalWeight"); errEl.hidden = false; return; }
      if (m.per100 > 100) { errEl.textContent = t("recipe.error.overflow"); errEl.hidden = false; return; }
      carbs = round1(m.per100);
    }
    if (isNaN(carbs) || carbs <= 0 || carbs > 100) { errEl.textContent = t("custom.error.carbs"); errEl.hidden = false; return; }

    var entry = {
      id: editId || ("custom-" + Date.now()),
      cat: "custom",
      carbs: round1(carbs),
      liquid: liquid,
      custom: true,
      name: { uk: name, en: name, es: name }
    };
    if (!isNaN(piece) && piece > 0) entry.piece = Math.round(piece);

    if (editId) {
      state.customFoods = state.customFoods.map(function (x) { return x.id === editId ? entry : x; });
    } else {
      state.customFoods.unshift(entry);
    }
    storeJSON("buc-custom", state.customFoods);
    closeCustomModal();
    setMode("food");
    selectFood(entry.id, !editId);
    renderMeal();
    showToast(t("custom.saved"));
  }

  function deleteCustomFood() {
    var editId = $("#custom-id").value;
    if (!editId) return;
    state.customFoods = state.customFoods.filter(function (x) { return x.id !== editId; });
    state.favorites = state.favorites.filter(function (x) { return x !== editId; });
    state.recent = state.recent.filter(function (x) { return x !== editId; });
    storeJSON("buc-custom", state.customFoods);
    storeJSON("buc-favorites", state.favorites);
    storeJSON("buc-recent", state.recent);
    if (($("#calc-food-id") || {}).value === editId) selectFood("", false);
    closeCustomModal();
    renderMeal();
    showToast(t("custom.deleted"));
  }

  /* ---------------- food table ---------------- */
  function rowMatches(row, query, cat, giKey) {
    return (cat === "all" || row.getAttribute("data-cat") === cat) &&
      (giKey === "all" || row.getAttribute("data-gi") === giKey) &&
      (!query || (row.textContent || "").toLowerCase().indexOf(query) > -1);
  }

  function tableQuery() {
    return (($("#table-search") || {}).value || "").trim().toLowerCase();
  }

  function tableCat() {
    var active = $(".table-filter .is-active");
    return active ? active.getAttribute("data-cat") : "all";
  }

  function tableGiKey() {
    var active = $(".table-gi-filter .is-active");
    return active ? active.getAttribute("data-gi") : "all";
  }

  function updateTableNorm() {
    var tbody = $("#food-tbody");
    if (!tbody || !BASE_FOODS.length) return;

    var carbsUnit = t("calc.carbs.suffix");
    var weightParts = t("calc.weight.suffix").split("/");
    var liquidUnit = (weightParts[1] || weightParts[0] || carbsUnit).trim();
    var pieceTpl = t("table.piece");

    $all("tr[data-food]", tbody).forEach(function (row) {
      var food = getFood(row.getAttribute("data-food"));
      if (!food || !food.carbs) return;

      var amountCell = $("[data-amount-cell]", row) || row.children[1];
      if (amountCell) {
        var unit = food.liquid ? liquidUnit : carbsUnit;
        amountCell.textContent = fmt((100 * state.norm) / food.carbs) + " " + unit;
      }

      if (food.piece) {
        var pieceEl = $(".food-table__piece", row);
        if (pieceEl) {
          pieceEl.textContent = pieceTpl
            .replace("{bu}", fmt((food.piece * food.carbs) / 100 / state.norm))
            .replace("{g}", String(food.piece));
        }
      }
    });

    $all('#food-table [data-i18n^="table.lead"], .table-hero [data-i18n="tablePage.lead"]').forEach(function (lead) {
      if (lead && lead.textContent) {
        lead.textContent = lead.textContent.replace(/\b(?:10|12|15)(\s*(?:г|g)(?![а-яіїєґa-z]))/i, state.norm + "$1");
      }
    });
  }

  function rebuildTable() {
    var tbody = $("#food-tbody");
    if (!tbody) return;

    var query = tableQuery();
    var cat = tableCat();
    var giKey = tableGiKey();
    var matched = 0;

    $all("#food-tbody tr[data-food]", tbody).forEach(function (row) {
      var ok = rowMatches(row, query, cat, giKey);
      if (ok) matched++;
      var hide = !ok;
      if (row.hidden !== hide) row.hidden = hide;
    });

    var emptyRow = $(".food-table__empty-row", tbody);
    if (emptyRow) emptyRow.hidden = matched > 0;
  }

  function buildFilterChips(selector, attr, entries) {
    var wrap = $(selector);
    if (!wrap) return;
    wrap.innerHTML = "";
    entries.forEach(function (e, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "chip";
      b.setAttribute(attr, e.key);
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.textContent = e.label;
      if (i === 0) b.classList.add("is-active");
      b.addEventListener("click", function () {
        $all(".chip", wrap).forEach(function (c) {
          c.classList.remove("is-active");
          c.setAttribute("aria-pressed", "false");
        });
        b.classList.add("is-active");
        b.setAttribute("aria-pressed", "true");
        rebuildTable();
      });
      wrap.appendChild(b);
    });
  }

  function buildTableFilters() {
    var tbody = $("#food-tbody");
    if (!tbody) return;

    var presentCats = {};
    var presentGi = {};
    $all("tr[data-food]", tbody).forEach(function (row) {
      var cat = row.getAttribute("data-cat");
      var gi = row.getAttribute("data-gi");
      if (cat) presentCats[cat] = true;
      if (gi) presentGi[gi] = true;
    });

    var visibleCats = CATS.filter(function (c) { return presentCats[c]; });
    buildFilterChips(".table-filter", "data-cat",
      [{ key: "all", label: t("table.filter.all") }].concat(
        visibleCats.map(function (c) { return { key: c, label: t("cat." + c) }; })));

    var giEntries = [{ key: "all", label: t("table.gi.all") }];
    ["low", "mid", "high"].forEach(function (band) {
      if (presentGi[band]) giEntries.push({ key: band, label: t("gi." + band) });
    });
    buildFilterChips(".table-gi-filter", "data-gi", giEntries);
  }

  function useFoodInCalculator(id) {
    var food = getFood(id);
    if (!food) return;
    setCalcView("calculator");
    setMode("food");
    selectFood(id, true);
    var calc = document.getElementById("calculator");
    if (calc) calc.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function readFoodIdFromUrl() {
    var hash = window.location.hash || "";
    var match = hash.match(/^#food=([^&]+)/);
    if (match) {
      try { return decodeURIComponent(match[1]); } catch (e) { return match[1]; }
    }
    if (window.URLSearchParams) {
      return new URLSearchParams(window.location.search).get("food");
    }
    return null;
  }

  function applyFoodFromUrl(shouldScroll) {
    if (!$("#calculator")) return;
    var id = readFoodIdFromUrl();
    if (!id || !getFood(id)) return;
    setCalcView("calculator");
    setMode("food");
    selectFood(id, true);
    if (shouldScroll) {
      var calc = document.getElementById("calculator");
      if (calc) calc.scrollIntoView({ behavior: "auto", block: "start" });
    }
  }

  function initMiniCalculator() {
    var card = $("[data-mini-calc]");
    if (!card) return;
    var input = $("[data-mini-weight]", card);
    var result = $("[data-mini-result]", card);
    var carbs = num(card.getAttribute("data-carbs"));
    if (!input || !result || isNaN(carbs)) return;
    var norm = 12;

    function update() {
      var weight = num(input.value);
      var value = isNaN(weight) || weight <= 0 ? 0 : (carbs / 100) * weight / norm;
      result.textContent = fmt(isFinite(value) ? value : 0);
    }

    $all("[data-mini-norm]", card).forEach(function (btn) {
      btn.addEventListener("click", function () {
        var nextNorm = parseInt(btn.getAttribute("data-mini-norm"), 10);
        norm = (nextNorm === 10 || nextNorm === 15) ? nextNorm : 12;
        $all("[data-mini-norm]", card).forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        update();
      });
    });

    input.addEventListener("input", update);
    update();
  }

  /* ---------------- nav ---------------- */
  function initMenu() {
    var toggle = $(".nav__toggle");
    var menu = $("#primary-nav");
    if (!toggle || !menu) return;
    // Same breakpoint as the burger media query in _header.scss.
    var burgerMq = window.matchMedia("(max-width: 1080px)");

    function close(restoreFocus) {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      document.body.classList.remove("nav-locked");
      if (restoreFocus) toggle.focus();
    }

    toggle.addEventListener("click", function () {
      var open = !menu.classList.contains("is-open");
      menu.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-locked", open);
      if (open) {
        var first = $("a", menu);
        if (first) first.focus();
      }
    });

    menu.addEventListener("click", function (e) {
      if (e.target.closest("a")) close(false);
    });

    document.addEventListener("pointerdown", function (e) {
      if (menu.classList.contains("is-open") && !menu.contains(e.target) && !toggle.contains(e.target)) close(false);
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menu.classList.contains("is-open")) {
        e.preventDefault();
        close(true);
      }
    });

    window.addEventListener("resize", function () {
      if (!burgerMq.matches && menu.classList.contains("is-open")) close(false);
    });
  }

  /* ---------------- scroll reveal ---------------- */
  function initReveal() {
    var els = $all("[data-reveal]");
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach(function (el) { el.classList.add("is-visible"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------------- floating "back to calculator" ---------------- */
  function initBackToCalc() {
    var link = $(".skip-link");
    var calc = $("#calculator");
    if (!link || !calc || !("IntersectionObserver" in window)) return;
    var io = new IntersectionObserver(function (entries) {
      var e = entries[0];
      // show once the calculator has been scrolled up out of view
      link.classList.toggle("is-visible", !e.isIntersecting && e.boundingClientRect.top < 0);
    }, { threshold: 0 });
    io.observe(calc);
  }

  /* ---------------- bottom "get the app" bar ---------------- */
  var APP_BANNER_KEY = "buc-app-banner";
  var APP_BANNER_DELAY = 3200;
  var APP_BANNER_SCROLL_MIN = 480;

  function initAppBanner() {
    var bar = $("#app-banner");
    if (!bar || read(APP_BANNER_KEY) === "closed") return;
    // Keep legal pages clean for visitors and AdSense/GDPR compliance.
    if ($(".legal-page")) return;

    var dismissed = false;
    var delayPassed = false;
    var bodyObserver = null;
    var anchorObserver = null;

    function syncPadding() {
      document.body.style.paddingBottom = bar.classList.contains("is-open") ? bar.offsetHeight + "px" : "";
    }

    // Avoid overlapping Google AdSense anchor ads or Google CMP consent dialogs.
    function hasAdOrConsentOverlay() {
      return Boolean(
        document.querySelector('ins.adsbygoogle[data-anchor-status="displayed"]') ||
        document.querySelector(".fc-consent-root")
      );
    }

    function hideTemporarily() {
      if (!bar.classList.contains("is-open")) return;
      bar.classList.remove("is-open");
      bar.hidden = true;
      syncPadding();
    }

    function maybeOpen() {
      if (dismissed || !delayPassed) return;
      if (hasAdOrConsentOverlay()) {
        hideTemporarily();
        return;
      }
      if (window.scrollY < APP_BANNER_SCROLL_MIN) return;
      if (bar.classList.contains("is-open")) return;

      bar.hidden = false;
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          if (dismissed || hasAdOrConsentOverlay()) {
            bar.hidden = true;
            return;
          }
          bar.classList.add("is-open");
          syncPadding();
        });
      });
    }

    function close() {
      dismissed = true;
      store(APP_BANNER_KEY, "closed");
      bar.classList.remove("is-open");
      syncPadding();
      if (bodyObserver) {
        bodyObserver.disconnect();
        bodyObserver = null;
      }
      if (anchorObserver) {
        anchorObserver.disconnect();
        anchorObserver = null;
      }
      window.removeEventListener("scroll", maybeOpen);
      var done = function () { bar.hidden = true; };
      bar.addEventListener("transitionend", done, { once: true });
      setTimeout(done, 700);
    }

    setTimeout(function () {
      delayPassed = true;
      maybeOpen();
    }, APP_BANNER_DELAY);

    if ("MutationObserver" in window) {
      var onOverlayMutation = function () {
        if (hasAdOrConsentOverlay()) hideTemporarily();
      };
      bodyObserver = new MutationObserver(onOverlayMutation);
      bodyObserver.observe(document.body, { childList: true, subtree: false });

      anchorObserver = new MutationObserver(onOverlayMutation);
      anchorObserver.observe(document.body, {
        subtree: true,
        attributes: true,
        attributeFilter: ["data-anchor-status"]
      });
    }

    window.addEventListener("scroll", maybeOpen, { passive: true });
    $("#app-banner-close").addEventListener("click", close);
    $("#app-banner-link").addEventListener("click", close);
    window.addEventListener("resize", syncPadding);
  }

  /* ---------------- init ---------------- */
  function init() {
    var savedTheme = read("buc-theme");
    if (savedTheme) state.theme = savedTheme;
    else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) state.theme = "dark";
    applyTheme();

    state.lang = detectLangFromPath();
    $all("a.brand").forEach(function (a) { a.setAttribute("href", state.lang === DEFAULT_LANG ? "/" : "/" + state.lang + "/"); });

    var savedNorm = parseInt(read("buc-norm"), 10);
    if (savedNorm === 10 || savedNorm === 12 || savedNorm === 15) state.norm = savedNorm;

    var savedMode = read("buc-mode");
    state.mode = savedMode === "manual" ? "manual" : "food";
    state.favorites = readJSON("buc-favorites", []);
    state.recent = readJSON("buc-recent", []);
    state.customFoods = readJSON("buc-custom", []);
    state.meal = readJSON("buc-meal", []);
    state.savedPlates = readJSON("buc-saved-plates", []);

    var themeBtn = $("#theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", function () {
      setTheme(state.theme === "dark" ? "light" : "dark");
    });

    initLangSwitch();

    // Norm toggle (10 / 12 / 15 g in calculator; synced with table)
    $all("[data-set-norm]").forEach(function (btn) {
      var n = parseInt(btn.getAttribute("data-set-norm"), 10);
      if (n !== 10 && n !== 12 && n !== 15) n = 12;
      var isInitial = n === state.norm;
      btn.classList.toggle("is-active", isInitial);
      btn.setAttribute("aria-pressed", isInitial ? "true" : "false");
      btn.addEventListener("click", function () {
        state.norm = n;
        store("buc-norm", String(n));
        $all("[data-set-norm]").forEach(function (b) {
          var bn = parseInt(b.getAttribute("data-set-norm"), 10);
          var active = bn === n;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        updateTableNorm();
        updateCalculation(true);
        renderMeal();
      });
    });

    // Calculator / Meal Plate view tabs
    var viewTablist = $(".calc-view-tabs");
    if (viewTablist) {
      var viewTabs = $all("[data-calc-view-tab]", viewTablist);
      viewTabs.forEach(function (btn) {
        btn.addEventListener("click", function () { setCalcView(btn.getAttribute("data-calc-view-tab")); });
        btn.addEventListener("keydown", function (e) {
          var i = viewTabs.indexOf(btn);
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            var next = viewTabs[(i + (e.key === "ArrowRight" ? 1 : viewTabs.length - 1)) % viewTabs.length];
            setCalcView(next.getAttribute("data-calc-view-tab"), true);
          }
        });
      });
    }

    // Mode tabs (By food / Manual)
    var tablist = $(".calc-tabs");
    if (tablist) {
      var tabs = $all("[data-calc-tab]", tablist);
      tabs.forEach(function (btn) {
        btn.addEventListener("click", function () { setMode(btn.getAttribute("data-calc-tab")); });
        btn.addEventListener("keydown", function (e) {
          var i = tabs.indexOf(btn);
          if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
            e.preventDefault();
            var next = tabs[(i + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
            setMode(next.getAttribute("data-calc-tab"), true);
          }
        });
      });
    }

    // Searchable food combobox
    var foodInput = $("#calc-food-input");
    var foodListbox = $("#food-listbox");
    var foodWrap = $("#food-combobox");
    var foodClear = $("#calc-food-clear");

    if (foodInput) {
      foodInput.addEventListener("focus", function () { openCombobox(); });
      foodInput.addEventListener("click", function () { if (!comboboxOpen) openCombobox(); });
      foodInput.addEventListener("input", function () {
        var val = foodInput.value;
        if (foodClear) foodClear.hidden = !val;
        var cur = getFood(($("#calc-food-id") || {}).value);
        if (cur && val.trim() !== foodName(cur)) {
          $("#calc-food-id").value = "";
          updateCalcFavBtn();
          renderPortionChips(null);
          updateCalculation(false);
        }
        openCombobox();
      });
      foodInput.addEventListener("keydown", function (e) {
        if (e.key === "Escape") {
          if (closeCombobox()) e.preventDefault();
        } else if (e.key === "ArrowDown") {
          e.preventDefault();
          if (!comboboxOpen) openCombobox();
          highlightComboboxOption(comboboxActiveIdx + 1);
        } else if (e.key === "ArrowUp") {
          e.preventDefault();
          if (!comboboxOpen) openCombobox();
          highlightComboboxOption(comboboxActiveIdx <= 0 ? -1 : comboboxActiveIdx - 1);
        } else if (e.key === "Enter" && comboboxOpen && foodListbox) {
          var opts = $all("[data-pick-food]", foodListbox);
          var pick = opts[comboboxActiveIdx >= 0 ? comboboxActiveIdx : 0];
          if (pick) {
            e.preventDefault();
            selectFood(pick.getAttribute("data-pick-food"), false);
          }
        }
      });
    }
    if (foodClear) {
      foodClear.addEventListener("click", function () {
        selectFood("", false);
        if (foodInput) foodInput.focus();
      });
    }
    if (foodListbox) {
      foodListbox.addEventListener("click", function (e) {
        var editBtn = e.target.closest("[data-edit-custom]");
        if (editBtn) {
          openCustomModal(editBtn.getAttribute("data-edit-custom"));
          return;
        }
        var btn = e.target.closest("[data-pick-food]");
        if (btn) selectFood(btn.getAttribute("data-pick-food"), false);
      });
    }
    document.addEventListener("pointerdown", function (e) {
      if (comboboxOpen && foodWrap && !foodWrap.contains(e.target)) closeCombobox();
    }, true);

    var calcFavBtn = $("#calc-fav-btn");
    if (calcFavBtn) {
      calcFavBtn.addEventListener("click", function () {
        toggleFavorite(($("#calc-food-id") || {}).value);
      });
    }

    var addCustomBtn = $("#calc-add-custom");
    if (addCustomBtn) {
      addCustomBtn.addEventListener("click", function () { openCustomModal(null); });
    }

    // Quick portion chips
    var chipsWrap = $("#portion-chips");
    if (chipsWrap) {
      chipsWrap.addEventListener("click", function (e) {
        var b = e.target.closest("[data-set-weight]");
        if (!b) return;
        var wEl = $("#calc-weight");
        if (wEl) {
          wEl.value = b.getAttribute("data-set-weight");
          updateCalculation(true);
        }
      });
    }

    // Live inputs: carbs (0.1-100) & weight (digits only, max 4)
    var carbsEl = $("#calc-carbs");
    if (carbsEl) carbsEl.addEventListener("input", function () {
      var n = num(carbsEl.value);
      if (!isNaN(n) && n > 100) carbsEl.value = "100";
      showError("");
      updateCalculation(false);
    });

    var weightEl = $("#calc-weight");
    if (weightEl) weightEl.addEventListener("input", function () {
      var trimmed = weightEl.value.replace(/\D/g, "").slice(0, 4);
      if (weightEl.value !== trimmed) weightEl.value = trimmed;
      showError("");
      updateCalculation(false);
    });

    var form = $("#calc-form");
    if (form) form.addEventListener("submit", function (e) {
      e.preventDefault();
      var v = currentInputs();
      if (!inputsValid(v)) {
        if (state.mode === "food" && !v.food) showError(t("calc.error.food"));
        else if (isNaN(v.carbs) || v.carbs <= 0 || v.carbs > 100) showError(t("calc.error.carbs"));
        else showError(t("calc.error.weight"));
        return;
      }
      updateCalculation(true);
    });

    var addMealBtn = $("#calc-add-meal");
    if (addMealBtn) addMealBtn.addEventListener("click", addCurrentToMeal);

    var resetBtn = $("#calc-reset");
    if (resetBtn) resetBtn.addEventListener("click", resetCalc);

    // Meal Plate events
    var mealList = $("#meal-list");
    if (mealList) {
      mealList.addEventListener("click", function (e) {
        var del = e.target.closest("[data-meal-del]");
        if (del) {
          var uid = del.getAttribute("data-meal-del");
          state.meal = state.meal.filter(function (x) { return x.uid !== uid; });
          storeJSON("buc-meal", state.meal);
          renderMeal();
          return;
        }
        var editBtn = e.target.closest("[data-meal-edit]");
        if (editBtn) {
          openMealEditModal(editBtn.getAttribute("data-meal-edit"), "name");
          return;
        }
        var weightBtn = e.target.closest("[data-meal-edit-weight]");
        if (weightBtn) {
          openMealEditModal(weightBtn.getAttribute("data-meal-edit-weight"), "weight");
          return;
        }
        var step = e.target.closest("[data-meal-step]");
        if (step) {
          var row = step.closest("[data-meal-uid]");
          if (!row) return;
          var targetUid = row.getAttribute("data-meal-uid");
          var delta = parseInt(step.getAttribute("data-meal-step"), 10);
          state.meal.forEach(function (x) {
            if (x.uid === targetUid) x.weight = Math.max(5, Math.min(9999, x.weight + delta));
          });
          storeJSON("buc-meal", state.meal);
          renderMeal();
        }
      });

      // Long-press on meal item name to rename
      var lpTimer = null;
      var lpEl = null;
      var lpStartX = 0;
      var lpStartY = 0;

      function cancelLongPress() {
        if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; }
        if (lpEl) { lpEl.classList.remove("is-pressing"); lpEl = null; }
      }

      mealList.addEventListener("pointerdown", function (e) {
        if (e.pointerType === "mouse" && e.button !== 0) return;
        var nameEl = e.target.closest("[data-meal-name]");
        if (!nameEl) return;
        cancelLongPress();
        lpEl = nameEl;
        lpStartX = e.clientX;
        lpStartY = e.clientY;
        nameEl.classList.add("is-pressing");
        var targetUid = nameEl.getAttribute("data-meal-name");
        lpTimer = setTimeout(function () {
          cancelLongPress();
          if (navigator.vibrate) { try { navigator.vibrate(25); } catch (err) {} }
          openMealEditModal(targetUid, "name");
        }, 450);
      });

      mealList.addEventListener("pointermove", function (e) {
        if (!lpTimer) return;
        if (Math.abs(e.clientX - lpStartX) > 10 || Math.abs(e.clientY - lpStartY) > 10) {
          cancelLongPress();
        }
      });

      mealList.addEventListener("pointerup", cancelLongPress);
      mealList.addEventListener("pointercancel", cancelLongPress);
      mealList.addEventListener("pointerleave", cancelLongPress);
      mealList.addEventListener("contextmenu", function (e) {
        if (e.target.closest("[data-meal-name]")) e.preventDefault();
      });
    }

    // Manual item naming modal events
    var manualNameModal = $("#manual-name-modal");
    var manualNameForm = $("#manual-name-form");
    var manualNameInput = $("#manual-name-input");
    var manualNameClear = $("#manual-name-clear");
    var manualNameSkip = $("#manual-name-skip");
    var manualNameClose = $("#manual-name-close");
    if (manualNameForm) manualNameForm.addEventListener("submit", function (e) {
      e.preventDefault();
      commitManualItem(manualNameInput ? manualNameInput.value : "");
    });
    if (manualNameSkip) manualNameSkip.addEventListener("click", function () { commitManualItem(""); });
    if (manualNameClose) manualNameClose.addEventListener("click", closeManualNameModal);
    if (manualNameModal) manualNameModal.addEventListener("click", function (e) {
      if (e.target === manualNameModal) closeManualNameModal();
    });
    if (manualNameInput) manualNameInput.addEventListener("input", function () {
      if (manualNameClear) manualNameClear.hidden = !manualNameInput.value;
      var errEl = $("#manual-name-error");
      if (errEl) errEl.hidden = true;
    });
    if (manualNameClear) manualNameClear.addEventListener("click", function () {
      if (manualNameInput) { manualNameInput.value = ""; manualNameInput.focus(); }
      manualNameClear.hidden = true;
      var errEl = $("#manual-name-error");
      if (errEl) errEl.hidden = true;
    });

    // Meal item edit modal events
    var mealEditModal = $("#meal-edit-modal");
    var mealEditForm = $("#meal-edit-form");
    var mealEditName = $("#meal-edit-name");
    var mealEditNameClear = $("#meal-edit-name-clear");
    var mealEditWeight = $("#meal-edit-weight");
    var mealEditChips = $("#meal-edit-chips");
    var mealEditClose = $("#meal-edit-close");
    var mealEditCancel = $("#meal-edit-cancel");
    if (mealEditForm) mealEditForm.addEventListener("submit", saveMealEdit);
    if (mealEditClose) mealEditClose.addEventListener("click", closeMealEditModal);
    if (mealEditCancel) mealEditCancel.addEventListener("click", closeMealEditModal);
    if (mealEditModal) mealEditModal.addEventListener("click", function (e) {
      if (e.target === mealEditModal) closeMealEditModal();
    });
    if (mealEditName) mealEditName.addEventListener("input", function () {
      if (mealEditNameClear) mealEditNameClear.hidden = !mealEditName.value;
      var errEl = $("#meal-edit-error");
      if (errEl) errEl.hidden = true;
    });
    if (mealEditNameClear) mealEditNameClear.addEventListener("click", function () {
      if (mealEditName) { mealEditName.value = ""; mealEditName.focus(); }
      mealEditNameClear.hidden = true;
      var errEl = $("#meal-edit-error");
      if (errEl) errEl.hidden = true;
    });
    if (mealEditWeight) mealEditWeight.addEventListener("input", function () {
      var trimmed = mealEditWeight.value.replace(/\D/g, "").slice(0, 4);
      if (mealEditWeight.value !== trimmed) mealEditWeight.value = trimmed;
      var errEl = $("#meal-edit-error");
      if (errEl) errEl.hidden = true;
      updateMealEditPreview();
    });
    if (mealEditChips) mealEditChips.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-edit-weight]");
      if (!chip || !mealEditWeight) return;
      mealEditWeight.value = chip.getAttribute("data-edit-weight");
      var errEl = $("#meal-edit-error");
      if (errEl) errEl.hidden = true;
      updateMealEditPreview();
    });

    var mealEmptyCta = $("#meal-empty-cta");
    if (mealEmptyCta) mealEmptyCta.addEventListener("click", function () { setCalcView("calculator"); });
    var mealAddMore = $("#meal-add-more");
    if (mealAddMore) mealAddMore.addEventListener("click", function () { setCalcView("calculator"); });
    var mealClear = $("#meal-clear");
    if (mealClear) mealClear.addEventListener("click", function () {
      state.meal = [];
      storeJSON("buc-meal", state.meal);
      renderMeal();
    });

    // Share & Saved Plates events
    var mealShareBtn = $("#meal-share");
    if (mealShareBtn) mealShareBtn.addEventListener("click", shareCurrentMeal);
    var mealSaveBtn = $("#meal-save-btn");
    if (mealSaveBtn) mealSaveBtn.addEventListener("click", openSavePlateModal);
    var mealToRecipeBtn = $("#meal-to-recipe");
    if (mealToRecipeBtn) mealToRecipeBtn.addEventListener("click", function () {
      openCustomModal(null, "recipe", true);
    });

    var savedListEl = $("#meal-saved-list");
    if (savedListEl) {
      savedListEl.addEventListener("click", function (e) {
        var delBtn = e.target.closest("[data-del-plate]");
        if (delBtn) {
          deleteSavedPlate(delBtn.getAttribute("data-del-plate"));
          return;
        }
        var loadBtn = e.target.closest("[data-load-plate]");
        if (loadBtn) {
          loadSavedPlate(loadBtn.getAttribute("data-load-plate"));
        }
      });
    }

    var savePlateModal = $("#save-plate-modal");
    var savePlateForm = $("#save-plate-form");
    var savePlateClose = $("#save-plate-close");
    var savePlateCancel = $("#save-plate-cancel");
    var savePlatePresets = $("#save-plate-presets");
    var savePlateName = $("#save-plate-name");
    if (savePlateForm) savePlateForm.addEventListener("submit", savePlatePreset);
    if (savePlateClose) savePlateClose.addEventListener("click", closeSavePlateModal);
    if (savePlateCancel) savePlateCancel.addEventListener("click", closeSavePlateModal);
    if (savePlateModal) savePlateModal.addEventListener("click", function (e) {
      if (e.target === savePlateModal) closeSavePlateModal();
    });
    if (savePlatePresets) savePlatePresets.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-plate-preset]");
      if (!chip || !savePlateName) return;
      savePlateName.value = chip.textContent.trim();
      var err = $("#save-plate-error");
      if (err) err.hidden = true;
      savePlateName.focus();
    });
    if (savePlateName) savePlateName.addEventListener("input", function () {
      var err = $("#save-plate-error");
      if (err) err.hidden = true;
    });

    // Custom food & recipe pot modal events
    $all("[data-custom-mode]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setCustomModalMode(btn.getAttribute("data-custom-mode"));
      });
    });
    var recipeImportBtn = $("#recipe-import-meal");
    if (recipeImportBtn) recipeImportBtn.addEventListener("click", importMealIntoRecipe);
    var recipeAddRowBtn = $("#recipe-add-row");
    if (recipeAddRowBtn) recipeAddRowBtn.addEventListener("click", function () {
      addRecipeRow("", "", "");
    });
    var recipeRowsWrap = $("#recipe-rows");
    if (recipeRowsWrap) {
      recipeRowsWrap.addEventListener("input", updateRecipePreview);
      recipeRowsWrap.addEventListener("click", function (e) {
        var del = e.target.closest(".recipe-row__del");
        if (!del) return;
        var row = del.closest(".recipe-row");
        if (row) row.remove();
        updateRecipePreview();
      });
    }
    var recipeFinalEl = $("#recipe-final-weight");
    if (recipeFinalEl) recipeFinalEl.addEventListener("input", updateRecipePreview);

    var modalClose = $("#custom-modal-close");
    if (modalClose) modalClose.addEventListener("click", closeCustomModal);
    var modalCancel = $("#custom-cancel");
    if (modalCancel) modalCancel.addEventListener("click", closeCustomModal);
    var modalDelete = $("#custom-delete");
    if (modalDelete) modalDelete.addEventListener("click", deleteCustomFood);
    var customForm = $("#custom-food-form");
    if (customForm) customForm.addEventListener("submit", saveCustomFood);
    var customModal = $("#custom-modal");
    if (customModal) {
      customModal.addEventListener("click", function (e) {
        if (e.target === customModal) closeCustomModal();
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key !== "Escape") return;
      if (closePenHypoModal() || closeSavePlateModal() || closeManualNameModal() || closeMealEditModal() || closeCustomModal()) {
        e.preventDefault();
      }
    });

    // Food table events
    var search = $("#table-search");
    if (search) search.addEventListener("input", rebuildTable);

    var printBtn = $("#table-print");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

    var tbody = $("#food-tbody");
    if (tbody) tbody.addEventListener("click", function (e) {
      var b = e.target.closest("[data-use]");
      if (b) useFoodInCalculator(b.getAttribute("data-use"));
    });

    // Everyday scenarios CTAs & 1-click segment pulse
    function trackSegmentEvent(eventName, seg) {
      try {
        window.dataLayer = window.dataLayer || [];
        (function () { window.dataLayer.push(arguments); })("event", eventName, { user_segment: seg });
      } catch (e) {}
    }

    $all("[data-scenario-action]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var act = btn.getAttribute("data-scenario-action");
        var calcEl = document.getElementById("calculator");
        if (act === "t1d-recipe") {
          trackSegmentEvent("scenario_click", "t1d");
          if (calcEl) calcEl.scrollIntoView({ behavior: "smooth", block: "start" });
          openCustomModal(null, "recipe", state.meal.length > 0);
        } else if (act === "parent-plate") {
          trackSegmentEvent("scenario_click", "parent");
          setCalcView("meal");
          if (calcEl) calcEl.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (act === "t2d-lowgi") {
          trackSegmentEvent("scenario_click", "t2d");
          var lowGiBtn = $('[data-gi="low"]', $(".table-gi-filter"));
          if (lowGiBtn) lowGiBtn.click();
          var tbl = document.getElementById("food-table");
          if (tbl) tbl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    var savedSeg = read("buc-segment");
    var pulseStatus = $("#segment-pulse-status");
    var segBtns = $all("[data-segment-vote]");
    function renderSegVote(seg, showThanks) {
      segBtns.forEach(function (b) {
        var active = b.getAttribute("data-segment-vote") === seg;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", active ? "true" : "false");
      });
      if (pulseStatus && seg && showThanks) {
        pulseStatus.textContent = t("scenarios.poll.thanks");
        pulseStatus.hidden = false;
      }
    }
    if (savedSeg) renderSegVote(savedSeg, false);
    segBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var seg = btn.getAttribute("data-segment-vote");
        if (!seg) return;
        store("buc-segment", seg);
        trackSegmentEvent("segment_select", seg);
        renderSegVote(seg, true);
      });
    });

    buildTableFilters();
    initMenu();
    initReveal();
    initBackToCalc();
    initAppBanner();
    initInsulinPen();
    setMode(state.mode);
    setCalcView("calculator");
    applyI18n();
    if (!applyPlateFromUrl(true)) applyFoodFromUrl(true);
    penReadyForAnim = true;
    window.addEventListener("hashchange", function () {
      if (!applyPlateFromUrl(true)) applyFoodFromUrl(true);
    });
    initMiniCalculator();

    var y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
