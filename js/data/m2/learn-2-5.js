// Lecciones 2.5 Movimiento ondulatorio y sonido. Fuente: M02 B1 EFAV Ed05 cap. 5, presentación "M02.05 Movimiento Ondulatorio. Sonido"
// y ejercicios "Ejercicio 2" y "Ejercicio 17-02-2017".
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["2.5"] = [
  {
    id: "2.5-1", title: "Movimiento periódico y armónico simple", subs: ["2.5a"], kw: "periódico|periodo|oscilatorio|vibratorio|oscilación|vibración|MHS|armónico simple|fuerza recuperadora|Hooke|elongación|amplitud|frecuencia|hercio|pulsación|ω = 2πf|centro de oscilación|velocidad máxima|aceleración|muelle|T = 2π√(m/k)", nq: 7,
    cards: [
      { h: "Movimiento periódico y oscilatorio",
        list: ["**Periódico**: la posición, la velocidad y la aceleración **se repiten** cada cierto tiempo, el **periodo**. Ej.: las agujas del reloj, la Luna, el MCU.",
               "**Oscilatorio o vibratorio**: el cuerpo va y viene a los dos lados de una **posición de equilibrio** (péndulo, muelle, cuerda de guitarra). Si es muy rápido se llama **vibración**.",
               "Una **oscilación** completa: volver a la posición de equilibrio moviéndose en el **mismo sentido** que al principio."],
        key: "**Periódico**: se repite cada cierto tiempo. **Oscilatorio**: va y viene alrededor del **equilibrio**." },
      { h: "Movimiento armónico simple (MAS o MHS)",
        list: ["El muelle hace una **fuerza recuperadora** que tira hacia el equilibrio: **F = −k·x** (ley de **Hooke**).",
               "Hay **MAS** cuando la fuerza es **proporcional a lo que se separa** y **al revés** de la separación.",
               "Posición: **x = A·cos(ω·t + φ₀)**. Aceleración: **a = −ω²·x**: proporcional a la elongación y opuesta. Esta condición es la que define un MAS."],
        tabla: {"cols":["Magnitud","Qué es","Unidad"],"rows":[["**Elongación (x)**","Distancia al centro de oscilación en cada instante","m"],["**Amplitud (A)**","Elongación **máxima**","m"],["**Periodo (T)**","Tiempo de una oscilación completa","s"],["**Frecuencia (f)**","Oscilaciones por segundo: **f = 1/T**","**Hz** (s⁻¹)"],["**Pulsación (ω)**","**ω = 2π·f = 2π/T**","rad/s"]]},
        key: "MAS: fuerza **proporcional** a la separación y **en sentido contrario**: **F = −k·x**." },
      { h: "Velocidad, aceleración y periodo",
        list: ["En el **centro**: velocidad **máxima** (±A·ω) y aceleración **cero**.",
               "En los **extremos** (±A): velocidad **cero** y aceleración **máxima** (A·ω²).",
               "En un ciclo completo recorre **4A**.",
               "Masa en un muelle: **T = 2π·√(m/k)**. El periodo **no depende de la amplitud**. Con el **doble de masa**, el periodo se multiplica por **√2**."],
        ej: "Bloque de **200 g** con un muelle de **k = 5 N/m**: T = 2π·√(0,2/5) ≈ **1,26 s**.",
        key: "En el **centro**: velocidad **máxima**, aceleración **cero**. En los **extremos**, al revés. **T = 2π·√(m/k)**." },
      { t: "mc", q: "En un MAS, ¿dónde es máxima la velocidad del cuerpo?", o: ["En el centro de oscilación","En los extremos","En el punto medio entre centro y extremo"], a: 0, e: "En el centro la velocidad es **máxima** y la aceleración **cero**; en los extremos, al revés.", hint: "En los extremos se para un instante." },
      { t: "tf", s: "El periodo de un muelle oscilando depende de la amplitud de la oscilación.", v: false, e: "T = 2π·√(m/k): solo depende de la **masa** y la **constante** del muelle.", hint: "Mira la fórmula." }
    ],
    ex: [
      { t: "fill", s: "La frecuencia es la inversa del ___.", o: ["periodo","amplitud","pulsación"], a: 0, hint: "f = 1/T." },
      { t: "match", pairs: [["Amplitud","Elongación máxima"],["Periodo","Tiempo de una oscilación"],["Frecuencia","Oscilaciones por segundo"],["Pulsación","ω = 2πf"]] }
    ]
  },
  {
    id: "2.5-2", title: "El péndulo simple", subs: ["2.5a"], kw: "péndulo|simple|matemático|longitud|gravedad|T = 2π√(L/g)|ángulo pequeño|energía|Luna|Huygens|reloj", nq: 5,
    cards: [
      { h: "El péndulo simple", img: "img/m2/pendulo.jpg", cap: "Péndulo simple: velocidad máxima abajo (A), parado en los extremos (B, C)",
        list: ["Es una masa pequeña colgada de un hilo que **no se estira** y casi no pesa.",
               "Es un **MAS** solo con **ángulos pequeños** (en realidad va por un arco).",
               "Periodo: **T = 2π · √(L / g)**.",
               "El periodo **no depende de la masa ni de la amplitud**: solo del **largo** del hilo y de la **gravedad**.",
               "Energía: en los extremos solo hay **energía potencial**; abajo del todo la **velocidad es máxima** y la Ep mínima. La energía mecánica no cambia.",
               "Si el hilo es **el triple** de largo, el periodo se multiplica por √3: de 12 s pasa a unos **20,8 s**."],
        ej: "Un péndulo de **1 m** (g = 9,8) tiene T ≈ **2 s**. Para **duplicar** el periodo hay que **cuadruplicar** la longitud. En la Luna (g/6) la frecuencia se divide por √6 ≈ 2,45.",
        key: "Péndulo: **T = 2π·√(L/g)**. **No depende de la masa** ni de la amplitud." },
      { h: "Consecuencias prácticas",
        list: ["Si se baja la masa por la barra de un reloj de péndulo (es como alargarlo), el periodo **sube** y el reloj **atrasa**.",
               "En lo alto de una montaña la gravedad es algo menor: el periodo **sube** y el reloj **atrasa**."],
        key: "Péndulo **más largo** o **menos gravedad** → periodo **mayor** → el reloj **atrasa**." },
      { t: "mc", q: "¿De qué depende el periodo de un péndulo simple?", o: ["De su longitud y de la gravedad","De su masa y de su amplitud","Solo de su masa"], a: 0, e: "T = 2π·√(L/g): no depende de la masa ni de la amplitud (para ángulos pequeños).", hint: "Mira la fórmula del péndulo." },
      { t: "tf", s: "Si se cuadruplica la longitud de un péndulo, su periodo se duplica.", v: true, e: "T ∝ √L: √4 = 2.", hint: "La longitud va dentro de una raíz." }
    ],
    ex: [
      { t: "fill", s: "El periodo del péndulo simple es T = 2π·√(L / ___).", o: ["g","m","k"], a: 0, hint: "La aceleración de la gravedad." }
    ]
  },
  {
    id: "2.5-3", title: "Ondas, interferencias y resonancia", subs: ["2.5a"], kw: "onda|movimiento ondulatorio|energía|sin transporte de materia|mecánica|transversal|longitudinal|longitud de onda|λ|velocidad de propagación|v = λ·f|interferencia|constructiva|destructiva|batido|pulsación|estacionaria|nodo|armónico|fundamental|Fourier|frecuencia natural|resonancia|Tacoma|diapasón|columpio", nq: 8,
    cards: [
      { h: "¿Qué es una onda?", img: "img/m2/transversal-longitudinal.jpg", cap: "Onda transversal (a) y longitudinal (b)",
        list: ["Una **onda** lleva **energía y cantidad de movimiento** de un sitio a otro **sin llevar materia**: en un estanque, el agua sube y baja pero no viaja con la onda.",
               "**Onda mecánica**: necesita un **medio** material (una cuerda tensa).",
               "**Transversal**: lo que vibra va **perpendicular** a hacia donde avanza la onda (cuerda).",
               "**Longitudinal**: lo que vibra va **en la misma dirección** que avanza (el **sonido**)."],
        key: "Una onda lleva **energía**, **no materia**. **Transversal**: vibra ⊥ al avance. **Longitudinal**: en la misma dirección." },
      { h: "Características de una onda", img: "img/m2/onda.jpg", cap: "Longitud de onda y amplitud",
        list: ["**Amplitud (A)**: lo máximo que se separan las partículas (m).",
               "**Longitud de onda (λ)**: la distancia más corta entre dos puntos que están **haciendo lo mismo** (m).",
               "**Periodo (T)**: lo que tarda la onda en avanzar una λ. **Frecuencia (f)**: ondas que pasan por un punto cada segundo (Hz).",
               "**Velocidad**: **v = λ / T = λ · f**."],
        ej: "Una onda de **2 m** de longitud y **170 Hz** viaja a v = 2·170 = **340 m/s**.",
        key: "**v = λ · f**." },
      { h: "Interferencias", img: "img/m2/interferencia.jpg", cap: "Interferencia constructiva: las amplitudes se suman",
        list: ["Si varias ondas coinciden, el desplazamiento total es la **suma** de los desplazamientos (superposición).",
               "**Constructiva**: ondas **en fase** (acompasadas) → la amplitud es la **suma**.",
               "**Destructiva**: desfase de **π (180°)** → la amplitud es la **resta**; si son iguales, **se anulan**.",
               "**Batidos o pulsaciones**: dos ondas de frecuencias **distintas pero parecidas**: la amplitud total sube y baja una y otra vez."],
        key: "**En fase** → se suman (constructiva). **Desfase de 180°** → se restan (destructiva)." },
      { h: "Ondas estacionarias y armónicos", img: "img/m2/armonicos.jpg", cap: "Onda estacionaria: fundamental y armónicos",
        list: ["Dos ondas **iguales** que van en **sentidos contrarios** (al rebotar en los extremos de una cuerda, un tubo de órgano o un láser) forman una **onda estacionaria**: **no avanza** y tiene puntos que no se mueven, los **nodos**.",
               "Según cuántos nodos tenga se habla de **frecuencia fundamental** o de sus **armónicos**.",
               "**Fourier**: cualquier señal complicada es una suma de senos y cosenos (armónicos). Mirar los armónicos de una vibración puede descubrir **fallos en una máquina**."],
        key: "Onda **estacionaria**: no avanza y tiene **nodos**, puntos que no se mueven." },
      { h: "Frecuencia natural y resonancia", img: "img/m2/tacoma.jpg", cap: "Puente de Tacoma: destruido por resonancia",
        list: ["**Frecuencia natural**: la frecuencia a la que vibra un cuerpo solo, si lo dejas. Depende de su **elasticidad y su forma**.",
               "**Resonancia**: si se le empuja justo a su frecuencia natural, la amplitud (o el volumen) **crece muchísimo**.",
               "Ejemplos: empujar un **columpio** a su ritmo; soldados marcando el paso que pueden tirar un puente (**Tacoma**); un **diapasón** que hace sonar a otro **del mismo tono** a distancia."],
        key: "**Resonancia**: empujar a la **frecuencia natural** hace crecer muchísimo la amplitud." },
      { t: "mc", q: "¿Qué transporta una onda?", o: ["Energía y cantidad de movimiento, sin transporte neto de materia","Materia desde la fuente hasta el receptor","Solo materia, sin energía"], a: 0, e: "Las partículas del medio oscilan en su sitio; lo que viaja es la **energía**.", hint: "El agua del estanque no cruza con la onda." },
      { t: "tf", s: "En una interferencia destructiva entre dos ondas de igual amplitud desfasadas 180°, las ondas se anulan.", v: true, e: "Desfase de π con amplitudes iguales → amplitud resultante **cero**.", hint: "Un valle encima de una cresta." }
    ],
    ex: [
      { t: "fill", s: "En una onda longitudinal, las partículas oscilan ___ a la dirección de propagación.", o: ["paralelas","perpendiculares","oblicuas"], a: 0, hint: "Como el sonido." },
      { t: "match", pairs: [["Transversal","Oscilación perpendicular"],["Longitudinal","Oscilación paralela"],["Constructiva","Ondas en fase"],["Resonancia","Excitación a la frecuencia natural"]] }
    ]
  },
  {
    id: "2.5-4", title: "El sonido y su velocidad", subs: ["2.5b"], kw: "sonido|onda sonora|longitudinal|compresiones|medio material|20 Hz|20 000 Hz|infrasonido|ultrasonido|amplitud de presión|velocidad del sonido|sólidos|líquidos|gases|aire|331|344|agua|acero|módulo de Young|temperatura|eco|17 m|reverberación|refracción", nq: 7,
    cards: [
      { h: "¿Qué es el sonido?", img: "img/m2/onda-sonora.jpg", cap: "Onda sonora: compresiones y rarefacciones del aire",
        list: ["El **sonido** es la vibración de un cuerpo que viaja por un **medio material elástico** (la **onda sonora**). **En el vacío no hay sonido**.",
               "Es el ejemplo más importante de **onda longitudinal**: el medio se **aprieta y se estira** una y otra vez, es decir, cambia su **presión** de forma periódica.",
               "Se puede ver como onda de **desplazamiento** (amplitud de desplazamiento) o de **presión** (amplitud de presión).",
               "El oído humano oye de **20 Hz a 20 000 Hz**. Por debajo: **infrasonidos** (terremotos). Por encima: **ultrasonidos** (un cristal de **cuarzo** que vibra con un campo eléctrico)."],
        key: "El sonido es una onda **longitudinal** y necesita un medio: **en el vacío no hay sonido**." },
      { h: "Velocidad del sonido",
        b: ["Su velocidad no depende de quién lo emite, sino del **medio**. Va **más rápido en sólidos**, luego en líquidos y más despacio en gases. En los gases va más rápido cuanto **más calor**: v = √(γ·R·T/M).",
            "En los gases va más despacio que en los líquidos, aunque pesen menos, porque se **comprimen mucho más** (su módulo de compresibilidad, γ·P, es mucho menor)."],
        tabla: {"cols":["Medio","Velocidad (m/s)"],"rows":[["Aire a 0 °C","331,6"],["Aire a 20 °C","**344**"],["Hidrógeno a 0 °C","1280"],["Agua a 20 °C","1484"],["Cobre","3580"],["Acero","**5050**"],["Vidrio","5200"]]},
        key: "El sonido va **más rápido en sólidos**, luego en líquidos y más despacio en **gases**; en gases, más rápido **con más calor**." },
      { h: "Eco, reverberación y refracción", img: "img/m2/eco.jpg", cap: "Eco: el obstáculo debe estar a 17 m o más",
        list: ["**Eco**: el sonido rebotado llega **0,1 s o más** tarde y se oye como un sonido **aparte**.",
               "Para que haya eco, el obstáculo tiene que estar a **17 m** o más: en 0,1 s el sonido recorre 34 m, de ida y vuelta.",
               "**Reverberación**: si el obstáculo está a menos de 17 m, el rebote **se monta** sobre el sonido y parece que dura más (una habitación vacía).",
               "**Refracción** del sonido: cuando el medio cambia o se pasa a otro medio."],
        key: "**Eco**: el obstáculo a **17 m o más** (0,1 s). Más cerca: **reverberación**." },
      { t: "mc", q: "¿En qué medio se propaga más rápido el sonido?", o: ["En los sólidos","En los gases","En el vacío"], a: 0, e: "Sólidos > líquidos > gases. En el vacío **no** se propaga.", hint: "Pon la oreja en una vía de tren." },
      { t: "tf", s: "Los ultrasonidos tienen frecuencias inferiores a 20 Hz.", v: false, e: "Esos son los **infrasonidos**. Los ultrasonidos superan los **20 000 Hz**.", hint: "Ultra = por encima." }
    ],
    ex: [
      { t: "fill", s: "Para que haya eco, el obstáculo debe estar como mínimo a ___ m.", o: ["17","34","340"], a: 0, hint: "La mitad de 34 m." },
      { t: "match", pairs: [["Infrasonido","< 20 Hz"],["Audible","20 – 20 000 Hz"],["Ultrasonido","> 20 000 Hz"],["Aire a 20 °C","344 m/s"]] }
    ]
  },
  {
    id: "2.5-5", title: "Intensidad, tono, timbre y Doppler", subs: ["2.5b"], kw: "intensidad|volumen|W/m²|decibelio|dB|umbral de audición|10⁻¹²|dolor|120|140|6 dB|distancia|inversa del cuadrado|sonoridad|tono|altura|grave|agudo|frecuencia|timbre|calidad|armónicos|fundamental|Doppler|ambulancia|radar|ecocardiograma", nq: 8,
    cards: [
      { h: "Intensidad", img: "img/m2/inversa-cuadrado.jpg", cap: "Ley de la inversa del cuadrado: a doble distancia, un cuarto de intensidad",
        list: ["La **intensidad** es lo que llamamos **volumen**: lo que diferencia un sonido fuerte de uno débil. Depende de la **amplitud**.",
               "**I = P / A**: energía por segundo y por metro cuadrado (**W/m²**).",
               "En una onda esférica, la intensidad baja con el **cuadrado de la distancia**: **6 dB menos cada vez que se dobla la distancia**.",
               "**Umbral de audición**: **10⁻¹² W/m²** (0 dB). Desde **1 W/m²** duele.",
               "**Decibelios**: **β = 10·log(I / I₀)**. **0 dB** = lo mínimo que se oye; **< 10 dB** casi no se oye; **> 100 dB** molesta; **120 dB** umbral de dolor; **140 dB** dolor agudo.",
               "Depende de la **superficie** que vibra (un diapasón suena más sobre una caja), de la **distancia** y del **medio** (la lana o el fieltro lo apagan)."],
        ej: "Un sonido de **10⁻⁶ W/m²**: β = 10·log(10⁶) = **60 dB**.",
        key: "Intensidad = **volumen**; depende de la **amplitud**. Al doblar la distancia, **6 dB menos**." },
      { h: "Tono y timbre", img: "img/m2/timbre.jpg", cap: "Armónicos de un diapasón, un clarinete y un oboe: distinto timbre",
        list: ["**Tono o altura**: lo que diferencia los **graves** (frecuencia baja) de los **agudos** (frecuencia alta). Depende de la **frecuencia**.",
               "**Timbre o calidad**: lo que diferencia dos sonidos del **mismo tono e intensidad** que vienen de fuentes distintas (un oboe y un clarinete). Depende de sus **armónicos**.",
               "El tono más bajo de un sonido complejo es la **frecuencia fundamental**; los demás son **armónicos**.",
               "**Sonoridad**: lo fuerte que nos *parece* un sonido."],
        key: "**Tono** → frecuencia. **Timbre** → armónicos. **Intensidad** → amplitud." },
      { h: "Efecto Doppler", img: "img/m2/doppler.jpg", cap: "Efecto Doppler: más agudo delante de la ambulancia, más grave detrás",
        list: ["Es el cambio **aparente** de frecuencia y de longitud de onda cuando emisor y receptor **se mueven uno respecto al otro** (Christian **Doppler**, 1842). Vale para el sonido y para la luz.",
               "Si se **acercan**: la longitud de onda parece **más corta** y la frecuencia **más alta** → suena **más agudo**.",
               "Si se **alejan**: frecuencia **más baja** → suena **más grave**.",
               "Ej.: una **ambulancia** a 100 km/h (≈8 % de la velocidad del sonido) suena alrededor de un **8 % más aguda** al acercarse.",
               "Con el observador quieto: si la fuente **se aleja**, **f' = vs / (vs + ve) · f**; si **se acerca**, **f' = vs / (vs − ve) · f**.",
               "Usos: **radares** de tráfico, sonar, astrofísica (expansión del universo), satélites y medicina (**ecocardiogramas**, monitores fetales).",
               "Si el emisor va **justo a la velocidad del sonido**, las ondas **van con él**: no hay ondas por delante y no se le oye hasta que está encima."],
        key: "Doppler: si se **acercan**, suena **más agudo**; si se **alejan**, **más grave**." },
      { t: "mc", q: "¿De qué depende el tono de un sonido?", o: ["De su frecuencia","De su amplitud","De su contenido de armónicos"], a: 0, e: "**Tono** = frecuencia (grave/agudo). La amplitud da la **intensidad** y los armónicos el **timbre**.", hint: "Grave o agudo." },
      { t: "tf", s: "Cuando una ambulancia se aleja, su sirena se oye más grave.", v: true, e: "Al alejarse, la longitud de onda aparente **aumenta** y la frecuencia **baja**.", hint: "Efecto Doppler." }
    ],
    ex: [
      { t: "fill", s: "El umbral de audición corresponde a ___ dB.", o: ["0","10","120"], a: 0, hint: "Es la referencia de la escala." },
      { t: "match", pairs: [["Intensidad","Amplitud (fuerte/débil)"],["Tono","Frecuencia (grave/agudo)"],["Timbre","Armónicos"],["Doppler","Movimiento relativo"]] }
    ]
  }
];
