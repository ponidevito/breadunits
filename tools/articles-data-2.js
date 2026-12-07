"use strict";

// 4 additional high-intent editorial guides (GI/GL, 0 BU foods, complex dishes, 10/12/15 g norms),
// localized across uk, en, es with reciprocal hreflang and verified internal product links.
module.exports = [
  // =========================================================================
  // 4. GLYCEMIC INDEX AND GLYCEMIC LOAD (GI & GL)
  // =========================================================================
  {
    id: "gi-and-gl",
    slug: {
      uk: "hlikemichnyi-indeks-i-navantazhennia",
      en: "glycemic-index-and-load",
      es: "indice-y-carga-glucemica",
    },
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    relatedProducts: ["watermelon", "white-bread", "potato-boiled", "barley-dry", "orange", "banana"],
    uk: {
      metaTitle: "Глікемічний індекс (ГІ) і глікемічне навантаження (ГН): як поєднувати з ХО | BreadUnits",
      metaDescription: "Що таке глікемічний індекс (ГІ) і глікемічне навантаження (ГН), формула розрахунку, таблиця прикладів (чому кавун має ГІ 72, але низьке ГН) та практичні поради.",
      eyebrow: "Швидкість підйому цукру",
      h1: "Глікемічний індекс і глікемічне навантаження: як поєднувати їх із ХО",
      lead: "Чому два продукти на 1 ХО піднімають глюкозу з різною швидкістю, чим ГН точніше за ГІ на прикладі кавуна й білого хліба та як знизити глікемічний відгук страви.",
      readTime: "7 хв читання",
      quickAnswer: "Хлібні одиниці показують кількість вуглеводів у порції, глікемічний індекс (ГІ) — швидкість їхнього засвоєння (0–100), а глікемічне навантаження (ГН = ГІ × вуглеводи в порції ÷ 100) об’єднує обидва показники й показує реальний вплив конкретної порції на рівень глюкози.",
      sections: [
        {
          id: "gi-vs-gl",
          heading: "У чому різниця між ХО, ГІ та ГН",
          html: `
            <p>Коли люди вперше починають рахувати <a href="/khlibni-odynytsi/">хлібні одиниці</a>, часто виникає подив: 1 ХО <a href="/produkty/bilyi-khlib/">білого хліба</a> і 1 ХО <a href="/produkty/perlivka/">перловки</a> містять однакові 12 г вуглеводів, але через годину глюкометр показує зовсім різні цифри. Причина — у швидкості всмоктування, яку описують ГІ та ГН.</p>
            <ul>
              <li><strong>Хлібна одиниця (ХО)</strong> відповідає на запитання <em>«скільки вуглеводів у тарілці?»</em> (1 ХО = 12 г або 10 г вуглеводів).</li>
              <li><strong>Глікемічний індекс (ГІ)</strong> відповідає на запитання <em>«як швидко вуглеводи з цього продукту перетворяться на глюкозу в крові?»</em> за шкалою від 0 до 100 (де 100 — чиста глюкоза).</li>
              <li><strong>Глікемічне навантаження (ГН)</strong> поєднує якість і кількість: воно враховує і швидкість (ГІ), і реальну кількість вуглеводів у вашій порції.</li>
            </ul>
            <div class="article-callout">
              <p><strong>Формула ГН:</strong> <code>ГН = (ГІ × грами вуглеводів у порції) ÷ 100</code><br>В оновленому <a href="/">калькуляторі BreadUnits</a> ГІ та ГН для порції або всієї тарілки розраховуються автоматично разом із ХО.</p>
            </div>
          `,
        },
        {
          id: "scales",
          heading: "Шкали низького, середнього та високого ГІ і ГН",
          html: `
            <p>Міжнародна класифікація (Університет Сіднея) ділить обидва показники на три зрозумілі зони:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Рівень</th><th scope="col">Глікемічний індекс (ГІ)</th><th scope="col">Глікемічне навантаження (ГН) на порцію</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Низький</th><td>55 і менше</td><td>10 і менше</td></tr>
                  <tr><th scope="row">Середній</th><td>56 – 69</td><td>11 – 19</td></tr>
                  <tr><th scope="row">Високий</th><td>70 і більше</td><td>20 і більше</td></tr>
                </tbody>
              </table>
            </div>
            <p>Орієнтовне добове ГН для збалансованого раціону часто оцінюють у межах до 80–100 одиниць, але індивідуальні цілі залежать від типу діабету, терапії та рекомендацій вашого ендокринолога.</p>
          `,
        },
        {
          id: "watermelon-paradox",
          heading: "Парадокс кавуна: чому самого ГІ недостатньо",
          html: `
            <p>Найвідоміший приклад, чому не варто дивитися лише на таблицю ГІ, — це <a href="/produkty/kavun/">кавун</a>. Його глікемічний індекс високий — <strong>72</strong>. Через це багато людей повністю виключають кавун із раціону.</p>
            <p>Проте кавун на 90% складається з води й містить лише <strong>8 г вуглеводів на 100 г</strong>. У звичайній скибці 150 г (1 ХО) — всього 12 г вуглеводів, отже глікемічне навантаження становить <code>72 × 12 ÷ 100 = 8,6</code> — це <strong>низьке ГН</strong>!</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Продукт (типова порція)</th><th scope="col">Вуглеводи</th><th scope="col">ГІ</th><th scope="col">ГН порції</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><a href="/produkty/kavun/">Кавун</a> (150 г м’якоті)</th><td>12 г (1,0 ХО)</td><td>72 (високий)</td><td><strong>8,6</strong> (низьке)</td></tr>
                  <tr><th scope="row"><a href="/produkty/apelsyn/">Апельсин</a> (180 г м’якоті)</th><td>14,4 г (1,2 ХО)</td><td>43 (низький)</td><td><strong>6,2</strong> (низьке)</td></tr>
                  <tr><th scope="row"><a href="/produkty/bilyi-khlib/">Білий хліб</a> (60 г, 2 скибки)</th><td>29,4 г (2,5 ХО)</td><td>75 (високий)</td><td><strong>22,1</strong> (високе)</td></tr>
                  <tr><th scope="row"><a href="/produkty/kartoplia-vidvarena/">Відварена картопля</a> (200 г)</th><td>32 г (2,7 ХО)</td><td>78 (високий)</td><td><strong>25,0</strong> (високе)</td></tr>
                  <tr><th scope="row"><a href="/produkty/perlivka/">Перлова крупа</a> (60 г сухої)</th><td>40,2 г (3,4 ХО)</td><td>28 (низький)</td><td><strong>11,3</strong> (середнє)</td></tr>
                  <tr><th scope="row"><a href="/produkty/banan/">Банан</a> (120 г без шкірки)</th><td>25,2 г (2,1 ХО)</td><td>51 (низький)</td><td><strong>12,9</strong> (середнє)</td></tr>
                </tbody>
              </table>
            </div>
            <p>Порівняйте дві верхні та дві середні позиції: порція кавуна за реальним впливом на цукор м’якша за дві скибки білого хліба, хоча їхній ГІ майже однаковий. Усі значення ГІ зібрані в <a href="/tablytsia-khlibnykh-odynyts/">повній таблиці ХО на 167 продуктів</a>.</p>
          `,
        },
        {
          id: "how-to-lower-gi",
          heading: "5 способів знизити глікемічний відгук без заборон",
          html: `
            <p>ГІ продукту не висічений у камені — на швидкість підйому глюкози сильно впливає те, як ви приготували й з чим з’їли страву:</p>
            <ol>
              <li><strong>Додавайте клітковину, білок і корисні жири.</strong> Салат із зелені, шматок риби, курятини, яйце або ложка оливкової олії сповільнюють спорожнення шлунка. Особливо добре працює порядок: спершу овочі й білок, потім гарнір.</li>
              <li><strong>Не переварюйте крупи та пасту.</strong> <a href="/produkty/makarony/">Макарони</a> al dente мають ГІ близько 45–50, тоді як розварені — вище 65. Те саме стосується <a href="/produkty/vivsianka/">вівсянки</a>: цільнозернова плющена крупа працює спокійніше за пластівці швидкого приготування.</li>
              <li><strong>Охолодження крохмалю (резистентний крохмаль).</strong> Відварена картопля або рис, які охололи в холодильнику (наприклад, у салаті чи розігріті наступного дня), дають нижчий пік глюкози, ніж гаряче пюре.</li>
              <li><strong>Цілий фрукт замість соку.</strong> <a href="/produkty/apelsyn/">Цілий апельсин</a> містить клітковину перетинок (ГІ 43), а <a href="/produkty/apelsynovyi-sik/">апельсиновий сік</a> позбавлений клітковини й концентрує вуглеводи з 2–3 плодів у склянці.</li>
              <li><strong>Додавайте кислинку.</strong> Оцтова або лимонна заправка в салаті чи страві помірно сповільнює розщеплення крохмалю.</li>
            </ol>
          `,
        },
        {
          id: "when-high-gi-helps",
          heading: "Коли високий ГІ справді потрібен",
          html: `
            <p>Високий ГІ — не абсолютне зло. Для людей на інсулінотерапії швидкі вуглеводи з високим ГІ (глюкоза в таблетках, <a href="/produkty/tsukor/">цукор</a>, <a href="/produkty/med/">мед</a>, солодкий сік) є незамінним інструментом для <strong>купірування гіпоглікемії</strong>, коли потрібно швидко підняти цукор за 10–15 хвилин.</p>
            <p>А от для щоденних основних прийомів їжі перевага продуктів із низьким і середнім ГІ/ГН допомагає уникати різких «гойдалок» глюкози після їжі. Конкретну стратегію пауз і поєднань завжди узгоджуйте зі своїм лікарем.</p>
          `,
        },
      ],
      faq: [
        {
          q: "Що важливіше при діабеті: ХО, ГІ чи ГН?",
          a: "Базою для оцінки порції залишаються вуглеводи (ХО), бо саме їхня кількість визначає загальний обсяг глюкози. ГІ та ГН доповнюють картину: вони підказують, наскільки швидко й круто зросте цукор після конкретної страви.",
        },
        {
          q: "Чому в таблиці ГІ у деяких продуктів зазначено «немає даних»?",
          a: "ГІ вимірюють у лабораторних тестах, даючи учасникам порцію на 50 г засвоюваних вуглеводів. Для некрохмалистих овочів, м’яса чи сиру це неможливо або неінформативно, тому в довідниках коректніше вказувати «немає даних».",
        },
        {
          q: "Чи змінюється ГІ банана залежно від стиглості?",
          a: "Так. Зеленуватий банан містить більше резистентного крохмалю і має ГІ близько 42–45, а дуже стиглий із темними цятками — до 58–62, оскільки частина крохмалю вже перейшла в прості цукри.",
        },
        {
          q: "Чи знижує жир ГІ картоплі фрі та піци?",
          a: "Жир справді сповільнює початковий пік глюкози (тому ГІ картоплі фрі ~63 нижчий, ніж у гарячої відвареної ~78), але велика кількість жиру може спричинити тривале відкладене підвищення цукру через 3–5 годин.",
        },
      ],
      ctaTitle: "Перевірте ХО, ГІ та ГН своєї страви",
      ctaText: "Зберіть порцію або цілу тарілку в калькуляторі BreadUnits — він миттєво порахує сумарні ХО, середній ГІ та глікемічне навантаження.",
    },

    en: {
      metaTitle: "Glycemic Index (GI) & Glycemic Load (GL): Combining Them With BU | BreadUnits",
      metaDescription: "What glycemic index (GI) and glycemic load (GL) mean, how to calculate GL, why watermelon has GI 72 yet low GL, and 5 practical ways to flatten post-meal spikes.",
      eyebrow: "Blood sugar speed",
      h1: "Glycemic index and glycemic load: how to use them alongside bread units",
      lead: "Why two 1 BU portions can raise blood glucose at very different speeds, why GL beats GI alone on real meals, and five evidence-based ways to soften post-meal spikes.",
      readTime: "7 min read",
      quickAnswer: "Bread units measure how much carbohydrate is in your portion, glycemic index (GI, 0–100) measures how fast it digests, and glycemic load (GL = GI × grams of carbs in the portion ÷ 100) combines both to reflect the real glucose impact of the portion you actually eat.",
      sections: [
        {
          id: "gi-vs-gl",
          heading: "How BU, GI, and GL work together",
          html: `
            <p>Once you start counting <a href="/en/bread-units-guide/">bread units</a>, you quickly notice something puzzling: 1 BU of <a href="/en/foods/white-bread/">white bread</a> and 1 BU of <a href="/en/foods/pearl-barley/">pearl barley</a> both contain 12 g of carbohydrate, yet your blood sugar curve an hour later looks completely different. That gap is explained by GI and GL.</p>
            <ul>
              <li><strong>Bread units (BU)</strong> answer <em>“how much carbohydrate is on my plate?”</em> (1 BU = 12 g or 10 g carbs).</li>
              <li><strong>Glycemic index (GI)</strong> answers <em>“how fast does this carbohydrate raise blood glucose?”</em> on a 0–100 scale (pure glucose = 100).</li>
              <li><strong>Glycemic load (GL)</strong> combines speed and portion size so you see the realistic impact of the serving in front of you.</li>
            </ul>
            <div class="article-callout">
              <p><strong>GL formula:</strong> <code>GL = (GI × grams of carbs in portion) ÷ 100</code><br>In the updated <a href="/en/">BreadUnits calculator</a>, both GI and GL update live for single foods and full meal plates.</p>
            </div>
          `,
        },
        {
          id: "scales",
          heading: "Low, medium, and high GI and GL ranges",
          html: `
            <p>The University of Sydney international standard groups GI and per-serving GL into three tiers:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Tier</th><th scope="col">Glycemic index (GI)</th><th scope="col">Glycemic load (GL) per serving</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Low</th><td>55 or less</td><td>10 or less</td></tr>
                  <tr><th scope="row">Medium</th><td>56 – 69</td><td>11 – 19</td></tr>
                  <tr><th scope="row">High</th><td>70 or more</td><td>20 or more</td></tr>
                </tbody>
              </table>
            </div>
            <p>A typical daily GL target is often cited around 80–100 for general nutrition, though individual diabetes targets depend on therapy, activity, and your clinician’s plan.</p>
          `,
        },
        {
          id: "watermelon-paradox",
          heading: "The watermelon paradox: why GI alone misleads",
          html: `
            <p>The classic illustration of why GI without portion context can mislead is <a href="/en/foods/watermelon/">watermelon</a>. Its GI is high — <strong>72</strong> — so many people assume it is strictly off-limits.</p>
            <p>Yet watermelon is over 90% water and has only <strong>8 g of carbs per 100 g</strong>. A 150 g slice (1 BU) provides 12 g of carbohydrate, giving a GL of <code>72 × 12 ÷ 100 = 8.6</code> — squarely in the <strong>low GL</strong> zone.</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Food (typical serving)</th><th scope="col">Carbs</th><th scope="col">GI</th><th scope="col">Serving GL</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><a href="/en/foods/watermelon/">Watermelon</a> (150 g flesh)</th><td>12 g (1.0 BU)</td><td>72 (high)</td><td><strong>8.6</strong> (low)</td></tr>
                  <tr><th scope="row"><a href="/en/foods/orange/">Orange</a> (180 g peeled)</th><td>14.4 g (1.2 BU)</td><td>43 (low)</td><td><strong>6.2</strong> (low)</td></tr>
                  <tr><th scope="row"><a href="/en/foods/white-bread/">White bread</a> (60 g, 2 slices)</th><td>29.4 g (2.5 BU)</td><td>75 (high)</td><td><strong>22.1</strong> (high)</td></tr>
                  <tr><th scope="row"><a href="/en/foods/boiled-potato/">Boiled potato</a> (200 g)</th><td>32 g (2.7 BU)</td><td>78 (high)</td><td><strong>25.0</strong> (high)</td></tr>
                  <tr><th scope="row"><a href="/en/foods/pearl-barley/">Pearl barley</a> (60 g dry)</th><td>40.2 g (3.4 BU)</td><td>28 (low)</td><td><strong>11.3</strong> (medium)</td></tr>
                  <tr><th scope="row"><a href="/en/foods/banana/">Banana</a> (120 g peeled)</th><td>25.2 g (2.1 BU)</td><td>51 (low)</td><td><strong>12.9</strong> (medium)</td></tr>
                </tbody>
              </table>
            </div>
            <p>Browse GI and carb figures for all 167 foods in the <a href="/en/bread-unit-table/">full BU table</a>.</p>
          `,
        },
        {
          id: "how-to-lower-gi",
          heading: "5 practical ways to lower a meal’s glycemic response",
          html: `
            <ol>
              <li><strong>Pair carbs with fiber, protein, and healthy fats.</strong> Starting a meal with leafy vegetables and protein before eating starchy sides slows gastric emptying and blunts the glucose peak.</li>
              <li><strong>Avoid overcooking pasta and grains.</strong> Al dente <a href="/en/foods/pasta/">pasta</a> sits around GI 45–50, while soft overcooked pasta climbs above 65. Rolled <a href="/en/foods/oatmeal/">oatmeal</a> digests more steadily than instant packets.</li>
              <li><strong>Use cooled starches (resistant starch).</strong> Cooling cooked potatoes or rice overnight converts part of the starch into resistant starch, lowering the glucose spike compared with piping-hot mash.</li>
              <li><strong>Choose whole fruit over juice.</strong> A whole <a href="/en/foods/orange/">orange</a> retains membrane fiber (GI 43), whereas <a href="/en/foods/orange-juice/">orange juice</a> removes fiber and packs 2–3 oranges into one glass.</li>
              <li><strong>Add acidity.</strong> Vinegar- or lemon-based dressings modestly slow starch digestion in mixed meals.</li>
            </ol>
          `,
        },
        {
          id: "when-high-gi-helps",
          heading: "When high-GI foods are genuinely useful",
          html: `
            <p>High GI is not always bad. For people using insulin, fast-acting high-GI carbs — glucose tablets, <a href="/en/foods/sugar/">sugar</a>, <a href="/en/foods/honey/">honey</a>, or fruit juice — are essential for treating <strong>hypoglycemia</strong> quickly within 10–15 minutes.</p>
            <p>For regular meals, leaning toward low- and medium-GI/GL choices helps keep post-meal readings steadier. Discuss meal timing and pairings with your diabetes care team.</p>
          `,
        },
      ],
      faq: [
        {
          q: "Which matters most for diabetes: BU, GI, or GL?",
          a: "Total carbohydrates (bread units) remain the primary driver of blood glucose rise. GI and GL add valuable timing context so you can anticipate how fast and steep that rise will be.",
        },
        {
          q: "Why do some foods show “no data” for GI?",
          a: "Standard GI testing requires volunteers to eat 50 g of available carbohydrate from a single food. For non-starchy vegetables, meat, or cheese, that isn’t practical, so reliable databases leave GI blank.",
        },
        {
          q: "Does banana ripeness change its GI?",
          a: "Yes. Slightly under-ripe bananas have more resistant starch (GI ~42–45), while heavily spotted ripe bananas move up to ~58–62 as starches break down into simpler sugars.",
        },
        {
          q: "Does fat lower the GI of pizza or french fries?",
          a: "Fat slows the initial rise (making french fries GI ~63 lower than hot boiled potato ~78), but high-fat carb meals often trigger a prolonged, delayed glucose elevation 3–5 hours later.",
        },
      ],
      ctaTitle: "Check BU, GI, and GL for your meal",
      ctaText: "Build a single portion or full meal plate in the BreadUnits calculator to see total BU, weighted GI, and glycemic load instantly.",
    },

    es: {
      metaTitle: "Índice glucémico (IG) y carga glucémica (CG): cómo combinarlos con las UP | BreadUnits",
      metaDescription: "Qué son el índice glucémico (IG) y la carga glucémica (CG), fórmula de cálculo, el ejemplo de la sandía (IG 72, CG baja) y 5 formas de suavizar los picos de glucosa.",
      eyebrow: "Velocidad de la glucosa",
      h1: "Índice glucémico y carga glucémica: cómo usarlos junto con las unidades de pan",
      lead: "Por qué dos raciones de 1 UP elevan la glucosa a distinta velocidad, por qué la CG es más precisa que el IG aislado y cinco trucos sencillos para estabilizar tus comidas.",
      readTime: "7 min de lectura",
      quickAnswer: "Las unidades de pan miden cuántos carbohidratos hay en tu ración, el índice glucémico (IG, 0–100) indica con qué rapidez se absorben y la carga glucémica (CG = IG × gramos de hidratos de la ración ÷ 100) combina ambos para reflejar el impacto real de lo que comes.",
      sections: [
        {
          id: "gi-vs-gl",
          heading: "Diferencia entre UP, IG y CG",
          html: `
            <p>Al empezar a contar <a href="/es/unidades-de-pan/">unidades de pan</a>, sorprende ver que 1 UP de <a href="/es/alimentos/pan-blanco/">pan blanco</a> y 1 UP de <a href="/es/alimentos/cebada-perlada/">cebada perlada</a> tienen los mismos 12 g de carbohidratos, pero producen curvas de glucosa muy distintas. La respuesta está en el IG y la CG.</p>
            <ul>
              <li><strong>Unidad de pan (UP)</strong> responde a <em>«¿cuántos carbohidratos hay en el plato?»</em> (1 UP = 12 g o 10 g).</li>
              <li><strong>Índice glucémico (IG)</strong> responde a <em>«¿qué tan rápido suben la glucosa esos hidratos?»</em> en una escala de 0 a 100 (glucosa pura = 100).</li>
              <li><strong>Carga glucémica (CG)</strong> une velocidad y cantidad real de la porción que comes.</li>
            </ul>
            <div class="article-callout">
              <p><strong>Fórmula de la CG:</strong> <code>CG = (IG × gramos de hidratos en la ración) ÷ 100</code><br>La <a href="/es/">calculadora BreadUnits</a> calcula automáticamente UP, IG y CG para cada alimento o para un plato completo.</p>
            </div>
          `,
        },
        {
          id: "scales",
          heading: "Rangos de IG y CG: bajo, medio y alto",
          html: `
            <p>La clasificación internacional (Universidad de Sídney) divide ambos valores en tres niveles:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Nivel</th><th scope="col">Índice glucémico (IG)</th><th scope="col">Carga glucémica (CG) por ración</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Bajo</th><td>55 o menos</td><td>10 o menos</td></tr>
                  <tr><th scope="row">Medio</th><td>56 – 69</td><td>11 – 19</td></tr>
                  <tr><th scope="row">Alto</th><td>70 o más</td><td>20 o más</td></tr>
                </tbody>
              </table>
            </div>
            <p>Como referencia general suele citarse una CG diaria orientativa de 80–100, aunque cada persona con diabetes debe ajustar sus objetivos con su especialista.</p>
          `,
        },
        {
          id: "watermelon-paradox",
          heading: "La paradoja de la sandía: por qué el IG solo no basta",
          html: `
            <p>El mejor ejemplo de por qué no conviene mirar solo el IG es la <a href="/es/alimentos/sandia/">sandía</a>. Tiene un IG alto — <strong>72</strong> — y por eso mucha gente la evita por completo.</p>
            <p>Sin embargo, la sandía es más de un 90% agua y solo aporta <strong>8 g de hidratos por 100 g</strong>. Una tajada de 150 g (1 UP) contiene 12 g de carbohidratos, lo que da una CG de <code>72 × 12 ÷ 100 = 8,6</code>: una <strong>CG baja</strong>.</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Alimento (ración habitual)</th><th scope="col">Hidratos</th><th scope="col">IG</th><th scope="col">CG de la ración</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><a href="/es/alimentos/sandia/">Sandía</a> (150 g pulpa)</th><td>12 g (1,0 UP)</td><td>72 (alto)</td><td><strong>8,6</strong> (baja)</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/naranja/">Naranja</a> (180 g pelada)</th><td>14,4 g (1,2 UP)</td><td>43 (bajo)</td><td><strong>6,2</strong> (baja)</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/pan-blanco/">Pan blanco</a> (60 g, 2 rebanadas)</th><td>29,4 g (2,5 UP)</td><td>75 (alto)</td><td><strong>22,1</strong> (alta)</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/papa-hervida/">Papa hervida</a> (200 g)</th><td>32 g (2,7 UP)</td><td>78 (alto)</td><td><strong>25,0</strong> (alta)</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/cebada-perlada/">Cebada perlada</a> (60 g cruda)</th><td>40,2 g (3,4 UP)</td><td>28 (bajo)</td><td><strong>11,3</strong> (media)</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/platano/">Plátano</a> (120 g pelado)</th><td>25,2 g (2,1 UP)</td><td>51 (bajo)</td><td><strong>12,9</strong> (media)</td></tr>
                </tbody>
              </table>
            </div>
            <p>Puedes consultar el IG de 167 alimentos en la <a href="/es/tabla-unidades-de-pan/">tabla completa de UP</a>.</p>
          `,
        },
        {
          id: "how-to-lower-gi",
          heading: "5 formas prácticas de moderar la respuesta glucémica",
          html: `
            <ol>
              <li><strong>Combina con fibra, proteína y grasa saludable.</strong> Comer primero ensalada y proteína antes de la guarnición de carbohidratos frena el vaciado gástrico y suaviza el pico.</li>
              <li><strong>No pases de cocción la pasta ni los cereales.</strong> La <a href="/es/alimentos/pasta/">pasta</a> al dente ronda un IG de 45–50, pero muy cocida supera 65. La <a href="/es/alimentos/avena/">avena</a> tradicional sube más despacio que los copos instantáneos.</li>
              <li><strong>Aprovecha el almidón resistente.</strong> Dejar enfriar papas o arroz cocidos en la nevera reduce el pico glucémico frente al puré recién hecho.</li>
              <li><strong>Fruta entera mejor que zumo.</strong> La <a href="/es/alimentos/naranja/">naranja entera</a> conserva su fibra (IG 43), mientras que el <a href="/es/alimentos/zumo-de-naranja/">zumo de naranja</a> concentra 2–3 piezas sin fibra.</li>
              <li><strong>Añade un toque ácido.</strong> El vinagre o el jugo de limón en el aliño ralentizan ligeramente la digestión del almidón.</li>
            </ol>
          `,
        },
        {
          id: "when-high-gi-helps",
          heading: "Cuándo sí conviene un IG alto",
          html: `
            <p>Un IG alto resulta útil y necesario para tratar una <strong>hipoglucemia</strong>: comprimidos de glucosa, <a href="/es/alimentos/azucar/">azúcar</a>, <a href="/es/alimentos/miel/">miel</a> o un poco de zumo elevan la glucosa en 10–15 minutos.</p>
            <p>En las comidas principales del día, priorizar alimentos de IG y CG bajos o medios ayuda a evitar subidas bruscas. Consulta siempre tu pauta individual con tu endocrinólogo.</p>
          `,
        },
      ],
      faq: [
        {
          q: "¿Qué es más importante: UP, IG o CG?",
          a: "La cantidad total de carbohidratos (UP) sigue siendo la base del cálculo. El IG y la CG aportan el contexto de velocidad para prever cómo responderá la glucosa tras la comida.",
        },
        {
          q: "¿Por qué algunos alimentos muestran «sin datos» en IG?",
          a: "El IG se mide dando 50 g de carbohidratos disponibles de un alimento. En carnes, quesos o verduras sin almidón no es viable medirlo así, por lo que las bases fiables no inventan cifras.",
        },
        {
          q: "¿Cambia el IG del plátano según su madurez?",
          a: "Sí. Un plátano algo verde contiene más almidón resistente (IG ~42–45), mientras que uno muy maduro con manchas oscuras sube a ~58–62.",
        },
        {
          q: "¿La grasa reduce el IG de la pizza o las papas fritas?",
          a: "Frena la subida inicial (IG ~63 en papas fritas frente a ~78 en papa hervida), pero el exceso de grasa puede provocar una elevación prolongada y tardía a las 3–5 horas.",
        },
      ],
      ctaTitle: "Comprueba UP, IG y CG de tu comida",
      ctaText: "Calcula un alimento o un plato completo en BreadUnits para ver las UP totales, el IG medio y la carga glucémica al instante.",
    },
  },

  // =========================================================================
  // 5. ZERO BREAD UNIT FOODS (0 BU)
  // =========================================================================
  {
    id: "zero-bu-foods",
    slug: {
      uk: "produkty-z-0-kho",
      en: "zero-bread-unit-foods",
      es: "alimentos-con-0-up",
    },
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    relatedProducts: ["plain-yogurt", "kefir", "milk", "strawberry", "orange"],
    uk: {
      metaTitle: "Продукти з 0 ХО: що не рахують у хлібних одиницях | BreadUnits",
      metaDescription: "Список продуктів із 0 ХО: м’ясо, риба, яйця, сири, некрохмалисті овочі, зелень і напої. Приховані вуглеводи та коли білки й жири все ж впливають на цукор.",
      eyebrow: "Довідник раціону",
      h1: "Продукти з 0 ХО: що можна їсти без підрахунку хлібних одиниць",
      lead: "Повний список білкових, жирових і овочевих продуктів, які зазвичай не враховують у ХО, винятки з прихованим цукром та правило «великої порції».",
      readTime: "6 хв читання",
      quickAnswer: "У хлібних одиницях зазвичай не рахують чисте м’ясо, птицю, рибу, яйця, тверді сири, олії та більшість некрохмалистих овочів і зелені в стандартній порції (до 150–200 г), адже вуглеводів у них немає або менш ніж 0,3–0,4 ХО.",
      sections: [
        {
          id: "list-zero-bu",
          heading: "Основні групи продуктів із 0 ХО",
          html: `
            <p>Головний принцип підрахунку простий: хлібні одиниці відображають <strong>тільки вуглеводи</strong>. Якщо продукт містить білки, жири, воду та мінімум вуглеводів, у класичній системі його приймають за 0 ХО.</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Категорія</th><th scope="col">Приклади продуктів (0 ХО)</th><th scope="col">Важлива умова</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">М’ясо та птиця</th><td>Курятина, індичка, яловичина, телятина, нежирна свинина</td><td>Без панірування, кляру, медових чи барбекю-глазурей</td></tr>
                  <tr><th scope="row">Риба та морепродукти</th><td>Хек, скумбрія, лосось, тунець, креветки, кальмари</td><td>Натуральні або в олії, не в солодкому маринаді</td></tr>
                  <tr><th scope="row">Яйця</th><td>Курячі, перепелині (варені, пашот, омлет на воді)</td><td>Якщо додаєте в омлет молоко чи борошно — рахуйте добавки</td></tr>
                  <tr><th scope="row">Сири та жири</th><td>Твердий сир, моцарела, фета, масло, оливкова олія, авокадо</td><td>У кисломолочних продуктах (сир, <a href="/produkty/yohurt/">йогурт</a>, <a href="/produkty/kefir/">кефір</a>) лактоза дає 3–6 г вуглеводів / 100 г</td></tr>
                  <tr><th scope="row">Некрохмалисті овочі</th><td>Огірки, капуста, броколі, цвітна капуста, кабачки, шпинат, зелень, редиска, гриби</td><td>У звичайній порції 100–200 г (у великих обсягах 400+ г деякі овочі вже дають ~1 ХО)</td></tr>
                  <tr><th scope="row">Напої</th><td>Вода, мінеральна вода, чай, чорна кава, трав’яні настої</td><td>Без цукру, сиропів, меду та великої кількості <a href="/produkty/moloko/">молока</a></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "tricky-veggies",
          heading: "Овочі та горіхи, які часто помилково вважають «нульовими»",
          html: `
            <p>Не всі овочі однаково «порожні» за вуглеводами. Частина овочів і бобових містить достатньо крохмалю або природних цукрів, тому їх <strong>потрібно рахувати</strong>:</p>
            <ul>
              <li><strong>Завжди рахуємо:</strong> <a href="/produkty/kartoplia-vidvarena/">картопля</a> (~16 г вуглеводів / 100 г), <a href="/produkty/kukurudza/">кукурудза</a> (~21 г), зелений горошок, квасоля, сочевиця, нут, батат, гарбуз (у великій порції).</li>
              <li><strong>Рахуємо, якщо порція велика (від 150–200 г):</strong> варений буряк (~9–10 г / 100 г), варена морква (~7 г / 100 г), цибуля у стравах, томатна паста (15–20 г / 100 г).</li>
              <li><strong>Горіхи та насіння:</strong> у волоському горісі чи мигдалі в 30 г усього ~3–4 г вуглеводів (часто не рахують), а от у 100 г кеш’ю чи фісташок — уже 18–25 г вуглеводів (1,5–2 ХО!).</li>
            </ul>
          `,
        },
        {
          id: "hidden-carbs",
          heading: "Де ховаються приховані вуглеводи в «м’ясних» і «дієтичних» продуктах",
          html: `
            <p>Чисте філе має 0 ХО, але готові магазинні вироби нерідко містять крохмаль, сухарі або цукор:</p>
            <ol>
              <li><strong>Ковбаси, сосиски, нагетси, крабові палички.</strong> У крабових паличках може бути 10–15 г вуглеводів на 100 г через крохмаль, а в нагетсах — до 18–20 г через панірування.</li>
              <li><strong>Соуси та заправки.</strong> Кетчуп (22–28 г вуглеводів / 100 г), теріякі, солодкий чилі, бальзамічний крем і магазинні салати з «медово-гірчичною» заправкою.</li>
              <li><strong>Йогурти та сиркові десерти «без цукру» або «фітнес».</strong> Навіть без доданого цукру там є молочний цукор (лактоза) та фруктові наповнювачі або мальтодекстрин — перевіряйте рядок «Вуглеводи» на етикетці (детальніше у гайді <a href="/yak-rakhuvaty-khlibni-odynytsi/">«Як рахувати ХО»</a>).</li>
            </ol>
          `,
        },
        {
          id: "protein-fat-effect",
          heading: "Чи можуть продукти з 0 ХО все ж підвищити цукор?",
          html: `
            <p>Так — у двох ситуаціях, про які важливо знати людям із ЦД 1-го типу:</p>
            <ul>
              <li><strong>Великий прийом білка без вуглеводів</strong> (наприклад, 250–300 г стейка або велика порція кисломолочного сиру) може спричинити плавне підвищення глюкози через 2–4 години за рахунок глюконеогенезу.</li>
              <li><strong>Велика кількість жиру разом із вуглеводами</strong> (як у <a href="/produkty/pitsa/">піці</a>, <a href="/produkty/pelmeni/">пельменях</a> чи смаженому м’ясі з гарніром) затримує всмоктування вуглеводів і дає «хвіст» підвищення через 3–5 годин.</li>
            </ul>
            <p>У деяких школах діабетології для таких страв використовують поняття <strong>білково-жирових одиниць (БЖО)</strong>. Чи потрібно вам їх враховувати — вирішує виключно ваш ендокринолог на основі даних моніторингу глюкози.</p>
          `,
        },
        {
          id: "snack-ideas",
          heading: "Ідеї перекусів майже на 0 ХО",
          html: `
            <p>Коли хочеться перекусити між прийомами їжі без відчутного навантаження вуглеводами, виручають прості поєднання:</p>
            <ul>
              <li>Свіжі огірки, селера або болгарський перець із сиром фета чи крем-сиром;</li>
              <li>1–2 варені яйця з зеленню;</li>
              <li>Жменя сирих волоських горіхів або мигдалю (20–30 г);</li>
              <li>Шматочки твердого сиру з оливками;</li>
              <li>Невелика порція ягід із низьким вмістом вуглеводів, наприклад 100 г <a href="/produkty/polunytsia/">полуниці</a> (лише ~0,6 ХО) з натуральним <a href="/produkty/yohurt/">йогуртом</a>.</li>
            </ul>
          `,
        },
      ],
      faq: [
        {
          q: "Чи потрібно рахувати ХО в огірках, помідорах і капусті?",
          a: "У звичайній порції салату (100–200 г) — зазвичай ні, бо там лише 2–5 г вуглеводів (0,2–0,4 ХО) разом із клітковиною. Якщо ж ви з’їдаєте 400–500 г помідорів чи тушкованої капусти за раз, варто врахувати ~1–1,5 ХО.",
        },
        {
          q: "Скільки ХО в 100 г курячого філе або яєць?",
          a: "0 ХО. У чистому м’ясі, рибі та яйцях вміст вуглеводів становить 0–0,7 г на 100 г.",
        },
        {
          q: "Чи є ХО в кисломолочному сирі?",
          a: "У 100 г звичайного кисломолочного сиру без цукру міститься приблизно 2–3 г вуглеводів (0,2–0,25 ХО). Порцію до 100–150 г більшість людей не рахує, але 300 г сиру або сирники з борошном і родзинками вже потрібно рахувати обов’язково.",
        },
        {
          q: "Чи дає кава з молоком ХО?",
          a: "Чорна кава — 0 ХО. Але велике лате чи капучино з 200–250 мл молока містить ~10–12 г вуглеводів (приблизно 1 ХО), а солодкий сироп може додати ще 1–2 ХО.",
        },
      ],
      ctaTitle: "Перевірте будь-який продукт у базі BreadUnits",
      ctaText: "У таблиці зібрано 167 продуктів із точними вуглеводами на 100 г, ХО та глікемічним індексом — можна відфільтрувати за категоріями.",
    },

    en: {
      metaTitle: "Zero Bread Unit Foods (0 BU): What Doesn’t Need Carb Counting | BreadUnits",
      metaDescription: "Complete list of 0 BU foods — meat, fish, eggs, cheese, non-starchy vegetables and drinks — plus hidden carbs to watch for and when protein/fat still affects glucose.",
      eyebrow: "Everyday nutrition",
      h1: "Zero bread unit foods: what you usually don’t count in BU",
      lead: "A clear breakdown of near-zero-carb proteins, fats, and non-starchy vegetables, hidden carb traps on food labels, and when large protein or high-fat meals still nudge blood sugar.",
      readTime: "6 min read",
      quickAnswer: "Plain meat, poultry, fish, eggs, hard cheeses, oils, and standard servings (100–200 g) of most non-starchy vegetables and leafy greens are usually counted as 0 BU because they contain little or no digestible carbohydrate.",
      sections: [
        {
          id: "list-zero-bu",
          heading: "Main food groups counted as 0 BU",
          html: `
            <p>Bread units track <strong>carbohydrates only</strong>. Foods built almost entirely from protein, fat, and water generally count as 0 BU in standard meal planning.</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Category</th><th scope="col">Examples (0 BU)</th><th scope="col">Key condition</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Meat &amp; poultry</th><td>Chicken, turkey, beef, veal, lean pork</td><td>No breading, batter, honey glazes, or sweet BBQ sauces</td></tr>
                  <tr><th scope="row">Fish &amp; seafood</th><td>Salmon, cod, tuna, mackerel, shrimp, squid</td><td>Plain, baked, grilled, or in oil — not sweet marinades</td></tr>
                  <tr><th scope="row">Eggs</th><td>Boiled, poached, scrambled, plain omelet</td><td>Count added milk, flour, or toast separately</td></tr>
                  <tr><th scope="row">Cheese &amp; fats</th><td>Hard cheese, mozzarella, feta, butter, olive oil, avocado</td><td>Liquid dairy (<a href="/en/foods/milk/">milk</a>, <a href="/en/foods/kefir/">kefir</a>, <a href="/en/foods/yogurt/">yogurt</a>) still has 4–6 g lactose carbs per 100 g</td></tr>
                  <tr><th scope="row">Non-starchy veggies</th><td>Cucumbers, cabbage, broccoli, cauliflower, zucchini, spinach, leafy greens, mushrooms</td><td>In normal 100–200 g portions (very large 400 g+ portions can add ~1 BU)</td></tr>
                  <tr><th scope="row">Drinks</th><td>Water, sparkling water, unsweetened tea, black coffee</td><td>Without sugar, syrups, honey, or large milk pours</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "tricky-veggies",
          heading: "Vegetables and nuts that are NOT zero BU",
          html: `
            <ul>
              <li><strong>Always count:</strong> <a href="/en/foods/boiled-potato/">potatoes</a> (~16 g carbs / 100 g), <a href="/en/foods/corn/">corn</a> (~21 g), green peas, beans, lentils, chickpeas, sweet potatoes, and large portions of winter squash.</li>
              <li><strong>Count in larger servings (150–200 g+):</strong> cooked beets (~9–10 g / 100 g), cooked carrots (~7 g / 100 g), sautéed onions, and concentrated tomato paste (15–20 g / 100 g).</li>
              <li><strong>Nuts and seeds:</strong> a small 25–30 g handful of walnuts or almonds has only ~3–4 g carbs, but 100 g of cashews or pistachios reaches 18–25 g carbs (1.5–2 BU).</li>
            </ul>
          `,
        },
        {
          id: "hidden-carbs",
          heading: "Hidden carb traps in “protein” and packaged foods",
          html: `
            <ol>
              <li><strong>Processed meats &amp; breaded items.</strong> Imitation crab sticks often hold 10–15 g carbs / 100 g from starch fillers, and chicken nuggets reach 18–20 g from breading.</li>
              <li><strong>Sauces and dressings.</strong> Ketchup (22–28 g / 100 g), teriyaki, sweet chili, balsamic glaze, and honey-mustard dressings add fast carbs quickly.</li>
              <li><strong>“No added sugar” yogurts and bars.</strong> Natural lactose, fruit purées, or sugar alcohols still show up on the label — check total carbs as explained in <a href="/en/how-to-calculate-bread-units/">how to calculate bread units</a>.</li>
            </ol>
          `,
        },
        {
          id: "protein-fat-effect",
          heading: "Can 0 BU foods still raise blood sugar?",
          html: `
            <p>Yes, particularly for people with type 1 diabetes in two common cases:</p>
            <ul>
              <li><strong>Very large carb-free protein meals</strong> (e.g., 250–300 g of steak) can gradually elevate glucose 2–4 hours later via gluconeogenesis.</li>
              <li><strong>High-fat + carb meals</strong> (such as <a href="/en/foods/pizza/">pizza</a> or <a href="/en/foods/pelmeni/">pelmeni</a>) slow digestion and can cause a delayed rise 3–5 hours after eating.</li>
            </ul>
            <p>Some diabetes clinics teach Fat-Protein Units (FPU) for these meals — always check with your endocrinologist before adjusting therapy.</p>
          `,
        },
        {
          id: "snack-ideas",
          heading: "Easy near-0 BU snack ideas",
          html: `
            <ul>
              <li>Cucumber sticks, celery, or bell pepper with feta or cream cheese;</li>
              <li>1–2 hard-boiled eggs with herbs;</li>
              <li>A small 20–30 g handful of raw walnuts or almonds;</li>
              <li>Hard cheese cubes with olives;</li>
              <li>A light portion of low-carb berries such as 100 g <a href="/en/foods/strawberry/">strawberries</a> (~0.6 BU) with plain <a href="/en/foods/yogurt/">yogurt</a>.</li>
            </ul>
          `,
        },
      ],
      faq: [
        {
          q: "Do I need to count cucumbers, tomatoes, and leafy greens?",
          a: "Not in a typical 100–200 g side salad, which has only 2–5 g carbs alongside fiber. Very large bowls (400–500 g of tomatoes or cooked cabbage) can add roughly 1–1.5 BU.",
        },
        {
          q: "How many BU are in 100 g of chicken breast or eggs?",
          a: "0 BU. Unbreaded meat, fish, and eggs contain virtually zero carbohydrates (0–0.7 g per 100 g).",
        },
        {
          q: "Does plain cottage cheese have bread units?",
          a: "Plain unsweetened cottage cheese has around 2–3 g carbs per 100 g (0.2–0.25 BU). A small 100 g serving is often not counted, while a 300 g bowl or sweetened cheese pancakes should be counted.",
        },
        {
          q: "Does coffee with milk count as BU?",
          a: "Black coffee is 0 BU, while a large latte with 200–250 ml of milk contains ~10–12 g carbs (around 1 BU), plus 1–2 extra BU if flavored syrup is added.",
        },
      ],
      ctaTitle: "Look up any food in the BreadUnits database",
      ctaText: "Explore 167 foods with carbs per 100 g, bread units, and glycemic index — filterable by category in seconds.",
    },

    es: {
      metaTitle: "Alimentos con 0 UP: qué no se cuenta en unidades de pan | BreadUnits",
      metaDescription: "Lista de alimentos con 0 UP: carnes, pescados, huevos, quesos, verduras sin almidón y bebidas. Hidratos ocultos y cuándo las proteínas y grasas influyen en la glucosa.",
      eyebrow: "Guía de alimentación",
      h1: "Alimentos con 0 UP: qué suele quedar libre al contar unidades de pan",
      lead: "Qué alimentos proteicos, grasos y vegetales tienen casi cero hidratos, qué trampas ocultas vigilar en las etiquetas y cuándo una comida sin hidratos puede subir la glucosa.",
      readTime: "6 min de lectura",
      quickAnswer: "Por lo general se cuentan como 0 UP la carne, el pollo, el pescado, los huevos, los quesos curados, los aceites y las raciones habituales (100–200 g) de verduras sin almidón y hojas verdes, porque apenas contienen carbohidratos.",
      sections: [
        {
          id: "list-zero-bu",
          heading: "Grupos principales de alimentos con 0 UP",
          html: `
            <p>Las unidades de pan miden únicamente <strong>carbohidratos</strong>. Los alimentos compuestos casi por completo de proteína, grasa y agua se contabilizan habitualmente como 0 UP.</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Categoría</th><th scope="col">Ejemplos (0 UP)</th><th scope="col">Condición importante</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Carnes y aves</th><td>Pollo, pavo, ternera, cerdo magro</td><td>Sin empanar, rebozar ni salsas dulces</td></tr>
                  <tr><th scope="row">Pescado y marisco</th><td>Salmón, merluza, atún, caballa, gambas, calamar</td><td>Al natural, plancha, horno o en aceite</td></tr>
                  <tr><th scope="row">Huevos</th><td>Cocidos, escalfados, revueltos o tortilla sola</td><td>Si añades leche, harina o pan, cuenta esos ingredientes</td></tr>
                  <tr><th scope="row">Quesos y grasas</th><td>Queso curado, mozzarella, feta, mantequilla, aceite de oliva, aguacate</td><td>Los lácteos líquidos (<a href="/es/alimentos/leche/">leche</a>, <a href="/es/alimentos/kefir/">kéfir</a>, <a href="/es/alimentos/yogur-natural/">yogur</a>) sí aportan 4–6 g de lactosa / 100 g</td></tr>
                  <tr><th scope="row">Verduras sin almidón</th><td>Pepino, col, brócoli, coliflor, calabacín, espinacas, lechuga, champiñones</td><td>En raciones normales de 100–200 g (raciones de 400 g+ pueden sumar ~1 UP)</td></tr>
                  <tr><th scope="row">Bebidas</th><td>Agua, agua con gas, té o café solo, infusiones</td><td>Sin azúcar, siropes, miel ni grandes cantidades de leche</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "tricky-veggies",
          heading: "Verduras y frutos secos que NO son 0 UP",
          html: `
            <ul>
              <li><strong>Siempre se cuentan:</strong> <a href="/es/alimentos/papa-hervida/">papa</a> (~16 g hidratos / 100 g), <a href="/es/alimentos/maiz/">maíz</a> (~21 g), guisantes, legumbres (lentejas, garbanzos, alubias) y boniato.</li>
              <li><strong>Se cuentan en raciones grandes (150–200 g+):</strong> remolacha cocida (~9–10 g / 100 g), zanahoria cocida (~7 g / 100 g) y tomate concentrado (15–20 g / 100 g).</li>
              <li><strong>Frutos secos:</strong> 25–30 g de nueces o almendras apenas tienen 3–4 g de hidratos, pero 100 g de anacardos o pistachos alcanzan 18–25 g (1,5–2 UP).</li>
            </ul>
          `,
        },
        {
          id: "hidden-carbs",
          heading: "Hidratos ocultos en productos «proteicos» o envasados",
          html: `
            <ol>
              <li><strong>Embutidos, nuggets y surimi.</strong> Los palitos de cangrejo suelen llevar 10–15 g de hidratos / 100 g por el almidón, y los rebozados llegan a 18–20 g.</li>
              <li><strong>Salsas comerciales.</strong> Kétchup (22–28 g / 100 g), teriyaki, salsa agridulce y crema balsámica suman hidratos rápidos sin notarlo.</li>
              <li><strong>Lácteos «sin azúcar añadido».</strong> Siguen conteniendo lactosa o fruta triturada: revisa siempre la etiqueta como explicamos en <a href="/es/como-calcular-unidades-de-pan/">cómo calcular unidades de pan</a>.</li>
            </ol>
          `,
        },
        {
          id: "protein-fat-effect",
          heading: "¿Pueden subir la glucosa los alimentos con 0 UP?",
          html: `
            <p>Sí, sobre todo en diabetes tipo 1 en dos escenarios:</p>
            <ul>
              <li><strong>Comidas muy ricas en proteína sin carbohidratos</strong> (250–300 g de carne) pueden producir una subida lenta a las 2–4 horas por gluconeogénesis.</li>
              <li><strong>Exceso de grasa junto con hidratos</strong> (como en <a href="/es/alimentos/pizza/">pizza</a> o <a href="/es/alimentos/pelmeni/">pelmeni</a>) retrasa la digestión y genera un repunte tardío a las 3–5 horas.</li>
            </ul>
            <p>Consulta con tu endocrinólogo si en tu caso conviene valorar las unidades grasa-proteína (UGP).</p>
          `,
        },
        {
          id: "snack-ideas",
          heading: "Ideas de tentempiés con casi 0 UP",
          html: `
            <ul>
              <li>Bastones de pepino, apio o pimiento con queso feta o queso crema;</li>
              <li>1–2 huevos cocidos con hierbas frescas;</li>
              <li>Un puñado pequeño (20–30 g) de nueces o almendras naturales;</li>
              <li>Dados de queso curado con aceitunas;</li>
              <li>100 g de <a href="/es/alimentos/fresa/">fresas</a> (~0,6 UP) con <a href="/es/alimentos/yogur-natural/">yogur natural</a>.</li>
            </ul>
          `,
        },
      ],
      faq: [
        {
          q: "¿Hay que contar pepino, tomate y lechuga?",
          a: "En una ensalada habitual de 100–200 g normalmente no (2–5 g de hidratos con fibra). En fuentes grandes de 400–500 g conviene contar alrededor de 1–1,5 UP.",
        },
        {
          q: "¿Cuántas UP tienen 100 g de pechuga de pollo o huevo?",
          a: "0 UP. La carne, el pescado y los huevos sin rebozar prácticamente no contienen carbohidratos.",
        },
        {
          q: "¿El queso fresco tiene unidades de pan?",
          a: "Unos 2–3 g de hidratos por 100 g (0,2–0,25 UP). Una ración de 100 g suele omitirse, pero 300 g o recetas con harina y pasas sí deben contarse.",
        },
        {
          q: "¿El café con leche suma UP?",
          a: "El café solo tiene 0 UP, pero un café con leche grande (200–250 ml de leche) aporta unos 10–12 g de hidratos (~1 UP), y un sirope dulce suma 1–2 UP más.",
        },
      ],
      ctaTitle: "Consulta cualquier alimento en BreadUnits",
      ctaText: "Revisa 167 alimentos con hidratos por 100 g, UP e índice glucémico filtrados por categoría.",
    },
  },

  // =========================================================================
  // 6. HOW TO COUNT BU IN COMPLEX DISHES & EATING OUT
  // =========================================================================
  {
    id: "complex-dishes",
    slug: {
      uk: "yak-rakhuvaty-kho-u-skladnykh-stravakh",
      en: "bread-units-in-mixed-meals",
      es: "unidades-de-pan-platos-combinados",
    },
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    relatedProducts: ["borscht", "dumplings-potato", "buckwheat-cooked", "plov", "holubtsi", "paella", "tortilla-espanola", "pizza", "pelmeni"],
    uk: {
      metaTitle: "Як рахувати ХО у складних стравах: борщ, супи, випічка та кафе | BreadUnits",
      metaDescription: "Покроковий метод підрахунку хлібних одиниць у домашніх стравах (борщ, запіканка, млинці, каші) та як точно оцінити ХО в ресторані чи кафе без ваг.",
      eyebrow: "Домашня кухня та кафе",
      h1: "Як рахувати ХО у складних стравах: супи, випічка, каші та кафе",
      lead: "Формула «загальна каструля → ваша тарілка» на прикладі борщу й сирників, коефіцієнт розварювання круп та 4 правила, які рятують у ресторанах і фастфуді.",
      readTime: "7 хв читання",
      quickAnswer: "Для домашньої страви складіть вуглеводи всіх вуглеводних інгредієнтів до приготування, зважте готову страву повністю, порахуйте вуглеводи на 100 г готової страви й помножте на вагу вашої порції. Або просто додайте інгредієнти в режим «Тарілка» в калькуляторі BreadUnits.",
      sections: [
        {
          id: "pot-method",
          heading: "Метод «каструлі» за 4 кроки (для будь-якого рецепта)",
          html: `
            <p>Найбільша складність після діагнозу — не зважити яблуко, а порахувати домашній борщ, запіканку, <a href="/produkty/mlynets/">млинці</a> чи рагу, де в одній страві змішано 5–7 продуктів, а під час варіння вода випаровується або вбирається.</p>
            <div class="article-callout">
              <p><strong>Головне правило термічної обробки:</strong> під час варіння, тушкування чи запікання змінюється <em>загальна вага страви</em> (через воду), але <strong>сумарна кількість вуглеводів у каструлі залишається незмінною</strong>.</p>
            </div>
            <ol>
              <li>Запишіть вагу та вуглеводи лише <strong>вуглеводних інгредієнтів</strong> (картопля, крупа, борошно, цукор, буряк, морква, молоко). М’ясо, бульйон, олію, яйця та зелень можна не рахувати (<a href="/produkty-z-0-kho/">продукти з 0 ХО</a>).</li>
              <li>Складіть усі вуглеводи разом — отримаєте <strong>загальні грами вуглеводів у всій страві</strong>.</li>
              <li>Зважте готову страву (віднявши вагу порожньої каструлі або сковороди).</li>
              <li>Поділіть загальні вуглеводи на готову вагу й помножте на вагу вашої порції, а потім поділіть на 12 (або 10).</li>
            </ol>
          `,
        },
        {
          id: "borscht-example",
          heading: "Приклад 1. Домашній борщ (каструля 3 кг)",
          html: `
            <p>Порахуємо класичний борщ на м’ясному бульйоні (м’ясо, вода, олія, часник і зелень = 0 г вуглеводів):</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Інгредієнт</th><th scope="col">Вага сирого</th><th scope="col">Вуглеводи разом</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Картопля (16 г / 100 г)</th><td>400 г</td><td>64 г</td></tr>
                  <tr><th scope="row">Буряк (9 г / 100 г)</th><td>250 г</td><td>22,5 г</td></tr>
                  <tr><th scope="row">Морква та цибуля (~7–8 г / 100 г)</th><td>200 г</td><td>15 г</td></tr>
                  <tr><th scope="row">Капуста (5 г / 100 г)</th><td>300 г</td><td>15 г</td></tr>
                  <tr><th scope="row">Томатна паста (18 г / 100 г)</th><td>50 г</td><td>9 г</td></tr>
                  <tr><th scope="row"><strong>Усього в каструлі (3000 г готового)</strong></th><td>—</td><td><strong>125,5 г (~10,5 ХО)</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>На 100 г готового борщу виходить <code>125,5 ÷ 30 = 4,2 г</code> вуглеводів. Отже, стандартна тарілка <strong>350 г</strong> містить <code>4,2 × 3,5 = 14,7 г</code> вуглеводів — приблизно <strong>1,2 ХО</strong> (без урахування хліба та сметани). Збережіть цю цифру в «Мої продукти» у <a href="/">калькуляторі ХО</a>, і наступного разу не доведеться рахувати заново.</p>
          `,
        },
        {
          id: "grains-multiplier",
          heading: "Приклад 2. Суха крупа vs готова каша",
          html: `
            <p>Одна з найчастіших помилок — взяти цифру для <a href="/produkty/hretchka/">сухої гречки</a> або <a href="/produkty/rys/">сухого рису</a> і застосувати її до вже звареної каші. Під час варіння крупа вбирає воду у 2,5–3 рази:</p>
            <ul>
              <li><strong>100 г сухої гречки</strong> (62 г вуглеводів = 5,2 ХО) перетворюються приблизно на <strong>280–300 г готової каші</strong> → у 100 г готової каші вже ~21 г вуглеводів (~1,7 ХО).</li>
              <li><strong>100 г сухого рису</strong> (74 г вуглеводів = 6,2 ХО) дають <strong>270–300 г вареного рису</strong> → у 100 г готового ~25 г вуглеводів (~2,1 ХО).</li>
              <li><strong>100 г сухих <a href="/produkty/makarony/">макаронів</a></strong> (71 г вуглеводів = 5,9 ХО) дають <strong>220–250 г варених</strong> → у 100 г готових ~29 г вуглеводів (~2,4 ХО).</li>
            </ul>
            <p>Порада: якщо варите кашу на кілька днів, просто зважте каструлю після варіння один раз — отримаєте точний коефіцієнт саме для вашої консистенції.</p>
          `,
        },
        {
          id: "eating-out",
          heading: "Як рахувати ХО в кафе, ресторанах і фастфуді",
          html: `
            <p>У закладах точні ваги зазвичай недоступні, але системний підхід дає цілком робочу точність:</p>
            <ol>
              <li><strong>У мережевому фастфуді є офіційні таблиці КБЖВ.</strong> Для <a href="/produkty/bih-mak/">Біг-Мака</a>, бургерів, ролів і <a href="/produkty/kartoplia-fri/">картоплі фрі</a> цифри вуглеводів на порцію стандартизовані на сайті мережі — це часто точніше, ніж домашній суп «на око».</li>
              <li><strong>Розкладайте тарілку на компоненти.</strong> У ресторані подумки розділіть страву на білок/овочі (0 ХО) та гарнір. Стандартна ресторанна порція гарніру — 150–180 г (зазвичай 2,5–3,5 ХО для рису/пасти або 2–2,5 ХО для картоплі).</li>
              <li><strong>Враховуйте тісто та соуси.</strong> У 100 г <a href="/produkty/pitsa/">піци</a> приблизно 25–30 г вуглеводів (один середній шматок 100–120 г ≈ 2,1–2,8 ХО), у 100 г <a href="/produkty/pelmeni/">пельменів</a> — близько 22–25 г (~2 ХО). Солодкі соуси (азійська кухня, глазур) додають ще 0,5–1,5 ХО.</li>
              <li><strong>Користуйтесь режимом «Тарілка» у калькуляторі.</strong> Додайте гарнір + соус + напій + десерт в один список — отримаєте сумарні ХО, ГІ та ГН усього обіду, щоб вписати його в свою <a href="/skilky-khlibnykh-odynyts-v-den/">добову норму ХО</a>.</li>
            </ol>
          `,
        },
      ],
      faq: [
        {
          q: "Чи потрібно зважувати кожен шматочок картоплі в тарілці супу?",
          a: "Ні, достатньо один раз порахувати борщ або суп за «методом каструлі» й знати цифру на 100 г. Наливайте суп приблизно однакової густоти — похибка буде мінімальною.",
        },
        {
          q: "Скільки ХО в одному шматку піци?",
          a: "Залежить від товщини тіста й розміру: шматок тонкої піци вагою ~100 г зазвичай містить 2,1–2,5 ХО (25–30 г вуглеводів), а шматок на пишному тісті 140–150 г — до 3,5 ХО.",
        },
        {
          q: "Як порахувати домашню випічку або млинці?",
          a: "Складіть вуглеводи з борошна, цукру та молока на все тісто, а потім поділіть на кількість готових млинців чи шматків пирога (або на загальну вагу готової випічки).",
        },
        {
          q: "Чи змінюється кількість ХО, якщо страва википіла?",
          a: "Загальна кількість ХО у всій каструлі не змінюється, але зростає концентрація на 100 г готової страви. Тому важливо зважити страву саме після завершення приготування.",
        },
      ],
      ctaTitle: "Зберіть свій обід у режимі «Тарілка»",
      ctaText: "Додайте кілька продуктів або власну домашню страву в калькулятор BreadUnits — отримаєте сумарні ХО, вуглеводи й глікемічне навантаження за секунду.",
    },

    en: {
      metaTitle: "How to Count Bread Units in Mixed Meals, Soups & Restaurants | BreadUnits",
      metaDescription: "Step-by-step pot method for counting bread units (BU) in homemade soups, stews, baking, and cooked grains — plus practical rules for restaurants and fast food.",
      eyebrow: "Home cooking & dining out",
      h1: "How to count bread units in mixed meals, soups, and restaurants",
      lead: "The 4-step “whole pot to plate” method with a real soup example, dry-to-cooked grain multipliers, and practical rules for accurate estimates when eating out.",
      readTime: "7 min read",
      quickAnswer: "For homemade recipes, sum the carbohydrates of all carb-containing ingredients before cooking, weigh the finished dish, divide total carbs by total cooked weight to get carbs per 100 g, and multiply by your serving weight — or build the meal directly in the BreadUnits Meal Plate mode.",
      sections: [
        {
          id: "pot-method",
          heading: "The 4-step “whole pot” method for any recipe",
          html: `
            <p>Weighing an apple is easy; counting homemade soup, casseroles, or <a href="/en/foods/pancakes/">pancakes</a> is where most people get stuck because ingredients blend together and water evaporates or gets absorbed during cooking.</p>
            <div class="article-callout">
              <p><strong>Golden rule of cooking:</strong> boiling or baking changes the <em>total weight</em> (water loss or gain), while the <strong>total grams of carbohydrate in the pot stay the same</strong>.</p>
            </div>
            <ol>
              <li>Record the weight and carbs of <strong>carb-containing ingredients only</strong> (potatoes, grains, flour, sugar, root vegetables, milk). Skip meat, broth, oil, eggs, and herbs (<a href="/en/zero-bread-unit-foods/">0 BU foods</a>).</li>
              <li>Add those numbers together to get <strong>total recipe carbs</strong>.</li>
              <li>Weigh the finished dish (subtracting the empty pot weight).</li>
              <li>Divide total carbs by cooked weight, multiply by your serving weight, and divide by 12 (or 10).</li>
            </ol>
          `,
        },
        {
          id: "borscht-example",
          heading: "Example 1. Homemade vegetable & beef soup (3 kg pot)",
          html: `
            <p>Counting only the carbohydrate ingredients in a 3 kg pot (beef, broth, oil, garlic, and herbs = 0 g carbs):</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Ingredient</th><th scope="col">Raw weight</th><th scope="col">Total carbs</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Potatoes (16 g / 100 g)</th><td>400 g</td><td>64 g</td></tr>
                  <tr><th scope="row">Beets (9 g / 100 g)</th><td>250 g</td><td>22.5 g</td></tr>
                  <tr><th scope="row">Carrots &amp; onion (~7–8 g / 100 g)</th><td>200 g</td><td>15 g</td></tr>
                  <tr><th scope="row">Cabbage (5 g / 100 g)</th><td>300 g</td><td>15 g</td></tr>
                  <tr><th scope="row">Tomato paste (18 g / 100 g)</th><td>50 g</td><td>9 g</td></tr>
                  <tr><th scope="row"><strong>Whole pot (3,000 g cooked)</strong></th><td>—</td><td><strong>125.5 g (~10.5 BU)</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>Per 100 g of finished soup that is <code>125.5 ÷ 30 = 4.2 g</code> carbs. A standard <strong>350 g</strong> bowl contains <code>14.7 g</code> carbs — about <strong>1.2 BU</strong> (excluding bread on the side). Save it under “Custom foods” in the <a href="/en/">BU calculator</a> so you only compute it once.</p>
          `,
        },
        {
          id: "grains-multiplier",
          heading: "Example 2. Dry grains vs. cooked portions",
          html: `
            <p>A common slip is applying dry-grain numbers (<a href="/en/foods/buckwheat/">buckwheat</a> or <a href="/en/foods/rice/">rice</a>) to cooked servings. Cooking adds 2.5–3× water weight:</p>
            <ul>
              <li><strong>100 g dry buckwheat</strong> (62 g carbs = 5.2 BU) yields ~<strong>280–300 g cooked</strong> → ~21 g carbs (~1.7 BU) per 100 g cooked.</li>
              <li><strong>100 g dry rice</strong> (74 g carbs = 6.2 BU) yields ~<strong>270–300 g cooked</strong> → ~25 g carbs (~2.1 BU) per 100 g cooked.</li>
              <li><strong>100 g dry <a href="/en/foods/pasta/">pasta</a></strong> (71 g carbs = 5.9 BU) yields ~<strong>220–250 g cooked</strong> → ~29 g carbs (~2.4 BU) per 100 g cooked.</li>
            </ul>
          `,
        },
        {
          id: "eating-out",
          heading: "Estimating bread units at restaurants and fast food",
          html: `
            <ol>
              <li><strong>Use published nutrition charts at chains.</strong> Items like a <a href="/en/foods/big-mac/">Big Mac</a> or <a href="/en/foods/french-fries/">french fries</a> have standardized carb counts online — often more reliable than eyeballing.</li>
              <li><strong>Deconstruct the plate.</strong> Separate zero-carb protein/salad from starchy sides. A typical restaurant side of rice or pasta is 150–180 g (2.5–3.5 BU); potatoes are usually 2–2.5 BU.</li>
              <li><strong>Watch crusts, wrappers, and glazes.</strong> One 100–120 g slice of <a href="/en/foods/pizza/">pizza</a> is roughly 2.1–2.8 BU; 100 g of <a href="/en/foods/pelmeni/">pelmeni</a> is ~2 BU; sweet Asian glazes can add 0.5–1.5 BU.</li>
              <li><strong>Sum the whole meal in Meal Plate mode.</strong> Combine side, bread, sauce, and drink in one view so it fits your <a href="/en/daily-bread-units/">daily BU plan</a>.</li>
            </ol>
          `,
        },
      ],
      faq: [
        {
          q: "Do I have to fish out and weigh potato pieces from soup?",
          a: "No. Calculating the whole pot once gives you carbs per 100 g of soup; serving a consistent broth-to-solids mix keeps the estimate reliable.",
        },
        {
          q: "How many BU are in one slice of pizza?",
          a: "A 100 g thin-crust slice averages 2.1–2.5 BU (25–30 g carbs), while a thick-crust 140–150 g slice can reach 3.5 BU.",
        },
        {
          q: "How do I calculate homemade pancakes or baked goods?",
          a: "Sum the carbs from flour, sugar, and milk for the entire batch, then divide by the exact number of pancakes or slices (or by total baked weight).",
        },
        {
          q: "Does reducing a stew change its bread units?",
          a: "Total BU in the pot stays identical, but carbs per 100 g rise as water boils off — which is why weighing after cooking matters.",
        },
      ],
      ctaTitle: "Assemble your meal in Meal Plate mode",
      ctaText: "Combine multiple foods or save your own homemade recipes in the BreadUnits calculator for instant total BU, GI, and GL.",
    },

    es: {
      metaTitle: "Cómo contar unidades de pan en platos combinados, sopas y restaurantes | BreadUnits",
      metaDescription: "Método paso a paso para calcular unidades de pan (UP) en guisos, sopas, repostería y cereales cocidos, más reglas prácticas para comer fuera de casa.",
      eyebrow: "Cocina casera y restaurantes",
      h1: "Cómo contar unidades de pan en platos combinados, sopas y restaurantes",
      lead: "El método «olla completa → tu plato» con ejemplo real, la relación entre cereal crudo y cocido y 4 claves para calcular con seguridad fuera de casa.",
      readTime: "7 min de lectura",
      quickAnswer: "En recetas caseras, suma los carbohidratos de todos los ingredientes que los contengan antes de cocinar, pesa el plato terminado, calcula los hidratos por 100 g y multiplica por tu ración — o combina todo en el modo «Plato» de la calculadora BreadUnits.",
      sections: [
        {
          id: "pot-method",
          heading: "Método de la «olla completa» en 4 pasos",
          html: `
            <p>Pesar una fruta es sencillo; lo difícil llega con guisos, sopas o <a href="/es/alimentos/panqueque/">panqueques</a> caseros, donde varios ingredientes se mezclan y el agua cambia el peso total.</p>
            <div class="article-callout">
              <p><strong>Regla de oro al cocinar:</strong> hervir u hornear cambia el <em>peso total</em> del plato por el agua, pero los <strong>gramos totales de carbohidratos en la olla no cambian</strong>.</p>
            </div>
            <ol>
              <li>Anota el peso y los hidratos solo de los <strong>ingredientes con carbohidratos</strong> (papa, arroz, harina, azúcar, verduras dulces, leche). Carne, caldo, aceite y huevos cuentan como <a href="/es/alimentos-con-0-up/">0 UP</a>.</li>
              <li>Suma todos esos hidratos para obtener el total de la receta.</li>
              <li>Pesa la comida ya cocinada (restando la olla vacía).</li>
              <li>Divide los hidratos totales entre el peso cocinado, multiplica por tu ración y divide entre 12 (o 10).</li>
            </ol>
          `,
        },
        {
          id: "borscht-example",
          heading: "Ejemplo 1. Sopa casera de verduras y carne (olla de 3 kg)",
          html: `
            <p>Contando solo los ingredientes con hidratos (carne, caldo, aceite y hierbas = 0 g):</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Ingrediente</th><th scope="col">Peso crudo</th><th scope="col">Hidratos totales</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Papa (16 g / 100 g)</th><td>400 g</td><td>64 g</td></tr>
                  <tr><th scope="row">Remolacha (9 g / 100 g)</th><td>250 g</td><td>22,5 g</td></tr>
                  <tr><th scope="row">Zanahoria y cebolla (~7–8 g / 100 g)</th><td>200 g</td><td>15 g</td></tr>
                  <tr><th scope="row">Col (5 g / 100 g)</th><td>300 g</td><td>15 g</td></tr>
                  <tr><th scope="row">Concentrado de tomate (18 g / 100 g)</th><td>50 g</td><td>9 g</td></tr>
                  <tr><th scope="row"><strong>Total en la olla (3.000 g cocidos)</strong></th><td>—</td><td><strong>125,5 g (~10,5 UP)</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>Por 100 g cocidos resultan <code>4,2 g</code> de hidratos: un plato de <strong>350 g</strong> aporta <code>14,7 g</code> (~<strong>1,2 UP</strong>). Puedes guardar tu receta en «Mis alimentos» dentro de la <a href="/es/">calculadora de UP</a>.</p>
          `,
        },
        {
          id: "grains-multiplier",
          heading: "Ejemplo 2. Cereal crudo frente a ración cocida",
          html: `
            <p>Un error habitual es usar cifras de cereal crudo (<a href="/es/alimentos/trigo-sarraceno/">trigo sarraceno</a> o <a href="/es/alimentos/arroz/">arroz</a>) para un plato ya hervido. Al cocer absorben 2,5–3 veces su peso en agua:</p>
            <ul>
              <li><strong>100 g de trigo sarraceno crudo</strong> (62 g = 5,2 UP) dan ~<strong>280–300 g cocidos</strong> → ~21 g (~1,7 UP) por 100 g cocidos.</li>
              <li><strong>100 g de arroz crudo</strong> (74 g = 6,2 UP) dan ~<strong>270–300 g cocidos</strong> → ~25 g (~2,1 UP) por 100 g cocidos.</li>
              <li><strong>100 g de <a href="/es/alimentos/pasta/">pasta</a> cruda</strong> (71 g = 5,9 UP) dan ~<strong>220–250 g cocidos</strong> → ~29 g (~2,4 UP) por 100 g cocidos.</li>
            </ul>
          `,
        },
        {
          id: "eating-out",
          heading: "Cómo estimar UP en restaurantes y comida rápida",
          html: `
            <ol>
              <li><strong>Aprovecha las tablas oficiales en cadenas.</strong> Un <a href="/es/alimentos/big-mac/">Big Mac</a> o unas <a href="/es/alimentos/papas-fritas/">papas fritas</a> tienen valores nutricionales estandarizados muy precisos.</li>
              <li><strong>Descompón el plato.</strong> Separa proteína/ensalada (0 UP) de la guarnición: 150–180 g de arroz o pasta suelen ser 2,5–3,5 UP, y de papa 2–2,5 UP.</li>
              <li><strong>Ten en cuenta masas y salsas.</strong> Una porción de <a href="/es/alimentos/pizza/">pizza</a> de 100–120 g ronda 2,1–2,8 UP; 100 g de <a href="/es/alimentos/pelmeni/">pelmeni</a> ~2 UP; las salsas dulces suman 0,5–1,5 UP extra.</li>
              <li><strong>Usa el modo «Plato».</strong> Suma guarnición, pan, salsa y bebida para ajustarlo a tus <a href="/es/cuantas-unidades-de-pan-al-dia/">UP diarias</a>.</li>
            </ol>
          `,
        },
      ],
      faq: [
        {
          q: "¿Debo sacar y pesar cada trozo de papa de la sopa?",
          a: "No hace falta: basta con calcular la olla una vez para conocer los hidratos por 100 g y servir una proporción homogénea.",
        },
        {
          q: "¿Cuántas UP tiene una porción de pizza?",
          a: "Una porción fina de ~100 g aporta entre 2,1 y 2,5 UP (25–30 g de hidratos); una de masa gruesa (140–150 g) puede llegar a 3,5 UP.",
        },
        {
          q: "¿Cómo calcular bizcochos o panqueques caseros?",
          a: "Suma los hidratos de la harina, el azúcar y la leche de toda la masa y divide entre el número de unidades o el peso horneado total.",
        },
        {
          q: "¿Cambia el total de UP si el guiso se reduce al fuego?",
          a: "El total en la olla no cambia, pero sí sube la concentración por cada 100 g porque se evapora agua; por eso se pesa al final.",
        },
      ],
      ctaTitle: "Monta tu comida en el modo «Plato»",
      ctaText: "Añade varios alimentos o guarda tus recetas caseras en BreadUnits para obtener UP totales, IG y CG al momento.",
    },
  },

  // =========================================================================
  // 7. WHY 1 BU = 10 g, 12 g, OR 15 g (NORMS COMPARISON)
  // =========================================================================
  {
    id: "bu-norms",
    slug: {
      uk: "norma-kho-10-12-15-h",
      en: "bread-unit-norms-10-12-15g",
      es: "normas-up-10-12-15-g",
    },
    datePublished: "2026-12-01",
    dateModified: "2026-12-01",
    relatedProducts: ["white-bread", "rye-bread", "apple", "banana", "sugar", "milk"],
    uk: {
      metaTitle: "1 ХО — це 10 г, 12 г чи 15 г вуглеводів? Порівняння норм | BreadUnits",
      metaDescription: "Чому в різних таблицях 1 хлібна одиниця дорівнює 10 г, 12 г (BE) або 15 г (США). Таблиця перерахунку, як уникнути похибки 20–50% і яку норму обрати.",
      eyebrow: "Стандарти підрахунку",
      h1: "1 ХО = 10 г, 12 г чи 15 г: чому норми різні й яку обрати",
      lead: "Звідки взялися різні стандарти в Україні, Німеччині, Іспанії та США, таблиця швидкого перерахунку між системами та як не переплутати норму в щоденному підрахунку.",
      readTime: "5 хв читання",
      quickAnswer: "Історичний європейський стандарт (німецька Broteinheit, BE) — це 12 г вуглеводів, сучасна спрощена система (KE / ración) — 10 г, а в США використовують 15 г (1 carb choice). Жодна норма не є «хибною» — головне завжди рахувати за тією самою, під яку лікар підібрав ваш вуглеводний коефіцієнт.",
      sections: [
        {
          id: "why-three-norms",
          heading: "Чому у світі існують три різні норми вуглеводів",
          html: `
            <p>Коли людина шукає таблицю хлібних одиниць в інтернеті, вона майже гарантовано натрапляє на суперечність: один сайт пише «1 ХО = 12 г», інший — «1 ХО = 10 г», а англомовні матеріали згадують 15 г. Усі три цифри реальні, просто належать до різних клінічних шкіл:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Норма</th><th scope="col">Назва і регіон</th><th scope="col">Чому так склалося</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><strong>12 г</strong></th><td>ХО / BE (Broteinheit) — Україна, Німеччина, Австрія, Швейцарія</td><td>Класичний стандарт: 1 скибка <a href="/produkty/bilyi-khlib/">білого хліба</a> (~25 г) містить приблизно 12 г вуглеводів</td></tr>
                  <tr><th scope="row"><strong>10 г</strong></th><td>ХО / KE (Kohlenhydrateinheit) / Ración — частина клінік України, Німеччини, Іспанії, Великої Британії</td><td>Зручно ділити в голові на 10 без калькулятора (наприклад, 35 г вуглеводів = рівно 3,5 од.)</td></tr>
                  <tr><th scope="row"><strong>15 г</strong></th><td>Carbohydrate Choice / Exchange — США, Канада (ADA)</td><td>Американська система обмінних порцій (1 стандартна скибка тостового хліба або 1 середнє <a href="/produkty/yabluko/">яблуко</a> ≈ 15 г)</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "conversion-table",
          heading: "Порівняння на реальних продуктах: наскільки велика різниця",
          html: `
            <p>Різниця між 10 г і 12 г становить <strong>20%</strong>, а між 10 г і 15 г — аж <strong>50%</strong>. Подивіться, як змінюється оцінка тих самих порцій:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Продукт (порція)</th><th scope="col">Вуглеводи</th><th scope="col">Норма 10 г</th><th scope="col">Норма 12 г</th><th scope="col">Норма 15 г</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><a href="/produkty/bilyi-khlib/">Білий хліб</a> (50 г)</th><td>24,5 г</td><td>2,5 ХО</td><td>2,0 ХО</td><td>1,6 од.</td></tr>
                  <tr><th scope="row"><a href="/produkty/banan/">Банан</a> (120 г м’якоті)</th><td>25,2 г</td><td>2,5 ХО</td><td>2,1 ХО</td><td>1,7 од.</td></tr>
                  <tr><th scope="row"><a href="/produkty/moloko/">Молоко</a> (250 мл)</th><td>12,5 г</td><td>1,3 ХО</td><td>1,0 ХО</td><td>0,8 од.</td></tr>
                  <tr><th scope="row"><a href="/produkty/tsukor/">Цукор</a> (15 г)</th><td>15,0 г</td><td>1,5 ХО</td><td>1,3 ХО</td><td>1,0 од.</td></tr>
                  <tr><th scope="row">Обід на 60 г вуглеводів</th><td>60,0 г</td><td><strong>6,0 ХО</strong></td><td><strong>5,0 ХО</strong></td><td><strong>4,0 од.</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>Зверніть увагу на останній рядок: один і той самий обід на 60 г вуглеводів дає <strong>6 ХО</strong> за норми 10 г і <strong>5 ХО</strong> за норми 12 г. Саме тому змішувати таблиці з різних сайтів небезпечно.</p>
          `,
        },
        {
          id: "which-to-choose",
          heading: "Яку норму обрати саме вам",
          html: `
            <ul>
              <li><strong>Орієнтуйтесь на свого лікаря.</strong> Якщо ендокринолог видав вам пам’ятку або налаштував інсуліновий коефіцієнт на 1 ХО = 12 г — користуйтесь 12 г всюди. Якщо на 10 г — перемкніть калькулятор і таблицю на 10 г.</li>
              <li><strong>Рахуєте прямо в грамах?</strong> Багато сучасних помп і пацієнтів рахують одразу в грамах вуглеводів (співвідношення «1 од. інсуліну на X грамів вуглеводів»), бо це повністю знімає плутанину між ХО/BE/KE.</li>
              <li><strong>У BreadUnits перемикач працює всюди:</strong> на <a href="/">головному калькуляторі</a>, у <a href="/tablytsia-khlibnykh-odynyts/">повній таблиці ХО</a> та в міні-калькуляторі на кожній сторінці продукту можна в один клік обрати <strong>12 г</strong> або <strong>10 г</strong>.</li>
            </ul>
          `,
        },
        {
          id: "how-to-switch",
          heading: "Чи можна перейти з 12 г на 10 г самостійно?",
          html: `
            <p>Для простої оцінки харчування без інсуліну перехід не критичний — це лише інша шкала. Але якщо ви застосовуєте болюсний інсулін, <strong>не змінюйте норму ХО без перерахунку коефіцієнтів із лікарем</strong>: перехід із 12 г на 10 г без корекції коефіцієнта автоматично збільшить розрахункову кількість ХО на 20%.</p>
            <p>Якщо ви лише починаєте розбиратися в системі, радимо також прочитати <a href="/yak-rakhuvaty-khlibni-odynytsi/">покроковий гід із підрахунку ХО</a> та статтю про <a href="/skilky-khlibnykh-odynyts-v-den/">орієнтовну добову норму ХО</a>.</p>
          `,
        },
      ],
      faq: [
        {
          q: "Яка норма ХО є стандартною в Україні?",
          a: "Найчастіше в українських ендокринологічних школах і довідниках використовують 1 ХО = 12 г вуглеводів (іноді 10–12 г). Частина сучасних лікарів переходить на 10 г заради простішої арифметики.",
        },
        {
          q: "Як швидко перевести ХО з норми 12 г у норму 10 г?",
          a: "Помножте кількість ХО за нормою 12 г на 1,2. Наприклад, 5 ХО (по 12 г) = 60 г вуглеводів = 6 ХО (по 10 г).",
        },
        {
          q: "Що таке BE та KE в німецьких таблицях?",
          a: "BE (Broteinheit) — це класична хлібна одиниця на 12 г вуглеводів, а KE (Kohlenhydrateinheit) — вуглеводна одиниця на 10 г вуглеводів.",
        },
        {
          q: "Чи запам’ятовує калькулятор BreadUnits мою норму?",
          a: "Так. Якщо ви оберете 10 г або 12 г у калькуляторі, браузер збереже ваш вибір у локальному сховищі, і наступного разу калькулятор відкриється вже з потрібною нормою.",
        },
      ],
      ctaTitle: "Працюйте за своєю нормою — 10 г чи 12 г",
      ctaText: "Перемкніть стандарт одним кліком у калькуляторі або повній таблиці BreadUnits — усі 167 продуктів перерахуються миттєво.",
    },

    en: {
      metaTitle: "Is 1 Bread Unit 10 g, 12 g, or 15 g of Carbs? Norms Compared | BreadUnits",
      metaDescription: "Why some charts define 1 bread unit as 10 g (KE), others 12 g (BE), and US guides use 15 g carb choices. Conversion table and how to avoid 20–50% counting errors.",
      eyebrow: "Counting standards",
      h1: "1 BU = 10 g, 12 g, or 15 g: why carb norms differ and which to use",
      lead: "Where the German BE (12 g), European KE (10 g), and US carb choice (15 g) come from, a side-by-side comparison table, and why mixing charts causes 20–50% errors.",
      readTime: "5 min read",
      quickAnswer: "The classic European Bread Unit (German Broteinheit, BE) equals 12 g of carbs, the simplified modern unit (KE / ración) equals 10 g, and US Diabetes Associations use 15 g per carb choice. None is wrong — the key is sticking strictly to the single norm your care team set.",
      sections: [
        {
          id: "why-three-norms",
          heading: "Why three carb-unit norms exist worldwide",
          html: `
            <p>Anyone searching online for bread unit tables runs into conflicting numbers: 10 g, 12 g, or 15 g. All three are official clinical standards used in different regions:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Norm</th><th scope="col">Name &amp; region</th><th scope="col">Origin</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><strong>12 g</strong></th><td>BU / BE (Broteinheit) — Germany, Austria, Switzerland, Ukraine</td><td>Historically based on 1 slice of <a href="/en/foods/white-bread/">white bread</a> (~25 g) containing ~12 g carbs</td></tr>
                  <tr><th scope="row"><strong>10 g</strong></th><td>BU / KE (Kohlenhydrateinheit) / Ración — parts of Europe, Spain, UK</td><td>Decimal math — dividing grams by 10 in your head takes a second (35 g = 3.5 units)</td></tr>
                  <tr><th scope="row"><strong>15 g</strong></th><td>Carbohydrate Choice / Exchange — US &amp; Canada (ADA)</td><td>Standard North American portion (1 slice of sandwich bread or 1 medium <a href="/en/foods/apple/">apple</a> ≈ 15 g)</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "conversion-table",
          heading: "Side-by-side comparison on everyday foods",
          html: `
            <p>Mixing 10 g and 12 g tables introduces a <strong>20% mismatch</strong>; mixing 10 g and 15 g creates a <strong>50% gap</strong>:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Food (serving)</th><th scope="col">Carbs</th><th scope="col">10 g norm</th><th scope="col">12 g norm</th><th scope="col">15 g norm</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><a href="/en/foods/white-bread/">White bread</a> (50 g)</th><td>24.5 g</td><td>2.5 BU</td><td>2.0 BU</td><td>1.6 choices</td></tr>
                  <tr><th scope="row"><a href="/en/foods/banana/">Banana</a> (120 g peeled)</th><td>25.2 g</td><td>2.5 BU</td><td>2.1 BU</td><td>1.7 choices</td></tr>
                  <tr><th scope="row"><a href="/en/foods/milk/">Milk</a> (250 ml)</th><td>12.5 g</td><td>1.3 BU</td><td>1.0 BU</td><td>0.8 choices</td></tr>
                  <tr><th scope="row"><a href="/en/foods/sugar/">Sugar</a> (15 g)</th><td>15.0 g</td><td>1.5 BU</td><td>1.3 BU</td><td>1.0 choice</td></tr>
                  <tr><th scope="row">60 g carb lunch</th><td>60.0 g</td><td><strong>6.0 BU</strong></td><td><strong>5.0 BU</strong></td><td><strong>4.0 choices</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "which-to-choose",
          heading: "Which norm should you use?",
          html: `
            <ul>
              <li><strong>Match your diabetes clinic.</strong> Always use the exact norm your insulin-to-carb ratio or meal plan was calculated with.</li>
              <li><strong>Counting straight grams?</strong> Many pump users count direct grams of carbohydrate (e.g., 1 unit per X grams) to avoid unit conversions completely.</li>
              <li><strong>One-click toggle on BreadUnits:</strong> switch between <strong>12 g</strong> and <strong>10 g</strong> on the <a href="/en/">main calculator</a>, the <a href="/en/bread-unit-table/">full BU table</a>, and every food page mini-calculator.</li>
            </ul>
          `,
        },
        {
          id: "how-to-switch",
          heading: "Can you switch from 12 g to 10 g on your own?",
          html: `
            <p>For general nutrition awareness without insulin, switching is simply changing units. If you take mealtime insulin, <strong>never change your BU norm without recalculating ratios with your doctor</strong>, as moving from 12 g to 10 g raises the unit count by 20%.</p>
            <p>New to carb counting? Read <a href="/en/how-to-calculate-bread-units/">how to calculate bread units</a> and <a href="/en/daily-bread-units/">how many bread units per day</a>.</p>
          `,
        },
      ],
      faq: [
        {
          q: "What is the standard bread unit value in Europe?",
          a: "Traditionally 12 g of carbohydrate (German BE), though 10 g (KE / ración) is widely used in Spain, the UK, and many European clinics for simpler decimal math.",
        },
        {
          q: "How do I convert 12 g BU to 10 g BU?",
          a: "Multiply the 12 g BU figure by 1.2. For example, 5 BU (at 12 g) = 60 g carbs = 6 BU (at 10 g).",
        },
        {
          q: "What is the difference between BE and KE?",
          a: "BE (Broteinheit) equals 12 g of carbohydrate; KE (Kohlenhydrateinheit) equals 10 g of carbohydrate.",
        },
        {
          q: "Does BreadUnits remember my chosen norm?",
          a: "Yes. Your 10 g or 12 g selection is saved locally in your browser so the calculator opens with your preferred setting.",
        },
      ],
      ctaTitle: "Use your preferred norm — 10 g or 12 g",
      ctaText: "Switch norms with one click in the BreadUnits calculator or full table — all 167 foods recalculate instantly.",
    },

    es: {
      metaTitle: "¿1 UP equivale a 10 g, 12 g o 15 g de carbohidratos? Comparativa | BreadUnits",
      metaDescription: "Por qué en unas tablas 1 ración son 10 g (España), en otras 12 g (UP/BE) y en EE. UU. 15 g. Tabla de conversión y cómo evitar errores del 20–50%.",
      eyebrow: "Estándares de conteo",
      h1: "1 UP = 10 g, 12 g o 15 g: por qué existen tres normas y cuál elegir",
      lead: "De dónde vienen la ración de 10 g en España, la unidad de pan de 12 g (BE) y el intercambio de 15 g en EE. UU., tabla comparativa y cómo no mezclar sistemas.",
      readTime: "5 min de lectura",
      quickAnswer: "En España la ración estándar de hidratos equivale a 10 g, la unidad de pan clásica europea (BE) equivale a 12 g y en Estados Unidos se usan 15 g por intercambio. Ninguna es incorrecta: lo esencial es usar siempre la misma norma que indicó tu equipo médico.",
      sections: [
        {
          id: "why-three-norms",
          heading: "Por qué existen tres normas distintas en el mundo",
          html: `
            <p>Al buscar tablas online es habitual encontrar tres cifras distintas — 10 g, 12 g y 15 g — porque cada país adoptó su propia convención clínica:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Norma</th><th scope="col">Nombre y región</th><th scope="col">Origen</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><strong>10 g</strong></th><td>Ración de HC / KE — España, gran parte de Europa, Reino Unido</td><td>Cálculo decimal directo: dividir entre 10 mentalmente (35 g = 3,5 raciones)</td></tr>
                  <tr><th scope="row"><strong>12 g</strong></th><td>UP / BE (Broteinheit) — Alemania, Austria, Suiza, Ucrania</td><td>Estándar histórico basado en 1 rebanada de <a href="/es/alimentos/pan-blanco/">pan blanco</a> (~25 g ≈ 12 g HC)</td></tr>
                  <tr><th scope="row"><strong>15 g</strong></th><td>Carbohydrate Choice — EE. UU. y Canadá (ADA)</td><td>Sistema norteamericano (1 rebanada de pan de molde o 1 <a href="/es/alimentos/manzana/">manzana</a> mediana ≈ 15 g)</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "conversion-table",
          heading: "Comparativa práctica en alimentos cotidianos",
          html: `
            <p>Confundir una tabla de 10 g con una de 12 g genera un <strong>20% de error</strong>, y con una de 15 g hasta un <strong>50%</strong>:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Alimento (ración)</th><th scope="col">Hidratos</th><th scope="col">Norma 10 g</th><th scope="col">Norma 12 g</th><th scope="col">Norma 15 g</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><a href="/es/alimentos/pan-blanco/">Pan blanco</a> (50 g)</th><td>24,5 g</td><td>2,5 raciones</td><td>2,0 UP</td><td>1,6 interc.</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/platano/">Plátano</a> (120 g pelado)</th><td>25,2 g</td><td>2,5 raciones</td><td>2,1 UP</td><td>1,7 interc.</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/leche/">Leche</a> (250 ml)</th><td>12,5 g</td><td>1,3 raciones</td><td>1,0 UP</td><td>0,8 interc.</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/azucar/">Azúcar</a> (15 g)</th><td>15,0 g</td><td>1,5 raciones</td><td>1,3 UP</td><td>1,0 interc.</td></tr>
                  <tr><th scope="row">Comida de 60 g de hidratos</th><td>60,0 g</td><td><strong>6,0 raciones</strong></td><td><strong>5,0 UP</strong></td><td><strong>4,0 interc.</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "which-to-choose",
          heading: "¿Qué norma te conviene utilizar?",
          html: `
            <ul>
              <li><strong>Sigue la pauta de tu endocrinólogo.</strong> En España casi todas las consultas usan <strong>10 g por ración</strong>; si tu pauta está en 12 g, mantén 12 g en todas tus tablas.</li>
              <li><strong>¿Prefieres gramos directos?</strong> Muchos usuarios de bombas de insulina cuentan directamente en gramos totales de hidratos para evitar conversiones.</li>
              <li><strong>Selector en un clic en BreadUnits:</strong> puedes alternar entre <strong>10 g</strong> y <strong>12 g</strong> en la <a href="/es/">calculadora principal</a>, la <a href="/es/tabla-unidades-de-pan/">tabla completa</a> y cada ficha de alimento.</li>
            </ul>
          `,
        },
        {
          id: "how-to-switch",
          heading: "¿Puedo cambiar de 12 g a 10 g por mi cuenta?",
          html: `
            <p>Si solo controlas tu alimentación sin insulina, es un simple cambio de unidad. Si usas insulina rápida en las comidas, <strong>no cambies de norma sin recalcular tus ratios con el médico</strong>, porque pasar de 12 g a 10 g aumenta en un 20% la cifra de raciones.</p>
            <p>También te ayudarán nuestras guías sobre <a href="/es/como-calcular-unidades-de-pan/">cómo calcular las UP</a> y <a href="/es/cuantas-unidades-de-pan-al-dia/">cuántas UP comer al día</a>.</p>
          `,
        },
      ],
      faq: [
        {
          q: "¿Cuál es la norma habitual en España y Latinoamérica?",
          a: "En España el estándar clínico es 1 ración = 10 g de hidratos de carbono. En gran parte de Latinoamérica se emplean tanto 15 g (influencia ADA) como 10 g o 12 g según el hospital.",
        },
        {
          q: "¿Cómo pasar de UP de 12 g a raciones de 10 g?",
          a: "Multiplica el valor en UP (12 g) por 1,2. Por ejemplo, 5 UP (de 12 g) = 60 g de hidratos = 6 raciones (de 10 g).",
        },
        {
          q: "¿Qué significan BE y KE en las tablas alemanas?",
          a: "BE (Broteinheit) equivale a 12 g de hidratos y KE (Kohlenhydrateinheit) equivale a 10 g.",
        },
        {
          q: "¿Guarda BreadUnits la norma que elijo?",
          a: "Sí. Al seleccionar 10 g o 12 g, tu navegador recuerda el ajuste en el almacenamiento local.",
        },
      ],
      ctaTitle: "Calcula con tu norma — 10 g o 12 g",
      ctaText: "Cambia entre 10 g y 12 g con un clic en la calculadora o la tabla completa de BreadUnits: los 167 alimentos se actualizan al instante.",
    },
  },
];
