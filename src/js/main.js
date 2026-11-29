/* Bread Units Calculator - app logic (vanilla JS, no dependencies).
   Bundled by gulp: foods.js + i18n.js + main.js -> build/js/scripts.min.js */
(function () {
  "use strict";

  var LANGS = ["uk", "en", "es"];
  var DEFAULT_LANG = "uk";
  var I18N = window.BUC_I18N || {};
  var FOODS = window.BUC_FOODS || [];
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
    norm: 12, // grams of carbohydrates per 1 XE - original calculator used 10 or 12
    mode: "food" // "food" = pick from list, "manual" = type carbs per 100 g
  };

  function $(s, c) { return (c || document).querySelector(s); }
  function $all(s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); }
  function t(key) {
    var d = I18N[state.lang] || I18N[DEFAULT_LANG] || {};
    if (key in d) return d[key];
    return (I18N[DEFAULT_LANG] && I18N[DEFAULT_LANG][key]) || key;
  }
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function read(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function num(v) { return parseFloat(String(v == null ? "" : v).replace(",", ".")); }

  /* ---------------- i18n ---------------- */
  function hasI18n() {
    return Boolean(I18N && (I18N[state.lang] || I18N[DEFAULT_LANG]));
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;

    if (hasI18n()) {
      $all("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
      $all("[data-i18n-html]").forEach(function (el) { el.innerHTML = t(el.getAttribute("data-i18n-html")); });
      $all("[data-i18n-attr]").forEach(function (el) {
        el.getAttribute("data-i18n-attr").split(",").forEach(function (pair) {
          var p = pair.split(":");
          if (p.length === 2) el.setAttribute(p[0].trim(), t(p[1].trim()));
        });
      });
    }

    updateLangSwitch();

    if ($("#calculator")) {
      setMeta('meta[property="og:locale"]', "content", { uk: "uk_UA", en: "en_US", es: "es_ES" }[state.lang]);
      rebuildFoodOptions();
    }

    if ($("#food-tbody")) {
      updateTableNorm();
      rebuildTable();
    }
  }
  function setMeta(sel, attr, val) { var el = $(sel); if (el && val) el.setAttribute(attr, val); }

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
    "unidades-de-pan": { uk: "khlibni-odynytsi", en: "bread-units-guide" }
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

  /* ---------------- food select ---------------- */
  function foodName(f) { return (f.name && (f.name[state.lang] || f.name.en)) || f.id; }

  function rebuildFoodOptions() {
    var select = $("#calc-food");
    if (!select) return;
    var current = select.value;
    select.innerHTML = "";

    var ph = document.createElement("option");
    ph.value = "";
    ph.textContent = t("calc.food.placeholder");
    select.appendChild(ph);

    CATS.forEach(function (cat) {
      var items = FOODS.filter(function (f) { return f.cat === cat; });
      if (!items.length) return;
      var g = document.createElement("optgroup");
      g.label = t("cat." + cat);
      items.sort(function (a, b) { return foodName(a).localeCompare(foodName(b), state.lang); });
      items.forEach(function (f) {
        var o = document.createElement("option");
        o.value = f.id;
        o.textContent = foodName(f);
        g.appendChild(o);
      });
      select.appendChild(g);
    });

    if (current && FOODS.some(function (f) { return f.id === current; })) select.value = current;
  }

  function getFood(id) {
    return FOODS.filter(function (f) { return f.id === id; })[0] || null;
  }

  /* ---------------- calculation ----------------
   * Original project formula, unchanged:
   *     XE = (carbsPer100 / 100) * portionWeight / norm
   */
  function computeXE(carbsPer100, weight, norm) {
    return (carbsPer100 / 100) * weight / norm;
  }

  function fmt(n) { return n.toFixed(1).replace(".", state.lang === "en" ? "." : ","); }
  function num1(n) { return String(Math.round(n * 10) / 10).replace(".", state.lang === "en" ? "." : ","); }

  var animId = null;
  function animateResult(target) {
    var el = $("#calc-result-value");
    if (!el) return;
    if (animId) cancelAnimationFrame(animId);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = fmt(target); return; }
    var start = performance.now();
    var from = parseFloat(String(el.textContent).replace(",", ".")) || 0;
    var dur = 450;
    function step(now) {
      var p = Math.min(1, (now - start) / dur);
      var e = 1 - Math.pow(1 - p, 3);
      el.textContent = fmt(from + (target - from) * e);
      if (p < 1) animId = requestAnimationFrame(step);
    }
    animId = requestAnimationFrame(step);
  }

  function showError(msg) {
    var box = $("#calc-error");
    if (!box) return;
    box.textContent = msg || "";
    box.hidden = !msg;
  }

  // carbs per 100 g for the current mode (from the food list, or typed manually)
  function currentInputs() {
    var weight = num(($("#calc-weight") || {}).value);
    var carbs;
    if (state.mode === "food") {
      var f = getFood((($("#calc-food") || {}).value));
      carbs = f ? f.carbs : NaN;
    } else {
      carbs = num(($("#calc-carbs") || {}).value);
    }
    return { carbs: carbs, weight: weight };
  }

  function inputsValid(v) {
    return !isNaN(v.carbs) && v.carbs >= 1 && v.carbs <= 100 && !isNaN(v.weight) && v.weight > 0;
  }

  function calculate() {
    var v = currentInputs();

    if (state.mode === "food" && !getFood((($("#calc-food") || {}).value))) {
      showError(t("calc.error.food")); return;
    }
    if (isNaN(v.carbs) || v.carbs < 1 || v.carbs > 100) { showError(t("calc.error.carbs")); return; }
    if (isNaN(v.weight) || v.weight <= 0) { showError(t("calc.error.weight")); return; }
    showError("");

    var xe = computeXE(v.carbs, v.weight, state.norm);
    if (!isFinite(xe)) return;

    var card = $("#calc-result");
    card.classList.remove("is-empty");
    card.classList.add("is-active", "pop");
    setTimeout(function () { card.classList.remove("pop"); }, 320);
    animateResult(xe);

    var f = $("#calc-formula");
    f.textContent = t("calc.formula")
      .replace("{carbs}", num1(v.carbs))
      .replace("{weight}", num1(v.weight))
      .replace("{norm}", state.norm)
      .replace("{result}", fmt(xe));
    f.hidden = false;

    showGiForSelectedFood();
  }

  // GI note under the result, shown only when a listed food with a GI is selected
  function showGiForSelectedFood() {
    var el = $("#calc-gi");
    if (!el) return;
    var food = state.mode === "food" ? getFood((($("#calc-food") || {}).value)) : null;
    var band = food ? giBand(food.gi) : null;
    if (!band) { el.hidden = true; return; }
    el.className = "result__gi result__gi--" + band;
    el.textContent = t("calc.gi.label") + " " + food.gi + " · " + t("gi." + band);
    el.hidden = false;
  }

  function recalcIfActive() {
    if ($("#calc-result") && $("#calc-result").classList.contains("is-active") && inputsValid(currentInputs())) {
      calculate();
    }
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

    // carry the value across: fill the manual field from the selected food
    if (state.mode === "manual") {
      var f = getFood((($("#calc-food") || {}).value));
      var c = $("#calc-carbs");
      if (f && c && !num(c.value)) c.value = f.carbs;
    }

    showError("");
    recalcIfActive();
  }

  function resetCalc() {
    ["#calc-food", "#calc-carbs", "#calc-weight"].forEach(function (s) { var el = $(s); if (el) el.value = ""; });
    showError("");
    var card = $("#calc-result");
    if (card) { card.classList.add("is-empty"); card.classList.remove("is-active"); }
    var val = $("#calc-result-value"); if (val) val.textContent = "0.0";
    var f = $("#calc-formula"); if (f) f.hidden = true;
    var gi = $("#calc-gi"); if (gi) gi.hidden = true;
    var food = $("#calc-food"); if (food) food.focus();
  }

  /* ---------------- food table ---------------- */
  // band for a numeric GI: "low" (<=55) | "mid" (56-69) | "high" (>=70) | null
  function giBand(gi) {
    if (gi == null || isNaN(gi)) return null;
    if (gi <= 55) return "low";
    if (gi <= 69) return "mid";
    return "high";
  }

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
    if (!tbody || !FOODS.length) return;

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

    var lead = $('#food-table [data-i18n^="table.lead"]');
    if (lead && lead.textContent) {
      lead.textContent = lead.textContent.replace(/\b(?:10|12)(\s*(?:г|g)\b)/, state.norm + "$1");
    }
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

  // build a row of single-select filter chips inside `selector`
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
    var select = $("#calc-food"); if (select) select.value = id;
    var carbs = $("#calc-carbs"); if (carbs) carbs.value = food.carbs;
    var weight = $("#calc-weight");
    if (weight && !num(weight.value)) weight.value = food.piece || 100;
    calculate();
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
    var select = $("#calc-food");
    if (!select) return;
    var id = readFoodIdFromUrl();
    if (!id || !getFood(id)) return;
    var food = getFood(id);
    select.value = id;
    var carbs = $("#calc-carbs"); if (carbs) carbs.value = food.carbs;
    var weight = $("#calc-weight");
    if (weight && !num(weight.value)) weight.value = food.piece || 100;
    setMode("food");
    calculate();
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
        norm = parseInt(btn.getAttribute("data-mini-norm"), 10) === 10 ? 10 : 12;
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

  function initAppBanner() {
    var bar = $("#app-banner");
    if (!bar || read(APP_BANNER_KEY) === "closed") return;

    // Reserve space under the footer so the bar never covers its last line.
    function syncPadding() {
      document.body.style.paddingBottom = bar.classList.contains("is-open") ? bar.offsetHeight + "px" : "";
    }

    function close() {
      store(APP_BANNER_KEY, "closed");
      bar.classList.remove("is-open");
      syncPadding();
      var done = function () { bar.hidden = true; };
      bar.addEventListener("transitionend", done, { once: true });
      setTimeout(done, 700); // fallback when transitions are disabled
    }

    setTimeout(function () {
      bar.hidden = false;
      // next frame, so the slide-in transition starts from the hidden state
      requestAnimationFrame(function () {
        requestAnimationFrame(function () {
          bar.classList.add("is-open");
          syncPadding();
        });
      });
    }, APP_BANNER_DELAY);

    $("#app-banner-close").addEventListener("click", close);
    // Going to the store counts as "seen" — don't nag afterwards.
    $("#app-banner-link").addEventListener("click", close);
    window.addEventListener("resize", syncPadding);
  }

  /* ---------------- init ---------------- */
  function init() {
    var savedTheme = read("buc-theme");
    if (savedTheme) state.theme = savedTheme;
    else if (window.matchMedia("(prefers-color-scheme: dark)").matches) state.theme = "dark";
    applyTheme();

    state.lang = detectLangFromPath();
    $all("a.brand").forEach(function (a) { a.setAttribute("href", state.lang === DEFAULT_LANG ? "/" : "/" + state.lang + "/"); });

    var savedNorm = parseInt(read("buc-norm"), 10);
    if (savedNorm === 10 || savedNorm === 12) state.norm = savedNorm;

    var savedMode = read("buc-mode");
    state.mode = savedMode === "manual" ? "manual" : "food";

    var themeBtn = $("#theme-toggle");
    if (themeBtn) themeBtn.addEventListener("click", function () {
      setTheme(state.theme === "dark" ? "light" : "dark");
    });

    initLangSwitch();

    $all("[data-set-norm]").forEach(function (btn) {
      var n = parseInt(btn.getAttribute("data-set-norm"), 10) === 10 ? 10 : 12;
      var isInitial = n === state.norm;
      btn.classList.toggle("is-active", isInitial);
      btn.setAttribute("aria-pressed", isInitial ? "true" : "false");
      btn.addEventListener("click", function () {
        state.norm = n;
        store("buc-norm", String(n));
        $all("[data-set-norm]").forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        updateTableNorm();
        recalcIfActive();
      });
    });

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
    setMode(state.mode);

    var food = $("#calc-food");
    if (food) food.addEventListener("change", function () {
      showError("");
      recalcIfActive();
    });

    var form = $("#calc-form");
    if (form) form.addEventListener("submit", function (e) { e.preventDefault(); calculate(); });
    var resetBtn = $("#calc-reset");
    if (resetBtn) resetBtn.addEventListener("click", resetCalc);

    // carbohydrates per 100 g: keep within 1-100
    var carbsEl = $("#calc-carbs");
    if (carbsEl) carbsEl.addEventListener("input", function () {
      var n = num(carbsEl.value);
      if (!isNaN(n) && n > 100) carbsEl.value = "100";
      recalcIfActive();
    });

    // portion weight: digits only, at most 4
    var weightEl = $("#calc-weight");
    if (weightEl) weightEl.addEventListener("input", function () {
      var trimmed = weightEl.value.replace(/\D/g, "").slice(0, 4);
      if (weightEl.value !== trimmed) weightEl.value = trimmed;
      recalcIfActive();
    });

    var search = $("#table-search");
    if (search) search.addEventListener("input", rebuildTable);

    var printBtn = $("#table-print");
    if (printBtn) printBtn.addEventListener("click", function () { window.print(); });

    var tbody = $("#food-tbody");
    if (tbody) tbody.addEventListener("click", function (e) {
      var b = e.target.closest("[data-use]");
      if (b) useFoodInCalculator(b.getAttribute("data-use"));
    });

    buildTableFilters();
    initMenu();
    initReveal();
    initBackToCalc();
    initAppBanner();
    applyI18n();
    applyFoodFromUrl(true);
    window.addEventListener("hashchange", function () { applyFoodFromUrl(true); });
    initMiniCalculator();

    var y = $("#year");
    if (y) y.textContent = new Date().getFullYear();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();
