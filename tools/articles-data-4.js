"use strict";

// Guides 11–12: Bread Units & Physical Activity, Counting Bread Units for Kids at School.
module.exports = [
  // =========================================================================
  // 11. BREAD UNITS & PHYSICAL ACTIVITY (WALKING, CARDIO, STRENGTH)
  // =========================================================================
  {
    id: "exercise-bu",
    slug: {
      uk: "khlibni-odynytsi-i-fizychna-aktyvnist",
      en: "bread-units-and-exercise",
      es: "unidades-de-pan-y-ejercicio",
    },
    datePublished: "2026-12-14",
    dateModified: "2026-12-14",
    relatedProducts: ["banana", "orange-juice", "oatmeal-dry", "apple", "honey", "plain-yogurt"],
    uk: {
      metaTitle: "Хлібні одиниці і спорт при діабеті: ходьба, біг і тренування",
      metaDescription: "Як планувати вуглеводи та ХО перед прогулянкою, пробіжкою чи залом: різниця між кардіо і силовими вправами, швидкі та повільні ХО і нічне відновлення.",
      eyebrow: "Рух і тренування",
      h1: "Хлібні одиниці та фізична активність: прогулянки, кардіо і силовий зал",
      lead: "Чому звичайна швидка прогулянка з собакою або прибирання вдома опускають цукор сильніше, ніж підходи зі штангою в залі, і які вуглеводи брати з собою в кишеню.",
      readTime: "7 хв читання",
      quickAnswer: "Тривале аеробне навантаження (швидка ходьба, біг, велосипед, плавання) активно спалює глюкозу м’язами і підвищує чутливість до інсуліну, тому часто потребує 1–2 ХО додаткових вуглеводів або індивідуальної корекції за планом лікаря. Коротке інтенсивне чи силове тренування через викид адреналіну може тимчасово підняти цукор під час заняття, але знизити його через кілька годин.",
      sections: [
        {
          id: "cardio-vs-strength",
          heading: "Чому кардіо знижує цукор одразу, а штанга іноді його піднімає",
          html: `
            <p>Багато людей дивуються, коли після 40 хвилин ходьби парком глюкоза падає на 3–4 ммоль/л, а після інтенсивного тренування з гантелями чи футбольного матчу на глюкометрі з’являється 10–12 ммоль/л.</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Тип активності</th><th scope="col">Приклади</th><th scope="col">Типова реакція глюкози</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Аеробна (помірний пульс, тривало)</th><td>Швидка ходьба, легкий біг, плавання, велосипед, робота в саду, танці</td><td><strong>Зниження під час руху.</strong> М’язи поглинають глюкозу з крові навіть за мінімальної кількості інсуліну</td></tr>
                  <tr><th scope="row">Анаеробна та силова (висока інтенсивність)</th><td>Тренажерний зал, спринт, кросфіт, єдиноборства</td><td><strong>Стабільність або короткий підйом.</strong> Адреналін і кортизол змушують печінку викидати запас глікогену в кров</td></tr>
                  <tr><th scope="row">Змішана ігрова</th><td>Футбол, баскетбол, теніс, похід у гори з підйомами</td><td>Хвилеподібна реакція під час гри та <strong>помітне зниження ввечері й уночі</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "active-insulin",
          heading: "Головний фактор: чи є зараз «активний інсулін» після обіду",
          html: `
            <p>Для людей на інсулінотерапії час тренування важить не менше, ніж сам вид спорту. Якщо вийти на пробіжку або швидку прогулянку через 45–90 хвилин після обіду, коли болюсний інсулін працює на піку, фізичний рух прискорює кровообіг і посилює його дію майже вдвічі.</p>
            <p>Саме тому ранкова зарядка натщесерце (коли в організмі працює лише рівний базальний фон) проходить набагато передбачуваніше, ніж спонтанний крос одразу після ситної тарілки каші. Конкретні правила підготовки перед плановим тренуванням варто один раз детально прописати зі своїм ендокринологом.</p>
          `,
        },
        {
          id: "fast-vs-slow-carbs",
          heading: "Швидкі проти повільних ХО: що брати до, під час і після заняття",
          html: `
            <p>Різні вуглеводи виконують різне завдання навколо тренування:</p>
            <ul>
              <li><strong>За 60–90 хвилин до тривалого заняття (повільні та середні ХО):</strong> половина порції <a href="/produkty/vivsianka/">вівсянки</a>, скибка <a href="/produkty/zhytnii-khlib/">житнього хліба</a> з сиром, <a href="/produkty/yohurt/">натуральний йогурт</a> або ціле <a href="/produkty/yabluko/">яблуко</a>. Вони віддають глюкозу поступово.</li>
              <li><strong>Під час тривалого кардіо або при стрімкому падінні на моніторингу (швидкі ХО без жиру):</strong> таблетки декстрози, 120 мл <a href="/produkty/apelsynovyi-sik/">соку</a> (1 ХО), стиглий <a href="/produkty/banan/">банан</a> (половинка ~60 г = 1 ХО) або стік <a href="/produkty/med/">меду</a> (15 г = 1 ХО). Шоколад чи горіховий батончик під час падіння працюють занадто повільно через жир!</li>
              <li><strong>Після тренування на відновлення:</strong> звичайний прийом їжі, де складні вуглеводи поєднані з білком (наприклад, крупа з рибою або сир із ягодами).</li>
            </ul>
          `,
        },
        {
          id: "night-recovery",
          heading: "Відкладена нічна гіпоглікемія: ефект «порожніх м’язів»",
          html: `
            <p>Після довгого походу, велозаїзду на 20–30 км або вечірнього басейну м’язи та печінка ще протягом <strong>8–14 годин</strong> активно поповнюють витрачені запаси глікогену, витягуючи глюкозу з крові. Чутливість до інсуліну в таку ніч помітно вища за звичну.</p>
            <div class="article-callout">
              <p><strong>Практична пам’ятка після активного дня:</strong> обов’язково перевірте глюкозу перед сном, покладіть біля ліжка швидкі вуглеводи на 1–1,5 ХО (сік або глюкозу) і обговоріть із лікарем, який рівень цукру перед сном та який легкий вечірній перекус із повільними вуглеводами й білком (наприклад, склянка <a href="/produkty/kefir/">кефіру</a>) безпечні саме для вашої терапії.</p>
            </div>
          `,
        },
      ],
      faq: [
        {
          q: "Чому шоколадка погано підходить, якщо цукор різко падає на тренуванні?",
          a: "У молочному чи чорному шоколаді 30–45% какао-масла (жиру), яке затримує всмоктування цукру на 25–40 хвилин. Для швидкої підстраховки на пульсі потрібні чисті вуглеводи без жиру: глюкоза, сік, солодка вода або стиглий банан.",
        },
        {
          q: "Чи потрібно їсти додаткові ХО при діабеті 2-го типу без інсуліну?",
          a: "Якщо ви приймаєте лише метформін або контролюєте ЦД2 дієтою, ризик гіпоглікемії мінімальний, і додаткові перекуси на прогулянку зазвичай не потрібні. Якщо в схемі є препарати сульфонілсечовини чи інсулін, уточніть план у лікаря.",
        },
        {
          q: "Скільки ХО містить стандартний спортивний гель для бігунів?",
          a: "Один біговий ізотонічний гель (40–60 мл) зазвичай містить 20–25 г швидких вуглеводів (мальтодекстрину та фруктози), тобто близько 1,7–2,1 ХО за норми 12 г.",
        },
      ],
      ctaTitle: "Підберіть зручний перекус до або після тренування",
      ctaText: "Перевірте вуглеводи, ГІ та вагу порції для банана, вівсянки, соку чи йогурту в калькуляторі BreadUnits.",
    },

    en: {
      metaTitle: "Bread Units & Exercise With Diabetes: Walking, Cardio & Gym",
      metaDescription: "How to plan carbohydrates and bread units around walks, running, and weight training: cardio vs strength glucose curves, fast vs slow BU snacks, and overnight recovery.",
      eyebrow: "Movement & workouts",
      h1: "Bread units and physical activity: planning carbs for walks, cardio, and strength training",
      lead: "Why a brisk 40-minute walk can drop blood glucose faster than heavy barbell sets at the gym, and which carbohydrates belong in your gym bag.",
      readTime: "7 min read",
      quickAnswer: "Sustained aerobic movement (brisk walking, jogging, cycling, swimming) burns blood glucose directly and boosts insulin sensitivity, often calling for 1–2 BU of extra carbohydrate or a doctor-approved therapy adjustment. Short, intense strength sessions trigger adrenaline that can temporarily nudge glucose up during the workout, followed by heightened sensitivity hours later.",
      sections: [
        {
          id: "cardio-vs-strength",
          heading: "Why steady cardio lowers glucose while heavy lifting can raise it",
          html: `
            <p>Two workouts of equal duration can move your glucose graph in opposite directions:</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Activity type</th><th scope="col">Examples</th><th scope="col">Typical glucose trend</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Aerobic (steady moderate pace)</th><td>Brisk walking, easy running, cycling, swimming, yard work</td><td><strong>Drops during movement.</strong> Working muscles pull glucose from the blood rapidly</td></tr>
                  <tr><th scope="row">Anaerobic &amp; heavy resistance</th><td>Weightlifting, sprinting, high-intensity intervals</td><td><strong>Flat or brief rise.</strong> Adrenaline prompts the liver to release stored glycogen</td></tr>
                  <tr><th scope="row">Mixed team sports &amp; hiking</th><td>Football, tennis, basketball, hill hiking</td><td>Variable during play, followed by <strong>stronger drops in the evening and overnight</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "active-insulin",
          heading: "Timing matters: exercising with active mealtime insulin on board",
          html: `
            <p>For anyone using bolus insulin, exercising 45–90 minutes after lunch—right when fast-acting mealtime insulin peaks—multiplies glucose uptake because increased blood flow speeds insulin absorption and muscle sensitivity at the same time.</p>
            <p>Morning walks before breakfast or workouts scheduled 3+ hours after a meal usually behave far more predictably. Work out a clear pre-exercise routine with your endocrinologist or diabetes educator.</p>
          `,
        },
        {
          id: "fast-vs-slow-carbs",
          heading: "Fast vs slow bread units: before, during, and after activity",
          html: `
            <ul>
              <li><strong>60–90 minutes before longer sessions (slow, steady BU):</strong> a small bowl of <a href="/en/foods/oatmeal/">oatmeal</a>, a slice of <a href="/en/foods/rye-bread/">rye bread</a> with cheese, <a href="/en/foods/yogurt/">plain yogurt</a>, or a whole <a href="/en/foods/apple/">apple</a>.</li>
              <li><strong>Mid-workout or when glucose drops briskly (fast fat-free BU):</strong> glucose tablets, 120 ml <a href="/en/foods/orange-juice/">orange juice</a> (~1 BU), half a ripe <a href="/en/foods/banana/">banana</a> (~60 g = 1 BU), or 15 g <a href="/en/foods/honey/">honey</a> (1 BU). Avoid chocolate bars for urgent lows: cocoa butter slows absorption.</li>
              <li><strong>Post-workout recovery:</strong> a balanced meal pairing complex carbohydrates with protein to refill glycogen smoothly.</li>
            </ul>
          `,
        },
        {
          id: "night-recovery",
          heading: "Overnight glycogen refill after long active days",
          html: `
            <p>After a long hike, swim, or afternoon bike ride, muscles continue pulling glucose from the bloodstream for <strong>8 to 14 hours</strong> to rebuild glycogen stores.</p>
            <div class="article-callout">
              <p><strong>Evening checklist:</strong> check glucose at bedtime, keep 1–1.5 BU of fast rescue carbs on your nightstand, and ask your care team whether a slow bedtime snack (such as a glass of milk or yogurt) or overnight target adjustment fits your regimen.</p>
            </div>
          `,
        },
      ],
      faq: [
        {
          q: "Why shouldn't I use chocolate to treat a workout low?",
          a: "Chocolate contains 30–45% fat, which slows stomach emptying. When heart rate is up and glucose is falling, fat-free carbs like glucose tabs, juice, or a ripe banana act much faster.",
        },
        {
          q: "Do people with Type 2 diabetes not on insulin need extra BU before walking?",
          a: "If you manage Type 2 diabetes with lifestyle or metformin alone, low blood sugar during walks is uncommon and extra snack carbs are usually unnecessary. Check with your doctor if you take sulfonylureas or insulin.",
        },
        {
          q: "How many bread units are in a standard running energy gel?",
          a: "Most 40–60 ml endurance gels deliver 20–25 g of fast maltodextrin/fructose—roughly 1.7 to 2.1 BU at the 12 g norm (or ~1.5 carb choices at 15 g).",
        },
      ],
      ctaTitle: "Check portion weights before your workout",
      ctaText: "Look up bananas, juices, oatmeal, and snacks in the BreadUnits calculator.",
    },

    es: {
      metaTitle: "Unidades de Pan y Ejercicio en Diabetes: Caminar, Cardio y Gimnasio",
      metaDescription: "Cómo organizar las unidades de pan y raciones de hidratos en el deporte: diferencias entre cardio y pesas, hidratos rápidos vs lentos y recuperación nocturna.",
      eyebrow: "Movimiento y deporte",
      h1: "Unidades de pan y actividad física: cómo gestionar hidratos al caminar, correr o entrenar",
      lead: "Por qué un paseo rápido de 40 minutos suele bajar más la glucosa que una sesión intensa de pesas y qué hidratos conviene llevar siempre encima.",
      readTime: "7 min de lectura",
      quickAnswer: "El ejercicio aeróbico mantenido (caminar rápido, correr suave, nadar, ir en bici) consume glucosa de forma continua y aumenta la sensibilidad a la insulina, por lo que a menudo requiere 1–2 UP extra o ajustes pautados por el médico. El entrenamiento intenso de fuerza libera adrenalina y puede elevar temporalmente la glucosa durante la sesión, pero bajarla horas más tarde.",
      sections: [
        {
          id: "cardio-vs-strength",
          heading: "Por qué el cardio baja la glucosa al momento y las pesas pueden subirla",
          html: `
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Tipo de actividad</th><th scope="col">Ejemplos</th><th scope="col">Respuesta habitual de la glucosa</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Aeróbica (ritmo moderado y continuo)</th><td>Caminar a buen paso, trote suave, natación, ciclismo</td><td><strong>Desciende durante el esfuerzo.</strong> El músculo capta glucosa de la sangre con rapidez</td></tr>
                  <tr><th scope="row">Anaeróbica y fuerza intensa</th><td>Pesas, sprints, series de alta intensidad</td><td><strong>Estable o subida breve.</strong> La adrenalina hace que el hígado libere glucógeno</td></tr>
                  <tr><th scope="row">Deportes de equipo y senderismo</th><td>Fútbol, pádel, tenis, rutas de montaña</td><td>Oscilaciones en pista y <strong>mayor sensibilidad por la tarde y durante la noche</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "active-insulin",
          heading: "El papel de la insulina activa después de comer",
          html: `
            <p>Salir a correr o caminar deprisa entre 45 y 90 minutos después de comer —cuando el bolo de insulina rápida está en pleno pico— multiplica la velocidad de bajada, porque el flujo sanguíneo acelera la absorción de la insulina a la vez que el músculo demanda glucosa.</p>
            <p>Entrenar con poca insulina rápida activa (por la mañana antes de desayunar o pasadas 3 horas de la comida) suele dar curvas mucho más estables. Revisa tu protocolo deportivo con tu endocrinólogo.</p>
          `,
        },
        {
          id: "fast-vs-slow-carbs",
          heading: "Hidratos rápidos frente a lentos: antes, durante y después",
          html: `
            <ul>
              <li><strong>60–90 minutos antes de una sesión larga (UP lentas):</strong> <a href="/es/alimentos/avena/">avena</a>, una rebanada de <a href="/es/alimentos/pan-de-centeno/">pan de centeno</a> con queso, <a href="/es/alimentos/yogur-natural/">yogur natural</a> o una <a href="/es/alimentos/manzana/">manzana</a> entera.</li>
              <li><strong>Durante el ejercicio o ante una caída rápida (UP rápidas sin grasa):</strong> tabletas de glucosa, 120 ml de <a href="/es/alimentos/zumo-de-naranja/">zumo de naranja</a> (~1 UP), medio <a href="/es/alimentos/platano/">plátano</a> maduro (~60 g = 1 UP) o 15 g de <a href="/es/alimentos/miel/">miel</a>. Evita el chocolate para remontar una bajada: su grasa retrasa la absorción.</li>
              <li><strong>Al terminar:</strong> comida equilibrada con hidratos complejos y proteína para reponer depósitos de forma gradual.</li>
            </ul>
          `,
        },
        {
          id: "night-recovery",
          heading: "Recuperación nocturna tras días muy activos",
          html: `
            <p>Después de una excursión larga o una tarde intensa de piscina o bicicleta, los músculos siguen reponiendo glucógeno durante <strong>8 a 14 horas</strong>, aumentando la sensibilidad nocturna.</p>
            <div class="article-callout">
              <p><strong>Consejo práctico para la noche:</strong> comprueba la glucosa antes de acostarte, deja 1–1,5 UP de hidratos rápidos en la mesilla y consulta con tu médico qué objetivo nocturno o recena lenta te conviene tras días de mucho desgaste.</p>
            </div>
          `,
        },
      ],
      faq: [
        {
          q: "¿Por qué una chocolatina no sirve para frenar una hipoglucemia entrenando?",
          a: "El chocolate contiene un 30–45% de manteca de cacao (grasa), que frena el vaciado del estómago. En pleno ejercicio hacen falta hidratos sin grasa: glucosa, zumo o fruta madura.",
        },
        {
          q: "¿En diabetes tipo 2 sin insulina hay que tomar raciones extra antes de caminar?",
          a: "Si solo llevas pauta nutricional o metformina, el riesgo de hipoglucemia al caminar es muy bajo y normalmente no hacen falta hidratos extra. Si usas insulina o sulfonilureas, consúltalo con tu médico.",
        },
        {
          q: "¿Cuántas UP o raciones tiene un gel deportivo de running?",
          a: "Un gel estándar de 40–60 ml aporta entre 20 y 25 g de hidratos rápidos: unas 1,8–2,0 UP (norma 12 g) o 2–2,5 raciones (norma 10 g).",
        },
      ],
      ctaTitle: "Calcula tu merienda antes de entrenar",
      ctaText: "Consulta al instante plátano, avena, zumo o yogur en la calculadora gratuita BreadUnits.",
    },
  },

  // =========================================================================
  // 12. COUNTING BREAD UNITS FOR KIDS AT SCHOOL & CAREGIVERS
  // =========================================================================
  {
    id: "kids-school-bu",
    slug: {
      uk: "khlibni-odynytsi-dlia-dytyny-v-shkoli",
      en: "carb-counting-for-kids-at-school",
      es: "contar-raciones-ninos-escuela",
    },
    datePublished: "2026-12-14",
    dateModified: "2026-12-14",
    relatedProducts: ["apple", "banana", "white-bread", "syrnik", "dumplings-potato", "pizza"],
    uk: {
      metaTitle: "Підрахунок ХО для дитини у школі та вдома: ланчбокси, їдальня, свята",
      metaDescription: "Як організувати підрахунок хлібних одиниць (ХО) для школяра з діабетом: підписані ланчбокси, оцінка порцій у шкільній їдальні, дні народження і зв’язок із рідними.",
      eyebrow: "Батькам і школярам",
      h1: "Підрахунок ХО для дитини з діабетом: школа, їдальня, бабусі та свята",
      lead: "Як зібрати шкільний ланчбокс за 3 хвилини зранку, передати точний розрахунок бабусі чи вчителю без плутанини в грамах і спокійно порахувати святковий торт на дні народження.",
      readTime: "8 хв читання",
      quickAnswer: "Найбільше спокою батькам дають три прості речі: домашній ланчбокс із карткою-підказкою по кожному відділенню, 4–5 збережених стандартних тарілок у телефоні та чітке розмежування між плановим перекусом у рюкзаку й окремим набором швидких вуглеводів для гіпоглікемії у вчителя та в кишені дитини.",
      sections: [
        {
          id: "lunchbox-system",
          heading: "Система «підписаного ланчбокса» за 3 хвилини зранку",
          html: `
            <p>Зранку перед школою ніхто не має часу рахувати складні формули з нуля. Найкраще працюють <strong>контейнери з 3 відділеннями</strong> та невеликий стікер (або повідомлення дитині в месенджер), де кожен елемент підписаний окремо на випадок, якщо дитина з’їсть бутерброд, але залишить фрукт.</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Приклад шкільного ланчу</th><th scope="col">Склад по відділеннях</th><th scope="col">ХО окремо (12 г)</th><th scope="col">Разом</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">Варіант 1. Сендвіч + яблуко</th><td>Сендвіч із 2 тонких скибок <a href="/produkty/zhytnii-khlib/">хліба</a> (50 г) з індичкою й сиром + часточки <a href="/produkty/yabluko/">яблука</a> (110 г) + огірок</td><td>Сендвіч: 1,8 ХО · Яблуко: 1,0 ХО · Огірок: 0 ХО</td><td><strong>2,8 ХО</strong></td></tr>
                  <tr><th scope="row">Варіант 2. Сирники + ягоди</th><td>2 домашні <a href="/produkty/syrnyk/">сирники</a> (100 г) + сметана (30 г) + лохина або <a href="/produkty/polunytsia/">полуниця</a> (100 г)</td><td>Сирники: 1,2 ХО · Ягоди: 0,7 ХО</td><td><strong>1,9 ХО</strong></td></tr>
                  <tr><th scope="row">Варіант 3. Млинці + мандарин</th><td>2 тонкі <a href="/produkty/mlynets/">млинці</a> (100 г) із м’ясом або сиром + очищений мандарин (80 г) + жменя горіхів (20 г)</td><td>Млинці: 2,3 ХО · Мандарин: 0,6 ХО · Горіхи: 0,1 ХО</td><td><strong>3,0 ХО</strong></td></tr>
                  <tr><th scope="row">Варіант 4. Лаваш-рол + банан</th><td>Рол із тонкого лаваша (40 г) з куркою, сиром і листом салату + невеликий <a href="/produkty/banan/">банан</a> (85 г без шкірки)</td><td>Рол: 1,8 ХО · Банан: 1,5 ХО</td><td><strong>3,3 ХО</strong></td></tr>
                </tbody>
              </table>
            </div>
            <p>Коли ХО розписані по частинах («сендвіч 1,8 + яблуко 1,0»), дитина молодших класів або шкільна медсестра легко відніме 1,0 ХО, якщо яблуко залишилося в рюкзаку до кінця уроків.</p>
          `,
        },
        {
          id: "school-canteen",
          heading: "Як оцінювати обід у шкільній їдальні без ваг",
          html: `
            <p>У більшості українських шкільних їдалень є затверджене технологічне меню з вагою порцій у грамах (зазвичай воно висить на стенді або доступне батькам у чаті класу). Варто один раз сфотографувати типові грамовки гарнірів:</p>
            <ul>
              <li>Стандартна дитяча порція готової каші (гречка, рис, булгур) або макаронів у їдальні зазвичай важить <strong>100–130 г</strong> (це приблизно <strong>1,8–2,5 ХО</strong>).</li>
              <li>Порція картопляного пюре (120–150 г) дає близько <strong>1,5–1,8 ХО</strong> із високим ГІ.</li>
              <li>Шкільний суп або борщ (200–250 мл) найчастіше містить <strong>0,8–1,2 ХО</strong> за рахунок картоплі.</li>
              <li>Котлета в їдальні майже завжди містить хліб або панірувальні сухарі (додайте <strong>0,4–0,5 ХО</strong> на одну штуку), тоді як запечене філе чи відварне яйце мають 0 ХО.</li>
              <li>Компот чи солодкий чай у їдальні — головне джерело непередбачуваного цукру (1 склянка може містити від 1 до 2 ХО), тому дитині значно простіше пити власну воду або несолодкий чай.</li>
            </ul>
          `,
        },
        {
          id: "grandparents-and-teachers",
          heading: "Як передавати розрахунок бабусям, няні або вчителю без стресу",
          html: `
            <p>Рідні часто бояться помилитися у формулах і тому хвилюються залишатися з дитиною на цілий день. Зніміть із них математику:</p>
            <ol>
              <li>У <a href="/">калькуляторі BreadUnits</a> відкрийте вкладку <strong>«Тарілка»</strong>, зберіть сніданок або обід, який ви залишили в холодильнику, і натисніть <strong>«Поділитися»</strong>.</li>
              <li>Відправте готове повідомлення у Viber чи Telegram: там уже буде чіткий список продуктів із вагою в грамах і підсумкова сума ХО плюс пряме посилання, за яким бабуся за потреби зможе змінити вагу порції кнопками <code>+10 / −10 г</code>.</li>
              <li>Для вчителя початкових класів підготуйте коротку картку формату А5 на одну сторінку: що лежить у «червоній кишені» рюкзака на випадок низького цукру (наприклад, 1 пакетик соку 200 мл або 3 таблетки глюкози) і за якого сигналу сенсора чи самопочуття дитина має одразу випити сік прямо за партою, не виходячи сама в коридор.</li>
            </ol>
          `,
        },
        {
          id: "birthdays",
          heading: "Дні народження, піца з друзями та святковий торт",
          html: `
            <p>Заборони на дитячих святах майже завжди працюють гірше, ніж спокійне планування. Більшість магазинних тортів і тістечок мають на коробці точну етикетку: бісквітний торт із кремом зазвичай містить <strong>42–52 г вуглеводів на 100 г</strong> (тобто невеличкий дитячий шматочок 80 г дає близько <strong>3,0–3,5 ХО</strong>).</p>
            <p>На піці та тортах пам’ятайте про <a href="/bilky-ta-zhyry-pry-diabeti/">жирний крем і сир</a>, а також про те, що діти на святі багато бігають, стрибають на батутах чи грають в активні ігри. Активний рух часто частково згладжує святкові вуглеводи, але потребує уважнішої перевірки моніторингу перед сном.</p>
          `,
        },
      ],
      faq: [
        {
          q: "З якого віку дитина може сама зважувати та рахувати ХО?",
          a: "У 7–9 років діти вже легко читають готові підписи на контейнерах і знають базові мірки фруктів. У 10–12 років більшість школярів упевнено користуються кухонними вагами та мобільним калькулятором під м’яким наглядом батьків.",
        },
        {
          q: "Чи обов’язково очищати й різати фрукти в шкільний ланчбокс?",
          a: "Для молодших класів це дуже підвищує точність: якщо зважити вдома 110 г очищених часточок яблука (збризнутих краплею лимонного соку) або мандарина без шкірки, ви точно знаєте їстівну вагу без огризка.",
        },
        {
          q: "Яку норму ХО зазвичай використовують дитячі ендокринологи — 10 г чи 12 г?",
          a: "В Україні зустрічаються обидві школи: частина стаціонарів навчає батьків рахувати по 12 г, інша — по 10 г (щоб дитині було легше ділити на 10 умі). Користуйтеся тією нормою, під яку лікар підібрав ваші коефіцієнти.",
        },
      ],
      ctaTitle: "Збережіть «Шкільний ланч» і поділіться з рідними",
      ctaText: "Складіть дитячу тарілку в калькуляторі BreadUnits, збережіть шаблон і надсилайте готовий розрахунок в один клік.",
    },

    en: {
      metaTitle: "Counting Bread Units for Kids at School: Lunchboxes & Parties",
      metaDescription: "Practical carb and bread-unit counting for school-age kids with diabetes: labeled 3-compartment lunchboxes, cafeteria portions, caregivers, and birthday cake.",
      eyebrow: "For parents & caregivers",
      h1: "Counting bread units for a child at school: lunchboxes, cafeterias, and parties",
      lead: "How to pack an accurate school lunchbox in three minutes, share foolproof portion counts with grandparents or teachers, and handle birthday pizza and cake calmly.",
      readTime: "8 min read",
      quickAnswer: "Three habits take most of the daily friction out of school carb counting: packing a compartment lunchbox where each item's BU is written separately, saving 4–5 recurring meals on your phone to share via link, and keeping fast hypo rescue carbs in a clearly marked pocket separate from regular snacks.",
      sections: [
        {
          id: "lunchbox-system",
          heading: "The 3-minute labeled compartment lunchbox",
          html: `
            <p>Listing the bread units of <strong>each compartment separately</strong> (on a small masking-tape note or a text message) solves the biggest school headache: kids trading or leaving half their lunch uneaten. If the apple stays in the bag, nobody has to guess how much to subtract.</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Lunchbox menu</th><th scope="col">Weighed items</th><th scope="col">Itemized BU (12 g)</th><th scope="col">Total</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">1. Sandwich &amp; apple</th><td>2 thin slices <a href="/en/foods/rye-bread/">bread</a> (50 g) with turkey &amp; cheese + sliced <a href="/en/foods/apple/">apple</a> (110 g) + cucumber</td><td>Sandwich: 1.8 BU · Apple: 1.0 BU · Cucumber: 0 BU</td><td><strong>2.8 BU</strong></td></tr>
                  <tr><th scope="row">2. Cottage pancakes &amp; berries</th><td>2 homemade <a href="/en/foods/syrniki/">syrniki</a> (100 g) + sour cream + <a href="/en/foods/strawberry/">strawberries</a> (100 g)</td><td>Pancakes: 1.2 BU · Berries: 0.7 BU</td><td><strong>1.9 BU</strong></td></tr>
                  <tr><th scope="row">3. Crepes &amp; clementine</th><td>2 thin <a href="/en/foods/pancakes/">crepes</a> (100 g) with savoury filling + peeled clementine (80 g) + 20 g almonds</td><td>Crepes: 2.3 BU · Fruit: 0.6 BU · Nuts: 0.1 BU</td><td><strong>3.0 BU</strong></td></tr>
                  <tr><th scope="row">4. Wrap &amp; small banana</th><td>40 g flatbread wrap with chicken, cheese &amp; lettuce + peeled <a href="/en/foods/banana/">banana</a> (85 g)</td><td>Wrap: 1.8 BU · Banana: 1.5 BU</td><td><strong>3.3 BU</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "school-canteen",
          heading: "Estimating school cafeteria hot lunches without a scale",
          html: `
            <p>Most school cafeterias follow standardized portion scoops and publish weekly nutrition sheets. Checking the standard serving weights once saves months of guesswork:</p>
            <ul>
              <li>A child's scoop of cooked rice, pasta, or grains (100–130 g cooked) usually lands around <strong>1.8–2.5 BU</strong>.</li>
              <li>A scoop of mashed potatoes (120–150 g) provides roughly <strong>1.5–1.8 BU</strong> with a fast GI.</li>
              <li>Breaded chicken nuggets or fish fingers carry starch in the coating (typically <strong>1.0–1.5 BU per 5–6 pieces</strong>), whereas plain roast poultry or eggs are 0 BU.</li>
              <li>Sweetened canteen drinks are the hardest item to eyeball; packing a water bottle keeps liquid carbs at zero.</li>
            </ul>
          `,
        },
        {
          id: "grandparents-and-teachers",
          heading: "Sharing clear numbers with grandparents, babysitters, and teachers",
          html: `
            <ol>
              <li>Assemble the meal you prepared on the <a href="/en/">BreadUnits Meal Plate</a> and tap <strong>Share plate</strong> to send the itemized list and interactive link to a grandparent or partner. If your child eats a smaller portion, they can tap <code>−10 g</code> on the link without doing formula math.</li>
              <li>Give classroom teachers a one-page card showing where fast hypo carbs live (for example, a 150–200 ml juice box or 3–4 glucose tablets in a red pouch) and making clear that a child feeling low should treat right at their desk rather than walking to the nurse's office alone.</li>
            </ol>
          `,
        },
        {
          id: "birthdays",
          heading: "Class birthdays, pizza days, and party cake",
          html: `
            <p>Store-boughtsponge cakes with frosting typically run <strong>42–52 g of carbs per 100 g</strong>, so a modest 80 g party slice comes out around <strong>3.0–3.5 BU</strong> (2.5–3 US carb choices). Keep two things in mind at kids' parties: frosting and <a href="/en/foods/pizza/">pizza cheese</a> can <a href="/en/protein-and-fat-blood-sugar/">delay the glucose peak by 3–4 hours</a>, while running around and trampoline games burn extra glucose later that evening.</p>
          `,
        },
      ],
      faq: [
        {
          q: "At what age can kids start counting their own bread units?",
          a: "Around ages 7–9, children easily read itemized sticky notes on their lunchbox. By ages 10–12, most kids comfortably weigh familiar snacks at home and look up foods on a phone calculator with light parent check-ins.",
        },
        {
          q: "Why peel and slice fruit before packing a school lunchbox?",
          a: "Weighing peeled clementine segments or cored apple slices at home removes core and peel weight, giving an exact edible carb count with zero classroom mess.",
        },
        {
          q: "Should school plans use 10 g, 12 g, or 15 g per unit?",
          a: "Always stick to the single norm (10 g, 12 g, or 15 g—or direct grams of carbohydrate) written in your child's school diabetes medical management plan by their pediatric endocrinologist.",
        },
      ],
      ctaTitle: "Save a 'School Lunch' preset in one tap",
      ctaText: "Build your child's lunchbox on the BreadUnits Meal Plate, save it locally, and share the live breakdown link with family.",
    },

    es: {
      metaTitle: "Contar Raciones y UP para Niños en la Escuela: Fiambreras y Fiestas",
      metaDescription: "Cómo organizar las raciones de hidratos y unidades de pan (UP) para niños con diabetes en el colegio: fiambreras etiquetadas, comedor, abuelos y cumpleaños.",
      eyebrow: "Padres y etapa escolar",
      h1: "Contar raciones y unidades de pan para niños en el colegio: fiambreras, comedor y fiestas",
      lead: "Cómo preparar el almuerzo escolar en tres minutos, enviar el cálculo exacto a los abuelos o profesores sin líos de fórmulas y gestionar cumpleaños con tranquilidad.",
      readTime: "8 min de lectura",
      quickAnswer: "Tres hábitos simplifican el día a día escolar: usar fiambreras por compartimentos indicando las UP o raciones de cada pieza por separado, guardar 4 o 5 comidas frecuentes en el móvil para compartirlas por enlace y separar claramente la merienda del recreo del kit rápido para hipoglucemias.",
      sections: [
        {
          id: "lunchbox-system",
          heading: "La fiambrera etiquetada por partes en 3 minutos",
          html: `
            <p>Anotar las raciones o UP <strong>de cada alimento por separado</strong> (en una nota adhesiva o por mensaje al móvil del niño) evita problemas cuando el niño se come el bocadillo pero deja la fruta en la mochila.</p>
            <div class="table-wrap">
              <table class="product-table">
                <thead>
                  <tr><th scope="col">Almuerzo escolar</th><th scope="col">Contenido pesado</th><th scope="col">Desglose (UP 12 g / Rac. 10 g)</th><th scope="col">Total</th></tr>
                </thead>
                <tbody>
                  <tr><th scope="row">1. Sándwich + manzana</th><td>2 rebanadas finas de <a href="/es/alimentos/pan-de-centeno/">pan</a> (50 g) con pavo y queso + gajos de <a href="/es/alimentos/manzana/">manzana</a> (110 g) + pepino</td><td>Pan: 1,8 UP (2,1 rac.) · Manzana: 1,0 UP (1,2 rac.)</td><td><strong>2,8 UP / 3,3 rac.</strong></td></tr>
                  <tr><th scope="row">2. Tortilla + fresas</th><td>Pincho pequeño de <a href="/es/alimentos/tortilla-de-patatas/">tortilla de patatas</a> (120 g) + <a href="/es/alimentos/fresa/">fresas</a> lavadas (100 g)</td><td>Tortilla: 1,3 UP (1,6 rac.) · Fresas: 0,7 UP (0,8 rac.)</td><td><strong>2,0 UP / 2,4 rac.</strong></td></tr>
                  <tr><th scope="row">3. Crepes + mandarina</th><td>2 <a href="/es/alimentos/panqueque/">crepes</a> finos (100 g) con queso + mandarina pelada (80 g) + 20 g de almendras</td><td>Crepes: 2,3 UP · Fruta: 0,6 UP · Almendras: 0,1 UP</td><td><strong>3,0 UP / 3,6 rac.</strong></td></tr>
                  <tr><th scope="row">4. Rollo de tortilla + plátano</th><td>Tortilla de trigo fina (40 g) con pollo y lechuga + <a href="/es/alimentos/platano/">plátano</a> pequeño pelado (85 g)</td><td>Rollo: 1,8 UP · Plátano: 1,5 UP</td><td><strong>3,3 UP / 4,0 rac.</strong></td></tr>
                </tbody>
              </table>
            </div>
          `,
        },
        {
          id: "school-canteen",
          heading: "Cómo estimar el menú del comedor escolar",
          html: `
            <p>Casi todos los colegios entregan el menú mensual con gramajes orientativos por edad. Revisar una sola vez las raciones estándar del comedor facilita mucho los ajustes:</p>
            <ul>
              <li>Una guarnición infantil de arroz, pasta o legumbre cocida (100–130 g) suele aportar entre <strong>1,8 y 2,5 UP</strong> (2–3 raciones de 10 g).</li>
              <li>Un plato de <a href="/es/alimentos/lentejas-estofadas/">lentejas estofadas</a> (200–250 g) ronda <strong>1,8–2,3 UP</strong> con un IG bajo muy estable.</li>
              <li>Los rebozados, empanados y <a href="/es/alimentos/croquetas/">croquetas</a> suman harina y pan rallado (unas 0,4–0,5 UP por unidad), mientras que carne, pescado a la plancha o huevo suman 0 UP.</li>
              <li>Beber agua en lugar de zumos o postres lácteos azucarados evita la mayor fuente de variación del comedor.</li>
            </ul>
          `,
        },
        {
          id: "grandparents-and-teachers",
          heading: "Coordinación sencilla con abuelos, cuidadores y profesores",
          html: `
            <ol>
              <li>Monta la comida que dejas preparada en la pestaña <strong>«Plato»</strong> de la <a href="/es/">calculadora BreadUnits</a> y pulsa <strong>«Compartir plato»</strong> para enviarla por WhatsApp o Telegram. El familiar recibe los gramos de cada plato, el total de raciones y un enlace interactivo por si el niño come menos cantidad.</li>
              <li>Entrega al tutor una ficha breve de una cara indicando dónde está el <strong>kit de hipoglucemia</strong> (un zumo pequeño de 150–200 ml o tabletas de glucosa) y recordando que ante síntomas de bajada el niño debe tomarlo sentado en clase sin desplazarse solo por los pasillos.</li>
            </ol>
          `,
        },
        {
          id: "birthdays",
          heading: "Cumpleaños infantiles, pizza y tarta",
          html: `
            <p>Una porción infantil moderada (80 g) de bizcocho o tarta de cumpleaños comercial (42–52 g de hidratos por 100 g) suele equivaler a <strong>3,0–3,5 UP</strong> (3,5–4 raciones de 10 g). Recuerda que el queso de la <a href="/es/alimentos/pizza/">pizza</a> y la nata de la tarta pueden <a href="/es/proteinas-y-grasas-glucosa/">retrasar la subida 3 o 4 horas</a>, mientras que los juegos activos durante toda la tarde aumentan el consumo de glucosa por la noche.</p>
          `,
        },
      ],
      faq: [
        {
          q: "¿A qué edad puede empezar un niño a contar sus propias raciones?",
          a: "Entre los 7 y 9 años leen sin dificultad las etiquetas que ponen sus padres en la fiambrera. A partir de los 10–12 años suelen manejar con soltura la báscula de casa y la calculadora del móvil con supervisión.",
        },
        {
          q: "¿Conviene mandar la fruta ya pelada y troceada al colegio?",
          a: "En primaria ayuda muchísimo: al pesar en casa los gajos de mandarina o manzana sin corazón ni piel, el cálculo corresponde al 100% a la parte comestible.",
        },
        {
          q: "¿Qué norma usar para el colegio: 10 g o 12 g?",
          a: "Utiliza siempre la misma norma (en España habitualmente 1 ración = 10 g; en otros países europeos 1 UP = 12 g) que figure en el informe médico escolar elaborado por su endocrinólogo pediátrico.",
        },
      ],
      ctaTitle: "Guarda la «Lonchera escolar» y compártela en un toque",
      ctaText: "Crea el plato de tu hijo en BreadUnits, guárdalo en el navegador y envía el resumen exacto a familiares o cuidadores.",
    },
  },
];
