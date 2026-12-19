// Lecciones 6.9 Transmisiones. Fuente: M06T EFAV cap. 9, presentación "M6_09_Transmisiones" y ejercicios.
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["6.9"] = [
  {
    id: "6.9-1", title: "Mecanismos de transmisión", subs: ["6.9"], kw: "mecanismo|cadena cinemática|motriz|conducido|reductor|multiplicador|i =|relación", nq: 3,
    cards: [
      { h: "Del motor al trabajo", img: "img/m6/mgb-helicoptero.jpg", cap: "Transmisión principal (MGB) de un helicóptero: de unas 23.000 rpm a unas 265 rpm en el rotor",
        b: ["Un **mecanismo** coge el giro del motor y lo convierte en el movimiento que hace falta a la salida.",
            "Siempre hay al menos dos ejes: el **eje motriz**, que da el movimiento, y el **eje conducido**, que lo recibe.",
            "Si se unen varios elementos uno detrás de otro, forman una **cadena cinemática**."],
        list: ["Tipos: engranajes · poleas y correas · ruedas de fricción · cadenas y piñones · tornillo sinfín y rueda · piñón y cremallera (pasa del giro a un movimiento **lineal**, en línea recta)."],
        key: "Un mecanismo une un **eje motriz** (da el giro) con un **eje conducido** (lo recibe)." },
      { h: "Relación de transmisión", img: "img/m6/relacion-transmision.jpg", cap: "Rueda motriz Z₁ = 10 y conducida Z₂ = 20",
        b: ["La **relación de transmisión** compara lo rápido que gira la salida con lo rápido que gira la entrada: **i = n₂ / n₁**.",
            "**i > 1 → multiplicador**: la salida gira más rápido, pero con menos fuerza (par).",
            "**i < 1 → reductor**: la salida gira más despacio, pero con **más par**.",
            "La velocidad se da en **rpm** (n) o en **rad/s** (ω). Para pasar de una a otra: **ω = 2·π·n / 60**. Ejemplo: 1200 rpm ≈ **125,7 rad/s**."],
        key: "Lo que se gana en **velocidad** se pierde en **fuerza** (par), y al revés." },
      { t: "mc", q: "Una caja de engranajes tiene i = 0,25. ¿Qué hace?", o: ["Reduce las rpm y aumenta el par","Multiplica las rpm y reduce el par","Invierte el giro sin cambiar rpm"], a: 0, hint: "i < 1 → la salida va **más lenta**." },
      { t: "tf", s: "Una reductora de hélice da más rpm a la entrada que a la salida.", v: true, hint: "Reductora = **menos** rpm a la salida." }
    ],
    ex: [
      { t: "match", pairs: [["i > 1","Multiplicador"],["i < 1","Reductor"],["Eje motriz","Genera el movimiento"],["Piñón y cremallera","Giro a lineal"]] },
      { t: "fill", s: "Para pasar de rpm a rad/s: ω = 2·π·n / ___.", o: ["60","360","2"], a: 0, hint: "Un minuto tiene… segundos." }
    ]
  },
  {
    id: "6.9-2", title: "Tipos de engranaje", subs: ["6.9"], kw: "recto|helicoidal|cónico|hipoide|sinfín|planetario|solar|anular|piñón|rueda", nq: 4,
    cards: [
      { h: "Ventajas de los engranajes",
        b: ["Comparados con las poleas, los engranajes ocupan **menos espacio**, no resbalan (la relación es **estable**), permiten cambios de velocidad y aguantan **más potencia**. Además son **reversibles**.",
            "Nombres: la rueda grande se llama **rueda** y la pequeña, **piñón**.",
            "Si el piñón mueve la rueda → **reductor**. Si la rueda mueve el piñón → **multiplicador**.",
            "Dos ruedas engranadas giran siempre en **sentidos opuestos**."],
        key: "**Piñón** mueve rueda → **reductor**. **Rueda** mueve piñón → **multiplicador**. Dos ruedas engranadas giran **al revés**." },
      { h: "Formas", img: "img/m6/tipos-engranajes.jpg", cap: "Tipos de engranaje",
        list: ["**Rectos**: dientes rectos, paralelos al eje. Unen **ejes paralelos**. Son los más usados (trenes de engranajes).",
               "**Helicoidales**: dientes inclinados, en hélice. Ejes paralelos o cruzados. Son **más suaves y silenciosos** (cajas de cambio), pero tienen **mayor coste, más rozamiento y un empuje axial** (empujan a lo largo del eje).",
               "**Cónicos**: tienen forma de cono y unen ejes **perpendiculares** u otro ángulo, así que **cambian el plano de rotación** (caja de accesorios). Dientes rectos o **hipoides** (curvos).",
               "**Sinfín y rueda**: un tornillo que hace girar una rueda. Ventaja mecánica **altísima**: cada vuelta del sinfín (de 1 entrada) avanza **un diente**. Con una rueda de 25 dientes, i = 1/25 y la fuerza se multiplica ×25.",
               "**Planetario**: un **solar** en el centro, **planetas** a su alrededor y una **corona (anular)** por fuera. Típico de las **reductoras de hélice**. Reducción (método del manual) = Z anular / Z solar."],
        key: "**Rectos**: ejes paralelos. **Cónicos**: cambian el plano de giro. **Sinfín**: reducción altísima. **Planetario**: reductoras de hélice." },
      { t: "mc", q: "¿Qué engranaje cambia el plano de rotación entre un eje horizontal y uno vertical?", o: ["Cónico","Recto","Helicoidal de ejes paralelos"], a: 0, hint: "Ruedas con forma de **cono**." },
      { h: "Ejemplos del manual", img: "img/m6/engranaje-planetario.jpg", cap: "Engranaje planetario: solar (entrada), planetarios y anular",
        list: ["**Rectos**: una rueda de 12\" (60 dientes) mueve otra de 9\" (45 dientes). La fuerza queda ×**0,75** y las rpm ×**1,33**: grande que mueve pequeña → más rpm, menos fuerza.",
               "**Planetario**: solar 28, planetas 22, corona 82 → 82/28 = **2,93**. El motor gira 2,93 veces más rápido que la hélice.",
               "**MGB de helicóptero**: baja de ≈23 000 rpm en el motor a ≈265 rpm en el rotor.",
               "**Motor alternativo**: el árbol de levas gira **a la mitad** de velocidad que el cigüeñal.",
               "**Reductora**: un piñón de 20 dientes a 3000 rpm mueve una rueda de 60. La rueda va a **1000 rpm** y **el par se triplica**."],
        key: "Grande mueve pequeña → **más rpm y menos fuerza**. Pequeña mueve grande → **menos rpm y más par**." },
      { t: "tf", s: "Dos engranajes exteriores engranados giran en el mismo sentido.", v: false, hint: "Dos ruedas que se tocan por fuera giran **al revés**." }
    ],
    ex: [
      { t: "match", pairs: [["Recto","Ejes paralelos"],["Helicoidal","Suave y silencioso"],["Cónico","Cambia el plano de giro"],["Planetario","Reductora de hélice"]] },
      { t: "fill", s: "Un sinfín de una entrada con rueda de 25 dientes multiplica la fuerza por ___.", o: ["25","1/25","5"], a: 0, hint: "Una entrada: la fuerza se multiplica por los **dientes** de la rueda." }
    ]
  },
  {
    id: "6.9-3", title: "Calcular engranajes", subs: ["6.9"], kw: "módulo|paso|primitivo|Z|dientes|n1|tren|compuesta|distancia entre ejes|2,25", nq: 4,
    cards: [
      { h: "El diente recto", img: "img/m6/diametros-engranaje.jpg", cap: "Diámetros exterior (De), primitivo (Dp) y de fondo (Di)",
        list: ["**Z**: número de dientes. **dp**: diámetro primitivo, el de la circunferencia teórica donde las dos ruedas se tocan.",
               "**Módulo m = dp / Z**. **Paso p = π · m**: la distancia de un diente al siguiente, medida sobre la primitiva.",
               "Alturas del diente: cabeza **hc = m**, pie **hf = 1,25·m**, total **h = 2,25·m**.",
               "Diámetros: exterior **de = dp + 2m**, de fondo **df = dp − 2,5·m**. Largo del diente **B = 10·m**. En la práctica: m = de / (Z + 2).",
               "Dos ruedas solo engranan si tienen **el mismo módulo**."],
        key: "Todo sale del **módulo m = dp / Z**. Dos ruedas solo engranan si tienen **el mismo módulo**." },
      { t: "mc", q: "Un engranaje tiene módulo 3 y 20 dientes. ¿Cuál es su diámetro primitivo?", o: ["60 mm","23 mm","6,7 mm"], a: 0, hint: "dp = m · Z." },
      { h: "Transmisión simple", img: "img/m6/rueda-intermedia.jpg", cap: "Las ruedas intermedias no cambian la relación; solo invierten el sentido de giro",
        b: ["La regla: **n₁ · Z₁ = n₂ · Z₂** (rpm × dientes da lo mismo en las dos ruedas). Por eso **i = n₂ / n₁ = Z₁ / Z₂**.",
            "Distancia entre ejes: **c = (dp₁ + dp₂) / 2**.",
            "Ejemplo: conductora de 60 dientes a 1200 rpm y conducida de 20 → n₂ = 1200 · 60 / 20 = **3600 rpm**. Es un multiplicador y giran al revés.",
            "**Ruedas intermedias**: una rueda en medio **no cambia la relación** (i = Z₁ / Z₃, la de en medio se cancela). Solo cambia el **sentido de giro** y la distancia entre centros. Cada engrane invierte el giro, así que el sentido final depende de cuántas ruedas haya."],
        key: "**n₁·Z₁ = n₂·Z₂**. Una rueda intermedia **solo cambia el sentido de giro**, no la relación." },
      { h: "Transmisión compuesta (tren)", img: "img/m6/tren-compuesto.jpg", cap: "Tren compuesto: el eje intermedio lleva dos ruedas solidarias",
        b: ["En un tren compuesto, cada eje intermedio lleva **dos ruedas solidarias**: van en el mismo eje y giran juntas. Así se consiguen relaciones grandes en poco espacio.",
            "La relación total es el **producto** de cada etapa: **i = (Z₁/Z₂) · (z₂/z₃)**."],
        key: "En un tren compuesto, la relación total es el **producto** de las relaciones de cada etapa." },
      { t: "tf", s: "La altura total de un diente normalizado es 2,25 veces el módulo.", v: true, hint: "Cabeza 1·m + pie 1,25·m." }
    ],
    ex: [
      { t: "match", pairs: [["Módulo","dp / Z"],["Paso","π · m"],["Altura de cabeza","m"],["Altura de pie","1,25 · m"]] },
      { t: "mc", q: "Z₁ = 20 a 300 rpm engrana con Z₂ = 60. ¿A cuántas rpm gira la conducida?", o: ["100 rpm","900 rpm","300 rpm"], a: 0, e: "n₂ = n₁·Z₁/Z₂ = 300·20/60 = 100 rpm.", hint: "n₂ = n₁ · Z₁/Z₂." }
    ]
  },
  {
    id: "6.9-4", title: "Poleas y correas", subs: ["6.9"], kw: "polea|correa|trapezoidal|dentada|tensor|resbal|d1|n1|mismo sentido|cruzada", nq: 4,
    cards: [
      { h: "Cómo funcionan", img: "img/m6/tipos-correas.jpg", cap: "Transmisiones por correa: aumento, mantenimiento y reducción de velocidad; mismo sentido o sentido inverso",
        b: ["Las poleas y correas pasan el giro entre ejes **separados**. Funcionan por **rozamiento**, que depende de la **tensión** de la correa y de su material (cuero, fibras, hilos con goma).",
            "Hay correas **planas, redondas, trapezoidales y dentadas**. Sirven para potencias **no muy grandes**.",
            "Su problema: **resbalan** y pierden energía, sobre todo al arrancar. La **correa dentada** resbala menos, y los **rodillos tensores** mantienen la correa tensa.",
            "Con la correa **abierta** las dos poleas giran en el mismo sentido; con la correa **cruzada**, la conducida gira al revés."],
        key: "Las correas trabajan por **rozamiento** y **resbalan**. Abierta → mismo sentido; cruzada → sentido contrario." },
      { h: "Cálculo", img: "img/m6/poleas-calculo.jpg", cap: "Polea motriz d₁ y conducida d₂ a una distancia entre ejes c",
        b: ["La correa recorre lo mismo en las dos poleas, así que **d₁ · n₁ = d₂ · n₂** → **i = n₂ / n₁ = d₁ / d₂**.",
            "Polea pequeña → gira rápido. Polea grande → gira despacio. Los diámetros son **inversamente proporcionales** a las rpm.",
            "**Reductor**: la polea motriz es **más pequeña** que la conducida. Con correa abierta, las dos giran en el **mismo sentido**.",
            "Ejemplo: polea de 100 mm a 1500 rpm que mueve otra de 300 mm → **500 rpm**. Con más ejes (compuesta): **i = (d₁/D₂) · (d₂/d₃)**."],
        key: "**d₁·n₁ = d₂·n₂**: la polea **pequeña** gira **rápido** y la grande, despacio." },
      { t: "mc", q: "Motor a 1000 rpm con polea de 10 mm; queremos 200 rpm en la salida. ¿Qué diámetro tendrá la polea conducida?", o: ["50 mm","2 mm","20 mm"], a: 0, e: "d₂ = d₁·n₁/n₂ = 10·1000/200 = 50 mm.", hint: "d₂ = d₁ · n₁ / n₂." },
      { t: "tf", s: "En una transmisión por correa abierta, ambas poleas giran en el mismo sentido.", v: true, hint: "Correa **abierta** → mismo sentido." }
    ],
    ex: [
      { t: "fill", s: "En poleas, d₁ · n₁ = d₂ · ___.", o: ["n₂","d₁","Z₂"], a: 0, hint: "Lo que se conserva es la **velocidad de la correa**." },
      { t: "mc", q: "Polea motriz de 25 cm a 100 rpm y conducida de 10 cm. ¿Velocidad de la conducida?", o: ["250 rpm, multiplicador","40 rpm, reductor","100 rpm, sin cambio"], a: 0, hint: "n₂ = n₁ · d₁/d₂. Si sube, es…" }
    ]
  },
  {
    id: "6.9-5", title: "Cadenas y ruedas de fricción", subs: ["6.9"], kw: "cadena|piñón|eslabón|tensor|lubric|fricción|rozamiento|sentido contrario|c =", nq: 4,
    cards: [
      { h: "Cadenas y piñones", img: "img/m6/cadena-tensora.jpg", cap: "Cadena: mismo sentido de giro y sin deslizamiento; rueda tensora",
        b: ["Las cadenas pasan potencias **relativamente altas** entre ejes **lejanos** y **casi no resbalan** (bicicleta, moto, maquinaria agrícola, caja de transferencia).",
            "A cambio necesitan **tensores** dentados y **lubricación continua**, porque se desgastan y hacen ruido. Las dos ruedas giran en el **mismo sentido**.",
            "Se calculan igual que los engranajes: **n₁·Z₁ = n₂·Z₂** (o con diámetros, como las poleas). Piñón de 15 dientes a 900 rpm con corona de 45 → **300 rpm**."],
        key: "La cadena **casi no resbala** y une ejes lejanos, pero necesita **tensores y lubricación**. Giro en el **mismo sentido**." },
      { h: "Ruedas de fricción", img: "img/m6/ruedas-friccion.jpg", cap: "Ruedas de fricción exteriores: c = (d₁ + d₂)/2",
        b: ["Dos ruedas que se tocan y se arrastran por **rozamiento**, apretadas con cierta presión. La conducida gira en **sentido contrario**.",
            "Solo valen para **pequeñas potencias**, porque resbalan y se **desgastan**. Se usan en electrónica, sonido, vídeo e impresoras.",
            "Fórmulas: **n₁·d₁ = n₂·d₂** y distancia entre ejes **c = (d₁ + d₂)/2**."],
        key: "Ruedas de fricción: solo **pequeñas potencias**, resbalan y se desgastan. Giro **contrario**." },
      { t: "mc", q: "Piñón de fricción de 50 mm a 1400 rpm arrastra una rueda de 500 mm. ¿A qué rpm gira la rueda?", o: ["140 rpm","14 000 rpm","1400 rpm"], a: 0, hint: "n₂ = n₁ · d₁/d₂." },
      { h: "Comparativa",
        list: ["**Engranajes**: potencia alta, sin resbalamiento, poco espacio; giro **opuesto**.",
               "**Poleas**: ejes separados, potencia baja-media, resbalan; giro **igual**.",
               "**Cadenas**: ejes distantes, potencia media-alta, sin resbalamiento; giro **igual**; lubricar.",
               "**Fricción**: potencia baja, resbalan y se desgastan; giro **opuesto**."],
        key: "Giro **opuesto**: engranajes y fricción. Giro **igual**: poleas con correa abierta y cadenas." },
      { t: "tf", s: "En las ruedas de fricción exteriores, la conducida gira en el mismo sentido que la motriz.", v: false, hint: "Dos ruedas que se tocan giran **al revés**." }
    ],
    ex: [
      { t: "match", pairs: [["Engranajes","Giro opuesto"],["Correa abierta","Mismo sentido"],["Cadena","Necesita lubricación"],["Fricción","Pequeñas potencias"]] },
      { t: "fill", s: "En ruedas de fricción, la distancia entre ejes es c = (d₁ + d₂) / ___.", o: ["2","4","π"], a: 0, hint: "Suma de **radios**." }
    ]
  }
];
