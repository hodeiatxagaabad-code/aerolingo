// Lecciones 2.3 Termodinámica. Fuente: M02 B1 EFAV Ed05 cap. 3, presentación "M02.03 Termodinámica" y "Ejercicios 2.3 Termodinámica".
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["2.3"] = [
  {
    id: "2.3-1", title: "Calor, temperatura y energía interna", subs: ["2.3a"], kw: "termodinámica|calor|temperatura|energía interna|equilibrio térmico|principio cero|Gravesande|dilatación|propiedad termométrica|energía media|tránsito", nq: 5,
    cards: [
      { h: "Tres conceptos que no hay que confundir",
        list: ["**Termodinámica**: estudia la **temperatura, el calor y cómo se pasa la energía** (del griego *termo*, calor, y *dynamis*, fuerza).",
               "**Calor (Q)**: energía **que viaja** de un sistema a otro porque están a **distinta temperatura**. Por eso **no** se dice \"el calor de un cuerpo\".",
               "**Energía interna (U)**: la **suma** de las energías de **todas** las partículas del cuerpo. En un gas ideal solo depende de la **temperatura** y de cuántas partículas hay, no del volumen.",
               "**Temperatura (T)**: mide la **energía cinética media** de las moléculas (lo rápido que se mueven de media)."],
        key: "**Calor** = energía que **pasa** de un cuerpo a otro por diferencia de temperatura. Un cuerpo **no «tiene» calor**." },
      { h: "Equilibrio térmico y principio cero", img: "img/m2/flujo-calor.jpg", cap: "El calor pasa del cuerpo caliente (A) al frío (B)",
        list: ["Si juntas dos cuerpos, el **más caliente le pasa energía** (calor) al más frío hasta que los dos tienen **la misma temperatura**: es el **equilibrio térmico**.",
               "**Principio cero**: si dos cuerpos están en equilibrio térmico con un tercero, también lo están **entre sí**. En eso se basan los termómetros.",
               "La mano **no sirve** para medir temperatura: solo nota diferencias."],
        key: "**Principio cero**: si A y B están en equilibrio con C, lo están entre sí. En eso se basan los **termómetros**." },
      { h: "La dilatación: la primera propiedad térmica", img: "img/m2/gravesande.jpg", cap: "Anillo de Gravesande: la esfera caliente ya no pasa",
        list: ["Casi todo **se hace más grande al calentarse** y se encoge al enfriarse.",
               "**Anillo de Gravesande**: una bola de metal pasa justa por un anillo del mismo metal; si se calienta solo la bola, **ya no pasa**.",
               "Una **propiedad termométrica** es cualquiera que cambie con la temperatura (la dilatación del mercurio, la resistencia eléctrica de un cable)."],
        key: "Casi todo **se dilata al calentarse** y **se encoge al enfriarse**." },
      { t: "mc", q: "¿Qué es el calor según la termodinámica?", o: ["Energía en tránsito entre cuerpos a distinta temperatura","La energía total de las partículas de un cuerpo","La energía cinética media de las moléculas"], a: 0, e: "**Calor** = energía que **pasa** de un cuerpo a otro. La suma total es la energía interna y la media es la temperatura.", hint: "Solo existe mientras pasa de un cuerpo a otro." },
      { t: "tf", s: "Si A está en equilibrio térmico con C y B también lo está con C, entonces A y B están en equilibrio térmico entre sí.", v: true, e: "Es el **principio cero** de la termodinámica.", hint: "Por eso funciona un termómetro." }
    ],
    ex: [
      { t: "fill", s: "La suma de las energías de todas las partículas de un cuerpo es su energía ___.", o: ["interna","térmica media","potencial"], a: 0, hint: "Se representa con la letra U." },
      { t: "match", pairs: [["Calor (Q)","Energía en tránsito"],["Energía interna (U)","Suma de energías"],["Temperatura (T)","Energía media"],["Principio cero","Equilibrio térmico transitivo"]] }
    ]
  },
  {
    id: "2.3-2", title: "Escalas de temperatura", subs: ["2.3a"], kw: "escala|Celsius|centígrada|Fahrenheit|Kelvin|cero absoluto|273,15|32|212|180|1,8|punto triple|termómetro|mercurio", nq: 6,
    cards: [
      { h: "Celsius, Fahrenheit y Kelvin", img: "img/m2/escalas-temperatura.jpg", cap: "Escalas Celsius, Fahrenheit, Kelvin y Rankine",
        tabla: {"cols":["Escala","Hielo funde","Agua hierve","Detalle"],"rows":[["**Celsius** (Anders Celsius, 1742)","0 °C","100 °C","100 divisiones: por eso \"centígrada\""],["**Fahrenheit** (Gabriel Fahrenheit)","**32 °F**","**212 °F**","**180** divisiones. 0 °F = mezcla de agua, sal marina y hielo; 96 °F = cuerpo humano"],["**Kelvin** (Lord Kelvin)","273,15 K","373,15 K","Escala **absoluta**: no usa la palabra \"grado\""]]},
        list: ["**°F = 1,8 · °C + 32**.",
               "**K = °C + 273,15**. Un grado Celsius y un kelvin miden **el mismo salto**.",
               "Celsius y Fahrenheit son escalas **relativas**: su cero no es \"sin movimiento de moléculas\"."],
        ej: "10 °C = 1,8·10 + 32 = **50 °F** = 283,15 K. Subir de 1 °C a 23 °C son 22 C° = **39,6 F°** (solo se multiplica por 1,8; el 32 no se suma en un intervalo).",
        key: "**°F = 1,8·°C + 32** y **K = °C + 273,15**. Un grado Celsius y un kelvin miden **el mismo salto**." },
      { h: "Cero absoluto y punto triple", img: "img/m2/diagrama-fases.jpg", cap: "Diagrama de fases del agua con el punto triple",
        list: ["**Cero absoluto = 0 K = −273,15 °C**: la temperatura **más baja posible**; según la mecánica clásica, las partículas **dejarían de moverse**. Nunca se ha conseguido.",
               "Los 0 °C y 100 °C del agua son a **1 atmósfera**: cambian con la presión (diagrama de fases).",
               "**Punto triple**: la única presión y temperatura a la que conviven **sólido, líquido y gas**. En el agua: **273,16 K = 0,01 °C**."],
        key: "**Cero absoluto**: 0 K = −273,15 °C, la temperatura más baja posible. **Nunca se ha conseguido**." },
      { h: "El termómetro de mercurio",
        b: ["El mercurio se dilata más que el vidrio, así que sube por el tubo al calentarse.",
            "Se marca el **0** en agua con hielo y el **100** en agua hirviendo (a 1 atm), y se divide en 100 partes."],
        key: "El mercurio se dilata **más que el vidrio**: sube por el tubo. **0** en hielo y **100** en agua hirviendo (1 atm)." },
      { t: "mc", q: "¿A cuántos grados Fahrenheit equivalen 100 °C?", o: ["212 °F","180 °F","373 °F"], a: 0, e: "1,8·100 + 32 = **212 °F**: el punto de ebullición del agua.", hint: "°F = 1,8·°C + 32." },
      { t: "tf", s: "Un aumento de 10 °C es también un aumento de 10 K.", v: true, e: "Grado Celsius y kelvin tienen el **mismo tamaño**: solo cambia el cero.", hint: "La escala Kelvin solo desplaza el cero." }
    ],
    ex: [
      { t: "fill", s: "El cero absoluto equivale a ___ °C.", o: ["−273,15","−459,67","0"], a: 0, hint: "0 K." },
      { t: "match", pairs: [["0 °C","32 °F"],["100 °C","212 °F"],["0 K","−273,15 °C"],["Punto triple del agua","0,01 °C"]] }
    ]
  },
  {
    id: "2.3-3", title: "Calor específico y unidades de calor", subs: ["2.3a"], kw: "capacidad calorífica|calor específico|Q = m·c·ΔT|caloría|kilocaloría|julio|4,18|BTU|252|agua|grados de libertad|monoatómico", nq: 5,
    cards: [
      { h: "Capacidad calorífica y calor específico",
        list: ["**Capacidad calorífica (C)**: el calor que necesita un sistema para subir **un grado**.",
               "**Calor específico (c)**: lo mismo, pero **por cada kg** (c = C/m).",
               "**Q = m · c · ΔT**.",
               "Agua: **c = 4,18 kJ/kg·K = 1 cal/g·C° = 1 kcal/kg·C°**. Aluminio 0,89 y cobre 0,39 kJ/kg·K.",
               "Los gases **poliatómicos** (de varios átomos) necesitan más energía que los monoatómicos para subir un grado: tienen **más formas de guardar energía** (más grados de libertad; el monoatómico tiene 3)."],
        ej: "Calentar **2 kg de agua 10 C°**: Q = 2·4,18·10 = **83,6 kJ**.",
        key: "**Q = m · c · ΔT**. El agua: **c = 4,18 kJ/kg·K** (1 cal/g·C°)." },
      { h: "Unidades de calor",
        list: ["**Caloría (cal)**: el calor para subir **1 g de agua 1 °C**. **Kilocaloría**: 1 kg de agua 1 °C (es la \"caloría\" de los alimentos).",
               "**1 cal = 4,18 J** (el julio es la unidad del SI).",
               "**BTU**: el calor para subir **1 libra de agua 1 °F**. **1 BTU = 252 cal = 1,05 kJ**.",
               "Ojo: **1 C°** es un **salto** de un grado; **1 °C** es una temperatura."],
        key: "**1 cal = 4,18 J**. **1 BTU** = 252 cal. **C°** es un salto de un grado; **°C**, una temperatura." },
      { t: "mc", q: "¿Qué es el calor específico?", o: ["La capacidad calorífica por unidad de masa","El calor total que contiene un cuerpo","El calor necesario para fundir un kilo de sustancia"], a: 0, e: "c = C/m: calor para subir 1 grado una unidad de masa. Fundir es el calor latente.", hint: "\"Específico\" = por unidad de masa." },
      { t: "tf", s: "Una BTU equivale aproximadamente a 1,05 kJ.", v: true, e: "1 BTU = 252 cal = **1,05 kJ**.", hint: "Algo más de un kilojulio." }
    ],
    ex: [
      { t: "fill", s: "1 caloría equivale a ___ julios.", o: ["4,18","252","1,05"], a: 0, hint: "El mismo número que el calor específico del agua en kJ/kg·K." }
    ]
  },
  {
    id: "2.3-4", title: "Transmisión del calor", subs: ["2.3a"], kw: "conducción|convección|radiación|conductividad|Fourier|natural|forzada|advección|Newton|coeficiente convectivo|Stefan-Boltzmann|cuerpo negro|emisividad|absorbancia|vacío|tubo de calor", nq: 7,
    cards: [
      { h: "Conducción", img: "img/m2/conduccion.jpg", cap: "Conducción del calor a través de una barra",
        list: ["**Conducción**: el calor pasa **de molécula a molécula por contacto**, **sin que el material se mueva** (átomos que vibran contra sus vecinos o electrones que pasan de un átomo a otro).",
               "Pasa sobre todo en **sólidos**. Los **metales** son los que mejor conducen (por sus **electrones libres**). Los fluidos conducen mal. **En el vacío no hay conducción**.",
               "**Ley de Fourier**: Q/t = k·A·ΔT / Δx. La **conductividad térmica k** es una propiedad del material.",
               "k (W/m·K): aire quieto **0,026**, fibra de vidrio 0,043, agua 0,613, vidrio 1,4, hierro 80, aluminio 237, **cobre 401**, **diamante 2300**."],
        ej: "Pared de ladrillo de **5 × 6 m**, **30 cm**, k = 0,69, con 20 °C dentro y 5 °C fuera: Q/t = 0,69·30·15/0,3 = **1035 W**.",
        key: "Conducción: **por contacto**, sin que el material se mueva. Los **metales** conducen mejor; en el **vacío** no hay." },
      { h: "Convección", img: "img/m2/conveccion.jpg", cap: "Convección forzada y natural",
        list: ["**Convección**: conducción **más** calor que viaja con un **fluido que se mueve**. Solo pasa en **fluidos**, nunca en sólidos.",
               "**Natural**: el fluido caliente pesa menos (**menos denso**) y **sube**; el frío baja a ocupar su sitio. La mueve la **flotabilidad**.",
               "**Forzada**: bombas o **ventiladores** mueven el fluido (también se llama advección de calor).",
               "**Ley de enfriamiento de Newton**: Q/t = h·A·(Ts − Tf). El **coeficiente convectivo h no es una propiedad del material**: depende de la forma, el fluido, la velocidad…",
               "Valores típicos de h (W/m²·K): convección **libre** de gases **2-25** y de líquidos **50-1000**; **forzada** de gases **25-250** y de líquidos **50-20 000**; ebullición y condensación **2500-100 000**."],
        key: "Convección: el calor viaja con un **fluido que se mueve**. Solo en **fluidos**, nunca en sólidos." },
      { h: "Radiación", img: "img/m2/cuerpo-negro.jpg", cap: "Cuerpo negro: absorbe toda la radiación que entra",
        list: ["**Radiación**: el calor viaja **a distancia**, **incluso en el vacío**, a la velocidad de la luz (**300 000 km/s**). Es de la misma naturaleza que la luz.",
               "Funciona aunque entre los dos cuerpos haya algo **más frío**.",
               "Todo cuerpo por encima del **cero absoluto** emite radiación térmica.",
               "**Stefan-Boltzmann**: Q/t = ε·σ·A·T⁴ (σ = 5,67·10⁻⁸). El **cuerpo negro** (ε = 1) emite y absorbe **de forma perfecta**.",
               "**Emisividad ε** (0–1): plata pulida **0,02**, oro y cobre pulidos 0,03, lámina de aluminio 0,07, madera 0,82-0,92, asfalto 0,85-0,93, ladrillo rojo 0,93-0,96, piel humana **0,95**. **Absorbancia α** (0–1): qué parte de la radiación absorbe.",
               "Si absorbe más de lo que emite, **gana** energía; si emite más, la **pierde**."],
        key: "Radiación: a distancia, **también en el vacío**, a la velocidad de la luz." },
      { t: "mc", q: "¿Qué forma de transmisión del calor puede producirse en el vacío?", o: ["La radiación","La conducción","La convección"], a: 0, e: "Solo la **radiación** no necesita materia: así nos llega el calor del Sol.", hint: "¿Cómo llega el calor del Sol?" },
      { t: "tf", s: "La convección puede producirse dentro de un sólido.", v: false, e: "Necesita un **fluido en movimiento**; en los sólidos las partículas no se desplazan.", hint: "Convección = fluido que se mueve." }
    ],
    ex: [
      { t: "fill", s: "La convección provocada por un ventilador se llama convección ___.", o: ["forzada","natural","radiante"], a: 0, hint: "La natural la mueve la flotabilidad." },
      { t: "match", pairs: [["Conducción","Contacto, sin mover el material"],["Convección","Fluido en movimiento"],["Radiación","Incluso en el vacío"],["Cuerpo negro","Emisor perfecto, ε = 1"]] }
    ]
  },
  {
    id: "2.3-5", title: "Dilatación térmica", subs: ["2.3a"], kw: "dilatación|lineal|α|volumétrica|β = 3α|superficial|isótropo|coeficiente|Invar|bimetálico|termostato", nq: 5,
    cards: [
      { h: "Dilatación lineal",
        list: ["La barra crece más cuanto **más larga es** y cuanto **más se calienta**: **ΔL = α · L₀ · ΔT**.",
               "**α**: coeficiente de dilatación lineal, en **(grados)⁻¹**. Casi no cambia con la temperatura.",
               "Un sólido **isótropo** (igual en todas direcciones) se dilata lo mismo en todas direcciones."],
        ej: "Cable de **aluminio de 30 m** (α = 24·10⁻⁶ /°C) calentado de 20 a 60 °C: ΔL = 24·10⁻⁶·30·40 ≈ **2,9 cm**.",
        key: "**ΔL = α · L₀ · ΔT**: crece más cuanto **más larga** es y cuanto **más se calienta**." },
      { h: "Dilatación de volumen",
        list: ["**De volumen**: ΔV = β · V₀ · ΔT, con **β = 3α** en sólidos isótropos. **De superficie**: con 2α.",
               "Órdenes de magnitud: **sólidos 10⁻⁶**, **líquidos 10⁻⁵**, **gases 10⁻³**: los gases se dilatan muchísimo más.",
               "El **Invar** (64 % Fe, 36 % Ni) casi **no se dilata** (α ≈ 0–2·10⁻⁶).",
               "Unos pocos materiales tienen coeficiente **negativo** (encogen al calentarse)."],
        key: "De volumen: **β = 3α**. Los **gases** se dilatan muchísimo más que líquidos y sólidos." },
      { t: "mc", q: "En un sólido isótropo, ¿qué relación hay entre el coeficiente volumétrico β y el lineal α?", o: ["β = 3α","β = α","β = 2α"], a: 0, e: "Se dilata en las **tres** dimensiones: β = 3α (2α es la superficial).", hint: "Un volumen tiene tres dimensiones." },
      { t: "tf", s: "Los gases tienen coeficientes de dilatación mucho mayores que los sólidos.", v: true, e: "Gases ≈ 10⁻³; sólidos ≈ 10⁻⁶.", hint: "Compara los órdenes de magnitud." }
    ],
    ex: [
      { t: "fill", s: "La dilatación lineal es ΔL = α · L₀ · ___.", o: ["ΔT","T","L"], a: 0, hint: "Aumento de temperatura." }
    ]
  },
  {
    id: "2.3-6", title: "Primera, segunda y tercera ley", subs: ["2.3b"], kw: "primera ley|ΔU = Q − W|conservación|signo|segunda ley|Clausius|Kelvin-Planck|irreversible|máquina térmica|refrigerador|tercera ley|Nernst|entropía|S = k·ln|desorden|probable", nq: 7,
    cards: [
      { h: "El calor es una forma de energía",
        list: ["Con rozamientos y choques se pierde energía mecánica, pero aparece **calor** (una cerilla, una herramienta que se calienta, una bala que se funde al chocar).",
               "También salen otras formas de energía: **eléctrica** (efecto **Joule** en los cables; pilas termoeléctricas), **química** (combustión, pilas, explosiones) y **radiante** (incandescencia, luminiscencia, fotoelectricidad)."],
        key: "Cuando se pierde energía mecánica por rozamiento, **aparece calor**: el calor es **una forma de energía**." },
      { h: "Primera ley", img: "img/m2/primera-ley.jpg", cap: "Primera ley: ΔU = Q − W",
        list: ["**ΔU = Q − W**: lo que cambia la energía interna es el calor que entra menos el trabajo que hace el sistema. Es la **conservación de la energía** en termodinámica.",
               "Signos: **Q positivo** si el calor **entra**; **W positivo** si el trabajo lo **hace el sistema**.",
               "Q y W dependen del camino, pero **Q − W solo depende de cómo empieza y cómo acaba**: U es una **función de estado**.",
               "La primera ley **no dice** si un proceso puede pasar de verdad: eso lo dice la segunda."],
        key: "**Primera ley: ΔU = Q − W**. Es la **conservación de la energía**." },
      { h: "Segunda ley",
        list: ["**Clausius**: no se puede pasar calor de un cuerpo **frío a uno caliente** de forma continua sin nada más (hace falta **trabajo**: por eso el frigorífico gasta energía).",
               "**Kelvin-Planck**: es imposible convertir **todo** el calor de una sola fuente en trabajo: siempre hay que soltar algo de calor a un foco más frío.",
               "Los dos enunciados dicen **lo mismo**.",
               "Muchos procesos son **irreversibles**: el calor va solo del caliente al frío, nunca al revés. Un proceso irreversible no puede **deshacerse solo** sin cambiar algo en otra parte."],
        key: "**Segunda ley**: el calor no pasa solo **de frío a caliente**, y **no todo el calor** se puede convertir en trabajo." },
      { h: "Entropía y tercera ley",
        list: ["**Entropía (S)**: tiene que ver con **de cuántas formas** se pueden colocar las partículas: **S = k · ln Ω**. Dice **hacia dónde** van los procesos.",
               "Un sistema en equilibrio está en su **máxima entropía** (la situación **más probable**).",
               "En procesos irreversibles, como la **expansión libre** de un gas o el paso de calor del caliente al frío, la entropía **sube**.",
               "**Tercera ley** (Planck, 1912, a partir de **Nernst**): la entropía de un **cristal perfecto** es **cero en el cero absoluto**."],
        key: "**Entropía**: dice hacia dónde van los procesos. En equilibrio, es **máxima**." },
      { t: "mc", q: "Un gas recibe 500 J de calor y hace 200 J de trabajo. ¿Cuánto cambia su energía interna?", o: ["Aumenta 300 J","Aumenta 700 J","Disminuye 300 J"], a: 0, e: "ΔU = Q − W = 500 − 200 = **+300 J**.", hint: "Primera ley: ΔU = Q − W." },
      { t: "tf", s: "La segunda ley permite construir una máquina que convierta en trabajo todo el calor de una sola fuente.", v: false, e: "Kelvin-Planck lo prohíbe: siempre hay que ceder calor a un foco frío.", hint: "Si fuera posible, se movería un barco enfriando el mar." }
    ],
    ex: [
      { t: "fill", s: "La primera ley de la termodinámica es ΔU = Q − ___.", o: ["W","S","T"], a: 0, hint: "El trabajo hecho por el sistema." },
      { t: "match", pairs: [["1ª ley","Conservación de la energía"],["2ª ley","Dirección de los procesos"],["3ª ley","S = 0 en el cero absoluto"],["Entropía","S = k·ln Ω"]] }
    ]
  },
  {
    id: "2.3-7", title: "Gases ideales y sus leyes", subs: ["2.3b"], kw: "gas ideal|pV = nRT|R|8,314|Boltzmann|teoría cinética|Boyle|Mariotte|Gay-Lussac|Charles|isotérmico|isóbaro|isócoro|adiabático|presión|volumen|temperatura absoluta|trabajo|P·ΔV", nq: 8,
    cards: [
      { h: "El gas ideal",
        list: ["En un **gas ideal**, las partículas se mueven al azar y chocan **elásticamente** (sin perder energía) entre sí y con las paredes. Los choques con las paredes son la **presión**.",
               "Ecuación de estado: **p·V = n·R·T**, con **R = 8,314 J/mol·K** (constante universal de los gases). También PV/T = constante.",
               "La **temperatura** de un gas ideal mide la **energía cinética media** con la que se desplazan sus moléculas.",
               "Ningún gas es ideal, pero los reales se le parecen mucho cuando están **poco densos**."],
        key: "Gas ideal: **p·V = n·R·T**, con R = **8,314 J/mol·K**." },
      { h: "Hipótesis de la teoría cinética",
        list: ["El gas está hecho de **moléculas** iguales, **muchísimas**, que se mueven **al azar** siguiendo las leyes de **Newton**.",
               "Las moléculas ocupan **casi nada** comparado con el volumen del gas.",
               "No hay fuerzas entre moléculas **salvo cuando chocan**; los choques son **elásticos** y duran casi nada."],
        key: "Moléculas que **casi no ocupan sitio**, sin fuerzas entre ellas salvo al **chocar**, con choques **elásticos**." },
      { h: "Tipos de proceso",
        tabla: {"cols":["Proceso","Qué se mantiene"],"rows":[["**Isotérmico**","Temperatura constante (proceso **lento**)"],["**Isóbaro**","Presión constante"],["**Isócoro**","Volumen constante"],["**Adiabático**","**Sin intercambio de calor** (aislado o muy **rápido**)"]]},
        key: "**Isotérmico**: T constante. **Isóbaro**: P. **Isócoro**: V. **Adiabático**: **sin intercambio de calor**." },
      { h: "Las tres leyes de los gases",
        tabla: {"cols":["Ley","Condición","Fórmula"],"rows":[["**Boyle-Mariotte**","T constante","**P₁·V₁ = P₂·V₂** (P y V inversamente proporcionales)"],["**Gay-Lussac** (2ª en el manual)","P constante","**V₁/T₁ = V₂/T₂** (V crece 1/273 por grado)"],["**Charles** (3ª en el manual)","V constante","**P₁/T₁ = P₂/T₂**"]]},
        b: ["Las temperaturas, siempre en **kelvin**."],
        ej: "1 L de gas a presión constante de 18 °C (291 K) a 58 °C (331 K): V = 1·331/291 ≈ **1,14 L**. Un gas a 4 atm de 20 °C a 140 °C a volumen constante: P = 4·413/293 ≈ **5,6 atm**.",
        key: "**Boyle**: T cte → P·V. **Gay-Lussac**: P cte → V/T. **Charles**: V cte → P/T. Temperaturas **en kelvin**." },
      { h: "Trabajo de un gas",
        b: ["Si el gas empuja un pistón, hace trabajo: **W = P · ΔV** (a presión constante).",
            "En un proceso isotérmico la curva P-V es una **hipérbola** (P·V no cambia)."],
        key: "A presión constante, el trabajo del gas es **W = P · ΔV**." },
      { t: "mc", q: "Según la ley de Boyle-Mariotte, si a temperatura constante se duplica la presión de un gas, su volumen:", o: ["Se reduce a la mitad","Se duplica","No cambia"], a: 0, e: "P·V = constante: el doble de presión → la **mitad** de volumen.", hint: "Inversamente proporcionales." },
      { t: "tf", s: "En las leyes de los gases la temperatura debe expresarse en grados Celsius.", v: false, e: "Siempre en **kelvin** (temperatura absoluta).", hint: "A 0 °C las fórmulas darían división por cero." }
    ],
    ex: [
      { t: "fill", s: "Un proceso sin intercambio de calor con el exterior se llama ___.", o: ["adiabático","isotérmico","isócoro"], a: 0, hint: "Como dentro de un termo." },
      { t: "match", pairs: [["Isotérmico","T constante"],["Isóbaro","P constante"],["Isócoro","V constante"],["Adiabático","Q = 0"]] }
    ]
  },
  {
    id: "2.3-8", title: "Ciclos y motores térmicos", subs: ["2.3c"], kw: "combustión externa|interna|alternativo|rotativo|Carnot|rendimiento|1 − T2/T1|PMS|PMI|cilindrada|carrera|relación de compresión|Otto|cuatro tiempos|dos tiempos|Diesel|autoignición|turbo|intercooler|Brayton|turborreactor|estatorreactor|turbohélice|Rankine|vapor|refrigerador", nq: 8,
    cards: [
      { h: "Tipos de motores térmicos",
        list: ["**Combustión externa**: el calor pasa a un **fluido intermedio** (máquinas y turbinas de **vapor**). Pueden quemar combustibles baratos como el carbón.",
               "**Combustión interna**: se quema **dentro** del motor (motores alternativos, turbinas de gas de ciclo abierto). Son ligeros, pero con combustibles caros.",
               "Pueden ser **alternativos** (un pistón que sube y baja) o **rotativos** (que giran)."],
        key: "**Combustión externa**: calor a un fluido intermedio (vapor). **Interna**: se quema dentro del motor." },
      { h: "Ciclo de Carnot",
        list: ["Tiene dos **isotermas** (temperatura fija) y dos **adiabáticas** (sin intercambio de calor), todas reversibles.",
               "Rendimiento: **η = 1 − T₂/T₁** (temperaturas en **kelvin**).",
               "Es el **mayor rendimiento posible** de una máquina térmica entre dos focos."],
        ej: "Entre **600 K** y **300 K**: η = 1 − 300/600 = **50 %**.",
        key: "Carnot: **dos isotermas y dos adiabáticas**. **η = 1 − T₂/T₁** (en kelvin), el **máximo posible**." },
      { h: "El motor de pistón",
        list: ["Partes: bloque, cilindro, **pistón** (con 2 o 3 **segmentos**: aros que **cierran herméticamente** entre pistón y cilindro), **bulón**, **biela**, **cigüeñal**, culata, válvulas y **árbol de levas** (lo mueve el cigüeñal).",
               "**PMS / PMI**: el punto más alto / más bajo del pistón. **Carrera**: la distancia entre los dos.",
               "**Cilindrada**: el volumen que barre el pistón (× nº de cilindros). **Relación de compresión**: volumen en el PMI / volumen en el PMS."],
        key: "**PMS / PMI**: punto más alto / más bajo del pistón. **Carrera**: la distancia entre los dos." },
      { h: "Otto (gasolina) y Diesel", img: "img/m2/cuatro-tiempos.jpg", cap: "Los cuatro tiempos: admisión, compresión, expansión y escape",
        list: ["**4 tiempos**: **admisión, compresión, expansión (el único que da trabajo) y escape**. Cada tiempo es **media vuelta** de cigüeñal.",
               "**Otto**: compresión adiabática, calor a **volumen constante**, expansión adiabática y enfriamiento a volumen constante. Se enciende con **chispa** (bujía). Rinde de verdad un **25-30 %**. Se usa en **avionetas** (motores de hélice de aviones pequeños).",
               "**2 tiempos**: casi el **doble de potencia** por vuelta, pero **rinde menos** (se escapa mezcla sin quemar). Motos, cortacésped, aeromodelismo.",
               "**Diesel**: solo entra **aire**; el **gasóleo** se inyecta y **se enciende solo** por la compresión. Calor a **presión constante**. En la práctica rinde **más** que el Otto: el Diesel 2T de barco llega al **46 %**.",
               "**Turbocompresor**: una turbina que mueven los **gases de escape** y que mueve a su vez un compresor de admisión. El **intercooler** enfría el aire para que entre más denso."],
        key: "4 tiempos: admisión, compresión, **expansión (el único que da trabajo)** y escape. **Otto**: chispa (bujía)." },
      { h: "Turbinas de gas y de vapor", img: "img/m2/rankine.jpg", cap: "Ciclo de vapor: bomba, caldera, turbina y condensador",
        list: ["**Ciclo Brayton**: compresor → cámara de combustión → turbina → escape. En el compresor, el **difusor** convierte velocidad en presión; en la turbina, el **distribuidor** convierte presión en velocidad. Solo parte del aire (**corriente primaria**) se quema; el resto enfría los gases.",
               "**Turborreactor**: la turbina solo mueve el compresor; el empuje lo da la **tobera**. **Estatorreactor**: para vuelo **supersónico**, sin compresor que gire. **Turbohélice**: la turbina saca toda la energía posible para mover una **hélice**.",
               "**Ciclo Rankine** (vapor): bomba → caldera → turbina → condensador. Es de combustión externa."],
        key: "**Brayton**: compresor → cámara de combustión → turbina → escape." },
      { h: "Refrigeradores", img: "img/m2/frigorifico.jpg", cap: "Frigorífico: evaporador dentro, condensador fuera, compresor y válvula",
        list: ["Llevan calor de lo **frío a lo caliente** gastando **trabajo** (el compresor).",
               "Ciclo: **compresor** (sube P y T) → **condensador** (suelta calor fuera y se vuelve líquido) → **válvula de expansión** (baja P y T) → **evaporador** (coge calor de dentro y se evapora).",
               "En la **válvula de expansión** el líquido **pierde presión** y su temperatura baja **por debajo de la del ambiente**."],
        key: "El frigorífico lleva calor **de lo frío a lo caliente gastando trabajo** (el compresor)." },
      { t: "mc", q: "¿Cuál es el rendimiento máximo de una máquina térmica que trabaja entre 800 K y 400 K?", o: ["50 %","100 %","200 %"], a: 0, e: "Carnot: η = 1 − 400/800 = **50 %**.", hint: "η = 1 − T₂/T₁." },
      { t: "tf", s: "En un motor de cuatro tiempos el único tiempo que produce trabajo es la expansión.", v: true, e: "Admisión, compresión y escape consumen; la **expansión** es la carrera útil.", hint: "Es cuando salta la chispa." }
    ],
    ex: [
      { t: "fill", s: "El motor Diesel enciende el combustible por ___.", o: ["compresión","chispa","llama piloto"], a: 0, hint: "No lleva bujía." },
      { t: "match", pairs: [["Otto","Encendido por chispa"],["Diesel","Autoinflamación"],["Brayton","Turbina de gas"],["Rankine","Turbina de vapor"]] }
    ]
  },
  {
    id: "2.3-9", title: "Calor latente y cambios de estado", subs: ["2.3c"], kw: "calor latente|Q = m·L|fusión|vaporización|334|2260|cambio de fase|temperatura constante|curva de calentamiento|hielo", nq: 5,
    cards: [
      { h: "El calor latente",
        list: ["Mientras una sustancia **cambia de estado**, coge o suelta calor **sin cambiar de temperatura**.",
               "**Q = m · L** (L = calor latente, J/kg).",
               "Agua: **fusión 334·10³ J/kg** a 0 °C; **vaporización 2260·10³ J/kg** a 100 °C. Evaporar cuesta mucho más que fundir.",
               "Otros: el **aluminio** funde a 658,7 °C, el **hierro** a 1530 °C, el **cobre** a 1083 °C y el **mercurio** a −38,9 °C."],
        key: "Al cambiar de estado coge o suelta calor **sin cambiar de temperatura**: **Q = m · L**." },
      { h: "Ejercicio resuelto: 1 g de hielo a −20 °C hasta vapor", img: "img/m2/curva-calentamiento.jpg", cap: "Curva de calentamiento: tramos horizontales en los cambios de estado",
        tabla: {"cols":["Etapa","Cálculo","Calor"],"rows":[["Hielo de −20 a 0 °C","0,001·2090·20","41,8 J"],["Fundir","0,001·334 000","334 J"],["Agua de 0 a 100 °C","0,001·4180·100","418 J"],["Vaporizar","0,001·2260 000","**2260 J**"]]},
        b: ["En total, **3053,8 J**. La **vaporización** es, con mucha diferencia, la etapa que más calor necesita.",
            "En la curva de calentamiento, los cambios de estado son los **tramos horizontales**."],
        key: "La **vaporización** es, con mucha diferencia, la etapa que **más calor** necesita." },
      { t: "mc", q: "¿Qué le ocurre a la temperatura del agua mientras hierve a presión constante?", o: ["Se mantiene constante","Sube de forma continua","Baja ligeramente"], a: 0, e: "Todo el calor se gasta en el **cambio de estado** (calor latente).", hint: "Tramo horizontal de la curva." },
      { t: "tf", s: "Fundir un kilo de hielo requiere más calor que vaporizar un kilo de agua.", v: false, e: "Fundir: 334 kJ; vaporizar: **2260 kJ**, casi siete veces más.", hint: "Compara 334 con 2260." }
    ],
    ex: [
      { t: "fill", s: "El calor latente de vaporización del agua es ___·10³ J/kg.", o: ["2260","334","4180"], a: 0, hint: "El de fusión es 334." }
    ]
  }
];
