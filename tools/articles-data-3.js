"use strict";

// Guides 8–10: Reading Food Labels (polyols/fiber), Protein & Fat Delayed Spikes, 25 Snacks Under 1 BU.
// Written in clear, human, lived-experience editorial prose across uk, en, es.
module.exports = [
  // =========================================================================
  // 8. READING FOOD LABELS WITH DIABETES (FIBER, POLYOLS, "SUGAR-FREE")
  // =========================================================================
  {
    id: "food-labels",
    slug: {
      uk: "yak-chytaty-etyketky-pry-diabeti",
      en: "reading-food-labels-diabetes",
      es: "leer-etiquetas-nutricionales-diabetes",
    },
    datePublished: "2026-12-14",
    dateModified: "2026-12-14",
    relatedProducts: ["white-bread", "rye-bread", "plain-yogurt", "oatmeal-dry", "orange-juice"],
    uk: {
      metaTitle: "Як читати етикетки при діабеті: клітковина, поліоли і «без цукру»",
      metaDescription: "Як рахувати ХО за етикеткою: різниця між рядками «Вуглеводи» та «з них цукри», чи віднімати клітковину, мальтит проти еритриту і пастки печива без цукру.",
      eyebrow: "Етикетки та склад",
      h1: "Як читати етикетки продуктів при діабеті: цукри, клітковина і поліоли",
      lead: "Чому печиво з написом «без цукру» піднімає глюкозу майже як звичайне, на який рядок таблиці дивитися на українських та імпортних упаковках і як враховувати цукрові спирти.",
      readTime: "8 хв читання",
      quickAnswer: "Для розрахунку ХО беріть весь рядок «Вуглеводи» (а не підрядок «з них цукри»). На українських та європейських етикетках клітковина вже винесена окремо, тому віднімати її не потрібно. Якщо у складі батончика «без цукру» є мальтит або сорбіт, зазвичай враховують близько половини грамів поліолів, тоді як еритрит і стевія вуглеводів не додають.",
      sections: [
        {
          id: "carbs-vs-sugars",
          heading: "Чому «з них цукри» не підходить для підрахунку ХО",
          html: `
            <p>Найпоширеніша пастка в супермаркеті стосується двох сусідніх рядків у таблиці поживної цінності: <strong>«Вуглеводи»</strong> та <strong>«з них цукри»</strong>. Багато покупців дивляться лише на цукри, бачать там 1,5 г і вважають продукт майже безвуглеводним.</p>
            <p>Насправді крохмаль із пшеничного борошна, рису, кукурудзи чи картоплі в організмі розщеплюється до тієї самої глюкози, що й звичайний білий цукор. Наприклад, у звичайному несолодкому крекері або <a href="/produkty/bilyi-khlib/">білому хлібі</a> цукрів може бути лише 2–3 г на 100 г, але загальних вуглеводів там 49–65 г (тобто 4–5,4 ХО на 100 г).</p>
            <div class="article-callout">
              <p><strong>Базове правило:</strong> у формулу <a href="/yak-rakhuvaty-khlibni-odynytsi/">підрахунку хлібних одиниць</a> завжди підставляють загальний рядок «Вуглеводи» на 100 г. Підрядок «з них цукри» лише підказує, яка частка припадає на швидкі моно- та дисахариди (сахарозу, фруктозу, лактозу).</p>
            </div>
          `,
        },
        {
          id: "fiber-eu-vs-us",
          heading: "Клітковина: різниця між українськими (ЄС) та американськими етикетками",
          html: `
            <p>В англомовних порадах часто пишуть: «відніміть харчові волокна (Dietary Fiber) від загальних вуглеводів». Якщо застосувати цю пораду до українського хліба з висівками чи цільнозернових хлібців, ви штучно занизите ХО і отримаєте вищий цукор після їжі.</p>
            <p>Причина полягає в різних стандартах маркування харчових продуктів:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Стандарт упаковки</th><th scope="col">Як записані вуглеводи</th><th scope="col">Чи віднімати клітковину</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Україна, ЄС, Велика Британія</th><td>«Вуглеводи» (засвоювані) окремо, «Харчові волокна» окремим рядком нижче</td><td><strong>Ні.</strong> Клітковина вже виключена із загальних вуглеводів</td></tr>
                  <tr><th scope="row">США та Канада (Nutrition Facts)</th><td>«Total Carbohydrate» включає крохмаль, цукри і клітковину разом (на порцію)</td><td><strong>Так.</strong> Із Total Carbohydrate віднімають рядок Dietary Fiber</td></tr>
                </tbody>
              </table>
            </div>
            <p>Перевірити, який перед вами формат, легко за відступом у таблиці. Якщо слово <em>Dietary Fiber</em> надруковане з відступом усередині блоку <em>Total Carbohydrate</em> (як на американських протеїнових батончиках чи арахісовій пасті), клітковину віднімають, а порцію переводять із грамів per serving у звичну вагу. На всіх українських і європейських пачках цифру з рядка «Вуглеводи» беруть як є.</p>
          `,
        },
        {
          id: "polyols",
          heading: "Цукрозамінники та поліоли: чому мальтит і еритрит працюють по-різному",
          html: `
            <p>На полицях «діабетичних» солодощів цукор найчастіше замінюють поліолами (цукровими спиртами): мальтитом, сорбітом, ксилітом, ізомальтом або еритритом. На етикетці їх часто включають у загальні вуглеводи з приміткою «з них поліоли» (або багатоатомні спирти).</p>
            <p>Для глюкози крові між ними величезна різниця:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Підсолоджувач</th><th scope="col">Орієнтовний ГІ</th><th scope="col">Як зазвичай враховують у ХО</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Мальтит (Maltitol, E965), мальтитний сироп</th><td>35 (сироп до 52)</td><td>Враховують приблизно <strong>50%</strong> грамів (сироп у цукерках іноді до 60–70%)</td></tr>
                  <tr><th scope="row">Сорбіт (E420), ксиліт (E967), ізомальт (E953)</th><td>7 – 13</td><td>Частково засвоюються повільно; зазвичай рахують від <strong>30% до 50%</strong> при великих порціях</td></tr>
                  <tr><th scope="row">Еритрит (Erythritol, E968)</th><td>0</td><td><strong>0 ХО.</strong> Майже не розщеплюється до глюкози (віднімають повністю)</td></tr>
                  <tr><th scope="row">Стевія, сукралоза, аспартам, ацесульфам К</th><td>0</td><td><strong>0 ХО.</strong> Інтенсивні підсолоджувачі використовуються в частках грама</td></tr>
                </tbody>
              </table>
            </div>
            <p>Тому шоколад на еритриті зі стевією майже не рухає графік моніторингу (там працюють лише природні вуглеводи какао й сухого молока), а шоколад або вафлі на мальтиті помітно піднімають цукор, до того ж велика порція поліолів понад 20–30 г часто викликає здуття живота.</p>
          `,
        },
        {
          id: "sugar-free-traps",
          heading: "Три типові пастки продуктів із позначкою «Без цукру»",
          html: `
            <ol>
              <li><strong>Печиво та вафлі «на фруктозі» або «без доданого цукру».</strong> Основу такого печива все одно становить біле пшеничне борошно вищого ґатунку (60–70 г крохмалю на 100 г). Навіть без грама сахарози 3–4 штуки такого печива (50 г) дають близько 2,5 ХО.</li>
              <li><strong>Фруктові соки та смузі «No added sugar».</strong> У <a href="/produkty/apelsynovyi-sik/">100% апельсиновому</a> або яблучному соку немає доданого цукру, але є 10–12 г власних природних цукрів фрукта на кожні 100 мл. Склянка 250 мл — це повноцінні 2–2,5 ХО з високою швидкістю всмоктування.</li>
              <li><strong>Фітнес-йогурти, гранола та рослинне молоко.</strong> Вівсяне чи рисове молоко «без цукру» отримує солодкість під час ферментації крохмалю і містить 6,5–9 г швидких вуглеводів на 100 мл (більше, ніж звичайне коров’яче <a href="/produkty/moloko/">молоко</a> з 4,8–5 г).</li>
            </ol>
          `,
        },
        {
          id: "worked-example",
          heading: "Практичний приклад розрахунку батончика за етикеткою",
          html: `
            <p>Припустімо, ви купили протеїновий батончик у глазурі вагою <strong>50 г</strong>. На звороті української етикетки на 100 г вказано: <em>Вуглеводи: 36 г (з них цукри: 3 г, поліоли: 24 г)</em>. У складі зазначено підсолоджувач <strong>мальтит</strong>.</p>
            <ul>
              <li>Засвоювані крохмалі та цукри на 100 г: <code>36 − 24 = 12 г</code>.</li>
              <li>Додаємо половину мальтиту: <code>24 × 0,5 = 12 г</code>. Разом ефективних вуглеводів: близько <code>24 г на 100 г</code>.</li>
              <li>Перераховуємо на вагу батончика 50 г: <code>(24 ÷ 100) × 50 = 12 г</code> вуглеводів, тобто <strong>1,0 ХО</strong> за норми 12 г (або 1,2 ХО за норми 10 г).</li>
            </ul>
            <p>Якби підсолоджувачем у такому самому батончику був чистий <strong>еритрит</strong>, ефективні вуглеводи склали б лише <code>(12 ÷ 100) × 50 = 6 г</code> (<strong>0,5 ХО</strong>). Зберегти такий батончик із вже порахованими вуглеводами на 100 г зручно через кнопку «+ Свій» в <a href="/">онлайн-калькуляторі BreadUnits</a>.</p>
          `,
        },
      ],
      faq: [
        {
          q: "Чи підходить фруктоза як безпечний замінник цукру при діабеті?",
          a: "Фруктоза має нижчий ГІ (~19–23), ніж звичайний цукор, але вона все одно є повноцінним вуглеводом (99–100 г вуглеводів на 100 г), який рахують у хлібних одиницях і який у великих кількостях навантажує печінку.",
        },
        {
          q: "На упаковці написано вагу вуглеводів на порцію 30 г, а я з’їв 45 г. Як порахувати?",
          a: "Якщо є колонка на 100 г, беріть її. Якщо вказано лише на порцію 30 г (наприклад, 18 г вуглеводів), поділіть 18 на 30 і помножте на 45: отримаєте 27 г вуглеводів (2,3 ХО за норми 12 г).",
        },
        {
          q: "Що означає мальтодекстрин у складі продукту «без цукру»?",
          a: "Мальтодекстрин — це продукт розщеплення крохмалю з дуже високим ГІ (85–105), який підвищує глюкозу швидше за столовий цукор, хоча формально може не позначатися як сахароза. Його завжди рахують на 100%.",
        },
      ],
      ctaTitle: "Введіть вуглеводи з етикетки за 5 секунд",
      ctaText: "Перемкніть калькулятор у режим «Вручну» або збережіть улюблений магазинний продукт у власний список у браузері.",
    },

    en: {
      metaTitle: "Reading Food Labels With Diabetes: Fiber, Polyols & Sugar-Free",
      metaDescription: "How to count bread units and carbs from nutrition labels: US vs EU fiber rules, total carbs vs sugars, maltitol vs erythritol, and sugar-free label traps.",
      eyebrow: "Labels & ingredients",
      h1: "How to read nutrition labels with diabetes: fiber, polyols, and sugar-free traps",
      lead: "Why sugar-free cookies can raise blood glucose almost like regular biscuits, when to subtract dietary fiber (and when not to), and how different sugar alcohols behave.",
      readTime: "8 min read",
      quickAnswer: "Always count from the total carbohydrate line rather than 'of which sugars'. On US and Canadian labels, subtract dietary fiber from Total Carbohydrate; on European and UK labels, fiber is already separated, so never subtract it again. For sugar alcohols, erythritol and stevia count as 0 BU, while maltitol is typically counted at about 50% of its grams.",
      sections: [
        {
          id: "carbs-vs-sugars",
          heading: "Total carbohydrates vs 'of which sugars'",
          html: `
            <p>The single most common grocery-store mistake is looking at the <strong>Sugars</strong> sub-line instead of <strong>Carbohydrates</strong>. A box of savoury crackers or <a href="/en/foods/white-bread/">white bread</a> may show only 2 g of sugar per 100 g, yet contain 50–65 g of starch that digests directly into blood glucose.</p>
            <div class="article-callout">
              <p><strong>Core rule:</strong> plug the main Carbohydrate figure into the <a href="/en/how-to-calculate-bread-units/">bread-unit formula</a>. The 'of which sugars' line only tells you how much of that total comes from fast simple sugars rather than starch.</p>
            </div>
          `,
        },
        {
          id: "fiber-eu-vs-us",
          heading: "Dietary fiber: why European and US labels work differently",
          html: `
            <p>Many English-language diabetes blogs repeat one rule: subtract dietary fiber from total carbs. If you apply that rule to a loaf of <a href="/en/foods/rye-bread/">rye bread</a> or oat crispbread bought in Europe or the UK, you will undercount your portion every time.</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Label region</th><th scope="col">How carbs are printed</th><th scope="col">Subtract fiber?</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">EU, UK, Ukraine, Australia</th><td>'Carbohydrate' lists digestible carbs per 100 g; 'Fibre' sits on its own separate line</td><td><strong>No.</strong> Fiber has already been excluded</td></tr>
                  <tr><th scope="row">United States &amp; Canada</th><td>'Total Carbohydrate' per serving bundles starch, sugar, fiber, and sugar alcohols together</td><td><strong>Yes.</strong> Subtract Dietary Fiber from Total Carbohydrate</td></tr>
                </tbody>
              </table>
            </div>
            <p>Check the indentation on the package: if <em>Dietary Fiber</em> is indented underneath <em>Total Carbohydrate</em>, subtract it. If <em>Fibre</em> sits flush left as its own main row, leave the Carbohydrate number untouched.</p>
          `,
        },
        {
          id: "polyols",
          heading: "Sugar alcohols (polyols): maltitol vs erythritol",
          html: `
            <p>'No added sugar' chocolates and protein bars usually rely on polyols (sugar alcohols). Labels often list 35 g of carbs per 100 g with a sub-line saying 'of which polyols: 24 g'. Not all polyols act the same way in the bloodstream:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Sweetener</th><th scope="col">Typical GI</th><th scope="col">Practical carb counting</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Maltitol (E965) &amp; maltitol syrup</th><td>35 (syrup up to 52)</td><td>Count roughly <strong>50%</strong> of polyol grams toward BU</td></tr>
                  <tr><th scope="row">Sorbitol, xylitol, isomalt</th><td>7 – 13</td><td>Slow partial absorption; many people count <strong>30–50%</strong> in larger portions</td></tr>
                  <tr><th scope="row">Erythritol (E968)</th><td>0</td><td><strong>0 BU.</strong> Subtract erythritol grams completely</td></tr>
                  <tr><th scope="row">Stevia, sucralose, aspartame, monk fruit</th><td>0</td><td><strong>0 BU.</strong> Used in milligram amounts with no glucose load</td></tr>
                </tbody>
              </table>
            </div>
            <p>Read the ingredient list before trusting a 'keto' or 'diabetic' wrapper. Maltitol syrup in gummy candies or wafers raises glucose noticeably, whereas erythritol plus stevia leaves only the natural carbs from cocoa, nuts, or milk powder.</p>
          `,
        },
        {
          id: "sugar-free-traps",
          heading: "Three everyday 'no added sugar' traps",
          html: `
            <ol>
              <li><strong>Sugar-free biscuits and wafers.</strong> Refined wheat flour still makes up 60% of the biscuit. Four small sugar-free cookies (50 g) routinely carry 25–30 g of starch and maltitol, around 2 to 2.5 BU.</li>
              <li><strong>100% fruit juices and smoothies.</strong> <a href="/en/foods/orange-juice/">Pure orange juice</a> has zero added sucrose, yet 250 ml delivers 25–28 g of fast liquid fruit sugar (over 2 BU).</li>
              <li><strong>Unsweetened oat and rice drinks.</strong> Enzymatic processing turns grain starch into maltose during production, giving unsweetened oat milk 6.5–8.5 g of fast carbs per 100 ml, higher than regular cow's <a href="/en/foods/milk/">milk</a> (5 g).</li>
            </ol>
          `,
        },
        {
          id: "worked-example",
          heading: "Worked example: counting a 50 g protein bar",
          html: `
            <p>Suppose a <strong>50 g</strong> chocolate protein bar (EU label, values per 100 g) lists: <em>Carbohydrate: 36 g (of which sugars: 3 g, of which polyols: 24 g)</em>, sweetened with <strong>maltitol</strong>.</p>
            <ul>
              <li>Non-polyol carbs per 100 g: <code>36 − 24 = 12 g</code>.</li>
              <li>Half of the maltitol: <code>24 × 0.5 = 12 g</code>. Effective carbs per 100 g: <code>24 g</code>.</li>
              <li>For one 50 g bar: <code>(24 ÷ 100) × 50 = 12 g</code> carbs, which equals <strong>1.0 BU</strong> at the 12 g norm (or 0.8 BU at 15 g).</li>
            </ul>
            <p>If the exact same bar used <strong>erythritol</strong> instead of maltitol, effective carbs would drop to <code>6 g</code> (<strong>0.5 BU</strong>). You can save packaged snacks you buy often using '+ Custom' in the <a href="/en/">BreadUnits calculator</a>.</p>
          `,
        },
      ],
      faq: [
        {
          q: "Is fructose-sweetened food free of bread units?",
          a: "No. Fructose has a lower GI (~19–23) than table sugar, but it still contains nearly 100 g of carbohydrate per 100 g and must be counted in your carbohydrate total.",
        },
        {
          q: "What is maltodextrin on a sugar-free label?",
          a: "Maltodextrin is a starch derivative with a very high GI (85–105). Even when a label says '0 g sugar', maltodextrin raises blood glucose rapidly and counts 100% as carbohydrate.",
        },
        {
          q: "Should I use raw or cooked nutrition values on pasta and rice boxes?",
          a: "Check the column header carefully: most European grain packs print values per 100 g of dry uncooked product, while some ready-to-heat pouches print cooked weight. Mixing the two causes a 2.5–3× error.",
        },
      ],
      ctaTitle: "Calculate any nutrition label in seconds",
      ctaText: "Switch the calculator to Manual mode or save your go-to store brands locally in your browser.",
    },

    es: {
      metaTitle: "Cómo Leer Etiquetas en Diabetes: Fibra, Polialcoholes y Sin Azúcar",
      metaDescription: "Cómo contar unidades de pan y raciones desde etiquetas nutricionales: hidratos vs azúcares, fibra en Europa vs EE. UU., maltitol frente a eritritol y trampas.",
      eyebrow: "Etiquetado e ingredientes",
      h1: "Cómo leer etiquetas nutricionales en diabetes: azúcares, fibra y polialcoholes",
      lead: "Por qué unas galletas «sin azúcares añadidos» suben la glucosa casi igual que las normales, cuándo descontar la fibra y cómo contabilizar el maltitol frente al eritritol.",
      readTime: "8 min de lectura",
      quickAnswer: "Para calcular UP o raciones utiliza siempre la fila principal «Hidratos de carbono» y nunca solo «de los cuales azúcares». En el etiquetado europeo y español la fibra alimentaria ya figura aparte, así que no se resta. En productos con polialcoholes, el eritritol y la estevia suman 0 UP, mientras que del maltitol suele contarse alrededor del 50%.",
      sections: [
        {
          id: "carbs-vs-sugars",
          heading: "Hidratos de carbono totales frente a «de los cuales azúcares»",
          html: `
            <p>El fallo más repetido en el supermercado consiste en mirar solo la sublínea <strong>«de los cuales azúcares»</strong>. Un paquete de picos, colines o <a href="/es/alimentos/pan-blanco/">pan blanco</a> apenas tiene 2 o 3 g de azúcares por 100 g, pero concentra entre 49 y 70 g de almidón que se transforma en glucosa al digerirse.</p>
            <div class="article-callout">
              <p><strong>Regla práctica:</strong> aplica siempre la cifra total de «Hidratos de carbono» en la <a href="/es/como-calcular-unidades-de-pan/">fórmula de unidades de pan o raciones</a>. Los azúcares solo indican qué parte se absorberá con mayor rapidez.</p>
            </div>
          `,
        },
        {
          id: "fiber-eu-vs-us",
          heading: "Fibra alimentaria: diferencia entre etiquetas europeas y estadounidenses",
          html: `
            <p>En muchos libros traducidos del inglés se recomienda restar la fibra de los carbohidratos totales. Hacer eso con un <a href="/es/alimentos/pan-de-centeno/">pan de centeno</a> o unas tostadas integrales compradas en España o el resto de Europa reduce de más el cálculo.</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Formato de etiqueta</th><th scope="col">Cómo aparecen los hidratos</th><th scope="col">¿Se resta la fibra?</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">España, Unión Europea, Ucrania</th><td>«Hidratos de carbono» por 100 g solo incluye hidratos asimilables; «Fibra alimentaria» va en fila propia</td><td><strong>No.</strong> La fibra ya está descontada</td></tr>
                  <tr><th scope="row">EE. UU., México y Canadá (Nutrition Facts)</th><td>«Total Carbohydrate» por porción suma almidón, azúcares y «Dietary Fiber»</td><td><strong>Sí.</strong> Se resta Dietary Fiber del total</td></tr>
                </tbody>
              </table>
            </div>
            <p>En productos importados con tabla <em>Nutrition Facts</em> en inglés, fíjate si <em>Dietary Fiber</em> aparece sangrada dentro de <em>Total Carbohydrate</em>; solo en ese caso se descuenta.</p>
          `,
        },
        {
          id: "polyols",
          heading: "Edulcorantes y polialcoholes: maltitol frente a eritritol",
          html: `
            <p>Los chocolates, turrones y barritas «sin azúcar» suelen sustituir la sacarosa por polialcoholes (alcoholes de azúcar). Su impacto sobre la glucemia cambia mucho según cuál figure en los ingredientes:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Edulcorante</th><th scope="col">IG orientativo</th><th scope="col">Cómo suele contarse en UP / raciones</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Maltitol (E965) y jarabe de maltitol</th><td>35 (jarabe hasta 52)</td><td>Se contabiliza cerca del <strong>50%</strong> de sus gramos</td></tr>
                  <tr><th scope="row">Sorbitol, xilitol, isomalt</th><td>7 – 13</td><td>Absorción parcial lenta; suele contarse entre <strong>30% y 50%</strong> en porciones grandes</td></tr>
                  <tr><th scope="row">Eritritol (E968)</th><td>0</td><td><strong>0 UP.</strong> Se resta por completo de los hidratos</td></tr>
                  <tr><th scope="row">Estevia, sucralosa, sacarina, aspartamo</th><td>0</td><td><strong>0 UP.</strong> Edulcorantes intensivos sin aporte glucémico</td></tr>
                </tbody>
              </table>
            </div>
            <p>Un chocolate endulzado con eritritol y estevia apenas aporta los hidratos propios del cacao, mientras que unas galletas con maltitol elevan claramente la glucosa y, a partir de 25–30 g, suelen provocar gases o molestias digestivas.</p>
          `,
        },
        {
          id: "sugar-free-traps",
          heading: "Tres trampas frecuentes del reclamo «Sin azúcares añadidos»",
          html: `
            <ol>
              <li><strong>Galletas y bollería «sin azúcar».</strong> Siguen llevando un 55–65% de harina refinada de trigo. Cuatro galletas María sin azúcar (30–35 g) rondan fácilmente 1,5–2 raciones de hidratos.</li>
              <li><strong>Zumos exprimidos 100% fruta.</strong> Un vaso de 250 ml de <a href="/es/alimentos/zumo-de-naranja/">zumo de naranja</a> natural sin azúcar añadido concentra entre 24 y 26 g de azúcares libres de absorción rápida (2 UP de 12 g o 2,5 raciones de 10 g).</li>
              <li><strong>Bebidas vegetales de avena o arroz «0% azúcares añadidos».</strong> Al hidrolizar el cereal se generan azúcares propios del grano (6,5–9 g por 100 ml), superando los 4,8–5 g de la <a href="/es/alimentos/leche/">leche</a> entera o semidesnatada.</li>
            </ol>
          `,
        },
        {
          id: "worked-example",
          heading: "Ejemplo práctico con una barrita de 50 g",
          html: `
            <p>Supongamos una barrita proteica de <strong>50 g</strong> cuya tabla europea por 100 g marca: <em>Hidratos de carbono: 36 g (azúcares: 3 g, polialcoholes: 24 g)</em>, elaborada con <strong>maltitol</strong>.</p>
            <ul>
              <li>Hidratos no procedentes de polialcoholes: <code>36 − 24 = 12 g</code>.</li>
              <li>Mitad del maltitol: <code>24 × 0,5 = 12 g</code>. Total asimilable estimado: <code>24 g por 100 g</code>.</li>
              <li>En la barrita de 50 g: <code>(24 ÷ 100) × 50 = 12 g</code> de hidratos, es decir, <strong>1,0 UP</strong> (norma 12 g) o <strong>1,2 raciones</strong> (norma 10 g).</li>
            </ul>
            <p>Si el polialcohol fuera <strong>eritritol</strong>, la barrita quedaría en solo <code>6 g</code> de hidratos (0,5 UP). Puedes guardar tus productos habituales con «+ Propio» en la <a href="/es/">calculadora BreadUnits</a>.</p>
          `,
        },
      ],
      faq: [
        {
          q: "¿Los productos con fructosa están libres de raciones?",
          a: "No. Aunque la fructosa tiene un IG bajo (~19–23), aporta 100 g de hidratos por cada 100 g y debe contabilizarse dentro de las unidades de pan o raciones.",
        },
        {
          q: "¿Qué pasa si aparece maltodextrina en un producto «sin azúcar»?",
          a: "La maltodextrina procede del almidón y tiene un IG muy elevado (85–105). Sube la glucosa más rápido que el azúcar común y cuenta al 100% como carbohidrato.",
        },
        {
          q: "¿La tabla de un paquete de arroz o pasta se refiere a peso crudo o cocido?",
          a: "En casi todos los envases europeos las cifras por 100 g corresponden al producto seco sin cocer, salvo que la etiqueta indique expresamente «por 100 g de producto preparado».",
        },
      ],
      ctaTitle: "Calcula cualquier etiqueta en segundos",
      ctaText: "Usa el modo Manual de la calculadora o guarda tus marcas habituales en tu navegador sin crear cuenta.",
    },
  },

  // =========================================================================
  // 9. PROTEIN, FAT & DELAYED BLOOD SUGAR SPIKES (PIZZA EFFECT / FPU)
  // =========================================================================
  {
    id: "protein-fat",
    slug: {
      uk: "bilky-ta-zhyry-pry-diabeti",
      en: "protein-and-fat-blood-sugar",
      es: "proteinas-y-grasas-glucosa",
    },
    datePublished: "2026-12-14",
    dateModified: "2026-12-14",
    relatedProducts: ["pizza", "big-mac", "syrnik", "pelmeni", "plov", "french-fries"],
    uk: {
      metaTitle: "Чому білки і жири піднімають цукор через 3–5 годин: піца, сир і БЖО",
      metaDescription: "Чому після піци, шашлику чи сирників глюкоза залишається нормальною через годину, але росте через 3–5 годин: механізм жирів і білків та поняття БЖО.",
      eyebrow: "Складні прийоми їжі",
      h1: "Чому білки та жири піднімають цукор через 3–5 годин: ефект піци і БЖО",
      lead: "Ви точно порахували ХО на вечерю, через півтори години на глюкометрі ідеальні 6,2 ммоль/л, а вночі цукор повзе до 11–13 ммоль/л. Розбираємо, як великі порції жиру й білка змінюють криву глюкози.",
      readTime: "7 хв читання",
      quickAnswer: "У невеликих збалансованих порціях білки й жири не рахують у ХО, бо вони лише м’яко сповільнюють засвоєння гарніру. Але велика кількість жиру (понад 30–40 г) гальмує спорожнення шлунка і тимчасово знижує чутливість до інсуліну, а велика порція білка (понад 35–40 г за раз) частково перетворюється в печінці на глюкозу через 3–6 годин.",
      sections: [
        {
          id: "pizza-effect",
          heading: "Як працює «ефект піци» по годинах",
          html: `
            <p>Кожен, хто користується безперервним моніторингом глюкози (CGM), бачив цю картину після <a href="/produkty/pitsa/">піци</a>, бургера з <a href="/produkty/kartoplia-fri/">картоплею фрі</a> або тарілки <a href="/produkty/pelmeni/">пельменів</a> зі сметаною. У перші 60–90 хвилин після їжі цукор може бути навіть занизьким, зате на 3-й, 4-й і 5-й годині починається впертий і тривалий підйом.</p>
            <p>Тут одночасно працюють два фізіологічні процеси:</p>
            <ul>
              <li><strong>Уповільнення спорожнення шлунка.</strong> Розплавлений сир, олія, жирне м’ясо чи соус затримують перехід борошняної основи в тонкий кишківник. Вуглеводи надходять у кров не за перші півтори години, а розтягуються на весь вечір.</li>
              <li><strong>Тимчасова жирова інсулінорезистентність.</strong> Через 3–5 годин після дуже жирної страви вільні жирні кислоти в крові знижують чутливість тканин до інсуліну, тому звична компенсація на останні грами вуглеводів спрацьовує слабше.</li>
            </ul>
          `,
        },
        {
          id: "gluconeogenesis",
          heading: "Коли піднімає цукор «чистий» білок без жодного грама вуглеводів",
          html: `
            <p>Інша типова ситуація трапляється після вечері, де взагалі не було гарніру чи хліба: наприклад, 250–300 г шашлику, великий стейк із риби або 250 г кисломолочного сиру. Через 3–4 години графік глюкози плавно йде вгору на 2–4 ммоль/л.</p>
            <p>Коли в прийомі їжі майже немає вуглеводів, але надходить велика кількість амінокислот (зазвичай понад 35–40 г чистого білка, що дорівнює ~180–200 г готового м’яса чи риби), організм запускає <strong>глюконеогенез</strong> у печінці та стимулює викид гормону глюкагону. Частина амінокислот повільно перетворюється на глюкозу.</p>
            <p>Якщо ж ви з’їли звичайне варене яйце або 80–100 г курячого філе разом із порцією <a href="/produkty/hretchka/">гречки</a> чи салатом, такого помітного відкладеного стрибка зазвичай не виникає.</p>
          `,
        },
        {
          id: "dishes-table",
          heading: "Страви, які найчастіше дають відкладений хвіст глюкози",
          html: `
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Страва</th><th scope="col">Що всередині</th><th scope="col">Типовий час пізнього підйому</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><a href="/produkty/pitsa/">Піца</a>, хачапурі, лазанья</th><td>Біле борошно (багато ХО) + великий шар жирного сиру</td><td>Дві хвилі: помірна через 1–1,5 год і тривала на 3–6 год</td></tr>
                  <tr><th scope="row"><a href="/produkty/bih-mak/">Бургер</a> + <a href="/produkty/kartoplia-fri/">картопля фрі</a></th><td>Швидка булка й крохмаль + фритюрний жир і котлета</td><td>Ранній провал або плато, потім ріст із 2,5 до 5–6 год</td></tr>
                  <tr><th scope="row"><a href="/produkty/plov/">Плов із м’ясом</a>, смажені <a href="/produkty/pelmeni/">пельмені</a></th><td>Рис або тісто, просочені жиром, плюс м’ясо</td><td>Розтягнутий підйом на 3–5 годин після прийому їжі</td></tr>
                  <tr><th scope="row">Кисломолочний сир (200+ г), <a href="/produkty/syrnyk/">сирники</a> зі сметаною</th><td>Концентрований казеїновий білок + молочний жир і трохи борошна</td><td>Плавний підйом через 2,5–4,5 години (особливо помітний уночі)</td></tr>
                  <tr><th scope="row">Шашлик, стейк, риба на грилі з овочами (0 ХО)</th><td>Велика порція білка та жиру без вуглеводного гарніру</td><td>Повільний ріст через 3–5 годин без першого піка</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "fpu-concept",
          heading: "Що таке білково-жирова одиниця (БЖО) у діабетології",
          html: `
            <p>У європейській клінічній практиці (зокрема у Варшавській школі помпової інсулінотерапії) для опису таких страв використовують поняття <strong>білково-жирової одиниці (БЖО / FPU)</strong>. Одна БЖО умовно дорівнює <strong>100 ккал</strong>, які надходять саме з білків і жирів (1 г білка = 4 ккал, 1 г жиру = 9 ккал).</p>
            <p>Цей показник не призначений для механічного додавання до звичайних ХО один до одного: швидкі вуглеводи працюють у перші 1–2 години, а енергія з білків і жирів розгортається протягом 3–6 годин. У помповій терапії лікарі іноді налаштовують для таких прийомів їжі подовжений або комбінований болюс, а на шприц-ручках — обговорюють розділення підходу за даними моніторингу.</p>
            <div class="article-callout">
              <p><strong>Важливо:</strong> чутливість до білків і жирів дуже індивідуальна, а у людей із діабетом 2-го типу або збереженою власною секрецією інсуліну підшлункова часто сама закриває білковий хвіст. Будь-які зміни у схемі компенсації жирних страв узгоджуйте виключно зі своїм ендокринологом.</p>
            </div>
          `,
        },
        {
          id: "practical-habits",
          heading: "4 побутові звички, які роблять складні вечері передбачуванішими",
          html: `
            <ol>
              <li><strong>Перевіряйте глюкозу не лише через 2 години, а й через 3,5–4 години</strong> після піци, застілля чи сирної вечері, особливо перед сном.</li>
              <li><strong>Не плануйте дуже жирні експерименти пізно ввечері.</strong> Вдень, коли ви бадьорі й рухаєтеся, помітити й скоригувати відкладений підйом набагато спокійніше, ніж о 2-й годині ночі.</li>
              <li><strong>Додавайте свіжу зелень і некрохмалисті овочі.</strong> Порція салату з огірків, капусти чи помідорів дає об’єм і допомагає обмежитися двома шматками піци замість чотирьох.</li>
              <li><strong>Записуйте вдалі комбінації.</strong> Якщо ви знаєте точну вагу своєї улюбленої піци чи порції сирників і бачили на графіку CGM, як організм відреагував минулого разу, наступний такий обід пройде без сюрпризів.</li>
            </ol>
          `,
        },
      ],
      faq: [
        {
          q: "Чи потрібно рахувати БЖО на кожен звичайний прийом їжі?",
          a: "Ні. У повсякденних тарілках із помірною порцією м’яса, риби, яйця чи ложкою олії в салаті достатньо точного підрахунку вуглеводів (ХО). Вплив білків і жирів стає помітним переважно у великих, ситних або ресторанних порціях.",
        },
        {
          q: "Чому після жирної їжі спочатку буває гіпоглікемія, а потім високий цукор?",
          a: "Жир затримує вуглеводи в шлунку, тому швидкий інсулін, введений перед їжею, встигає розгорнутися раніше, ніж глюкоза з їжі потрапить у кров. А коли інсулін уже завершує дію через 3–4 години, основна маса вуглеводів і жирів якраз доходить.",
        },
        {
          q: "Чи піднімають цукор горіхи та твердий сир?",
          a: "Жменя горіхів (20–30 г) або 30–40 г твердого сиру на перекус майже не змінюють рівень глюкози. Але ціла пачка горіхів (100–150 г, де 600–900 ккал жиру й білка) може дати повільне підвищення через кілька годин.",
        },
      ],
      ctaTitle: "Зберіть всю вечерю на одній Тарілці",
      ctaText: "Порахуйте точні ХО, вуглеводи та сумарне глікемічне навантаження страви в калькуляторі BreadUnits.",
    },

    en: {
      metaTitle: "Why Protein and Fat Raise Blood Sugar 3–5 Hours Later (Pizza Effect)",
      metaDescription: "Why blood glucose looks flat 90 minutes after pizza, burgers, or steak, then climbs 3–5 hours later: delayed gastric emptying, gluconeogenesis, and fat-protein units.",
      eyebrow: "Mixed & high-fat meals",
      h1: "Why protein and fat raise blood sugar 3–5 hours later: the pizza effect explained",
      lead: "You counted every gram of carbohydrate at dinner, saw a steady 110 mg/dL (6.1 mmol/L) ninety minutes later, and woke up high at 2 a.m. Here is how large amounts of fat and protein reshape the glucose curve.",
      readTime: "7 min read",
      quickAnswer: "In moderate everyday servings, protein and fat are not counted as bread units because they only gently slow digestion. However, high-fat meals (over 30–40 g fat) delay stomach emptying and temporarily increase insulin resistance, while large low-carb protein portions (over 35–40 g protein) trigger slow liver glucose release 3 to 6 hours later.",
      sections: [
        {
          id: "pizza-effect",
          heading: "How the 'pizza effect' unfolds hour by hour",
          html: `
            <p>Continuous glucose monitors (CGMs) made this pattern impossible to miss after <a href="/en/foods/pizza/">pizza</a>, a <a href="/en/foods/big-mac/">burger</a> with <a href="/en/foods/french-fries/">French fries</a>, or creamy pasta. Blood sugar often stays flat—or even dips—during the first 60–90 minutes, then climbs stubbornly through hours 3, 4, and 5.</p>
            <ul>
              <li><strong>Delayed gastric emptying.</strong> Melted cheese, frying oil, and rich sauces hold the starchy crust or bun in the stomach longer, stretching carbohydrate absorption over the entire evening.</li>
              <li><strong>Temporary fat-induced insulin resistance.</strong> Elevated free fatty acids several hours after a heavy meal blunt insulin sensitivity, so the late wave of carbs pushes glucose higher than expected.</li>
            </ul>
          `,
        },
        {
          id: "gluconeogenesis",
          heading: "When a zero-carb steak or cottage-cheese bowl raises glucose",
          html: `
            <p>A different late rise happens after a meal with virtually zero carbs: a 250–300 g grilled steak, a large plate of roast poultry, or a big bowl of plain quark/cottage cheese. Three to four hours later, glucose drifts upward smoothly.</p>
            <p>When a large dose of amino acids arrives without carbohydrates (typically 35–40 g+ of pure protein, roughly 180–200 g of cooked meat or fish), the body releases glucagon and converts part of those amino acids into glucose in the liver (<strong>gluconeogenesis</strong>). By contrast, an egg or 90 g of chicken breast alongside <a href="/en/foods/buckwheat/">buckwheat</a> or salad rarely causes an noticeable late bump on its own.</p>
          `,
        },
        {
          id: "dishes-table",
          heading: "Meals most likely to produce a 3–6 hour tail",
          html: `
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Meal</th><th scope="col">Macro profile</th><th scope="col">Typical glucose timing</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><a href="/en/foods/pizza/">Pizza</a>, lasagna, cheese pies</th><td>Refined flour crust (high BU) + heavy melted cheese fat</td><td>Modest rise at 1–1.5 h, sustained second wave at 3–6 h</td></tr>
                  <tr><th scope="row"><a href="/en/foods/big-mac/">Burger</a> &amp; <a href="/en/foods/french-fries/">fries</a></th><td>Fast bun &amp; potato starch + deep-fry oil and beef patty</td><td>Early plateau or dip, followed by a climb from 2.5 to 5.5 h</td></tr>
                  <tr><th scope="row"><a href="/en/foods/pilaf/">Meat pilaf</a>, <a href="/en/foods/pelmeni/">dumplings</a> with sour cream</th><td>Rice or dough coated in fat + meat filling</td><td>Extended post-meal curve lasting 3–5 hours</td></tr>
                  <tr><th scope="row">Large quark / cottage cheese bowl or <a href="/en/foods/syrniki/">syrniki</a></th><td>Dense slow-digesting casein protein + dairy fat</td><td>Gradual rise 2.5–4.5 hours later, especially overnight</td></tr>
                  <tr><th scope="row">Grilled steak or barbecue + green salad (0 BU)</th><td>High protein &amp; fat with negligible carbs</td><td>No early peak; slow rise starting around hour 3</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "fpu-concept",
          heading: "What Fat-Protein Units (FPUs) mean in diabetes care",
          html: `
            <p>In European pump therapy education (such as the Warsaw FPU method), educators sometimes describe heavy meals using <strong>Fat-Protein Units (1 FPU = 100 kcal from protein and fat)</strong>. Unlike regular bread units, which act within 1–2 hours, fat-protein energy unfolds slowly over 3 to 6 hours.</p>
            <div class="article-callout">
              <p><strong>Important medical note:</strong> never add FPUs straight into your regular upfront carb count on your own. Doing so risks an early low while the meal is still sitting in your stomach. Always review CGM traces of high-fat meals with your endocrinologist or diabetes educator before changing bolus timing or split strategies.</p>
            </div>
          `,
        },
        {
          id: "practical-habits",
          heading: "4 practical habits for predictable evenings",
          html: `
            <ol>
              <li><strong>Check glucose at 3.5–4 hours, not only at 2 hours,</strong> after pizza, takeout, or barbecue dinners.</li>
              <li><strong>Test unfamiliar heavy meals at lunch rather than late at night,</strong> when it is much easier to watch how your glucose responds while awake.</li>
              <li><strong>Pair rich slices with a crisp vegetable starter.</strong> Eating leafy greens or <a href="/en/zero-bread-unit-foods/">zero-BU vegetables</a> first improves satiety so two slices of pizza feel satisfying instead of four.</li>
              <li><strong>Keep brief notes on repeat favourites.</strong> Once you know how your body handles two slices of your usual pizzeria crust, future Fridays stop being a guessing game.</li>
            </ol>
          `,
        },
      ],
      faq: [
        {
          q: "Do I need to count protein and fat at every normal meal?",
          a: "No. Standard balanced meals with a palm-sized serving of fish, poultry, eggs, or a spoon of olive oil are well covered by accurate carbohydrate (BU) counting alone.",
        },
        {
          q: "Why do I sometimes go low right after eating pizza and high hours later?",
          a: "Dietary fat slows stomach emptying, so fast-acting mealtime insulin can peak in the first hour before the pizza crust has finished digesting into the bloodstream.",
        },
        {
          q: "Do nuts and hard cheese cause a delayed rise?",
          a: "A small 25–30 g handful of nuts or a 30 g slice of cheese has minimal impact. Eating a whole 120–150 g bag of nuts in the evening, however, delivers 700+ kcal of fat and protein and can nudge overnight levels upward.",
        },
      ],
      ctaTitle: "Build your full dinner on the Meal Plate",
      ctaText: "Combine main dishes, sides, and drinks in the BreadUnits calculator to see total BU, carbs, and glycemic load.",
    },

    es: {
      metaTitle: "Por Qué Proteínas y Grasas Suben la Glucosa 3–5 Horas Después",
      metaDescription: "El efecto pizza en la diabetes: por qué la glucosa parece perfecta a la hora de cenar pizza, hamburguesa o carne asada y sube a las 3–5 horas (UGP).",
      eyebrow: "Comidas ricas en grasa y proteína",
      h1: "Por qué las proteínas y las grasas suben la glucosa 3–5 horas después (efecto pizza)",
      lead: "Calculas las raciones al gramo, a los noventa minutos tienes 110 mg/dL y de madrugada la glucosa escala por encima de 200 mg/dL. Así modifican la curva las comidas copiosas en grasa y proteína.",
      readTime: "7 min de lectura",
      quickAnswer: "En raciones cotidianas moderadas, las proteínas y las grasas no se cuentan como UP porque solo ralentizan suavemente la digestión. Sin embargo, comidas con mucha grasa (más de 30–40 g) retrasan el vaciado del estómago y reducen temporalmente la sensibilidad a la insulina, mientras que grandes porciones de proteína sin hidratos (más de 35–40 g) generan glucosa en el hígado entre 3 y 6 horas después.",
      sections: [
        {
          id: "pizza-effect",
          heading: "Cómo ocurre el «efecto pizza» hora tras hora",
          html: `
            <p>Con los sensores continuos de glucosa (MCG) este patrón se ve con total claridad tras cenar <a href="/es/alimentos/pizza/">pizza</a>, una <a href="/es/alimentos/big-mac/">hamburguesa</a> con <a href="/es/alimentos/papas-fritas/">patatas fritas</a> o <a href="/es/alimentos/croquetas/">croquetas</a>. En la primera hora y media la glucemia apenas sube —o incluso baja demasiado—, pero entre la tercera y la sexta hora arranca una subida prolongada.</p>
            <ul>
              <li><strong>Vaciado gástrico más lento.</strong> El queso fundido, las salsas y el aceite de fritura retienen la masa de harina en el estómago y reparten la entrada de glucosa durante varias horas.</li>
              <li><strong>Menor sensibilidad a la insulina a las pocas horas.</strong> La presencia elevada de ácidos grasos libres en sangre reduce temporalmente la acción de la insulina justo cuando llega la última tanda de hidratos.</li>
            </ul>
          `,
        },
        {
          id: "gluconeogenesis",
          heading: "Cuando un filete o el queso fresco suben el azúcar sin comer pan",
          html: `
            <p>También ocurre tras una cena sin apenas carbohidratos: 250–300 g de carne a la brasa, pescado grande al horno o un cuenco generoso de requesón. A las 3 o 4 horas la gráfica sube de forma sostenida.</p>
            <p>Cuando entran muchos aminoácidos de golpe sin hidratos acompañantes (más de 35–40 g de proteína pura, unos 180–200 g de carne o pescado cocinado), el organismo segrega glucagón y transforma parte de esos aminoácidos en glucosa en el hígado (<strong>gluconeogénesis</strong>). En cambio, un huevo o 90–100 g de pollo junto a una ensalada y una guarnición medida rara vez producen ese pico tardío.</p>
          `,
        },
        {
          id: "dishes-table",
          heading: "Platos que suelen dejar una subida tardía de 3 a 6 horas",
          html: `
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Plato</th><th scope="col">Combinación nutricional</th><th scope="col">Comportamiento habitual</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row"><a href="/es/alimentos/pizza/">Pizza</a>, lasaña, <a href="/es/alimentos/empanada-gallega/">empanada</a> con queso</th><td>Harina blanca (muchas UP) + abundante grasa láctea</td><td>Subida moderada a la hora y segunda ola larga entre las 3 y 6 h</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/big-mac/">Hamburguesa</a> + <a href="/es/alimentos/papas-fritas/">patatas fritas</a></th><td>Pan y patata rápidos + grasa de fritura y carne</td><td>Meseta inicial seguida de ascenso entre las 2,5 y 5,5 h</td></tr>
                  <tr><th scope="row"><a href="/es/alimentos/paella/">Paella</a> copiosa o arroz con carne</th><td>Arroz blanco cocinado con aceite, sofrito y proteína</td><td>Curva alargada durante toda la sobremesa (3–5 h)</td></tr>
                  <tr><th scope="row">Requesón (200+ g) o queso curado en cantidad</th><td>Caseína de digestión lenta + grasa láctea</td><td>Ascenso suave a las 2,5–4,5 horas, muy visible de noche</td></tr>
                  <tr><th scope="row">Barbacoa o asado con ensalada verde (0 UP)</th><td>Mucha proteína y grasa sin guarnición de hidratos</td><td>Sin pico inicial; subida progresiva a partir de la 3.ª hora</td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "fpu-concept",
          heading: "Qué son las Unidades Grasa-Proteína (UGP)",
          html: `
            <p>En educación diabetológica avanzada se habla a veces de <strong>Unidades Grasa-Proteína (1 UGP = 100 kcal procedentes de proteínas y grasas)</strong> para explicar por qué ciertas cenas requieren un seguimiento distinto al de un plato de fruta o arroz hervido.</p>
            <div class="article-callout">
              <p><strong>Aviso médico:</strong> nunca sumes UGP por tu cuenta como si fueran raciones rápidas de hidratos antes de comer, porque el riesgo de hipoglucemia temprana es alto. Comenta siempre tus gráficas del sensor tras comidas grasas con tu endocrinólogo o educador en diabetes.</p>
            </div>
          `,
        },
        {
          id: "practical-habits",
          heading: "4 hábitos prácticos para cenas más previsibles",
          html: `
            <ol>
              <li><strong>Revisa la glucosa a las 3,5–4 horas,</strong> no solo a las 2 horas, cuando cenes pizza, frituras o asados.</li>
              <li><strong>Prueba platos muy grasos al mediodía antes que en cenas tardías,</strong> para observar la respuesta despierto y con calma.</li>
              <li><strong>Empieza con una ensalada o un vaso de <a href="/es/alimentos/gazpacho/">gazpacho</a>.</strong> La verdura aporta saciedad y ayuda a quedarse en una porción moderada del plato principal.</li>
              <li><strong>Anota las porciones que te funcionan.</strong> Saber cuánto pesan dos porciones de tu pizzería habitual convierte la siguiente cena en algo mucho más sencillo.</li>
            </ol>
          `,
        },
      ],
      faq: [
        {
          q: "¿Hay que contar proteínas y grasas en todas las comidas del día?",
          a: "No. En comidas normales y equilibradas (una ración estándar de pescado, pollo, huevo o aceite de oliva en ensalada) basta con contar bien los hidratos de carbono.",
        },
        {
          q: "¿Por qué a veces baja el azúcar justo después de comer pizza y sube de madrugada?",
          a: "Porque la grasa frena la salida de la masa del estómago: la insulina rápida actúa antes de que lleguen los hidratos y, horas después, la masa termina de absorberse cuando ya queda poca insulina activa.",
        },
        {
          q: "¿Un puñado de frutos secos sube la glucosa por la noche?",
          a: "Una ración pequeña de 20–30 g apenas mueve la glucemia. En cambio, tomar 100–150 g de frutos secos seguidos suma más de 600 kcal de grasa y proteína y sí puede elevar la curva horas más tarde.",
        },
      ],
      ctaTitle: "Arma tu comida completa en el Plato",
      ctaText: "Calcula gratis el total de UP, raciones de 10 g y carga glucémica de tu menú en BreadUnits.",
    },
  },

  // =========================================================================
  // 10. 25 EVERYDAY SNACKS UNDER 1 BREAD UNIT (0–1 BU)
  // =========================================================================
  {
    id: "snacks-under-1bu",
    slug: {
      uk: "perekusy-do-1-kho",
      en: "snacks-under-1-bread-unit",
      es: "meriendas-menos-de-1-up",
    },
    datePublished: "2026-12-14",
    dateModified: "2026-12-14",
    relatedProducts: ["apple", "strawberry", "plain-yogurt", "kefir", "rye-bread", "orange"],
    uk: {
      metaTitle: "Перекуси до 1 ХО: 25 готових ідей із грамами, вуглеводами та ГН",
      metaDescription: "25 зважених перекусів при діабеті на 0–0,3 ХО та 0,5–1,0 ХО для роботи, дороги, школи й вечора: точна вага в грамах, вуглеводи та глікемічне навантаження.",
      eyebrow: "Готові рішення на щодень",
      h1: "Перекуси до 1 ХО: 25 зважених ідей для дому, роботи та дороги",
      lead: "Коли хочеться перекусити між обідом і вечерею без різких стрибків глюкози, виручають заздалегідь пораховані порції до 12 г вуглеводів із низьким глікемічним навантаженням.",
      readTime: "7 хв читання",
      quickAnswer: "Перекуси поділяються на дві зручні групи: майже безвуглеводні (0–0,3 ХО, до 4 г вуглеводів: сир, яйця, овочеві палички з хумусом, жменя горіхів, ягоди) та помірні на 0,5–1,0 ХО (6–12 г вуглеводів: невелике яблуко з арахісовою пастою, склянка кефіру, тонка скибка житнього хліба з сиром або авокадо).",
      sections: [
        {
          id: "two-buckets",
          heading: "Коли обирати перекус на 0–0,3 ХО, а коли на 0,8–1,0 ХО",
          html: `
            <p>Вибір перекусу залежить від поточного рівня глюкози та планів на найближчі дві години:</p>
            <ul>
              <li><strong>Перекуси на 0–0,3 ХО (до 3–4 г вуглеводів)</strong> зручні ввечері перед фільмом, за робочим комп’ютером або коли цукор уже перебуває у верхній частині цільового діапазону, а їсти хочеться. Детальніше про такі базові продукти читайте у статті <a href="/produkty-z-0-kho/">«Продукти з 0 ХО»</a>.</li>
              <li><strong>Перекуси на 0,5–1,0 ХО (6–12 г вуглеводів)</strong> добре підходять перед довгою прогулянкою, між уроками у школі або під час тривалої поїздки за кермом, коли потрібна м’яка й повільна енергія з низьким <a href="/hlikemichnyi-indeks-i-navantazhennia/">глікемічним навантаженням</a>.</li>
            </ul>
          `,
        },
        {
          id: "zero-to-third",
          heading: "12 ситних перекусів майже без вуглеводів (0 – 0,3 ХО)",
          html: `
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Ідея перекусу та вага</th><th scope="col">Вуглеводи</th><th scope="col">ХО (12 г)</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">1. Відварене яйце + свіжий огірок (100 г)</th><td>~2,5 г</td><td><strong>0,2 ХО</strong></td></tr>
                  <tr><th scope="row">2. Твердий сир (40 г) + 5 помідорів чері (75 г)</th><td>~3,0 г</td><td><strong>0,25 ХО</strong></td></tr>
                  <tr><th scope="row">3. Мигдаль або волоські горіхи (25 г, невелика жменя)</th><td>~2,5–3,0 г</td><td><strong>0,2 ХО</strong></td></tr>
                  <tr><th scope="row">4. Палички селери й болгарського перцю (120 г) + гуакамоле з авокадо (50 г)</th><td>~4,0 г</td><td><strong>0,3 ХО</strong></td></tr>
                  <tr><th scope="row">5. Рулетики з індички (60 г) з вершковим сиром (25 г) і листям салату</th><td>~1,0 г</td><td><strong>0,1 ХО</strong></td></tr>
                  <tr><th scope="row">6. Кисломолочний сир 5% без цукру (100 г) із корицею або зеленню</th><td>~3,0 г</td><td><strong>0,25 ХО</strong></td></tr>
                  <tr><th scope="row">7. Оливки або маслини без начинки (50 г) + кубики фети (35 г)</th><td>~1,5 г</td><td><strong>0,1 ХО</strong></td></tr>
                  <tr><th scope="row">8. Насіння гарбуза очищене (25 г)</th><td>~2,7 г</td><td><strong>0,2 ХО</strong></td></tr>
                  <tr><th scope="row">9. Запечене куряче філе скибками (80 г) + квашена капуста без цукру (80 г)</th><td>~2,0 г</td><td><strong>0,2 ХО</strong></td></tr>
                  <tr><th scope="row">10. Половина стиглого авокадо (80 г) із сіллю, лимонним соком і кунжутом</th><td>~1,8 г</td><td><strong>0,15 ХО</strong></td></tr>
                  <tr><th scope="row">11. Свіжа малина або ожина (60 г)</th><td>~3,5–4,0 г</td><td><strong>0,3 ХО</strong></td></tr>
                  <tr><th scope="row">12. Консервований тунець у власному соку (80 г) + листя шпинату чи руколи</th><td>~0,5 г</td><td><strong>0 ХО</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "half-to-one",
          heading: "13 збалансованих перекусів на 0,5 – 1,0 ХО (6 – 12 г вуглеводів)",
          html: `
            <p>У кожній комбінації нижче вуглеводи поєднані з білком, жиром або клітковиною, тому глікемічне навантаження залишається низьким (ГН до 7–8):</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Ідея перекусу та вага</th><th scope="col">Вуглеводи</th><th scope="col">ХО (12 г / 10 г)</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">13. Невелике <a href="/produkty/yabluko/">яблуко</a> (100 г) + арахісова паста без цукру (15 г)</th><td>~12,5 г</td><td><strong>1,0 / 1,25 ХО</strong></td></tr>
                  <tr><th scope="row">14. Свіжа <a href="/produkty/polunytsia/">полуниця</a> (150 г) + грецький <a href="/produkty/yohurt/">йогурт</a> (50 г)</th><td>~13,0 г</td><td><strong>1,1 / 1,3 ХО</strong> (120 г ягід = 0,9 ХО)</td></tr>
                  <tr><th scope="row">15. Склянка <a href="/produkty/kefir/">кефіру</a> 2,5% (250 мл)</th><td>10,0 г</td><td><strong>0,8 / 1,0 ХО</strong></td></tr>
                  <tr><th scope="row">16. Баночка натурального <a href="/produkty/yohurt/">йогурту без цукру</a> (180 мл) + чіа (1 ч. л.)</th><td>~11,0 г</td><td><strong>0,9 / 1,1 ХО</strong></td></tr>
                  <tr><th scope="row">17. Тонка скибка <a href="/produkty/zhytnii-khlib/">житнього хліба</a> (25 г) з авокадо та яйцем</th><td>~11,0 г</td><td><strong>0,9 / 1,1 ХО</strong></td></tr>
                  <tr><th scope="row">18. Два цільнозернові хлібці (15 г) з вершковим сиром і слабосолоним лососем</th><td>~11,2 г</td><td><strong>0,9 / 1,1 ХО</strong></td></tr>
                  <tr><th scope="row">19. Половина середньої <a href="/produkty/hrusha/">груші</a> (100 г) + скибочка брі або гауди (30 г)</th><td>10,0 г</td><td><strong>0,8 / 1,0 ХО</strong></td></tr>
                  <tr><th scope="row">20. Невеликий мандарин або половина <a href="/produkty/apelsyn/">апельсина</a> (120 г м’якоті) + 10 мигдалин</th><td>~11,0 г</td><td><strong>0,9 / 1,1 ХО</strong></td></tr>
                  <tr><th scope="row">21. Овочеві палички з моркви й огірка (100 г) + хумус із нуту (50 г)</th><td>~11,5 г</td><td><strong>1,0 / 1,15 ХО</strong></td></tr>
                  <tr><th scope="row">22. Чорний шоколад 85% какао (25 г, 2–3 квадратики) до чорної кави</th><td>~5,5–6,0 г</td><td><strong>0,5 / 0,6 ХО</strong></td></tr>
                  <tr><th scope="row">23. Капучино на звичайному <a href="/produkty/moloko/">молоці</a> без цукру (200 мл молока)</th><td>10,0 г</td><td><strong>0,8 / 1,0 ХО</strong></td></tr>
                  <tr><th scope="row">24. Свіжі <a href="/produkty/slyva/">сливи</a> (2–3 невеликі плоди без кісточок, 100 г)</th><td>10,0 г</td><td><strong>0,8 / 1,0 ХО</strong></td></tr>
                  <tr><th scope="row">25. Скибка охолодженого <a href="/produkty/kavun/">кавуна</a> (140 г чистої м’якоті без шкірки)</th><td>11,2 г</td><td><strong>0,9 / 1,1 ХО</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "road-pack",
          heading: "Що покласти в рюкзак чи бардачок авто, коли немає холодильника",
          html: `
            <p>Для поїздок зручно тримати під рукою продукти, які не псуються в теплі й мають заздалегідь відому вагу на упаковці: порційні пакетики горіхів або гарбузового насіння по 25–30 г, цільнозернові хлібці (де на пачці написана вага 1 штуки, зазвичай 7–10 г = 0,4–0,6 ХО), плитку гіркого шоколаду 85% та одне тверде яблуко.</p>
            <p>Окремо від звичайного перекусу завжди тримайте <strong>засіб для купірування гіпоглікемії</strong> (таблетки декстрози, стіки цукру або маленький сік 125–200 мл), щоб не змішувати їжу для ситості зі швидкими вуглеводами для екстреного підйому цукру.</p>
          `,
        },
      ],
      faq: [
        {
          q: "Чи можна перекушувати горіхами без обмежень, якщо в них мало ХО?",
          a: "Порція 20–30 г майже не впливає на глюкозу, але в 100 г горіхів близько 600–650 ккал і 10–15 г вуглеводів. Велика миска горіхів увечері може дати повільний підйом цукру через жири й білки.",
        },
        {
          q: "Чому яблуко на перекус краще поєднувати з сиром або горіховою пастою?",
          a: "Жири й білки сповільнюють спорожнення шлунка, тому 1 ХО з яблука всмоктується рівномірніше і дає відчуття ситості на 2–3 години замість 40 хвилин.",
        },
        {
          q: "Скільки ХО в лате або капучино без сиропу?",
          a: "Сам еспресо має 0 ХО, рахується лише молоко. У стандартному капучино близько 150–200 мл молока (0,6–0,8 ХО), а у великому лате 350–400 мл — уже близько 1,4–1,6 ХО.",
        },
      ],
      ctaTitle: "Збережіть улюблені перекуси у власні Тарілки",
      ctaText: "Складіть свій перекус у калькуляторі BreadUnits і збережіть його в один клік для швидкого доступу з телефона.",
    },

    en: {
      metaTitle: "25 Everyday Snacks Under 1 Bread Unit (With Grams, Carbs & GL)",
      metaDescription: "25 weighed diabetes-friendly snack ideas at 0–0.3 BU and 0.5–1.0 BU for work, travel, and evenings: exact portion weights, carbohydrate grams, and low GL.",
      eyebrow: "Everyday snack reference",
      h1: "25 everyday snacks under 1 bread unit: exact weights and carb counts",
      lead: "Practical, weighed snack combinations under 12 g of carbohydrate that keep post-snack glucose steady at your desk, on the road, or before bed.",
      readTime: "7 min read",
      quickAnswer: "Grouping snacks into two tiers keeps daily choices simple: near-zero snacks (0–0.3 BU, under 4 g carbs: boiled eggs, hard cheese, nuts, olives, veggies with guacamole, raspberries) and steady 0.5–1.0 BU pairings (6–12 g carbs: a small apple with peanut butter, plain yogurt, kefir, or one thin rye slice with cheese).",
      sections: [
        {
          id: "two-buckets",
          heading: "Choosing between 0–0.3 BU and 0.5–1.0 BU snacks",
          html: `
            <ul>
              <li><strong>0–0.3 BU snacks (0–4 g carbs)</strong> work well during desk afternoons or late evenings when you feel hungry but want virtually no movement on your glucose graph. See more staples in <a href="/en/zero-bread-unit-foods/">Zero bread unit foods</a>.</li>
              <li><strong>0.5–1.0 BU snacks (6–12 g carbs)</strong> fit nicely before a brisk walk, between afternoon meetings, or on a long drive when you want gentle energy with a low <a href="/en/glycemic-index-and-load/">glycemic load</a>.</li>
            </ul>
          `,
        },
        {
          id: "zero-to-third",
          heading: "12 filling snacks at 0 – 0.3 BU (under 4 g carbs)",
          html: `
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Snack &amp; weighed portion</th><th scope="col">Carbs</th><th scope="col">BU (12 g)</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">1. Hard-boiled egg + crisp cucumber slices (100 g)</th><td>~2.5 g</td><td><strong>0.2 BU</strong></td></tr>
                  <tr><th scope="row">2. Cheddar or Gouda cheese (40 g) + 5 cherry tomatoes (75 g)</th><td>~3.0 g</td><td><strong>0.25 BU</strong></td></tr>
                  <tr><th scope="row">3. Almonds or walnuts (25 g small handful)</th><td>~2.5–3.0 g</td><td><strong>0.2 BU</strong></td></tr>
                  <tr><th scope="row">4. Celery &amp; bell pepper sticks (120 g) + mashed avocado (50 g)</th><td>~4.0 g</td><td><strong>0.3 BU</strong></td></tr>
                  <tr><th scope="row">5. Roasted turkey slices (60 g) rolled with cream cheese (25 g)</th><td>~1.0 g</td><td><strong>0.1 BU</strong></td></tr>
                  <tr><th scope="row">6. Plain cottage cheese (100 g) with herbs or cinnamon</th><td>~3.0 g</td><td><strong>0.25 BU</strong></td></tr>
                  <tr><th scope="row">7. Pitted olives (50 g) + feta cubes (35 g)</th><td>~1.5 g</td><td><strong>0.1 BU</strong></td></tr>
                  <tr><th scope="row">8. Roasted pumpkin seeds (25 g)</th><td>~2.7 g</td><td><strong>0.2 BU</strong></td></tr>
                  <tr><th scope="row">9. Sliced roast chicken breast (80 g) + dill pickles or sauerkraut (80 g)</th><td>~2.0 g</td><td><strong>0.2 BU</strong></td></tr>
                  <tr><th scope="row">10. Half an avocado (80 g) with lemon juice, salt, and sesame seeds</th><td>~1.8 g</td><td><strong>0.15 BU</strong></td></tr>
                  <tr><th scope="row">11. Fresh raspberries or blackberries (60 g)</th><td>~3.5–4.0 g</td><td><strong>0.3 BU</strong></td></tr>
                  <tr><th scope="row">12. Canned tuna in spring water (80 g) over baby spinach</th><td>~0.5 g</td><td><strong>0 BU</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "half-to-one",
          heading: "13 balanced snacks at 0.5 – 1.0 BU (6 – 12 g carbs)",
          html: `
            <p>Each option pairs modest carbs with protein, fat, or intact fiber to keep portion glycemic load low (GL under 8):</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Snack &amp; weighed portion</th><th scope="col">Carbs</th><th scope="col">BU (12 g / 15 g)</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">13. Small <a href="/en/foods/apple/">apple</a> (100 g) + unsweetened peanut butter (15 g)</th><td>~12.5 g</td><td><strong>1.0 / 0.8 BU</strong></td></tr>
                  <tr><th scope="row">14. Fresh <a href="/en/foods/strawberry/">strawberries</a> (120 g) + Greek <a href="/en/foods/yogurt/">yogurt</a> (50 g)</th><td>~11.0 g</td><td><strong>0.9 / 0.7 BU</strong></td></tr>
                  <tr><th scope="row">15. Glass of plain <a href="/en/foods/kefir/">kefir</a> (250 ml)</th><td>10.0 g</td><td><strong>0.8 / 0.7 BU</strong></td></tr>
                  <tr><th scope="row">16. Plain unsweetened <a href="/en/foods/yogurt/">yogurt</a> (180 ml) + 1 tsp chia seeds</th><td>~11.0 g</td><td><strong>0.9 / 0.7 BU</strong></td></tr>
                  <tr><th scope="row">17. One thin slice of <a href="/en/foods/rye-bread/">rye bread</a> (25 g) with avocado &amp; egg</th><td>~11.0 g</td><td><strong>0.9 / 0.7 BU</strong></td></tr>
                  <tr><th scope="row">18. Two wholegrain crispbreads (15 g) with cream cheese &amp; smoked salmon</th><td>~11.2 g</td><td><strong>0.9 / 0.7 BU</strong></td></tr>
                  <tr><th scope="row">19. Half a ripe <a href="/en/foods/pear/">pear</a> (100 g) + 30 g Gouda or Brie</th><td>10.0 g</td><td><strong>0.8 / 0.7 BU</strong></td></tr>
                  <tr><th scope="row">20. Small clementine or half an <a href="/en/foods/orange/">orange</a> (120 g flesh) + 10 almonds</th><td>~11.0 g</td><td><strong>0.9 / 0.7 BU</strong></td></tr>
                  <tr><th scope="row">21. Carrot &amp; cucumber sticks (100 g) + chickpea hummus (50 g)</th><td>~11.5 g</td><td><strong>1.0 / 0.8 BU</strong></td></tr>
                  <tr><th scope="row">22. Dark chocolate 85% cocoa (25 g, 2–3 squares) with black coffee</th><td>~5.5–6.0 g</td><td><strong>0.5 / 0.4 BU</strong></td></tr>
                  <tr><th scope="row">23. Unsweetened cappuccino made with 200 ml cow's <a href="/en/foods/milk/">milk</a></th><td>10.0 g</td><td><strong>0.8 / 0.7 BU</strong></td></tr>
                  <tr><th scope="row">24. Two small fresh <a href="/en/foods/plum/">plums</a>, pitted (100 g)</th><td>10.0 g</td><td><strong>0.8 / 0.7 BU</strong></td></tr>
                  <tr><th scope="row">25. Chilled <a href="/en/foods/watermelon/">watermelon</a> wedge (140 g edible flesh, no rind)</th><td>11.2 g</td><td><strong>0.9 / 0.7 BU</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "road-pack",
          heading: "Shelf-stable snacks for your bag or glovebox",
          html: `
            <p>When no fridge is nearby, single-portion 25 g nut or pumpkin-seed packs, wholegrain crispbreads (check the per-slice weight on the wrapper, usually 7–10 g = 0.4–0.6 BU), 85% dark chocolate, and a firm whole apple travel well in any season.</p>
            <p>Keep your <strong>hypoglycemia treatment</strong> (glucose tabs or a 125–200 ml juice box) in a separate pocket so slow everyday snacks and fast rescue carbs never get mixed up.</p>
          `,
        },
      ],
      faq: [
        {
          q: "Can I eat unlimited nuts since a handful is only 0.2 BU?",
          a: "A 25 g handful barely nudges glucose, whereas a 120 g bowl packs over 700 kcal and 12–16 g of carbs, which can raise blood sugar slowly several hours later.",
        },
        {
          q: "How many bread units are in an unsweetened café latte?",
          a: "Espresso itself is 0 BU; only the milk counts. A small cappuccino uses ~180–200 ml milk (0.8 BU), while a large 350–400 ml latte contains roughly 1.4–1.6 BU.",
        },
        {
          q: "Why pair fruit with cheese or nut butter instead of eating it alone?",
          a: "Protein and healthy fat slow gastric emptying, flattening the post-snack curve and keeping hunger away much longer than fruit eaten on an empty stomach.",
        },
      ],
      ctaTitle: "Save your go-to snacks as presets",
      ctaText: "Build your favourite snack pairing on the BreadUnits Meal Plate and save it locally for one-tap access.",
    },

    es: {
      metaTitle: "25 Meriendas y Tentempiés de Menos de 1 UP (Gramos, Hidratos y CG)",
      metaDescription: "25 ideas de meriendas y tentempiés pesados para diabetes de 0–0,3 UP y 0,5–1,0 UP (hasta 12 g de hidratos) para el trabajo, viajes y la noche.",
      eyebrow: "Ideas listas para el día a día",
      h1: "25 meriendas y tentempiés de menos de 1 UP: gramos exactos y carga glucémica",
      lead: "Combinaciones pesadas con menos de 12 g de carbohidratos para calmar el hambre a media mañana, en la oficina o por la noche sin picos bruscos.",
      readTime: "7 min de lectura",
      quickAnswer: "Resulta muy práctico dividir los tentempiés en dos grupos: opciones casi libres (0–0,3 UP, menos de 4 g de hidratos: huevo duro, queso curado, aceitunas, frutos secos, aguacate, frambuesas) y meriendas moderadas de 0,5–1,0 UP (6–12 g de hidratos: manzana pequeña con crema de cacahuete, yogur natural, kéfir o una rebanada fina de centeno con queso).",
      sections: [
        {
          id: "two-buckets",
          heading: "Cuándo elegir 0–0,3 UP y cuándo 0,5–1,0 UP",
          html: `
            <ul>
              <li><strong>Tentempiés de 0–0,3 UP (menos de 4 g de hidratos):</strong> útiles frente al ordenador o antes de dormir cuando apetece picar algo salado sin mover apenas la curva del sensor. Tienes más detalles en <a href="/es/alimentos-con-0-up/">Alimentos con 0 UP</a>.</li>
              <li><strong>Meriendas de 0,5–1,0 UP (6–12 g de hidratos, 0,6–1,2 raciones de 10 g):</strong> encajan muy bien a media tarde, antes de salir a caminar o en viajes largos gracias a su baja <a href="/es/indice-y-carga-glucemica/">carga glucémica</a>.</li>
            </ul>
          `,
        },
        {
          id: "zero-to-third",
          heading: "12 tentempiés saciantes de 0 – 0,3 UP (menos de 4 g de hidratos)",
          html: `
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Tentempié y peso</th><th scope="col">Hidratos</th><th scope="col">UP (12 g)</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">1. Huevo cocido + rodajas de pepino fresco (100 g)</th><td>~2,5 g</td><td><strong>0,2 UP</strong></td></tr>
                  <tr><th scope="row">2. Queso manchego o gouda (40 g) + 5 tomates cherry (75 g)</th><td>~3,0 g</td><td><strong>0,25 UP</strong></td></tr>
                  <tr><th scope="row">3. Almendras o nueces naturales (25 g, un puñado pequeño)</th><td>~2,5–3,0 g</td><td><strong>0,2 UP</strong></td></tr>
                  <tr><th scope="row">4. Bastones de apio y pimiento (120 g) + aguacate machacado (50 g)</th><td>~4,0 g</td><td><strong>0,3 UP</strong></td></tr>
                  <tr><th scope="row">5. Rollitos de pavo asado (60 g) con queso crema (25 g)</th><td>~1,0 g</td><td><strong>0,1 UP</strong></td></tr>
                  <tr><th scope="row">6. Requesón o queso fresco batido natural (100 g) con canela</th><td>~3,0 g</td><td><strong>0,25 UP</strong></td></tr>
                  <tr><th scope="row">7. Aceitunas sin relleno (50 g) + dados de queso feta (35 g)</th><td>~1,5 g</td><td><strong>0,1 UP</strong></td></tr>
                  <tr><th scope="row">8. Pipas de calabaza peladas (25 g)</th><td>~2,7 g</td><td><strong>0,2 UP</strong></td></tr>
                  <tr><th scope="row">9. Pollo asado en tiras (80 g) + pepinillos o encurtidos sin azúcar</th><td>~2,0 g</td><td><strong>0,2 UP</strong></td></tr>
                  <tr><th scope="row">10. Medio aguacate (80 g) con limón, sal y semillas de sésamo</th><td>~1,8 g</td><td><strong>0,15 UP</strong></td></tr>
                  <tr><th scope="row">11. Frambuesas o moras frescas (60 g)</th><td>~3,5–4,0 g</td><td><strong>0,3 UP</strong></td></tr>
                  <tr><th scope="row">12. Atún al natural (80 g) sobre hojas de espinaca o rúcula</th><td>~0,5 g</td><td><strong>0 UP</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "half-to-one",
          heading: "13 meriendas equilibradas de 0,5 – 1,0 UP (6 – 12 g de hidratos)",
          html: `
            <p>Todas combinan hidratos moderados con fibra, grasa saludable o proteína (CG inferior a 8):</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Merienda y peso</th><th scope="col">Hidratos</th><th scope="col">UP (12 g) / Raciones (10 g)</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">13. <a href="/es/alimentos/manzana/">Manzana</a> pequeña (100 g) + crema de cacahuete 100% (15 g)</th><td>~12,5 g</td><td><strong>1,0 UP / 1,25 rac.</strong></td></tr>
                  <tr><th scope="row">14. <a href="/es/alimentos/fresa/">Fresas</a> frescas (120 g) + <a href="/es/alimentos/yogur-natural/">yogur griego natural</a> (50 g)</th><td>~11,0 g</td><td><strong>0,9 UP / 1,1 rac.</strong></td></tr>
                  <tr><th scope="row">15. Vaso de <a href="/es/alimentos/kefir/">kéfir</a> natural (250 ml)</th><td>10,0 g</td><td><strong>0,8 UP / 1,0 rac.</strong></td></tr>
                  <tr><th scope="row">16. <a href="/es/alimentos/yogur-natural/">Yogur natural sin azúcar</a> (180 ml) + 1 cdta. de semillas de chía</th><td>~11,0 g</td><td><strong>0,9 UP / 1,1 rac.</strong></td></tr>
                  <tr><th scope="row">17. Rebanada fina de <a href="/es/alimentos/pan-de-centeno/">pan de centeno</a> (25 g) con aguacate y huevo</th><td>~11,0 g</td><td><strong>0,9 UP / 1,1 rac.</strong></td></tr>
                  <tr><th scope="row">18. Dos tostadas ligeras de centeno (15 g) con queso crema y salmón</th><td>~11,2 g</td><td><strong>0,9 UP / 1,1 rac.</strong></td></tr>
                  <tr><th scope="row">19. Media <a href="/es/alimentos/pera/">pera</a> (100 g) + 30 g de queso semicurado</th><td>10,0 g</td><td><strong>0,8 UP / 1,0 rac.</strong></td></tr>
                  <tr><th scope="row">20. Media <a href="/es/alimentos/naranja/">naranja</a> o mandarina pequeña (120 g pulpa) + 10 almendras</th><td>~11,0 g</td><td><strong>0,9 UP / 1,1 rac.</strong></td></tr>
                  <tr><th scope="row">21. Bastones de zanahoria y pepino (100 g) + hummus de garbanzo (50 g)</th><td>~11,5 g</td><td><strong>1,0 UP / 1,15 rac.</strong></td></tr>
                  <tr><th scope="row">22. Chocolate negro 85% cacao (25 g, 2–3 onzas) con café solo</th><td>~5,5–6,0 g</td><td><strong>0,5 UP / 0,6 rac.</strong></td></tr>
                  <tr><th scope="row">23. Vaso de <a href="/es/alimentos/gazpacho/">gazpacho</a> andaluz tradicional (240 ml, sin picatostes)</th><td>12,0 g</td><td><strong>1,0 UP / 1,2 rac.</strong></td></tr>
                  <tr><th scope="row">24. Café con <a href="/es/alimentos/leche/">leche</a> sin azúcar (200 ml de leche)</th><td>10,0 g</td><td><strong>0,8 UP / 1,0 rac.</strong></td></tr>
                  <tr><th scope="row">25. Tajada de <a href="/es/alimentos/sandia/">sandía</a> fresca (140 g de pulpa sin corteza)</th><td>11,2 g</td><td><strong>0,9 UP / 1,1 rac.</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "road-pack",
          heading: "Qué llevar en la mochila o en el coche sin nevera",
          html: `
            <p>Para viajes o jornadas largas fuera de casa funcionan muy bien las bolsitas de 25 g de frutos secos, tostadas integrales en paquete (suelen pesar 7–10 g por unidad = 0,4–0,6 UP), chocolate negro al 85% y una manzana firme.</p>
            <p>Guarda siempre aparte los <strong>hidratos rápidos para hipoglucemias</strong> (tabletas de glucosa, sobres de azúcar o un brick pequeño de zumo) para no confundir la merienda habitual con el rescate de una bajada.</p>
          `,
        },
      ],
      faq: [
        {
          q: "¿Se pueden comer frutos secos sin límite si apenas tienen UP?",
          a: "Un puñado de 25 g apenas modifica la glucosa, pero un bol de 120 g supera las 700 kcal y aporta 12–16 g de hidratos, pudiendo provocar una subida lenta horas después.",
        },
        {
          q: "¿Cuántas UP tiene un café con leche o capuchino de cafetería?",
          a: "El café solo suma 0 UP; solo cuenta la leche. Una taza mediana con 200 ml de leche equivale a 0,8 UP (1,0 ración de 10 g), mientras que un vaso grande de 350 ml sube a 1,5 UP.",
        },
        {
          q: "¿Por qué conviene acompañar la fruta con queso o frutos secos?",
          a: "La proteína y la grasa ralentizan el vaciado gástrico, suavizando la curva después de merendar y prolongando la saciedad.",
        },
      ],
      ctaTitle: "Guarda tus meriendas habituales en el Plato",
      ctaText: "Crea tu combinación favorita en la calculadora BreadUnits y guárdala en tu móvil con un toque.",
    },
  },
];
