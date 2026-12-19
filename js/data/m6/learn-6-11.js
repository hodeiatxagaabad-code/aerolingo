// Lecciones 6.11 Cables eléctricos y conectores. Fuente: M06T EFAV cap. 11 y presentación "M6.11 Cables eléctricos y conectores Ed2026".
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["6.11"] = [
  {
    id: "6.11-1", title: "Conductores, EMI y EWIS", subs: ["6.11"], kw: "conductor|campo magnético|brújula|trenzado|apantall|coaxial|centralizada|distribuida|ICC|EWIS|Swissair|TWA", nq: 4,
    cards: [
      { h: "El cableado del avión",
        b: ["Los cables llevan energía, señales y datos: en un avión grande, **cientos de kilómetros** y decenas de miles de conexiones.",
            "Todo cable con corriente crea un **campo magnético** (puede desviar la **brújula**). La CA y la CC pulsada **radian** como antenas y molestan a la aviónica. Para evitarlo:"],
        list: ["**Par trenzado (twisted)**: los campos de ida y vuelta **se anulan** → menos interferencias.",
               "**Apantallado**: una malla de cobre estañado a **masa** recoge la energía radiada.",
               "**Coaxial**: conductor central + pantalla alrededor, para **antenas** (RF).",
               "**Separar las rutas** por tipos: potencia, señal sensible, RF."],
        key: "Todo cable con corriente crea un **campo magnético**. El **par trenzado** anula los campos de ida y vuelta." },
      { t: "mc", q: "¿Por qué se trenza un par de cables?", o: ["Para que sus campos magnéticos se cancelen","Para aumentar la sección del conductor","Para que resistan más temperatura"], a: 0, hint: "Al trenzarlos, los campos van en sentidos **opuestos**." },
      { h: "Centralizado o distribuido", img: "img/m6/distribucion-electrica.jpg", cap: "Generadores, central eléctrica y paneles en un avión",
        list: ["**Centralizado**: un centro con las barras principales y mazos que recorren todo el avión.",
               "**Descentralizado (distribuido)**: un centro principal **ICC** y centros secundarios cerca de las cargas (hoy con **SSPC**, p. ej. RPDU del B787).",
               "Ventajas del distribuido: instalación **más sencilla**, **menos cable y menos peso**, más **fiable** y mantenimiento más fácil."],
        key: "El cableado **distribuido** gana en **menos cable, menos peso** y más fiabilidad." },
      { h: "EWIS: el cableado es un sistema",
        b: ["Tras los accidentes del **TWA 800** (explosión del depósito central) y del **Swissair 111** (incendio por un **arco** en el cableado), el cableado pasó a tratarse como un **sistema**: el **EWIS** (Electrical Wiring Interconnection System; CS-25 Subpart H, CS 25.1701-1733).",
            "**EWIS** = cualquier cable o dispositivo de cableado (con sus terminales) instalado en el avión: cables, mazos, conectores, terminales, empalmes, masas, abrazaderas, conductos, etiquetas…",
            "**AMC 20-21**: programa de mantenimiento EWIS (**EZAP**). **AMC 20-22**: formación del personal.",
            "Filosofía **'protect and clean as you go'** (protege y limpia mientras trabajas). Lo que estropea el cableado: **roces (chafing)**, calor y humedad, **contaminación** (fluidos, virutas) y reparaciones mal hechas."],
        key: "Desde el **TWA 800** y el **Swissair 111**, el cableado se trata como un **sistema**: el **EWIS**." },
      { t: "tf", s: "El sistema distribuido ahorra cable y peso frente al centralizado.", v: true, hint: "Distribuido = los equipos van **cerca** de lo que alimentan." }
    ],
    ex: [
      { t: "match", pairs: [["Par trenzado","Cancela campos"],["Apantallado","Malla a masa"],["Coaxial","Antenas de RF"],["AMC 20-22","Formación EWIS"]] }
    ]
  },
  {
    id: "6.11-2", title: "Tipos de cable y materiales", subs: ["6.11"], kw: "alma|aislante|cubierta|hilo|multifilar|unipolar|estañado|plateado|niquelado|aluminio|MIL-W|AS22759|600 V|plaga roja", nq: 4,
    cards: [
      { h: "Partes de un conductor", img: "img/m6/partes-conductor.jpg", cap: "Alma conductora, aislante y cubierta",
        b: ["Un conductor tiene **alma** (la parte que conduce: unipolar, bipolar… multipolar) y **revestimientos** (aislante y cubierta).",
            "**Hilo**: un solo filamento, rígido; solo dentro de equipos sin vibración. **Cable (multifilar)**: muchos hilos; **flexible** y aguanta la fatiga: es el **estándar** (AWG 20 = 19 hilos de AWG 32)."],
        list: ["Tipos: monoconductor (el más usado), multiconductor, par/trío trenzado, apantallado y coaxial."],
        key: "**Hilo** (un filamento): solo sin vibración. **Cable multifilar**: flexible, aguanta la fatiga; es **el estándar**." },
      { h: "Conductor y recubrimiento", img: "img/m6/conductor-hilos.jpg", cap: "Conductor macizo frente a conductor de hilos",
        list: ["**Cobre estañado**: uso general (≈150 °C).",
               "**Cobre plateado**: alta temperatura y RF (≈200 °C); con humedad, riesgo de **'plaga roja'**.",
               "**Cobre niquelado**: zonas calientes y motor, aguanta el fuego (≈260 °C).",
               "**Aleación de cobre de alta resistencia**: calibres finos (AWG 24-26).",
               "**Aluminio (MIL-W-7072)**: tramos largos, solo de **AWG 6 o más grueso** (fino se rompe con la vibración). Nunca con terminales de cobre."],
        key: "Cobre **estañado ≈150 °C** · **plateado ≈200 °C** · **niquelado ≈260 °C** (motor)." },
      { t: "mc", q: "¿Por qué no se recomienda cable de aluminio de calibre más fino que AWG 6?", o: ["Se rompe con facilidad por vibración","No admite aislamiento de teflón","Tiene demasiada resistencia térmica"], a: 0, hint: "El aluminio fino es **frágil** con la vibración." },
      { h: "Normas y aislantes", img: "img/m6/aislantes-cable.jpg", cap: "Capas de un cable: conductor, PVC, trenza de vidrio y nylon",
        b: ["Normas antiguas: **MIL-W-5086** y **MIL-W-22759** (cobre estañado o niquelado, aislado con PVC, nylon o teflón, **600 V**). Hoy: **SAE AS22759** y **AS81044**.",
            "Ej.: **M22759/34-20-9** = hoja /34, AWG 20, color 9 (blanco)."],
        list: ["**PTFE (teflón)**: 260 °C e inerte, pero blando (**cold flow**: se deforma con la presión).",
               "**ETFE (Tefzel) / XL-ETFE**: ligero y aguanta el roce (150 °C).",
               "**Poliimida (Kapton)**: fino y aguanta los cortes, pero es sensible al **arc tracking**.",
               "**PTFE/poliimida/PTFE (TKT)**: junta lo mejor de los dos.",
               "**PVC/nylon**: **echan humos tóxicos al arder**: ya no se admiten en cabinas nuevas. Silicona y fibra de vidrio: para el fuego.",
               "Comerciales (manual): **EFGLAS** −75/+220 °C, **PREN** −75/+50, **TERSIL** −75/+150, **UNIFIRE F** hasta 240 (fuego), **FEPSIL** −75/+190, **NYVIN** −75/+65. En el código 'A 1 604', el 1 = ordinario (0 = **blindado**)."],
        key: "Normas actuales: **SAE AS22759 y AS81044**. El **PTFE** aguanta 260 °C, pero es **blando (cold flow)**." },
      { h: "Arc tracking y fuego",
        b: ["**Arc tracking**: un arco eléctrico **quema** el aislante y lo convierte en carbón; el carbón conduce, y el arco **se va extendiendo** a lo largo del cable y a los de al lado (en seco tras un roce, o húmedo con fluidos).",
            "El aislante tiene que **apagarse solo** (autoextinguible, CS 25.869 y 25.1713) y echar pocos humos.",
            "**Regla de oro: el disyuntor protege el cable, no la carga.**"],
        key: "**Arc tracking**: el aislante quemado se vuelve **carbón conductor** y el arco se extiende. El aislante debe ser **autoextinguible**." },
      { t: "tf", s: "El aislamiento de poliimida (Kapton) es especialmente sensible al arc tracking.", v: true, hint: "El arc tracking afecta sobre todo a un aislante **muy delgado** y resistente al corte." }
    ],
    ex: [
      { t: "match", pairs: [["Cobre estañado","Uso general"],["Cobre niquelado","Zonas calientes"],["PTFE","260 °C, cold flow"],["Kapton","Arc tracking"]] },
      { t: "fill", s: "El disyuntor protege el ___, no la carga.", o: ["cable","equipo","generador"], a: 0, hint: "El disyuntor salta antes de que algo se **caliente** de más." }
    ]
  },
  {
    id: "6.11-3", title: "Calibre AWG y selección", subs: ["6.11"], kw: "AWG|calibre|sección|SWG|caída de tensión|corriente|mazo|altitud|carta|disyuntor", nq: 4,
    cards: [
      { h: "La galga AWG", img: "img/m6/galga-awg.jpg", cap: "Galga AWG para medir el calibre del conductor",
        b: ["En aviación se usa la galga **AWG** (American Wire Gauge). **Cuanto mayor es el número, más fino es el cable.**"],
        list: ["Cada **3 números** AWG la sección se **duplica** (o se divide por 2). Cada **6**, se duplica el **diámetro**.",
               "Más gruesos que AWG 0: **1/0, 2/0, 3/0, 4/0** (batería, generador).",
               "Referencias: AWG 22 ≈ 0,33 mm² · 20 ≈ 0,52 · 18 ≈ 0,82 · 16 ≈ 1,31 · 12 ≈ 3,31 · 10 ≈ 5,26 · 4 ≈ 21 · 0 ≈ 53.",
               "La **SWG** (británica) no equivale a la AWG del mismo número: comparar siempre la **sección en mm²**."],
        key: "AWG: **mayor número = cable más fino**. Cada **3 números**, la sección **se duplica**." },
      { t: "mc", q: "¿Qué cable tiene más sección, uno AWG 22 o uno AWG 12?", o: ["El AWG 12","El AWG 22","Tienen la misma sección"], a: 0, hint: "En AWG, número **menor** = más gordo." },
      { h: "Cómo se elige el calibre",
        list: ["**Corriente**: el calor **I²R** no debe pasar de la temperatura del aislante. Es peor en **mazo**, en **altitud** (el aire enfría peor y se admite menos corriente) y con calor ambiente: se usan factores de reducción.",
               "**Caída de tensión** admisible (AC 43.13-1B): **ΔV = I · R = I · ρ · L / S**; como máximo un **3,5 %** de la nominal.",
               "**Resistencia mecánica**: lo normal es como mínimo **AWG 22** en cobre normal.",
               "**Coordinación** con el disyuntor."],
        b: ["Primero se calcula la **sección según la carga**. Las **cartas de selección** dan el calibre mínimo; si cae entre dos, se coge el **más grueso**.",
            "Ejemplo: 28 V, 20 A continuos, 15 m. Con AWG 12 (5,2 Ω/km): ΔV = 1,56 V > 1 V ✗. Con AWG 10 (3,3 Ω/km): 0,99 V ✓. (Con 15 A, el AWG 12 daría unos 1,17 V: tampoco cumple.)"],
        key: "Si el calibre cae entre dos, se coge **el más grueso**. En el ejemplo, **AWG 12 no cumple y AWG 10 sí**." },
      { h: "Instalación",
        list: ["Radio de curvatura de un mazo: **10 veces el diámetro del cable más grueso** o más.",
               "Holgura entre soportes ≈ **½\" (13 mm)** apretando con la mano.",
               "**Abrazaderas acolchadas** y bridas **sin apretar hasta deformar el aislante**; **bucles de goteo** antes de los conectores; **arandelas (grommets)** en los pasamuros.",
               "**Nunca** sujetar cables a tuberías de fluidos inflamables; los cables van **por encima** de las tuberías.",
               "Rutas separadas para sistemas **redundantes** (CS 25.1707)."],
        key: "Radio de curvatura del mazo: **10 veces** el cable más grueso. **Nunca** sujetar cables a tuberías de **fluidos inflamables**." },
      { t: "tf", s: "Si la carta de selección da un punto entre dos calibres, se elige el de menor sección.", v: false, hint: "Ante la duda se va **del lado seguro**." }
    ],
    ex: [
      { t: "match", pairs: [["+3 números AWG","Mitad de sección"],["Radio de curvatura","≥10 diámetros"],["Bucle de goteo","Antes del conector"],["ΔV","I · R"]] },
      { t: "fill", s: "En AWG, cuanto mayor es el número, ___ es la sección.", o: ["menor","mayor","igual"], a: 0, hint: "La escala AWG va **al revés**." }
    ]
  },
  {
    id: "6.11-4", title: "Identificar los cables", subs: ["6.11"], kw: "identifica|marcado|código|MIL-W-5088|IATA|F26D|2P162|FILECA|15 in|38 cm|láser|hot stamp", nq: 4,
    cards: [
      { h: "Marcado",
        list: ["Cada cable se marca para facilitar el mantenimiento: cada **38 cm (15\") como mucho** y a **7,5 cm (3\") o menos** de cada terminación (el manual habla de cada 30-40 cm).",
               "**Directo**: tinta indeleble o **láser UV** (el preferido en aislantes finos). **Indirecto**: manguitos o etiquetas termorretráctiles.",
               "La **estampación en caliente** está limitada o prohibida en aislantes finos y de poliimida.",
               "Normas: **IATA 100**, **MIL-W-5088** (militar). No hay un sistema único: **mirar el manual** del fabricante."],
        key: "Marcar cada **38 cm (15\")** como mucho y a **7,5 cm (3\")** o menos de cada terminación." },
      { h: "Leer un código", img: "img/m6/codigo-cable.jpg", cap: "Cómo se lee el código de cable GE4B-22N",
        b: ["**2P162A4N ALUM** (MIL-W-5088): **2** nº de unidad · **P** categoría (P = CC, X = CA) · **162** nº de cable · **A** tramo · **4** calibre AWG · **N** masa (A, B, C = fases) · **ALUM** aluminio.",
            "**F26D-22N**: **F** instrumentos de vuelo · **26** nº de cable · **D** cuarto tramo desde la fuente · **22** AWG · **N** a masa.",
            "**C-MB144**: **C** comunicaciones interiores · **MB** circuito de motor · **144** nº de circuito."],
        key: "En 2P162A4N: **P** = CC, **4** = calibre AWG, **N** = a masa." },
      { t: "mc", q: "En el código F26D-22N, ¿qué indica la letra N?", o: ["Que el cable va a masa","Que es de níquel","Que es de corriente normal"], a: 0, hint: "N = **neutro / masa**." },
      { h: "Código del fabricante (ej. FILECA)",
        b: ["Se lee: tipo (**1** ordinario / **0** blindado) · referencia · nº de conductores · **color** (A amarillo, B azul, C rojo…) · **calibre AWG**.",
            "Hay cables de **105 °C** (cobre estañado) y de **250 °C** (cobre niquelado)."],
        key: "FILECA: **1 ordinario / 0 blindado**, referencia, conductores, **color** y calibre." },
      { t: "tf", s: "En la codificación MIL-W-5088, la letra X de categoría indica un sistema de corriente alterna.", v: true, hint: "Fíjate en qué sistemas usan la X en la codificación." }
    ],
    ex: [
      { t: "match", pairs: [["P","Corriente continua"],["X","Corriente alterna"],["N","Masa"],["Letra de tramo","Segmento entre conexiones"]] }
    ]
  },
  {
    id: "6.11-5", title: "Alta tensión y pantallas", subs: ["6.11"], kw: "alta tensión|intensidad|pérdidas|categoría|semiconductor|XLPE|pantalla|blindaje|masa|corona|Paschen|encendido|270|400 Hz", nq: 4,
    cards: [
      { h: "¿Por qué alta tensión?",
        b: ["Para la misma potencia (**P = V · I**), con más tensión hace falta **menos intensidad** → menos pérdidas **I²R**, cables más finos y **menos peso** de cobre.",
            "Tensiones del avión: **28 V CC**, **115/200 V CA a 400 Hz**, frecuencia variable (A380, B787), **±270 V CC** (B787), luces estroboscópicas (cientos de V) y **encendido** (15-20 kV)."],
        list: ["Líneas (manual): **3.ª categoría** 1-30 kV · **2.ª** 30-66 kV · **1.ª** más de 66 kV. **Media tensión**: 3-30 kV.",
        "Los **excitadores de encendido** y las fuentes **estroboscópicas** guardan energía **mortal** incluso desconectados."],
        key: "Más **tensión** → menos **intensidad** → menos pérdidas y **menos peso** de cobre." },
      { t: "mc", q: "¿Por qué los aviones 'más eléctricos' suben la tensión de distribución?", o: ["Para reducir intensidad, pérdidas y peso de cobre","Para que los disyuntores actúen antes","Para evitar el uso de cables apantallados"], a: 0, hint: "P = V · I: más tensión permite **menos intensidad**." },
      { h: "Estructura de un cable de AT", img: "img/m6/cable-alta-tension.jpg", cap: "Estructura de un cable de alta tensión",
        list: ["1. **Conductor** (cobre o aluminio).",
               "2. **Capa semiconductora del conductor**: reparte la tensión por igual, sin huecos.",
               "3. **Aislamiento**: hoy sobre todo **polietileno reticulado (XLPE)**, también EPR.",
               "4. **Capa semiconductora del aislamiento**: encierra el campo eléctrico; sin huecos (si no, **ionización**).",
               "5. **Blindaje metálico (pantalla)**: electrostático y para las corrientes de fallo.",
               "6. **Cubierta exterior**. En zonas de fuego, los mazos tienen que **aguantar el fuego** el tiempo necesario."],
        b: ["Por encima de **2 kV** se apantalla el conductor; por encima de **5 kV**, también el aislamiento.",
            "**Una pantalla sin conectar a masa (flotante) es más peligrosa que un cable sin pantalla.**"],
        key: "Más de **2 kV**: se apantalla el conductor. Una pantalla **sin masa** es más peligrosa que no llevarla." },
      { h: "Masa de pantallas y altitud",
        list: ["**Pantalla a masa en un solo extremo**: no circulan corrientes por ella (baja frecuencia, audio), pero en el extremo libre aparece tensión.",
               "**En varios puntos**: la pantalla queda a potencial de masa (RF, datos, rayos), aunque circulan corrientes. **Seguir el WDM.**",
               "**Ley de Paschen**: el aire aísla peor cuanto menos presión hay → en altitud aparecen **descargas parciales y efecto corona** (estropean el aislante, hacen ozono y ruido de radio)."],
        key: "**Ley de Paschen**: con menos presión el aire aísla **peor** → en altitud, **descargas parciales y efecto corona**." },
      { t: "tf", s: "Una pantalla sin conexión a masa es más segura que un cable sin pantalla.", v: false, hint: "Una pantalla flotante puede **cargarse**." }
    ],
    ex: [
      { t: "match", pairs: [["Semiconductora del conductor","Tensión uniforme"],["Semiconductora del aislamiento","Confina el campo"],["XLPE","Aislante más usado"],["Paschen","Corona en altitud"]] }
    ]
  },
  {
    id: "6.11-6", title: "Cable coaxial", subs: ["6.11"], kw: "coaxial|dieléctrico|impedancia|50|75|RG|BNC|TNC|triaxial|twinaxial|ARINC 429|1553|fibra", nq: 4,
    cards: [
      { h: "Dos conductores concéntricos", img: "img/m6/cable-coaxial.jpg", cap: "Cable coaxial: conductor central, dieléctrico, pantalla y cubierta",
        b: ["Tiene un **núcleo** (hilo macizo o trenzado) y un **conductor exterior** (malla o tubo) que hace de **pantalla y de retorno**. Entre los dos va el **dieléctrico** (polietileno, PTFE), del que depende la **calidad** del cable.",
            "Casi no radia ni recoge interferencias. Se usa en **VHF/HF, transpondedor, DME, GPS, radar y vídeo**. Su pega: es **grueso** y no admite curvas cerradas."],
        key: "Coaxial: núcleo + conductor exterior con dieléctrico entre medias. **Casi no radia** ni recoge interferencias." },
      { h: "Impedancia y tipos",
        list: ["**Z₀ = (138/√εr) · log₁₀(D/d)**. Cable, conectores y equipo tienen que tener la misma impedancia; si no, **hay reflexiones (ROE/VSWR alta) y se pierde señal**.",
               "**50 Ω**: casi toda la aviónica de RF (**RG-58**, RG-142, RG-400). **75 Ω**: vídeo (**RG-59**). **93 Ω**: **RG-62**.",
               "RG-58/U lleva núcleo **macizo**; RG-58 A/U, núcleo **trenzado**.",
               "**Triaxial**: una segunda pantalla. **Twinaxial**: dos conductores con pantalla común.",
               "Buses: **ARINC 429** y **MIL-STD-1553** (par trenzado apantallado), AFDX. **Fibra óptica**: no le afectan las EMI."],
        key: "Cable, conectores y equipo con **la misma impedancia** (casi toda la aviónica de RF, **50 Ω**)." },
      { t: "mc", q: "¿Qué impedancia tiene la mayoría de los coaxiales de aviónica de RF?", o: ["50 Ω","75 Ω","93 Ω"], a: 0, hint: "Es el valor **estándar** de RF." },
      { h: "Mantenimiento",
        list: ["Radio de curvatura de **10 veces el diámetro** o más; nunca en ángulo vivo.",
               "No aplastarlo con abrazaderas: si se deforma, **cambia su impedancia**.",
               "Conectores: **BNC** (bayoneta, rápido), **TNC** (BNC roscado, aguanta vibración), **N** (más potencia), SMA (microondas)."],
        key: "Coaxial: radio de curvatura **10 veces** el diámetro y **no aplastarlo**: cambia su impedancia." },
      { t: "tf", s: "Aplastar un cable coaxial con una brida puede cambiar su impedancia.", v: true, hint: "La impedancia depende de la **geometría** del cable." }
    ],
    ex: [
      { t: "match", pairs: [["50 Ω","Aviónica de RF"],["75 Ω","Vídeo"],["BNC","Bayoneta"],["TNC","Roscado, vibración"]] }
    ]
  },
  {
    id: "6.11-7", title: "Engarzado (crimpado)", subs: ["6.11"], kw: "engarz|crimp|terminal|pelado|herramienta|AS22520|GO|NO-GO|anillo|rojo|azul|amarillo|empalme|prolongador|soldadura", nq: 5,
    cards: [
      { h: "¿Por qué engarzar?",
        b: ["Engarzar es unir el cable al terminal **para siempre y sin soldar**, aplastando el barril con una herramienta específica. Sale **siempre igual**, sin calor ni fundente, y el cable sigue **flexible** (aguanta la vibración).",
            "La soldadura depende de quién la haga, el estaño **sube por el cable (wicking)** y crea un punto rígido, y puede dañar el aislante."],
        key: "Engarzar sale **siempre igual**, sin calor, y el cable **sigue flexible**. La soldadura crea un **punto rígido**." },
      { h: "Paso a paso", img: "img/m6/engarzado.jpg", cap: "Engarzado de un terminal con la herramienta",
        list: ["1. **Elegir** el terminal (tamaño, V y A correctos) y la herramienta según el calibre.",
               "2. **Pelar** con peladora de precisión o térmica; **nunca** con cuchillo, alicates o cortadores. Tirar del aislante **hacia fuera**, lejos del cuerpo. En AWG 20 (19 hilos) se admiten **2 hilos mellados y ninguno roto**.",
               "3. Retorcer **un poco** los hilos (solo para meterlos). La parte pelada no debe salir de la zona aislada del terminal.",
               "4. Engarzar primero el **alma** (firme) y luego la **sujeción del aislante** (más suave), con el ciclo completo del **trinquete**. Herramienta de 4 indentaciones: **M22520/1-01**.",
               "5. **Comprobar**: se ve el conductor por el orificio de inspección y aguanta un tirón suave."],
        key: "Pelar con **peladora**, **nunca con cuchillo o alicates**. En AWG 20, **ningún hilo roto**." },
      { t: "mc", q: "¿Qué parte del terminal se engarza primero?", o: ["La del alma (conductor)","La del aislamiento","Ambas a la vez con alicates"], a: 0, hint: "Primero lo que lleva la **corriente**." },
      { h: "Terminales y herramientas", img: "img/m6/terminal-partes.jpg", cap: "Partes de un terminal de engarzar",
        list: ["Mejor el terminal de **anillo** (no se suelta si se afloja la tuerca). Colores de los preaislados: **rojo AWG 22-18**, **azul 16-14**, **amarillo 12-10**.",
               "Por espárrago: según el manual, **máx. 3**; según la AC 43.13-1B, hasta 4 (o 3 + barra). El de **más sección, abajo**.",
               "**Prolongadores (empalmes)**: dos barriles seguidos + termorretráctil. **Máximo uno por tramo** entre conectores, **escalonados** y lejos de las curvas.",
               "Herramientas **AS22520** calibradas; se comprueban con galga **GO/NO-GO**. Los yunques van codificados por **color**.",
               "Un engarce mal hecho **no se repara**: se corta y se vuelve a hacer."],
        key: "Mejor terminal **de anillo**. Colores: **rojo 22-18**, **azul 16-14**, **amarillo 12-10**." },
      { t: "tf", s: "Un engarce mal hecho se corrige apretándolo otra vez con la herramienta.", v: false, hint: "Un engarce defectuoso **no se recupera**." }
    ],
    ex: [
      { t: "match", pairs: [["Rojo","AWG 22-18"],["Azul","AWG 16-14"],["Amarillo","AWG 12-10"],["Galga GO/NO-GO","Verificar la herramienta"]] },
      { t: "fill", s: "Se prefiere el terminal de ___ porque no se suelta aunque se afloje la tuerca.", o: ["anillo","horquilla","gancho"], a: 0, hint: "Un terminal **cerrado**." }
    ]
  },
  {
    id: "6.11-8", title: "Conectores", subs: ["6.11"], kw: "conector|clavija|receptáculo|pin|socket|contacto|bayoneta|roscado|38999|inserto|chaveta|polariz|obturador|tapón|numeración|service rating", nq: 5,
    cards: [
      { h: "Vocabulario", img: "img/m6/conector-despiece.jpg", cap: "Despiece de un conector circular",
        list: ["**Clavija (plug)**: la parte que se mueve, con el anillo de acoplamiento. **Receptáculo**: la parte fija.",
               "**Pin** (macho) y **socket** (hembra): tipos de contacto.",
               "El lado **que lleva tensión** tiene los **sockets**: así no quedan partes con tensión al aire.",
               "Partes: carcasa, **inserto** (dieléctrico), contactos, **junta posterior (grommet)**, junta interfacial, anillo y **backshell**."],
        key: "El lado **con tensión** lleva los **sockets** (hembras): así no queda nada con tensión al aire." },
      { h: "Tipos y acoplamiento", img: "img/m6/conector-circular.jpg", cap: "Conector circular con su mazo de cables",
        list: ["**Circulares** (los más usados), **rectangulares** (D-sub, ARINC 600 de bastidor) y **coaxiales** (BNC, TNC, N).",
               "Acoplamiento **roscado** (aguanta la vibración; se frena con alambre o es autoblocante), **bayoneta** (giro parcial; mirar el indicador), **push-pull** y **rack & panel**.",
               "Normas: MIL-DTL-5015, 26482, 83723, **38999**, EN 3645, ARINC 600.",
               "38999 serie III, tamaño de carcasa por letra: A=9, B=11, **C=13**, D=15… En el **código MS antiguo**, clases: E ambiente, P potting, T pared/tuerca, **Y hermético**."],
        key: "Acoplamiento **roscado**, **bayoneta**, **push-pull** y **rack & panel**." },
      { t: "mc", q: "¿Qué lado de una conexión lleva contactos socket?", o: ["El lado alimentado, para no dejar tensión expuesta","Siempre la clavija móvil","Siempre el receptáculo fijo"], a: 0, hint: "El lado con tensión no debe tener **pines a la vista**." },
      { h: "Contactos y numeración", img: "img/m6/numeracion-contactos.jpg", cap: "Numeración de los contactos de un conector",
        list: ["Contactos de **engarce desmontables (AS39029)**, de copa para soldar o de circuito impreso. Las cavidades vacías llevan **tapón** obligatorio.",
               "Se insertan con herramienta **desde atrás hasta notar el clic** y luego se **tira suave** para comprobar que quedan sujetos. Nunca con alicates. Una sonda demasiado gruesa **abre el socket**.",
               "**Polarización** con chavetas y **rotación del inserto** (N, A, B…) para no cruzar conectores de al lado.",
               "Numeración (manual): con un pin central, ese es el **1** y el siguiente el de **arriba a la derecha**, en sentido **horario**. Con 3 centrales, el 1 es el de arriba a la derecha; con 4, el de la derecha. Las letras **I y O no se usan**, y en insertos grandes, tras las mayúsculas se sigue con **minúsculas**.",
               "La corriente que admite depende del **tamaño del contacto** (22D ≈ 5 A). La tensión admisible baja con la **altitud** (service rating)."],
        key: "Las cavidades vacías llevan **tapón obligatorio**. Contactos con **herramienta**, hasta el **clic**, nunca con alicates." },
      { h: "Cuidados",
        list: ["Acoplar con la chaveta alineada y apretar **a mano**. Muchas averías son **pines doblados o hundidos** por acoplar torcido.",
               "Al desconectar un equipo: **tapas** en las dos mitades. Conectores roscados sin autoblocante: **frenado con alambre**.",
               "Revisar contactos, juntas, carcasa y backshell; limpiar solo con métodos aprobados.",
               "Ejemplo: D38999/26**W**B35**S**N = clavija recta, acabado cadmio verde oliva, carcasa B (11), disposición 35, **S = sockets**, chaveta normal."],
        key: "Acoplar con la **chaveta alineada** y **a mano**. Al desconectar, **tapas en las dos mitades**." },
      { t: "tf", s: "Las cavidades vacías de un conector deben llevar tapón de sellado.", v: true, hint: "Los huecos vacíos deben ir **cerrados**." }
    ],
    ex: [
      { t: "match", pairs: [["Clavija","Parte móvil"],["Receptáculo","Parte fija"],["Bayoneta","Giro parcial"],["Grommet","Sella los cables"]] }
    ]
  },
  {
    id: "6.11-9", title: "Masas y descargadores", subs: ["6.11"], kw: "masa|bonding|puente|equipotencial|retorno|composite|descarga|estática|corona|volframio|nicrom|wick|fricción|inducción", nq: 4,
    cards: [
      { h: "Transmisión de masa (bonding)", img: "img/m6/bonding.jpg", cap: "Puente de masa (bonding jumper) sobre un soporte antivibratorio",
        b: ["En aviones metálicos la **estructura** hace de **retorno** de la corriente (ahorra peso). En aviones de **madera o composite** hace falta un **segundo cable** de retorno.",
            "Las partes **móviles o aisladas** (superficies de mando, amortiguadores, tubos con uniones de goma) llevan **puentes de masa**, sobre superficie **limpia y sin pintura**, que luego se protege contra la corrosión."],
        list: ["Resistencias típicas: estructura y rayos **3 mΩ** · carcasas de RF 10 mΩ · disipación estática 100 mΩ · tuberías de combustible **1 Ω**.",
               "Código de trenza **75103-A1-5-6-150**: norma, manguito, trenza, diámetros de las dos lengüetas y **largo en milímetros (150)**."],
        key: "En aviones metálicos la **estructura es el retorno**. Las partes móviles llevan **puentes de masa**." },
      { t: "mc", q: "¿Por qué un avión de composite necesita un cable de retorno de masa?", o: ["Su estructura no conduce el retorno de corriente","Para proteger el composite de los rayos UV","Porque la corriente continua daña la resina"], a: 0, hint: "El composite **no conduce**." },
      { h: "Descargadores de estática", img: "img/m6/descargadores.jpg", cap: "Descargadores de estática en el borde de salida",
        b: ["El avión se carga de electricidad en vuelo **por fricción** (roza con el aire y sus partículas de agua, polvo o hielo; queda **negativo**) y **por inducción** cerca de las nubes (positivas arriba, negativas abajo).",
            "Si se descarga más despacio de lo que se carga, saltan chispas: **efecto corona**, sobre todo en zonas **puntiagudas** (bordes de salida, antenas) → ruido de radio (**P-static**).",
            "Los **descargadores (static wicks)** van en los **bordes de salida**, lejos de las antenas, y descargan poco a poco. Llevan puntas de **volframio** (o cepillos de **nicrom**) con resistencia de MΩ. **No protegen de los rayos.**"],
        key: "El avión se carga por **fricción** y por **inducción**. Los **descargadores** la sueltan poco a poco, pero **no protegen de los rayos**." },
      { t: "tf", s: "Los descargadores de estática protegen al avión de los rayos.", v: false, hint: "Los descargadores sirven para la carga **estática**, no para los rayos." }
    ],
    ex: [
      { t: "match", pairs: [["Puente de masa","Partes móviles"],["Fricción","Carga negativa en vuelo"],["Efecto corona","Chispas en bordes"],["Static wick","Descarga controlada"]] }
    ]
  }
];
