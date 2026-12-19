// Lecciones 2.1 La materia. Fuente: M02 B1 EFAV Ed05 cap. 1, presentación "M02.01 La materia" y "2.1 preguntas repaso".
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["2.1"] = [
  {
    id: "2.1-1", title: "¿Qué es la materia? El átomo", subs: ["2.1"], kw: "materia|átomo|núcleo|protón|neutrón|electrón|carga|masa|uma|fuerza fuerte|tamaño|vacío|Dalton|Leucipo|Avogadro|Hooke|Boyle", nq: 5,
    cards: [
      { h: "La materia y el átomo",
        b: ["**Materia** es todo lo que **ocupa sitio (volumen) y tiene masa**.",
            "La idea de **átomo** (en griego, \"lo que ya no se puede cortar\") viene de **Leucipo** (≈450 a. C.). **Boyle** la usó para explicar la elasticidad del aire, y **Hooke** (1665) explicó los cristales como bolitas diminutas apiladas.",
            "**John Dalton** (principios del s. XIX) calculó cuánto pesa un átomo comparado con otro (**masas relativas**). Puso el hidrógeno = 1; hoy la referencia es el **carbono-12 = 12 u** exactas (y el hidrógeno sale 1,007 825 u)."],
        key: "**Materia** = todo lo que **ocupa sitio y tiene masa**." },
      { h: "Cómo es un átomo por dentro", img: "img/m2/atomo.jpg", cap: "Átomo: protones y neutrones en el núcleo y electrones alrededor",
        list: ["En el centro está el **núcleo**, con **protones** (carga **+**) y **neutrones** (sin carga).",
               "Alrededor van los **electrones** (carga **−**), sujetos por la fuerza **electromagnética**. Hoy no se habla de órbitas fijas sino de **nubes electrónicas**: zonas donde es probable encontrarlos.",
               "El núcleo mide solo **una diezmilésima** del átomo: el átomo está **casi vacío**. Para imaginarlo: si el átomo fuera un estadio, el núcleo sería un guisante en el centro del campo.",
               "Los protones (todos +) no se separan gracias a la **fuerza nuclear fuerte**, que solo actúa a distancias del tamaño del núcleo."],
        key: "Núcleo con **protones (+)** y **neutrones (sin carga)**; alrededor, **electrones (−)** en nubes electrónicas." },
      { h: "Masa y carga de las partículas",
        tabla: {"cols":["Partícula","Masa (uma)","Carga"],"rows":[["Electrón","0,00055","−1"],["Protón","1,00728","+1"],["Neutrón","1,00867","0"]]},
        b: ["1 uma = **1,67·10⁻²⁷ kg**. El protón y el neutrón pesan casi lo mismo; el electrón es unas **1800 veces más ligero**, así que su masa se desprecia."],
        key: "**Protón y neutrón** ≈ **1 uma** cada uno; el **electrón** casi no pesa." },
      { h: "Tamaño de los átomos",
        list: ["Hacia **1880** se midió extendiendo una gota de **aceite** sobre agua: la película acaba siendo de **una sola molécula de espesor**.",
               "Todos los átomos miden más o menos lo mismo: los pesados tienen más electrones, pero también más protones que los atraen con más fuerza. El **plutonio** pesa **más de 200 veces** lo que el hidrógeno, pero solo es unas **3 veces más ancho**.",
               "Un átomo típico mide unos **0,32 nm** (0,000 000 32 mm). El más pequeño, el de **hidrógeno**, **0,24 nm**.",
               "Un pelo humano mide de grueso unos **medio millón de átomos**."],
        key: "Todos los átomos miden **más o menos lo mismo**, aunque pesen muy distinto." },
      { t: "mc", q: "¿Qué partículas forman el núcleo del átomo?", o: ["Protones y neutrones","Protones y electrones","Neutrones y electrones"], a: 0, e: "El núcleo tiene **protones (+)** y **neutrones (sin carga)**. Los electrones están alrededor.", hint: "Los electrones están **fuera**, en la nube." },
      { t: "tf", s: "El átomo está prácticamente vacío.", v: true, e: "El núcleo ocupa solo una diezmilésima del diámetro del átomo; el resto es la nube de electrones.", hint: "Piensa en el guisante dentro del estadio." }
    ],
    ex: [
      { t: "fill", s: "Los protones del núcleo se mantienen unidos gracias a la fuerza nuclear ___.", o: ["fuerte","débil","gravitatoria"], a: 0, hint: "Es una de las cuatro fundamentales y solo se aprecia a distancias del tamaño del núcleo." },
      { t: "match", pairs: [["Protón","Carga +1, ≈1 uma"],["Neutrón","Sin carga, ≈1 uma"],["Electrón","Carga −1, masa despreciable"],["Núcleo","1/10 000 del diámetro"]] }
    ]
  },
  {
    id: "2.1-2", title: "Número atómico, isótopos e iones", subs: ["2.1"], kw: "número atómico|Z|número másico|masa atómica|isótopo|ion|catión|anión|fisión|tritio|neutro", nq: 5,
    cards: [
      { h: "Z y número másico",
        list: ["**Número atómico (Z)** = nº de **protones**. En un átomo **neutro** es también el nº de **electrones**.",
               "**Número másico** = **protones + neutrones** (el electrón casi no pesa). También se define la **masa atómica M = Z + N**.",
               "Para que el núcleo sea **estable**, tiene que haber **más o menos los mismos** protones que neutrones.",
               "Ejemplo: **helio**: Z = 2, N = 2 → masa atómica **4**."],
        key: "**Z** = nº de **protones**. **Número másico** = protones + neutrones." },
      { h: "Isótopos", img: "img/m2/isotopos.jpg", cap: "Isótopos del hidrógeno (protio, deuterio, tritio) y del carbono",
        list: ["Son átomos del **mismo elemento** (mismo Z) pero con **distinto número de neutrones**.",
               "Se escriben **elemento-número másico**: **hidrógeno-3 o tritio**, **carbono-12**, **uranio-238**.",
               "Si no tiene los neutrones adecuados, el núcleo es inestable. En la **fisión**, átomos muy pesados se **rompen** en otros más pequeños y sueltan **energía y neutrones**."],
        key: "Isótopos: **mismo Z**, distinto **número de neutrones**." },
      { h: "Iones",
        list: ["Un ion es un átomo con **distinto nº de protones que de electrones**: su carga **ya no es neutra**.",
               "**Catión**: le **faltan** electrones → carga **positiva**.",
               "**Anión**: tiene electrones **de más** → carga **negativa**."],
        key: "Truco: **ca+ión** (catión = positivo); **anión** = negativo." },
      { t: "mc", q: "Un átomo de carbono-14 y uno de carbono-12 se diferencian en:", o: ["El número de neutrones","El número de protones","El número de electrones en estado neutro"], a: 0, e: "Son **isótopos**: mismo elemento (mismo Z = mismos protones) y distinto nº de **neutrones**.", hint: "Si cambiaran los protones, ya sería otro elemento." },
      { t: "tf", s: "Un catión es un ion con carga negativa.", v: false, e: "El catión ha **perdido** electrones: carga **positiva**. El de carga negativa es el anión.", hint: "Ca**+**ión." }
    ],
    ex: [
      { t: "fill", s: "El número de protones de un átomo se llama número ___.", o: ["atómico","másico","de Avogadro"], a: 0, hint: "Se representa con la letra Z." },
      { t: "match", pairs: [["Z","Nº de protones"],["Nº másico","Protones + neutrones"],["Isótopo","Distinto nº de neutrones"],["Anión","Ion negativo"]] }
    ]
  },
  {
    id: "2.1-3", title: "Electrones, valencia y tabla periódica", subs: ["2.1"], kw: "nivel|orbital|subnivel|spin|2n²|configuración|valencia|tabla periódica|grupo|periodo|fila|columna|gases nobles|92 elementos|electronegatividad", nq: 6,
    cards: [
      { h: "Niveles, orbitales y spin",
        list: ["Los electrones se colocan en **niveles** (K, L, M, N, O, P, Q: los \"pisos\") y, dentro de cada uno, en **orbitales** s, p, d, f (la \"forma\" de colocarse en cada piso).",
               "Cada electrón tiene un **spin** (sentido de giro) + o −: en cada orbital caben **dos** electrones, uno de cada spin.",
               "Máximo por nivel: **2n²** (n = número del nivel contando desde el núcleo). Nivel 1: 2, nivel 2: 8, nivel 3: 18, nivel 4: 32.",
               "Máximo por subnivel: **s = 2, p = 6, d = 10, f = 14**."],
        key: "Máximo de electrones por nivel: **2n²** (2, 8, 18, 32). En cada orbital, **dos**, de spin contrario." },
      { h: "Configuración electrónica",
        b: ["Los orbitales se van llenando en un **orden fijo** (diagrama de llenado). Ejemplo con **19 electrones**: **1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹**.",
            "Un átomo es más **estable** cuanto más lleno tiene su último orbital."],
        key: "**Valencia** = nº de electrones del **último nivel**. En el ejemplo de 19 electrones, la valencia es **1** (4s¹)." },
      { h: "La valencia manda",
        list: ["**Valencia 8** (último nivel lleno): **no reacciona** químicamente y **conduce mal** la electricidad (los gases nobles).",
               "**Valencia baja (1 o 2)**: **reacciona** con facilidad y **conduce bien** la electricidad (los metales).",
               "Por eso la valencia decide gran parte del comportamiento **químico y eléctrico** de un elemento."],
        key: "Valencia **8**: no reacciona y **conduce mal**. Valencia **1 o 2**: reacciona y **conduce bien** (metales)." },
      { h: "La tabla periódica", img: "img/m2/tabla-periodica.jpg", cap: "Tabla periódica: filas = periodos, columnas = grupos",
        list: ["En la naturaleza hay **92 elementos**. Un **elemento** es una sustancia hecha de **átomos iguales** (mismo nº de protones).",
               "En la tabla se ordenan por **número atómico**.",
               "**Filas = periodos**: en cada fila se añade un **nivel** de electrones. El periodo coincide con el último nivel (el **hierro**, con 4 niveles, está en el **4.º periodo**).",
               "**Columnas = grupos** (18, del 1 al 18): misma **valencia** → propiedades químicas **parecidas**.",
               "En una fila, **metales a la izquierda** y **no metales a la derecha**."],
        key: "Tabla ordenada por **número atómico**. **Filas = periodos** (un nivel más en cada fila)." },
      { t: "mc", q: "¿Qué tienen en común los elementos de una misma columna de la tabla periódica?", o: ["La misma valencia y propiedades químicas parecidas","El mismo número de niveles de electrones","El mismo número de neutrones"], a: 0, e: "Columna = **grupo**: misma **valencia** → se comportan parecido. El mismo nº de niveles es lo que comparte una **fila**.", hint: "Filas = niveles; columnas = …" },
      { t: "tf", s: "En el nivel n = 3 caben como máximo 18 electrones.", v: true, e: "2n² = 2·3² = **18**.", hint: "Aplica 2n²." }
    ],
    ex: [
      { t: "fill", s: "Las filas de la tabla periódica se llaman ___.", o: ["periodos","grupos","familias"], a: 0, hint: "Las columnas son los grupos." },
      { t: "match", pairs: [["Valencia 8","Inactivo, mal conductor"],["Valencia 1-2","Activo, buen conductor"],["Fila","Mismo nº de niveles"],["Columna","Misma valencia"]] }
    ]
  },
  {
    id: "2.1-4", title: "Moléculas, mol y enlaces", subs: ["2.1"], kw: "molécula|compuesto|mezcla|homogénea|heterogénea|mol|Avogadro|22,4|kilomol|enlace|metálico|covalente|iónico|Van der Waals|reacción|Lavoisier|polarizada|simples", nq: 7,
    cards: [
      { h: "Molécula, compuesto y mezcla",
        list: ["**Molécula**: grupo ordenado de átomos unidos. Es el **trozo más pequeño** de una sustancia que **sigue teniendo todas sus propiedades**. Ej.: H₂O (2 H + 1 O).",
               "**Sustancias simples (elementos)**: no se pueden separar en otras más sencillas; pueden ir en forma de molécula (H₂).",
               "**Compuestos**: moléculas de **dos o más elementos**; se escriben con fórmulas.",
               "**Mezclas homogéneas**: a simple vista no se distinguen sus partes (**agua de mar**, disoluciones). **Heterogéneas**: sí se distinguen (**granito, arena**)."],
        key: "Molécula: el trozo **más pequeño** que conserva **todas las propiedades** de la sustancia." },
      { h: "Avogadro y el mol", img: "img/m2/avogadro.jpg", cap: "Volúmenes iguales de gases contienen el mismo número de moléculas",
        list: ["**Avogadro (1811)**: los gases pueden ir en forma de moléculas, y **volúmenes iguales** de gases (a la misma T y P) tienen el **mismo nº de moléculas**.",
               "**Mol**: la cantidad de sustancia que pesa en **gramos** lo mismo que su masa atómica o molecular: **12 g de ¹²C, 32 g de O₂ (2·16), 44 g de CO₂ (12 + 2·16), 18 g de H₂O (2·1 + 16), 235 g de ²³⁵U**.",
               "Un mol de cualquier cosa tiene **6,022·10²³** partículas (**número de Avogadro**).",
               "En **condiciones normales** (0 °C y 1 atm), un mol de cualquier gas ocupa **22,4 litros**; un **kilomol**, **22,4 m³**."],
        key: "Un **mol** pesa en gramos lo mismo que su masa atómica o molecular (18 g de H₂O)." },
      { h: "Los enlaces químicos", img: "img/m2/enlace-metalico.jpg", cap: "Enlace metálico: iones positivos en un mar de electrones",
        b: ["Los átomos reaccionan moviendo sus **electrones de valencia** para quedar con menos energía, es decir, más tranquilos.",
            "Un átomo está en **equilibrio** si cumple dos cosas:",
            "1) **Equilibrio de carga**: la carga de los electrones = la carga del núcleo (es neutro).",
            "2) **Equilibrio de capa completa**: la capa de fuera tiene el **máximo** de electrones.",
            "Solo los **gases nobles** cumplen las dos: por eso casi no reaccionan."],
        tabla: {"cols":["Enlace","Cómo es","Resultado"],"rows":[["Metálico","Átomos de valencia baja ceden electrones: **mar de electrones**","**Conductores** y **maleables**"],["Covalente","Los átomos **comparten** electrones; enlaces con dirección fija, **muy fuertes**","**Poco dúctiles**, mal conductores"],["Iónico","Un átomo **cede** electrones a otro: **catión + anión** que se atraen","Ej.: **Na + Cl** (sal)"],["Van der Waals","Atracción o repulsión electrostática entre moléculas **deformadas (polarizadas)**, por su distinta **electronegatividad**","**Muy débil**; más fuerte cuanto **mayor la masa molecular**"]]},
        key: "Los átomos reaccionan para quedar con **menos energía**: con la **capa de fuera completa**." },
      { h: "Reacciones químicas",
        list: ["En una reacción, las sustancias **cambian su composición** y forman otras nuevas, con propiedades distintas: se rompen y se crean enlaces y se **suelta o absorbe energía**.",
               "Ejemplo: **2 H₂ + O₂ = 2 H₂O** (2 moles de H₂ + 1 mol de O₂ = 2 moles de agua).",
               "**Ley de Lavoisier**: en las reacciones químicas **la masa no cambia** (salvo en procesos **nucleares**).",
               "**Oxidarse** = **ceder** electrones (ej.: la vitamina C). **Reducirse** = **captar** electrones (ej.: el yodo, que pierde su color).",
               "El agua es una molécula **polarizada**: el oxígeno se queda más tiempo con los electrones."],
        key: "En una reacción **cambia la composición**, pero la **masa total no cambia** (Lavoisier)." },
      { t: "mc", q: "¿Cuántos gramos son un mol de CO₂ (C = 12, O = 16)?", o: ["44 g","28 g","22,4 g"], a: 0, e: "12 + 2·16 = **44 g**. 22,4 son los **litros** que ocupa un mol de gas en condiciones normales.", hint: "Suma las masas atómicas: un C y dos O." },
      { t: "tf", s: "La ley de Lavoisier se cumple también en las reacciones nucleares.", v: false, e: "La masa se conserva en las reacciones **químicas**, **no** en los procesos nucleares.", hint: "Fíjate en la excepción que da el manual." }
    ],
    ex: [
      { t: "fill", s: "El granito es una mezcla ___.", o: ["heterogénea","homogénea","simple"], a: 0, hint: "Se distinguen sus granos a simple vista." },
      { t: "match", pairs: [["Metálico","Mar de electrones"],["Covalente","Comparten electrones"],["Iónico","Uno cede, otro acepta"],["Van der Waals","Moléculas polarizadas, muy débil"]] }
    ]
  },
  {
    id: "2.1-5", title: "Estados de la materia", subs: ["2.1"], kw: "estado|sólido|líquido|gas|plasma|cristalino|amorfo|cuasi|compuesto|incompresible|tensión superficial|viscosidad|densidad|molécula de aire|atmósfera|fluorescente", nq: 6,
    cards: [
      { h: "Los cuatro estados", img: "img/m2/estados-materia.jpg", cap: "Gas, líquido y sólido: cada vez más ordenados y unidos",
        tabla: {"cols":["Estado","Fuerzas","Forma y volumen"],"rows":[["Sólido","Muy intensas; los átomos solo **vibran** en su sitio","Forma y volumen **propios**; **incompresible**"],["Líquido","Más débiles; puede **fluir** y se **difunde**","Toma la **forma** del recipiente; volumen **constante**; **prácticamente incompresible**"],["Gas","Muy débiles; se **dispersa** y se difunde **rápido**","Toma **forma y volumen** del recipiente; **compresible**"],["Plasma","Gas **ionizado**: átomos, iones y electrones","Ej.: **tubos fluorescentes, fuego, vientos solares**"]]},
        key: "**Sólido**: forma y volumen propios. **Líquido**: volumen constante. **Gas**: toma forma y volumen del recipiente." },
      { h: "Tipos de sólidos",
        list: ["**Cristalinos**: átomos en una **red ordenada en 3D que se repite** (metales, sales, minerales). Funden **de golpe**, a una temperatura fija. Los objetos metálicos son **policristalinos** (muchos cristales).",
               "**Amorfos**: sin orden (caucho, alquitrán, resinas, plásticos, **vidrio**). Funden **poco a poco**, en un margen de temperaturas.",
               "**Cuasi cristalinos** (descubiertos en **1983**): ordenados, pero **sin repetirse**.",
               "**Compuestos**: materiales distintos unidos (**madera, hormigón, fibra de vidrio**, hueso).",
               "Ejemplos de la presentación: **diamante** = cristalino, **grafito** = amorfo, **fibra de vidrio** = compuesto (el diamante y el grafito son los dos **carbono**)."],
        key: "**Cristalinos**: funden **de golpe**. **Amorfos** (vidrio, plásticos): funden **poco a poco**." },
      { h: "Líquidos",
        list: ["El líquido es un estado **de paso** entre el gas y el sólido. Se forma sobre todo con moléculas muy **polarizadas** (agua) o grandes (petróleo).",
               "**Tensión superficial**: las moléculas de la superficie solo son atraídas **hacia dentro**, así que el líquido intenta tener la **menor superficie** posible.",
               "**Viscosidad**: el **rozamiento interno** de un fluido, lo que le cuesta fluir. Moléculas pequeñas (agua) → poca; grandes (asfalto) → mucha. La estudió primero Newton (≈1687)."],
        key: "**Tensión superficial**: el líquido busca la **menor superficie**. **Viscosidad**: su **rozamiento interno**." },
      { h: "Gases y densidad",
        list: ["**Van Helmont** (≈1620) inventó la palabra **gas** a partir de \"caos\".",
               "Una molécula de aire va a unos **450 m/s** (≈1600 km/h) y choca unas **6·10⁹ veces por segundo**. Entre una y otra hay, de media, unas **10 veces** su tamaño (≈3 nm).",
               "La atmósfera, en su parte más densa, tiene solo **1/800** de la densidad del agua. El **99,999 %** del aire está por debajo de **90 km**.",
               "Aire seco: **78 % nitrógeno, 21 % oxígeno**, 0,9 % argón.",
               "Al fundirse, casi todos los sólidos se vuelven **un poco menos densos**; al pasar de líquido a gas la densidad **baja muchísimo**.",
               "Cambiar de forma o de volumen **no cambia la cantidad de materia**: en 1 kg de gas hay tanta materia como en 1 kg de sólido.",
               "**Densidad = masa / volumen** (kg/m³). Un kilo de hierro y uno de paja **pesan lo mismo**; la paja ocupa mucho más volumen (menos densidad)."],
        key: "Una molécula de aire va a **≈450 m/s**, y entre una y otra hay **unas 10 veces su tamaño**." },
      { t: "mc", q: "¿Qué estados de la materia se consideran prácticamente incompresibles?", o: ["Sólido y líquido","Líquido y gas","Solo el gas"], a: 0, e: "Sólidos y líquidos casi no cambian de volumen con la presión. El **gas** es **compresible**.", hint: "¿Cuál cambia de volumen según la presión?" },
      { t: "tf", s: "El vidrio es un sólido amorfo y funde de forma gradual.", v: true, e: "Sus átomos no tienen orden repetitivo: funde en un **margen** de temperaturas, no de golpe.", hint: "Los cristalinos funden de golpe." }
    ],
    ex: [
      { t: "fill", s: "Un gas con átomos ionizados (átomos, iones y electrones) se llama ___.", o: ["plasma","vapor","aerosol"], a: 0, hint: "Es el estado de los tubos fluorescentes." },
      { t: "match", pairs: [["Cristalino","Red ordenada que se repite"],["Amorfo","Sin orden; funde gradual"],["Cuasi cristalino","Ordenado sin periodicidad"],["Compuesto","Madera, fibra de vidrio"]] }
    ]
  },
  {
    id: "2.1-6", title: "Transiciones entre estados", subs: ["2.1"], kw: "transición|fusión|solidificación|vaporización|evaporación|ebullición|condensación|sublimación|calor|presión|curva de calentamiento|cambio de estado", nq: 5,
    cards: [
      { h: "¿Qué provoca un cambio de estado?",
        b: ["El estado cambia por el **calor** (o por un **cambio de presión**). Con más calor, las moléculas **vibran** más; si esa energía basta para **romper los enlaces**, cambia el estado.",
            "Recién fundido, en el líquido aún quedan **grupitos** de moléculas unidas: hay orden, pero **solo a trozos y cambiando**. En el **punto de ebullición** se rompen esos enlaces y las moléculas escapan como gas."],
        key: "El estado cambia con el **calor** (o la **presión**): si la energía rompe los enlaces, cambia el estado." },
      { h: "Nombres de los cambios", img: "img/m2/cambios-estado.jpg", cap: "Cambios de estado y si la materia absorbe o cede energía",
        tabla: {"cols":["Paso","Nombre"],"rows":[["Sólido → líquido","**Fusión**"],["Líquido → sólido","**Solidificación**"],["Líquido → gas","**Vaporización**"],["Gas → líquido","**Condensación**"],["Sólido → gas","**Sublimación** (ej.: yodo)"]]},
        key: "**Sublimación**: de **sólido a gas** sin pasar por líquido (yodo)." },
      { h: "Evaporación y ebullición",
        list: ["Las dos son **vaporización** (de líquido a vapor).",
               "**Evaporación**: pasa a **cualquier temperatura** (dentro de un margen), es **lenta**, solo en la **superficie** y **sin burbujas**.",
               "**Ebullición**: pasa a una **temperatura fija** (propia de cada sustancia y presión), con **agitación y burbujas**.",
               "Las **curvas de calentamiento** muestran estos cambios (se ven a fondo en termodinámica)."],
        key: "**Evaporación**: lenta, en la superficie, sin burbujas. **Ebullición**: a temperatura fija, con burbujas." },
      { t: "mc", q: "¿Cómo se llama el paso directo de sólido a gas?", o: ["Sublimación","Vaporización","Fusión"], a: 0, e: "Sólido → gas sin pasar por líquido = **sublimación** (como el yodo).", hint: "El ejemplo de la presentación es el yodo." },
      { t: "tf", s: "La evaporación se produce con formación de burbujas en todo el líquido.", v: false, e: "Eso es la **ebullición**. La evaporación es lenta, en la superficie y sin burbujas.", hint: "Piensa en un charco secándose al sol." }
    ],
    ex: [
      { t: "fill", s: "El paso de líquido a gas a una temperatura determinada, con burbujas, se llama ___.", o: ["ebullición","evaporación","sublimación"], a: 0, hint: "Es lo que pasa en una olla al fuego." },
      { t: "match", pairs: [["Fusión","Sólido → líquido"],["Condensación","Gas → líquido"],["Sublimación","Sólido → gas"],["Evaporación","Lenta, en superficie"]] }
    ]
  }
];
