"use strict";

// 3 core editorial guides targeting high-opportunity Search Console queries,
// localized cleanly across uk, en, es with reciprocal hreflang and zero Russian.
module.exports = [
  // =========================================================================
  // 1. HOW TO CALCULATE BREAD UNITS
  // =========================================================================
  {
    id: "how-to-count",
    slug: {
      uk: "yak-rakhuvaty-khlibni-odynytsi",
      en: "how-to-calculate-bread-units",
      es: "como-calcular-unidades-de-pan",
    },
    datePublished: "2026-11-29",
    dateModified: "2026-11-29",
    relatedProducts: ["white-bread", "buckwheat-dry", "potato-boiled", "apple", "milk"],
    uk: {
      metaTitle: "Як рахувати хлібні одиниці: формула, етикетки та приклади | BreadUnits",
      metaDescription: "Покрокова інструкція, як правильно рахувати хлібні одиниці (ХО): формула 12 г і 10 г, розрахунок за етикеткою, побутові мірки та типові помилки.",
      eyebrow: "Практичний посібник",
      h1: "Як рахувати хлібні одиниці: покрокова інструкція",
      lead: "Формула для норми 12 г і 10 г, розрахунок за етикеткою магазинного продукту, таблиця побутових мірок на око та 5 помилок, яких легко уникнути.",
      readTime: "6 хв читання",
      quickAnswer: "Щоб порахувати хлібні одиниці, помножте вуглеводи на 100 г на вагу своєї порції, поділіть на 100 і потім поділіть на 12 (або на 10, якщо ваш лікар використовує норму 10 г). Формула: ХО = (вуглеводи / 100) × вага / 12.",
      sections: [
        {
          id: "formula",
          heading: "Формула підрахунку ХО за 3 кроки",
          html: `
            <p>Незалежно від того, рахуєте ви хліб, кашу, йогурт чи фрукт, математика завжди однакова. Вам потрібні лише два числа: <strong>вуглеводи на 100 г (або 100 мл)</strong> і <strong>вага вашої порції</strong>.</p>
            <div class="article-callout">
              <p><strong>Формула:</strong> <code>ХО = (вуглеводи в 100 г ÷ 100) × вага порції ÷ 12</code><br>Якщо ваш ендокринолог призначив систему 10 г вуглеводів = 1 ХО, просто діліть на <code>10</code> замість <code>12</code>.</p>
            </div>
            <ol>
              <li>Знайдіть рядок «Вуглеводи» на упаковці продукту або в <a href="/tablytsia-khlibnykh-odynyts/">таблиці хлібних одиниць</a>.</li>
              <li>Зважте свою порцію на кухонних вагах (у грамах або мілілітрах).</li>
              <li>Підставте обидва числа у формулу або введіть їх у <a href="/">онлайн-калькулятор ХО</a> — він усе порахує автоматично.</li>
            </ol>
          `,
        },
        {
          id: "labels",
          heading: "Як рахувати за етикеткою: 3 реальні приклади",
          html: `
            <p>Найточніший спосіб для магазинних продуктів — брати цифру вуглеводів саме з етикетки, адже рецептури різних виробників відрізняються.</p>
            <h3>Приклад 1. Шматок білого хліба (50 г)</h3>
            <p>На упаковці <a href="/produkty/bilyi-khlib/">білого хліба</a> вказано 49 г вуглеводів на 100 г. У порції 50 г буде <code>(49 ÷ 100) × 50 = 24,5 г</code> вуглеводів. Ділимо на 12: <code>24,5 ÷ 12 ≈ 2,0 ХО</code> (за норми 10 г — 2,5 ХО).</p>
            <h3>Приклад 2. Натуральний йогурт без цукру (200 г)</h3>
            <p>У <a href="/produkty/yohurt/">натуральному йогурті</a> близько 5 г вуглеводів на 100 г. У баночці 200 г виходить <code>(5 ÷ 100) × 200 = 10 г</code> вуглеводів, тобто <code>10 ÷ 12 ≈ 0,8 ХО</code> (за норми 10 г — рівно 1,0 ХО).</p>
            <h3>Приклад 3. Суха гречка перед варінням (60 г)</h3>
            <p>У <a href="/produkty/hretchka/">сухій гречці</a> 62 г вуглеводів на 100 г. Якщо зважити 60 г сухої крупи на одну порцію, це <code>(62 ÷ 100) × 60 = 37,2 г</code> вуглеводів, або <code>37,2 ÷ 12 = 3,1 ХО</code>. Після варіння крупа вбере воду й стане важчою приблизно в 2,5–3 рази, але загальна кількість ХО у вашій тарілці залишиться тією самою — 3,1 ХО.</p>
          `,
        },
        {
          id: "measures",
          heading: "Побутові мірки: як оцінити 1 ХО без ваг",
          html: `
            <p>У дорозі чи кафе ваги не завжди під рукою. Перші кілька тижнів зручно зважувати звичні порції вдома, щоб «набити око», а потім орієнтуватися за базовими мірками (для норми 12 г):</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Продукт</th><th scope="col">Приблизно 1 ХО (12 г вуглеводів)</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><a href="/produkty/bilyi-khlib/">Білий або житній хліб</a></th><td>1 скибка завтовшки ~1 см (25–30 г)</td></tr>
                  <tr><th scope="row"><a href="/produkty/kartoplia-vidvarena/">Відварена картопля</a></th><td>1 середня картоплина (75–80 г)</td></tr>
                  <tr><th scope="row">Варена каша або <a href="/produkty/makarony/">макарони</a></th><td>2 столові ложки з гіркою (50–70 г готової страви)</td></tr>
                  <tr><th scope="row"><a href="/produkty/yabluko/">Яблуко</a> або <a href="/produkty/hrusha/">груша</a></th><td>1 невеликий плід (110–120 г); середній плід 150 г ≈ 1,4 ХО</td></tr>
                  <tr><th scope="row"><a href="/produkty/banan/">Банан</a></th><td>Половина середнього банана (~60 г м’якоті без шкірки)</td></tr>
                  <tr><th scope="row"><a href="/produkty/moloko/">Молоко</a> або <a href="/produkty/kefir/">кефір</a></th><td>1 склянка (240–250 мл)</td></tr>
                  <tr><th scope="row"><a href="/produkty/apelsynovyi-sik/">Фруктовий сік</a></th><td>Половина склянки (~115–120 мл)</td></tr>
                  <tr><th scope="row"><a href="/produkty/tsukor/">Цукор</a> / <a href="/produkty/med/">мед</a></th><td>1 столова ложка без гірки цукру (12 г) або 15 г меду</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "no-count",
          heading: "Що зазвичай не рахують у хлібних одиницях",
          html: `
            <p>Не кожен продукт на тарілці дає ХО. У стандартному підрахунку не враховують продукти, де вуглеводів майже немає:</p>
            <ul>
              <li><strong>М’ясо, птиця, риба, яйця, вершкове масло та олії</strong> — за умови, що страва без панірування, кляру й солодких соусів;</li>
              <li><strong>Тверді сири та кисломолочний сир без цукру</strong> (у звичайних порціях до 100 г);</li>
              <li><strong>Більшість некрохмалистих овочів і зелені</strong>: огірки, помідори, капуста, броколі, кабачки, шпинат, листові салати, болгарський перець у стандартній порції до 150–200 г;</li>
              <li><strong>Вода, чай і чорна кава без цукру та молока.</strong></li>
            </ul>
            <p>Водночас велика порція жирної або білкової їжі (наприклад, <a href="/produkty/pitsa/">піца</a> чи шашлик із гарніром) може сповільнювати підйом глюкози й давати відкладене підвищення через 3–4 години — цю особливість варто обговорити з лікарем.</p>
          `,
        },
        {
          id: "mistakes",
          heading: "5 найчастіших помилок у підрахунку ХО",
          html: `
            <ol>
              <li><strong>Плутанина між сухою та вареною крупою.</strong> У 100 г сухої гречки чи рису ~62–74 г вуглеводів, а у 100 г готової каші — лише 15–25 г. Завжди перевіряйте, до якого стану належить цифра в таблиці.</li>
              <li><strong>Зважування фруктів зі шкіркою та кісточками.</strong> Для банана, апельсина, кавуна чи сливи рахується саме їстівна м’якоть, а не вага цілого плоду.</li>
              <li><strong>Ігнорування рідких вуглеводів.</strong> Склянка лате з молоком, кефіру або соку легко додає 1–2 ХО, які засвоюються швидше за тверду їжу.</li>
              <li><strong>Змішування норм 10 г і 12 г.</strong> Якщо ви звикли ділити на 12, а таблиця в інтернеті складена під 10 г, розбіжність сягатиме 20%. Користуйтеся однією нормою постійно.</li>
              <li><strong>Орієнтація на «кислий смак».</strong> Кисле зелене яблуко містить майже стільки ж вуглеводів, як солодке червоне — вирішальною є вага, а не відчуття солодкості.</li>
            </ol>
            <p>Також важливо враховувати не лише скільки ХО ви з’їли, а й загальний денний обсяг: читайте окремий гайд <a href="/skilky-khlibnykh-odynyts-v-den/">«Скільки хлібних одиниць можна їсти в день»</a>.</p>
          `,
        },
      ],
      faq: [
        {
          q: "Як швидко порахувати ХО з етикетки, якщо 1 ХО = 12 г?",
          a: "Помножте вуглеводи на 100 г на вагу своєї порції в грамах, поділіть на 100 (отримаєте грами вуглеводів у порції), а потім поділіть на 12. Наприклад, 50 г хліба по 49 г вуглеводів дають 24,5 г вуглеводів, тобто 2,0 ХО.",
        },
        {
          q: "Краще зважувати крупу сухою чи вже вареною?",
          a: "Найточніше зважувати крупу або макарони в сухому вигляді до приготування (якщо готуєте порцію для себе), бо кількість води при варінні завжди різна. Якщо страва вже готова на всю родину, орієнтуйтеся на табличне значення для вареного продукту.",
        },
        {
          q: "Чи потрібно віднімати клітковину з вуглеводів на українських етикетках?",
          a: "На українських та європейських етикетках харчові волокна (клітковина) зазвичай уже виведені окремим рядком і не входять у загальний рядок «Вуглеводи», тому віднімати їх не потрібно. На американських (US) етикетках клітковина входить у Total Carbohydrate.",
        },
        {
          q: "Чому в одних джерелах 1 ХО = 10 г, а в інших 12 г?",
          a: "Класична європейська школа діабетології використовує 12 г вуглеводів (історично 1 скибка хліба), а частина лікарів радить 10 г для простішого рахунку в голові. У калькуляторі BreadUnits можна обрати обидва варіанти — головне не змішувати їх.",
        },
      ],
      ctaTitle: "Порахуйте свою порцію прямо зараз",
      ctaText: "Оберіть один із 167 продуктів або введіть цифру з етикетки — калькулятор покаже точну кількість ХО та глікемічний індекс.",
    },

    en: {
      metaTitle: "How to Calculate Bread Units (BU): Formula, Labels & Examples | BreadUnits",
      metaDescription: "Step-by-step guide on how to calculate bread units (BU): 12 g vs 10 g formula, reading nutrition labels, household measures and 5 common mistakes.",
      eyebrow: "Practical guide",
      h1: "How to calculate bread units: step-by-step guide",
      lead: "The 12 g and 10 g formula, real nutrition-label examples, quick household estimates without a scale, and five common pitfalls to avoid.",
      readTime: "6 min read",
      quickAnswer: "To calculate bread units (BU), multiply carbohydrates per 100 g by your portion weight in grams, divide by 100, and then divide by 12 (or 10 if your doctor uses the 10 g norm). Formula: BU = (carbs per 100 g ÷ 100) × portion weight ÷ 12.",
      sections: [
        {
          id: "formula",
          heading: "The 3-step bread-unit formula",
          html: `
            <p>Whether you are counting bread, oatmeal, yogurt or fruit, the math is identical. You only need two values: <strong>carbs per 100 g (or 100 ml)</strong> and your <strong>portion weight</strong>.</p>
            <div class="article-callout">
              <p><strong>Formula:</strong> <code>BU = (carbs per 100 g ÷ 100) × portion weight ÷ 12</code><br>If your diabetes team uses 10 g carbs = 1 BU, divide by <code>10</code> instead of <code>12</code>.</p>
            </div>
            <ol>
              <li>Find the carbohydrate value per 100 g on the food label or in the <a href="/en/bread-unit-table/">full bread-unit table</a>.</li>
              <li>Weigh your portion on a kitchen scale (in grams or millilitres).</li>
              <li>Plug both numbers into the formula or enter them in the <a href="/en/">online BU calculator</a>.</li>
            </ol>
          `,
        },
        {
          id: "labels",
          heading: "Calculating from nutrition labels: 3 examples",
          html: `
            <p>For packaged foods, the nutrition label is always more accurate than generic tables because recipes vary across brands.</p>
            <h3>Example 1. Slice of white bread (50 g)</h3>
            <p><a href="/en/foods/white-bread/">White bread</a> lists 49 g carbs per 100 g. A 50 g portion contains <code>(49 ÷ 100) × 50 = 24.5 g</code> of carbs. Divide by 12: <code>24.5 ÷ 12 ≈ 2.0 BU</code> (2.5 BU at the 10 g norm).</p>
            <h3>Example 2. Plain unsweetened yogurt (200 g)</h3>
            <p><a href="/en/foods/yogurt/">Plain yogurt</a> has about 5 g carbs per 100 g. A 200 g cup holds <code>10 g</code> of carbs, which equals <code>10 ÷ 12 ≈ 0.8 BU</code> (1.0 BU at 10 g).</p>
            <h3>Example 3. Dry buckwheat before cooking (60 g)</h3>
            <p><a href="/en/foods/buckwheat/">Dry buckwheat</a> has 62 g carbs per 100 g. Weighing 60 g dry gives <code>37.2 g</code> of carbs, or <code>3.1 BU</code>. Cooking adds water and triples the weight, but the total bread units in your bowl stay 3.1 BU.</p>
          `,
        },
        {
          id: "measures",
          heading: "Quick household measures for 1 BU",
          html: `
            <p>When eating away from home without a scale, these rough 12 g benchmarks help estimate portions:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Food</th><th scope="col">Approx. 1 BU (12 g carbs)</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><a href="/en/foods/white-bread/">White or rye bread</a></th><td>1 slice, ~1 cm thick (25–30 g)</td></tr>
                  <tr><th scope="row"><a href="/en/foods/boiled-potato/">Boiled potato</a></th><td>1 medium potato (75–80 g)</td></tr>
                  <tr><th scope="row">Cooked grains or <a href="/en/foods/pasta/">pasta</a></th><td>2 heaped tablespoons (50–70 g cooked)</td></tr>
                  <tr><th scope="row"><a href="/en/foods/apple/">Apple</a> or <a href="/en/foods/pear/">pear</a></th><td>1 small fruit (110–120 g); medium 150 g ≈ 1.4 BU</td></tr>
                  <tr><th scope="row"><a href="/en/foods/banana/">Banana</a></th><td>Half a medium banana (~60 g peeled flesh)</td></tr>
                  <tr><th scope="row"><a href="/en/foods/milk/">Milk</a> or <a href="/en/foods/kefir/">kefir</a></th><td>1 glass (240–250 ml)</td></tr>
                  <tr><th scope="row"><a href="/en/foods/orange-juice/">Fruit juice</a></th><td>Half a glass (~115–120 ml)</td></tr>
                  <tr><th scope="row"><a href="/en/foods/sugar/">Sugar</a> / <a href="/en/foods/honey/">honey</a></th><td>1 level tablespoon sugar (12 g) or 15 g honey</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "no-count",
          heading: "Foods usually not counted in bread units",
          html: `
            <p>Foods with negligible carbohydrates are generally excluded from standard BU counting:</p>
            <ul>
              <li><strong>Meat, poultry, fish, eggs, butter and oils</strong> (without breading, batter or sweet glazes);</li>
              <li><strong>Hard cheeses and plain cottage cheese</strong> in regular portions;</li>
              <li><strong>Most non-starchy vegetables and leafy greens</strong> (cucumber, tomato, cabbage, broccoli, spinach, zucchini) in typical servings;</li>
              <li><strong>Water, unsweetened tea and black coffee.</strong></li>
            </ul>
            <p>Keep in mind that heavy fat-and-protein meals (like <a href="/en/foods/pizza/">pizza</a>) can delay glucose rises by several hours — ask your clinician how to handle mixed meals.</p>
          `,
        },
        {
          id: "mistakes",
          heading: "5 common bread-unit counting mistakes",
          html: `
            <ol>
              <li><strong>Mixing up dry and cooked weights.</strong> Dry rice or buckwheat has 62–74 g carbs/100 g, while cooked porridge has only 15–25 g.</li>
              <li><strong>Weighing fruit with peel or pit.</strong> Count edible flesh only for bananas, oranges, watermelon and plums.</li>
              <li><strong>Forgetting liquid carbs.</strong> Milk in lattes, kefir and juices add fast-absorbing carbs.</li>
              <li><strong>Switching between 10 g and 12 g tables.</strong> Mixing norms creates a 20% calculation error.</li>
              <li><strong>Judging carbs by sour taste.</strong> Tart green apples have almost as many carbs per 100 g as sweet red ones.</li>
            </ol>
            <p>Next step: see our guide on <a href="/en/daily-bread-units/">how many bread units per day</a> and how to split them across meals.</p>
          `,
        },
      ],
      faq: [
        {
          q: "How do I calculate bread units from a food label?",
          a: "Multiply carbs per 100 g by your portion weight in grams, divide by 100 to get total grams of carbs, then divide by 12 (or 10 if you use the 10 g norm).",
        },
        {
          q: "Should I weigh rice and pasta dry or cooked?",
          a: "Weighing dry before cooking is more accurate because water absorption varies. If the meal is already cooked for the whole family, use the cooked reference value.",
        },
        {
          q: "Do I subtract fiber from carbohydrates?",
          a: "On European and Ukrainian nutrition labels, fiber is listed separately from available carbohydrates, so do not subtract it. On US nutrition panels, dietary fiber is included inside Total Carbohydrate.",
        },
        {
          q: "Why do some doctors use 10 g and others 12 g per 1 BU?",
          a: "Traditional European bread-unit systems define 1 BU as 12 g of carbs (one slice of bread), while 10 g is easier for mental math. Pick the norm your doctor recommends and stick to it consistently.",
        },
      ],
      ctaTitle: "Calculate your meal portion now",
      ctaText: "Choose from 167 foods or type the exact carbs from your package label to get instant bread units and glycemic index.",
    },

    es: {
      metaTitle: "Cómo calcular las unidades de pan (UP): fórmula y ejemplos | BreadUnits",
      metaDescription: "Guía paso a paso para calcular unidades de pan (UP): fórmula de 12 g y 10 g, lectura de etiquetas, medidas caseras y 5 errores frecuentes.",
      eyebrow: "Guía práctica",
      h1: "Cómo calcular las unidades de pan paso a paso",
      lead: "Fórmula con norma de 12 g y 10 g, ejemplos reales con etiquetas, medidas caseras sin báscula y los cinco errores más habituales.",
      readTime: "6 min de lectura",
      quickAnswer: "Para calcular las unidades de pan (UP), multiplica los carbohidratos por 100 g por el peso de tu porción, divide entre 100 y después divide entre 12 (o entre 10 si tu médico usa la norma de 10 g). Fórmula: UP = (hidratos / 100) × peso / 12.",
      sections: [
        {
          id: "formula",
          heading: "La fórmula en 3 pasos",
          html: `
            <p>Tanto para pan como para cereales, yogur o fruta, el cálculo siempre usa los mismos dos datos: <strong>hidratos por 100 g (o 100 ml)</strong> y <strong>peso de la ración</strong>.</p>
            <div class="article-callout">
              <p><strong>Fórmula:</strong> <code>UP = (carbohidratos por 100 g ÷ 100) × peso de la ración ÷ 12</code><br>Si tu médico utiliza la norma de 10 g de carbohidratos = 1 UP, divide entre <code>10</code>.</p>
            </div>
            <ol>
              <li>Consulta los carbohidratos por 100 g en la etiqueta del envase o en la <a href="/es/tabla-unidades-de-pan/">tabla completa de UP</a>.</li>
              <li>Pesa tu ración en una báscula de cocina (en gramos o mililitros).</li>
              <li>Aplica la fórmula o introduce los valores en la <a href="/es/">calculadora online de UP</a>.</li>
            </ol>
          `,
        },
        {
          id: "labels",
          heading: "Cálculo con etiquetas: 3 ejemplos reales",
          html: `
            <p>En productos envasados, la etiqueta nutricional del fabricante es siempre la fuente más fiable.</p>
            <h3>Ejemplo 1. Rebanada de pan blanco (50 g)</h3>
            <p>El <a href="/es/alimentos/pan-blanco/">pan blanco</a> aporta unos 49 g de hidratos por 100 g. En 50 g hay <code>24,5 g</code> de carbohidratos: <code>24,5 ÷ 12 ≈ 2,0 UP</code> (2,5 UP con norma de 10 g).</p>
            <h3>Ejemplo 2. Yogur natural sin azúcar (200 g)</h3>
            <p>El <a href="/es/alimentos/yogur-natural/">yogur natural</a> tiene unos 5 g de hidratos por 100 g. Un envase de 200 g suma <code>10 g</code> de carbohidratos: <code>10 ÷ 12 ≈ 0,8 UP</code> (1,0 UP con norma de 10 g).</p>
            <h3>Ejemplo 3. Trigo sarraceno seco antes de cocer (60 g)</h3>
            <p>El <a href="/es/alimentos/trigo-sarraceno/">trigo sarraceno seco</a> contiene 62 g de hidratos por 100 g. En 60 g en crudo hay <code>37,2 g</code> de hidratos, es decir, <code>3,1 UP</code>. Al cocer absorberá agua y pesará más, pero tu plato seguirá teniendo 3,1 UP.</p>
          `,
        },
        {
          id: "measures",
          heading: "Medidas caseras aproximadas para 1 UP",
          html: `
            <p>Cuando comes fuera sin báscula, estas referencias (para 12 g de hidratos) sirven de guía rápida:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Alimento</th><th scope="col">Aprox. 1 UP (12 g de carbohidratos)</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><a href="/es/alimentos/pan-blanco/">Pan blanco o de centeno</a></th><td>1 rebanada de ~1 cm (25–30 g)</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/papa-hervida/">Papa hervida</a></th><td>1 papa mediana (75–80 g)</td></tr>
                  <tr><th scope="row">Cereales cocidos o <a href="/es/alimentos/pasta/">pasta</a></th><td>2 cucharadas soperas colmadas (50–70 g cocidos)</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/manzana/">Manzana</a> o <a href="/es/alimentos/pera/">pera</a></th><td>1 pieza pequeña (110–120 g); mediana de 150 g ≈ 1,4 UP</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/platano/">Plátano</a></th><td>Medio plátano mediano (~60 g sin piel)</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/leche/">Leche</a> o <a href="/es/alimentos/kefir/">kéfir</a></th><td>1 vaso (240–250 ml)</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/zumo-de-naranja/">Zumo de fruta</a></th><td>Medio vaso (~115–120 ml)</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/azucar/">Azúcar</a> / <a href="/es/alimentos/miel/">miel</a></th><td>1 cucharada rasa de azúcar (12 g) o 15 g de miel</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "no-count",
          heading: "Alimentos que no suelen contarse en UP",
          html: `
            <p>En el conteo habitual no se cuentan los alimentos con muy pocos carbohidratos:</p>
            <ul>
              <li><strong>Carnes, aves, pescados, huevos y aceites</strong> sin rebozados ni salsas azucaradas;</li>
              <li><strong>Quesos curados y requesón sin azúcar</strong> en raciones moderadas;</li>
              <li><strong>Verduras no feculentas</strong> (pepino, tomate, col, brócoli, espinaca, calabacín) en raciones normales;</li>
              <li><strong>Agua, té y café solo sin azúcar ni leche.</strong></li>
            </ul>
            <p>Recuerda que comidas ricas en grasa y proteína (como la <a href="/es/alimentos/pizza/">pizza</a>) pueden retrasar la subida de glucosa; consulta con tu endocrinólogo cómo gestionarlas.</p>
          `,
        },
        {
          id: "mistakes",
          heading: "5 errores frecuentes al contar UP",
          html: `
            <ol>
              <li><strong>Confundir peso seco y cocido.</strong> El arroz o la pasta secos tienen ~71–74 g de hidratos/100 g, mientras que cocidos rondan los 25 g.</li>
              <li><strong>Pesar la fruta con piel o hueso.</strong> Solo cuenta la pulpa comestible.</li>
              <li><strong>Olvidar los líquidos.</strong> Leche en el café, kéfir o zumos suman carbohidratos de absorción rápida.</li>
              <li><strong>Mezclar tablas de 10 g y 12 g.</strong> Genera un desfase del 20 %.</li>
              <li><strong>Guiarse por el sabor ácido.</strong> Una manzana verde ácida tiene casi los mismos hidratos por 100 g que una roja dulce.</li>
            </ol>
            <p>Continúa leyendo: <a href="/es/cuantas-unidades-de-pan-al-dia/">cuántas unidades de pan se pueden comer al día</a>.</p>
          `,
        },
      ],
      faq: [
        {
          q: "¿Cómo se calculan las UP con una etiqueta nutricional?",
          a: "Multiplica los carbohidratos por 100 g por el peso de tu porción en gramos, divide entre 100 y luego divide entre 12 (o entre 10 si usas la norma de 10 g).",
        },
        {
          q: "¿Es mejor pesar el arroz y la pasta en seco o cocidos?",
          a: "En seco antes de cocer es más preciso porque el agua absorbida varía. Si el plato ya está cocinado para toda la familia, usa el valor de alimento cocido.",
        },
        {
          q: "¿Se resta la fibra de los carbohidratos en las etiquetas europeas?",
          a: "En las etiquetas europeas la fibra aparece aparte y no está incluida en el total de hidratos de carbono, por lo que no se resta. En etiquetas de EE. UU. sí va incluida dentro de Total Carbohydrate.",
        },
        {
          q: "¿Por qué unos médicos usan 10 g y otros 12 g por 1 UP?",
          a: "La referencia europea clásica usa 12 g (una rebanada de pan), mientras que 10 g facilita el cálculo mental. Lo más importante es usar siempre la misma norma.",
        },
      ],
      ctaTitle: "Calcula tu ración ahora mismo",
      ctaText: "Elige entre 167 alimentos o introduce los carbohidratos de la etiqueta para obtener al instante las UP y el índice glucémico.",
    },
  },

  // =========================================================================
  // 2. HOW MANY BREAD UNITS PER DAY
  // =========================================================================
  {
    id: "daily-norm",
    slug: {
      uk: "skilky-khlibnykh-odynyts-v-den",
      en: "daily-bread-units",
      es: "cuantas-unidades-de-pan-al-dia",
    },
    datePublished: "2026-11-29",
    dateModified: "2026-11-29",
    relatedProducts: ["oatmeal-dry", "rye-bread", "buckwheat-dry", "apple", "kefir"],
    uk: {
      metaTitle: "Скільки хлібних одиниць можна їсти в день: норми та розподіл | BreadUnits",
      metaDescription: "Орієнтовна добова норма хлібних одиниць (ХО) для дорослих: 18–25 ХО, таблиця за рівнем активності, розподіл по прийомах їжі та приклад меню на день.",
      eyebrow: "Планування раціону",
      h1: "Скільки хлібних одиниць можна їсти в день",
      lead: "Орієнтовні добові норми ХО для дорослих, як розподілити вуглеводи між основними прийомами їжі та приклад збалансованого меню на один день.",
      readTime: "6 хв читання",
      quickAnswer: "Орієнтовна добова потреба дорослої людини у вуглеводах за рекомендаціями ЦГЗ МОЗ України становить близько 18–25 ХО на день (при помірній активності). За зниження ваги або малорухливого способу життя норму часто зменшують до 10–18 ХО, а за високої фізичної активності вона може перевищувати 25 ХО. Точну норму визначає ендокринолог.",
      sections: [
        {
          id: "daily-table",
          heading: "Орієнтовна добова норма ХО залежно від активності",
          html: `
            <p>Єдиної цифри «для всіх» не існує: потреба у вуглеводах залежить від віку, ваги, зросту, типу цукрового діабету, терапії та щоденних витрат енергії. Нижче наведено узагальнені орієнтири для дорослих (за норми 1 ХО = 12 г вуглеводів):</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Спосіб життя / мета</th><th scope="col">Орієнтир ХО на добу</th><th scope="col">Вуглеводів на добу (при 12 г)</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Зниження ваги (під наглядом лікаря)</th><td>10–14 ХО</td><td>120–168 г</td></tr>
                  <tr><th scope="row">Малорухливий / сидячий ритм</th><td>14–18 ХО</td><td>168–216 г</td></tr>
                  <tr><th scope="row">Середня щоденна активність</th><td>18–22 ХО</td><td>216–264 г</td></tr>
                  <tr><th scope="row">Висока активність / фізична праця</th><td>22–28 ХО</td><td>264–336 г</td></tr>
                </tbody>
              </table>
            </div>
            <div class="article-callout">
              <p><strong>Важливо:</strong> ці цифри — освітній орієнтир, а не призначення. Для дітей, підлітків, вагітних жінок та людей із низьковуглеводним планом харчування добова норма розраховується індивідуально з ендокринологом або дієтологом.</p>
            </div>
          `,
        },
        {
          id: "meal-split",
          heading: "Як розподілити ХО протягом дня",
          html: `
            <p>Навіть якщо добова сума в межах норми, з’їсти 10 ХО за один раз — майже гарантований різкий стрибок глюкози. У діабетології зазвичай радять рівномірний розподіл:</p>
            <ul>
              <li><strong>Сніданок:</strong> 3–5 ХО (у багатьох людей чутливість до інсуліну зранку нижча, тому зручніше обирати повільні вуглеводи);</li>
              <li><strong>Обід:</strong> 4–6 ХО (найбільший прийом їжі дня);</li>
              <li><strong>Вечеря:</strong> 3–5 ХО (бажано за 2–3 години до сну);</li>
              <li><strong>Перекуси (за потреби):</strong> по 1–2 ХО.</li>
            </ul>
            <p>Практичний орієнтир — <strong>не перевищувати 5–7 ХО за один основний прийом їжі</strong>, а половину тарілки заповнювати некрохмалистими овочами (правило тарілки: 50% овочі, 25% білок, 25% складні вуглеводи).</p>
          `,
        },
        {
          id: "t1-vs-t2",
          heading: "Діабет 1-го і 2-го типу: у чому різниця підходу",
          html: `
            <p><strong>При цукровому діабеті 1-го типу</strong> (на базис-болюсній інсулінотерапії) система ХО дає гнучкість: людина рахує кількість ХО в конкретній порції й підбирає болюсний інсулін за своїм індивідуальним вуглеводним коефіцієнтом. Жорсткого «єдиного ліміту» може не бути, проте помірні порції та стабільний режим суттєво полегшують компенсацію.</p>
            <p><strong>При цукровому діабеті 2-го типу</strong> (на дієті або таблетованих препаратах) підрахунок ХО допомагає тримати рівномірне вуглеводне навантаження протягом дня, контролювати вагу й обирати продукти з нижчим <a href="/#glycemic-index">глікемічним індексом</a>.</p>
          `,
        },
        {
          id: "sample-day",
          heading: "Приклад денного меню на ~16–17 ХО",
          html: `
            <p>Ось наочний приклад того, як виглядає розподіл хлібних одиниць за норми 12 г із продуктів нашої бази:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Прийом їжі</th><th scope="col">Страви (орієнтовна порція)</th><th scope="col">ХО</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Сніданок</th><td><a href="/produkty/vivsianka/">Вівсянка</a> 50 г сухої (2,5 ХО) + 2 яйця + овочі + <a href="/produkty/yabluko/">яблуко</a> 120 г (1,1 ХО)</td><td>3,6 ХО</td></tr>
                  <tr><th scope="row">Перекус</th><td><a href="/produkty/yohurt/">Натуральний йогурт</a> 200 г (0,8 ХО) + <a href="/produkty/polunytsia/">полуниця</a> 100 г (0,7 ХО)</td><td>1,5 ХО</td></tr>
                  <tr><th scope="row">Обід</th><td><a href="/produkty/hretchka/">Гречка</a> 60 г сухої (3,1 ХО) + куряче філе + салат + <a href="/produkty/zhytnii-khlib/">житній хліб</a> 30 г (1,1 ХО)</td><td>4,2 ХО</td></tr>
                  <tr><th scope="row">Полуденок</th><td><a href="/produkty/hrusha/">Груша</a> 135 г (1,1 ХО) + жменя горіхів (~0,3 ХО)</td><td>1,4 ХО</td></tr>
                  <tr><th scope="row">Вечеря</th><td><a href="/produkty/kartoplia-vidvarena/">Відварена картопля</a> 180 г (2,4 ХО) + запечена риба + овочі + <a href="/produkty/zhytnii-khlib/">житній хліб</a> 25 г (0,9 ХО)</td><td>3,3 ХО</td></tr>
                  <tr><th scope="row">Перед сном (за потреби)</th><td><a href="/produkty/kefir/">Кефір</a> 250 мл (1,0 ХО)</td><td>1,0 ХО</td></tr>
                </tbody>
              </table>
            </div>
            <p>Разом за день: <strong>~15,0 ХО</strong> (або ~17–18 ХО, якщо додати порцію хліба чи фруктів). Щоб точно підрахувати власний раціон, скористайтеся <a href="/">калькулятором ХО</a> та інструкцією <a href="/yak-rakhuvaty-khlibni-odynytsi/">як рахувати хлібні одиниці</a>.</p>
          `,
        },
      ],
      faq: [
        {
          q: "Скільки ХО можна з’їсти за один прийом їжі?",
          a: "Зазвичай радять обмежуватися 3–5 ХО на сніданок або вечерю та до 5–7 ХО на обід. Великі порції понад 7 ХО за один раз важче компенсувати без різкого підйому глюкози.",
        },
        {
          q: "Чи можна їсти менше 10 ХО на день?",
          a: "Низьковуглеводний раціон (менше 10–12 ХО на добу) можливий лише після узгодження з лікарем, особливо якщо ви приймаєте інсулін або препарати сульфонілсечовини, через ризик гіпоглікемії та кетозу.",
        },
        {
          q: "Чи змінюється потреба в ХО у дні тренувань?",
          a: "Так, фізичне навантаження підвищує споживання глюкози м’язами, тому в дні тренувань лікар часто рекомендує додатковий перекус на 1–2 ХО або корекцію дози інсуліну.",
        },
        {
          q: "Чи враховують перекуси в загальну добову норму ХО?",
          a: "Так, у добову кількість входять усі вуглеводні продукти й напої, включно з перекусами, фруктами, молоком у каві та соками.",
        },
      ],
      ctaTitle: "Зберіть свій денний раціон без помилок",
      ctaText: "Перевірте кількість ХО в кожній порції за допомогою калькулятора або відкрийте повну таблицю на 167 продуктів.",
    },

    en: {
      metaTitle: "How Many Bread Units Per Day: Daily Guidelines & Meal Split | BreadUnits",
      metaDescription: "Typical daily bread units (BU) for adults: 18–25 BU benchmark, activity-level table, meal distribution rules and a sample 1-day menu.",
      eyebrow: "Meal planning",
      h1: "How many bread units per day?",
      lead: "Typical daily bread-unit benchmarks by activity level, how to distribute carbs across meals, and a practical sample menu for one day.",
      readTime: "6 min read",
      quickAnswer: "For an average adult, typical daily carbohydrate guidelines correspond to roughly 18–25 BU per day (at moderate activity). For weight management or sedentary routines this is often lower (10–18 BU), while active lifestyles may require 22–28+ BU. Your exact daily target should be set with your endocrinologist or dietitian.",
      sections: [
        {
          id: "daily-table",
          heading: "Approximate daily BU guidelines by activity level",
          html: `
            <p>There is no single universal daily number — carb needs depend on age, weight, diabetes type, medication and activity. Below are general adult reference ranges (using 1 BU = 12 g carbs):</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Activity / goal</th><th scope="col">Approx. BU per day</th><th scope="col">Carbs per day (at 12 g)</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Weight reduction (clinician-guided)</th><td>10–14 BU</td><td>120–168 g</td></tr>
                  <tr><th scope="row">Sedentary / desk routine</th><td>14–18 BU</td><td>168–216 g</td></tr>
                  <tr><th scope="row">Moderate daily activity</th><td>18–22 BU</td><td>216–264 g</td></tr>
                  <tr><th scope="row">High physical activity</th><td>22–28 BU</td><td>264–336 g</td></tr>
                </tbody>
              </table>
            </div>
            <div class="article-callout">
              <p><strong>Note:</strong> These figures are educational estimates, not a prescription. Children, pregnant women and people following low-carb plans require individualized targets from a healthcare professional.</p>
            </div>
          `,
        },
        {
          id: "meal-split",
          heading: "How to spread bread units across meals",
          html: `
            <p>Spreading carbohydrates evenly helps prevent sharp post-meal spikes:</p>
            <ul>
              <li><strong>Breakfast:</strong> 3–5 BU (slower-digesting carbs often work best in the morning);</li>
              <li><strong>Lunch:</strong> 4–6 BU;</li>
              <li><strong>Dinner:</strong> 3–5 BU;</li>
              <li><strong>Snacks (if needed):</strong> 1–2 BU each.</li>
            </ul>
            <p>A common practical rule is staying under <strong>5–7 BU in a single meal</strong> and pairing carbs with non-starchy vegetables and protein (the 50% vegetables / 25% protein / 25% complex carbs plate).</p>
          `,
        },
        {
          id: "t1-vs-t2",
          heading: "Type 1 vs Type 2 diabetes",
          html: `
            <p><strong>In type 1 diabetes</strong> (basal-bolus insulin), bread units provide flexibility: you count the BU in each meal and match insulin using your personal carb-to-insulin ratio. Even so, moderate meal sizes make blood glucose easier to predict.</p>
            <p><strong>In type 2 diabetes</strong> (lifestyle or oral medications), daily BU guidelines help keep carb load consistent, support weight goals, and prioritize lower-<a href="/en/#glycemic-index">glycemic-index</a> foods.</p>
          `,
        },
        {
          id: "sample-day",
          heading: "Sample 1-day menu (~15–17 BU)",
          html: `
            <p>Here is how a balanced day looks using values from our 12 g database:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Meal</th><th scope="col">Foods (example portion)</th><th scope="col">BU</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Breakfast</th><td><a href="/en/foods/oatmeal/">Oatmeal</a> 50 g dry (2.5 BU) + 2 eggs + veggies + <a href="/en/foods/apple/">apple</a> 120 g (1.1 BU)</td><td>3.6 BU</td></tr>
                  <tr><th scope="row">Snack</th><td><a href="/en/foods/yogurt/">Plain yogurt</a> 200 g (0.8 BU) + <a href="/en/foods/strawberry/">strawberries</a> 100 g (0.7 BU)</td><td>1.5 BU</td></tr>
                  <tr><th scope="row">Lunch</th><td><a href="/en/foods/buckwheat/">Buckwheat</a> 60 g dry (3.1 BU) + chicken + salad + <a href="/en/foods/rye-bread/">rye bread</a> 30 g (1.1 BU)</td><td>4.2 BU</td></tr>
                  <tr><th scope="row">Afternoon snack</th><td><a href="/en/foods/pear/">Pear</a> 135 g (1.1 BU) + handful of nuts (~0.3 BU)</td><td>1.4 BU</td></tr>
                  <tr><th scope="row">Dinner</th><td><a href="/en/foods/boiled-potato/">Boiled potato</a> 180 g (2.4 BU) + baked fish + salad + <a href="/en/foods/rye-bread/">rye bread</a> 25 g (0.9 BU)</td><td>3.3 BU</td></tr>
                  <tr><th scope="row">Evening (optional)</th><td><a href="/en/foods/kefir/">Kefir</a> 250 ml (1.0 BU)</td><td>1.0 BU</td></tr>
                </tbody>
              </table>
            </div>
            <p>Total: <strong>~15.0 BU</strong>. Need help calculating your own portions? Read <a href="/en/how-to-calculate-bread-units/">how to calculate bread units</a>.</p>
          `,
        },
      ],
      faq: [
        {
          q: "How many bread units should I eat in one meal?",
          a: "Most guidelines suggest 3–5 BU for breakfast or dinner and up to 5–7 BU for lunch. Larger carb loads in a single sitting are harder to smooth out.",
        },
        {
          q: "Is eating under 10 BU per day safe?",
          a: "Very low-carb plans (under 10–12 BU/day) should only be started with medical supervision, especially if you use insulin or sulfonylureas, due to hypoglycemia risk.",
        },
        {
          q: "Do daily bread units change on workout days?",
          a: "Yes. Exercise increases muscle glucose uptake, so clinicians often advise adding a 1–2 BU snack or adjusting insulin doses around workouts.",
        },
        {
          q: "Do snacks and drinks count toward the daily BU total?",
          a: "Yes — every carbohydrate source counts, including fruit snacks, milk in coffee, kefir and juices.",
        },
      ],
      ctaTitle: "Plan your portions accurately",
      ctaText: "Check exact bread units for every meal in our calculator or browse the full 167-food table.",
    },

    es: {
      metaTitle: "Cuántas unidades de pan se pueden comer al día: guías | BreadUnits",
      metaDescription: "Rango orientativo diario de unidades de pan (UP) para adultos: 18–25 UP, tabla por actividad, reparto por comidas y menú de ejemplo.",
      eyebrow: "Planificación diaria",
      h1: "Cuántas unidades de pan se pueden comer al día",
      lead: "Rangos diarios orientativos según tu actividad física, cómo repartir los hidratos entre las comidas y un menú de ejemplo para un día.",
      readTime: "6 min de lectura",
      quickAnswer: "Para un adulto con actividad moderada, la referencia diaria orientativa suele situarse entre 18 y 25 UP al día. En planes de control de peso o vida sedentaria puede bajar a 10–18 UP, y con alta actividad física superar las 22–28 UP. La cifra exacta siempre debe acordarse con el endocrinólogo.",
      sections: [
        {
          id: "daily-table",
          heading: "Rangos orientativos de UP al día según actividad",
          html: `
            <p>No existe una cifra única para todo el mundo: depende de la edad, el peso, el tipo de diabetes y el gasto energético. Referencias orientativas para adultos (1 UP = 12 g):</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Actividad / objetivo</th><th scope="col">UP orientativas al día</th><th scope="col">Hidratos al día (12 g)</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Reducción de peso (bajo control médico)</th><td>10–14 UP</td><td>120–168 g</td></tr>
                  <tr><th scope="row">Rutina sedentaria</th><td>14–18 UP</td><td>168–216 g</td></tr>
                  <tr><th scope="row">Actividad moderada</th><td>18–22 UP</td><td>216–264 g</td></tr>
                  <tr><th scope="row">Actividad física intensa</th><td>22–28 UP</td><td>264–336 g</td></tr>
                </tbody>
              </table>
            </div>
            <div class="article-callout">
              <p><strong>Importante:</strong> son cifras educativas orientativas, no una pauta clínica. Niños, embarazadas y personas con dietas bajas en carbohidratos necesitan un plan individualizado.</p>
            </div>
          `,
        },
        {
          id: "meal-split",
          heading: "Cómo repartir las UP a lo largo del día",
          html: `
            <p>Distribuir los carbohidratos de forma equilibrada ayuda a evitar picos bruscos de glucosa:</p>
            <ul>
              <li><strong>Desayuno:</strong> 3–5 UP;</li>
              <li><strong>Almuerzo:</strong> 4–6 UP;</li>
              <li><strong>Cena:</strong> 3–5 UP;</li>
              <li><strong>Meriendas (si procede):</strong> 1–2 UP.</li>
            </ul>
            <p>Como norma práctica suele recomendarse <strong>no superar 5–7 UP en una sola comida</strong> y aplicar el método del plato (50 % verduras, 25 % proteína y 25 % hidratos complejos).</p>
          `,
        },
        {
          id: "t1-vs-t2",
          heading: "Diabetes tipo 1 vs diabetes tipo 2",
          html: `
            <p><strong>En diabetes tipo 1</strong> el conteo de UP ofrece flexibilidad para ajustar la insulina rápida según tu ratio individual, aunque mantener raciones moderadas facilita el control.</p>
            <p><strong>En diabetes tipo 2</strong> las UP ayudan a estabilizar la carga de carbohidratos, controlar el peso y priorizar alimentos de <a href="/es/#glycemic-index">índice glucémico</a> más bajo.</p>
          `,
        },
        {
          id: "sample-day",
          heading: "Ejemplo de menú de un día (~15–17 UP)",
          html: `
            <p>Ejemplo orientativo usando la norma de 12 g y los datos de nuestra tabla:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Comida</th><th scope="col">Alimentos (ejemplo de ración)</th><th scope="col">UP</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Desayuno</th><td><a href="/es/alimentos/avena/">Avena</a> 50 g seca (2,5 UP) + 2 huevos + verdura + <a href="/es/alimentos/manzana/">manzana</a> 120 g (1,1 UP)</td><td>3,6 UP</td></tr>
                  <tr><th scope="row">Media mañana</th><td><a href="/es/alimentos/yogur-natural/">Yogur natural</a> 200 g (0,8 UP) + <a href="/es/alimentos/fresa/">fresas</a> 100 g (0,7 UP)</td><td>1,5 UP</td></tr>
                  <tr><th scope="row">Almuerzo</th><td><a href="/es/alimentos/trigo-sarraceno/">Trigo sarraceno</a> 60 g seco (3,1 UP) + pollo + ensalada + <a href="/es/alimentos/pan-de-centeno/">pan de centeno</a> 30 g (1,1 UP)</td><td>4,2 UP</td></tr>
                  <tr><th scope="row">Merienda</th><td><a href="/es/alimentos/pera/">Pera</a> 135 g (1,1 UP) + puñado de frutos secos (~0,3 UP)</td><td>1,4 UP</td></tr>
                  <tr><th scope="row">Cena</th><td><a href="/es/alimentos/papa-hervida/">Papa hervida</a> 180 g (2,4 UP) + pescado al horno + verdura + <a href="/es/alimentos/pan-de-centeno/">pan de centeno</a> 25 g (0,9 UP)</td><td>3,3 UP</td></tr>
                  <tr><th scope="row">Noche (opcional)</th><td><a href="/es/alimentos/kefir/">Kéfir</a> 250 ml (1,0 UP)</td><td>1,0 UP</td></tr>
                </tbody>
              </table>
            </div>
            <p>Total: <strong>~15,0 UP</strong>. Aprende a calcular cada ración paso a paso en <a href="/es/como-calcular-unidades-de-pan/">cómo calcular las unidades de pan</a>.</p>
          `,
        },
      ],
      faq: [
        {
          q: "¿Cuántas UP conviene tomar en una sola comida?",
          a: "Generalmente entre 3 y 5 UP en desayuno o cena y hasta 5–7 UP en el almuerzo. Raciones mayores en una sola toma son más difíciles de compensar.",
        },
        {
          q: "¿Es seguro consumir menos de 10 UP al día?",
          a: "Un plan muy bajo en hidratos (menos de 10–12 UP/día) solo debe seguirse bajo supervisión médica, especialmente si usas insulina o sulfonilureas.",
        },
        {
          q: "¿Cambian las UP diarias los días de ejercicio?",
          a: "Sí: el ejercicio consume glucosa muscular, por lo que suele requerir un ajuste de insulina o un pequeño refuerzo de 1–2 UP según indicaciones médicas.",
        },
        {
          q: "¿Los tentempiés y bebidas cuentan en el total diario?",
          a: "Sí, cuentan todos los hidratos del día: frutas, leche del café, kéfir y zumos.",
        },
      ],
      ctaTitle: "Organiza tus raciones con precisión",
      ctaText: "Comprueba las UP de cada alimento en la calculadora o consulta la tabla completa de 167 alimentos.",
    },
  },

  // =========================================================================
  // 3. BREAD UNITS COMPLETE BEGINNER'S GUIDE
  // =========================================================================
  {
    id: "what-are-bu",
    slug: {
      uk: "khlibni-odynytsi",
      en: "bread-units-guide",
      es: "unidades-de-pan",
    },
    datePublished: "2026-11-29",
    dateModified: "2026-11-29",
    relatedProducts: ["white-bread", "rye-bread", "barley-dry", "apple", "banana"],
    uk: {
      metaTitle: "Хлібні одиниці (ХО): що це, навіщо потрібні та з чого почати | BreadUnits",
      metaDescription: "Повний гід про хлібні одиниці (ХО): що таке 1 ХО (12 г або 10 г вуглеводів), чим ХО відрізняються від калорій і глікемічного індексу та як почати підрахунок.",
      eyebrow: "Повний гід",
      h1: "Хлібні одиниці (ХО): що це і як ними користуватися",
      lead: "Просте пояснення системи хлібних одиниць для початківців: звідки взялася назва, чим ХО відрізняються від калорій і ГІ та як швидко освоїти підрахунок.",
      readTime: "5 хв читання",
      quickAnswer: "Хлібна одиниця (ХО) — це умовна міра вуглеводів у їжі, яка дорівнює 12 г засвоюваних вуглеводів (у частині методик — 10 г). Назва походить від того, що приблизно стільки вуглеводів містить одна стандартна скибка хліба вагою 25 г. Система створена, щоб швидко оцінювати порції й взаємозамінювати продукти.",
      sections: [
        {
          id: "meaning",
          heading: "Що таке 1 хлібна одиниця і чому саме «хлібна»",
          html: `
            <p>Щодня рахувати вуглеводи з точністю до грама незручно, особливо на старті після встановлення діагнозу. Тому німецькі й європейські ендокринологи запровадили просту «мірку» — <strong>1 хлібну одиницю (1 ХО)</strong>, яка відповідає одному шматочку <a href="/produkty/bilyi-khlib/">білого</a> або <a href="/produkty/zhytnii-khlib/">житнього хліба</a> (близько 25–30 г, або 12 г вуглеводів).</p>
            <p>За довідковими даними, 1 ХО без компенсації інсуліном здатна підвищити рівень глюкози в крові приблизно на <strong>1,5–2,0 ммоль/л</strong> (точна реакція індивідуальна й залежить від маси тіла та чутливості до інсуліну). Завдяки системі ХО ви легко можете замінити один продукт іншим: наприклад, 1 скибку хліба — на 1 склянку <a href="/produkty/moloko/">молока</a> або половину <a href="/produkty/banan/">банана</a>.</p>
          `,
        },
        {
          id: "12-vs-10",
          heading: "12 г чи 10 г вуглеводів: яку норму обрати",
          html: `
            <p>В Україні та більшості країн Європи традиційно використовують <strong>1 ХО = 12 г вуглеводів</strong>. Водночас частина лікарів і пацієнтів обирає <strong>10 г</strong>, тому що на 10 легко ділити в голові (наприклад, 35 г вуглеводів = 3,5 ХО).</p>
            <div class="article-callout">
              <p><strong>Головне правило:</strong> немає «правильної» чи «неправильної» норми — важливо користуватися тією, під яку ваш ендокринолог налаштував вуглеводні коефіцієнти, і не змішувати 10 г і 12 г у різних таблицях.</p>
            </div>
          `,
        },
        {
          id: "bu-gi-kcal",
          heading: "Хлібні одиниці vs Глікемічний індекс vs Калорії",
          html: `
            <p>Початківці часто плутають ці три показники. Насправді вони відповідають на три різні запитання:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Показник</th><th scope="col">На яке питання відповідає</th><th scope="col">Для чого потрібен</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Хлібні одиниці (ХО)</th><td>Скільки вуглеводів у порції?</td><td>Оцінка загального вуглеводного навантаження та дози інсуліну</td></tr>
                  <tr><th scope="row">Глікемічний індекс (ГІ)</th><td>Як швидко підніметься глюкоза?</td><td>Вибір повільніших продуктів і паузи перед їжею</td></tr>
                  <tr><th scope="row">Калорії (ккал)</th><td>Скільки енергії дає їжа (білки + жири + вуглеводи)?</td><td>Контроль маси тіла</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Наочний приклад:</strong> 1 ХО <a href="/produkty/bilyi-khlib/">білого хліба</a> (24,5 г, ГІ 75) і 1 ХО <a href="/produkty/perlivka/">перловки</a> (17,9 г сухої, ГІ 28) або <a href="/produkty/yabluko/">яблука</a> (109 г, ГІ 35) містять однакові 12 г вуглеводів, але білий хліб дасть значно швидший підйом цукру, ніж перловка чи ціле яблуко.</p>
          `,
        },
        {
          id: "start",
          heading: "З чого почати підрахунок ХО: чеклист на перший тиждень",
          html: `
            <ol>
              <li><strong>Придбайте прості електронні кухонні ваги</strong> — за 2–3 тижні ви запам’ятаєте вагу своїх звичних порцій і зможете легко оцінювати їх візуально.</li>
              <li><strong>Складіть список 15–20 своїх базових продуктів</strong> із <a href="/tablytsia-khlibnykh-odynyts/">повної таблиці ХО</a> (хліб, 2–3 улюблені каші, картопля, 3–4 фрукти, молочні продукти).</li>
              <li><strong>Навчіться читати етикетки</strong> за 10 секунд — покрокові приклади є в гайді <a href="/yak-rakhuvaty-khlibni-odynytsi/">«Як рахувати хлібні одиниці»</a>.</li>
              <li><strong>Узгодьте добовий орієнтир із лікарем</strong> — базові принципи розподілу зібрані в статті <a href="/skilky-khlibnykh-odynyts-v-den/">«Скільки хлібних одиниць можна їсти в день»</a>.</li>
            </ol>
          `,
        },
      ],
      faq: [
        {
          q: "Скільки грамів в одній хлібній одиниці?",
          a: "Одна ХО дорівнює 12 г чистих вуглеводів (або 10 г за спрощеною системою). У грамах самого продукту це різна вага: наприклад, 24,5 г білого хліба, 109 г яблука або 240 мл молока.",
        },
        {
          q: "Чи потрібні хлібні одиниці при діабеті 2-го типу?",
          a: "Так, навіть без інсуліну система ХО допомагає не переїдати вуглеводів за один прийом їжі та бачити, які продукти дають найбільше навантаження.",
        },
        {
          q: "На скільки 1 ХО підвищує цукор у крові?",
          a: "У середньому 1 некомпенсована ХО підвищує глюкозу приблизно на 1,5–2,0 ммоль/л, але реальне значення індивідуальне й залежить від ваги, активності та типу діабету.",
        },
        {
          q: "Де подивитися ХО для 167 популярних продуктів?",
          a: "Усі 167 продуктів із вуглеводами, кількістю грамів на 1 ХО та глікемічним індексом зібрані в нашій повній таблиці ХО з пошуком і фільтрами.",
        },
      ],
      ctaTitle: "Спробуйте калькулятор хлібних одиниць",
      ctaText: "Працює безкоштовно в браузері без реєстрації — підтримує 12 г і 10 г, пошук по 167 продуктах і ручний ввод з етикетки.",
    },

    en: {
      metaTitle: "Bread Units (Unit of Bread): What They Are & Beginner’s Guide | BreadUnits",
      metaDescription: "Complete beginner’s guide to bread units (BU / unit of bread): 12 g vs 10 g definition, how BU differs from glycemic index and calories, and how to start.",
      eyebrow: "Complete guide",
      h1: "Bread units (BU): what a unit of bread is and how it works",
      lead: "A clear beginner’s guide to the bread-unit system: why it is called a unit of bread, how it differs from GI and calories, and how to start counting.",
      readTime: "5 min read",
      quickAnswer: "A bread unit (BU, or unit of bread) is a practical measure equal to 12 g of digestible carbohydrates (10 g in simplified systems) — roughly the carbs in one 25 g slice of bread. It helps people with diabetes estimate meal carbohydrates quickly and swap foods with equal carb content.",
      sections: [
        {
          id: "meaning",
          heading: "What is 1 bread unit (unit of bread)?",
          html: `
            <p>Counting every single gram of carbohydrate at every meal can feel overwhelming at first. European diabetes educators introduced <strong>1 bread unit (1 BU)</strong> — roughly one slice of <a href="/en/foods/white-bread/">white</a> or <a href="/en/foods/rye-bread/">rye bread</a> (25–30 g, ~12 g of carbs) — to make meal estimation faster.</p>
            <p>As a rough educational figure, 1 uncompensated BU raises blood glucose by around <strong>1.5–2.0 mmol/L (27–36 mg/dL)</strong>, though individual response varies widely. With BU you can easily trade equivalent portions: 1 slice of bread ≈ 1 glass of <a href="/en/foods/milk/">milk</a> ≈ half a <a href="/en/foods/banana/">banana</a>.</p>
          `,
        },
        {
          id: "12-vs-10",
          heading: "12 g vs 10 g per bread unit",
          html: `
            <p>Traditional European systems define <strong>1 BU = 12 g of carbohydrates</strong>, whereas many clinicians prefer <strong>10 g</strong> because dividing by 10 in your head is effortless (35 g carbs = 3.5 BU).</p>
            <div class="article-callout">
              <p><strong>Key rule:</strong> neither norm is “better” — what matters is using the same norm your care team used to calculate your ratios, without mixing 10 g and 12 g tables.</p>
            </div>
          `,
        },
        {
          id: "bu-gi-kcal",
          heading: "Bread units vs Glycemic Index vs Calories",
          html: `
            <p>These three metrics answer three distinct questions:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Metric</th><th scope="col">Question it answers</th><th scope="col">Main use</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Bread units (BU)</th><td>How much carbohydrate is in the portion?</td><td>Carb load estimation and insulin dosing</td></tr>
                  <tr><th scope="row">Glycemic index (GI)</th><td>How fast does it raise blood glucose?</td><td>Choosing slower-digesting foods and timing</td></tr>
                  <tr><th scope="row">Calories (kcal)</th><td>How much total energy (carbs + fat + protein)?</td><td>Body-weight management</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Example:</strong> 1 BU of <a href="/en/foods/white-bread/">white bread</a> (24.5 g, GI 75) and 1 BU of <a href="/en/foods/pearl-barley/">pearl barley</a> (17.9 g dry, GI 28) or <a href="/en/foods/apple/">apple</a> (109 g, GI 35) have the exact same 12 g of carbs, yet white bread spikes glucose much faster.</p>
          `,
        },
        {
          id: "start",
          heading: "First-week beginner checklist",
          html: `
            <ol>
              <li><strong>Use a simple digital kitchen scale</strong> for 2–3 weeks to calibrate your eye on everyday portions.</li>
              <li><strong>Bookmark your top 15–20 staple foods</strong> from our <a href="/en/bread-unit-table/">167-food BU table</a>.</li>
              <li><strong>Practice reading labels</strong> with our guide <a href="/en/how-to-calculate-bread-units/">how to calculate bread units</a>.</li>
              <li><strong>Discuss your daily target</strong> with your doctor — see typical ranges in <a href="/en/daily-bread-units/">how many bread units per day</a>.</li>
            </ol>
          `,
        },
      ],
      faq: [
        {
          q: "How many grams is one unit of bread?",
          a: "One bread unit equals 12 g of carbohydrates (or 10 g in simplified systems). In food weight that varies by food: 24.5 g of white bread, 109 g of apple, or 240 ml of milk.",
        },
        {
          q: "Are bread units useful for type 2 diabetes?",
          a: "Yes. Even without insulin, tracking BU helps prevent carb overload in a single meal and highlights high-carb foods.",
        },
        {
          q: "How much does 1 BU raise blood sugar?",
          a: "Roughly 1.5–2.0 mmol/L (27–36 mg/dL) if uncompensated, though the exact rise depends on body weight, insulin sensitivity and activity.",
        },
        {
          q: "Where can I find a full bread-unit table?",
          a: "Our searchable BU table lists 167 everyday foods with carbs per 100 g, grams per 1 BU, and glycemic index.",
        },
      ],
      ctaTitle: "Try the online bread-unit calculator",
      ctaText: "Free in your browser with no sign-up — supports 12 g and 10 g norms, 167 foods, and manual label input.",
    },

    es: {
      metaTitle: "Unidades de pan (UP): qué son y guía para empezar | BreadUnits",
      metaDescription: "Guía completa sobre las unidades de pan (UP): qué es 1 UP (12 g o 10 g de carbohidratos), diferencia con calorías e índice glucémico y cómo empezar.",
      eyebrow: "Guía completa",
      h1: "Unidades de pan (UP): qué son y cómo funcionan",
      lead: "Explicación clara del sistema de unidades de pan: por qué se llaman así, en qué se diferencian del IG y las calorías y cómo empezar a contarlas.",
      readTime: "5 min de lectura",
      quickAnswer: "Una unidad de pan (UP) equivale a 12 g de carbohidratos asimilables (o 10 g en sistemas simplificados), aproximadamente lo que contiene una rebanada de pan de 25 g. Permite estimar los hidratos de una comida de forma rápida y sustituir alimentos equivalentes.",
      sections: [
        {
          id: "meaning",
          heading: "Qué es 1 unidad de pan y por qué se llama así",
          html: `
            <p>Contar cada gramo exacto de hidratos en cada comida puede resultar pesado al principio. Por eso se creó <strong>1 unidad de pan (1 UP)</strong>: una rebanada de <a href="/es/alimentos/pan-blanco/">pan blanco</a> o <a href="/es/alimentos/pan-de-centeno/">pan de centeno</a> (25–30 g ≈ 12 g de carbohidratos).</p>
            <p>De forma orientativa, 1 UP sin compensar eleva la glucosa en sangre alrededor de <strong>1,5–2,0 mmol/L (27–36 mg/dL)</strong>, aunque varía en cada persona. Con este sistema puedes intercambiar raciones equivalentes: 1 rebanada de pan ≈ 1 vaso de <a href="/es/alimentos/leche/">leche</a> ≈ medio <a href="/es/alimentos/platano/">plátano</a>.</p>
          `,
        },
        {
          id: "12-vs-10",
          heading: "12 g o 10 g de carbohidratos: qué norma usar",
          html: `
            <p>La tradición europea emplea <strong>1 UP = 12 g de carbohidratos</strong>, mientras que muchos médicos usan <strong>10 g</strong> por la facilidad del cálculo mental (35 g = 3,5 UP).</p>
            <div class="article-callout">
              <p><strong>Regla clave:</strong> utiliza siempre la misma norma que indicó tu médico y no mezcles tablas de 10 g con tablas de 12 g.</p>
            </div>
          `,
        },
        {
          id: "bu-gi-kcal",
          heading: "Unidades de pan vs Índice glucémico vs Calorías",
          html: `
            <p>Estos tres conceptos responden a preguntas distintas:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Indicador</th><th scope="col">Qué responde</th><th scope="col">Para qué sirve</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Unidades de pan (UP)</th><td>¿Cuántos hidratos hay en la ración?</td><td>Estimar carga glucémica y dosis de insulina</td></tr>
                  <tr><th scope="row">Índice glucémico (IG)</th><td>¿Con qué rapidez sube la glucosa?</td><td>Elegir alimentos de absorción más lenta</td></tr>
                  <tr><th scope="row">Calorías (kcal)</th><td>¿Cuánta energía total aporta?</td><td>Control del peso corporal</td></tr>
                </tbody>
              </table>
            </div>
            <p><strong>Ejemplo:</strong> 1 UP de <a href="/es/alimentos/pan-blanco/">pan blanco</a> (24,5 g, IG 75) y 1 UP de <a href="/es/alimentos/cebada-perlada/">cebada perlada</a> (17,9 g seca, IG 28) o <a href="/es/alimentos/manzana/">manzana</a> (109 g, IG 35) tienen los mismos 12 g de hidratos, pero el pan blanco eleva la glucosa mucho más rápido.</p>
          `,
        },
        {
          id: "start",
          heading: "Checklist para tu primera semana",
          html: `
            <ol>
              <li><strong>Usa una báscula de cocina</strong> durante 2–3 semanas para acostumbrar la vista a tus raciones habituales.</li>
              <li><strong>Identifica tus 15–20 alimentos básicos</strong> en la <a href="/es/tabla-unidades-de-pan/">tabla de 167 alimentos</a>.</li>
              <li><strong>Practica con etiquetas</strong> siguiendo la guía <a href="/es/como-calcular-unidades-de-pan/">cómo calcular las unidades de pan</a>.</li>
              <li><strong>Acuerda tu objetivo diario con tu médico</strong> — consulta los rangos en <a href="/es/cuantas-unidades-de-pan-al-dia/">cuántas unidades de pan al día</a>.</li>
            </ol>
          `,
        },
      ],
      faq: [
        {
          q: "¿Cuántos gramos son una unidad de pan?",
          a: "Una UP son 12 g de carbohidratos (o 10 g según la norma). En peso del alimento equivale, por ejemplo, a 24,5 g de pan blanco, 109 g de manzana o 240 ml de leche.",
        },
        {
          q: "¿Sirven las unidades de pan en la diabetes tipo 2?",
          a: "Sí: incluso sin insulina ayudan a repartir mejor los carbohidratos del día y evitar excesos en una sola comida.",
        },
        {
          q: "¿Cuánto sube el azúcar 1 unidad de pan?",
          a: "Aproximadamente 1,5–2,0 mmol/L (27–36 mg/dL) sin compensar, aunque varía según cada persona.",
        },
        {
          q: "¿Dónde consultar una tabla completa de UP?",
          a: "En nuestra tabla de 167 alimentos con búsqueda, filtros por categoría e índice glucémico.",
        },
      ],
      ctaTitle: "Prueba la calculadora de unidades de pan",
      ctaText: "Gratuita en tu navegador y sin registro: soporta 12 g y 10 g, 167 alimentos y entrada manual desde etiquetas.",
    },
  },
  ...require("./articles-data-2"),
];
