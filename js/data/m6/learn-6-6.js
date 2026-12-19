// Lecciones 6.6 Tuberías y racores. Fuente: M06T EFAV cap. 6 y presentación "M6.06 Tuberías y empalmes".
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["6.6"] = [
  {
    id: "6.6-1", title: "Tubos rígidos: materiales", subs: ["6.6a"], kw: "rígid|cobre|aluminio|5052|1100|3003|2024|acero|CRES|titanio|color|banda", nq: 4,
    cards: [
      { h: "Rígido o flexible",
        b: ["**Rígidos**: donde no hay movimiento y en tramos largos y rectos (combustible, aceite, oxígeno, instrumentos).",
            "**Flexibles**: entre piezas que **se mueven** entre sí o donde hay **mucha vibración**.",
            "El material tiene que ser **poco poroso**, compatible con el fluido y de pared fina para que fluya mejor. Una tubería de repuesto, del **mismo tamaño y material** que la original."],
        key: "**Rígido**: donde no hay movimiento. **Flexible**: entre piezas que se mueven o con mucha vibración." },
      { h: "Materiales",
        list: ["**Cobre**: los primeros aviones. Con la vibración se **endurece y se agrieta**; hay que **recocerlo** cada vez que se desmonta.",
               "**Aluminio 1100-H14 / 3003-H14**: **baja presión** (aire de instrumentos, ventilación).",
               "**Aluminio 5052-O**: el más habitual. Combustible y aceite de baja presión, e hidráulico/neumático de **media presión (1000-1500 psi)**.",
               "**Aluminio 2024-T**: más resistente, pero cuesta doblarlo y abocardarlo sin que se rompa.",
               "**Acero inoxidable (CRES 304, 321)**: **alta presión (3000 psi o más)**: tren, flaps, frenos, **zonas de fuego** y zonas con riesgo de **FOD**. Con pared fina pesa poco más que el aluminio.",
               "**Titanio 3Al-2.5V**: hidráulico de **más de 1500 psi** en aviones de transporte; **30 % más resistente y 50 % más ligero** que el acero. **Nunca en oxígeno**: puede **arder solo**."],
        key: "El aluminio **5052-O** es el más habitual. El **cobre** se agrieta con la vibración." },
      { t: "mc", q: "¿Por qué no se usa tubería de titanio en sistemas de oxígeno?", o: ["Puede arder espontáneamente en contacto con oxígeno","Se corroe rápidamente con la humedad del oxígeno","Es demasiado rígido para las vibraciones"], a: 0, hint: "El titanio puede **arder** en oxígeno." },
      { h: "Identificar el tubo",
        b: ["En los tubos de aluminio grandes la aleación va **impresa**. En los pequeños va una **banda de color** (de 4\" o menos) en los dos extremos y a veces en el centro; si son dos colores, mitad y mitad."],
        list: ["**1100 blanco** · **3003 verde** · **2014 gris** · **2024 rojo**",
               "**5052 púrpura** · **6053 negro** · **6061 azul y amarillo** · **7075 marrón y amarillo**",
               "Acero: con un **imán** y **ácido nítrico**. Acero al carbono: muy magnético, ataque lento marrón. Inox 18-8: no magnético, no reacciona. Monel: algo magnético, ataque rápido azul verdoso."],
        key: "Tubos pequeños: **banda de color** en los extremos. **5052 púrpura**, **2024 rojo**, **3003 verde**." },
      { t: "tf", s: "Una banda de color púrpura identifica un tubo de aluminio 5052.", v: true, hint: "Cada aleación tiene su color; la 5052 lleva magnesio." }
    ],
    ex: [
      { t: "match", pairs: [["1100","Blanco"],["2024","Rojo"],["5052","Púrpura"],["6061","Azul y amarillo"]] },
      { t: "fill", s: "Los tubos de acero inoxidable se usan en hidráulica de ___ psi o más.", o: ["3000","1000","300"], a: 0, hint: "Es la presión típica de la hidráulica de **alta presión**." }
    ]
  },
  {
    id: "6.6-2", title: "Tamaño y abocardado", subs: ["6.6a","6.6b"], kw: "tamaño|diámetro exterior|1/16|guion|abocard|37|45|simple|doble", nq: 4,
    cards: [
      { h: "Tamaño de un tubo rígido",
        b: ["Un tubo rígido se nombra por su **diámetro exterior** en **dieciseisavos de pulgada (1/16\")**. Ej.: un tubo de 1/4\" (= 4/16) usa racores **-4**.",
            "El **espesor de la pared** es lo que da la resistencia. Diámetro interior = exterior − 2 × espesor."],
        key: "Tubo rígido: **diámetro exterior en 1/16\"**. 1/4\" = 4/16 → racores **-4**." },
      { h: "Abocardado (flare)", img: "img/m6/racor-abocardado.jpg", cap: "Racor abocardado AN: tuerca AN818, manguito AN819 y tubo abocardado",
        b: ["El abocardado es abrir la punta del tubo en forma de cono. Sella porque el **interior del abocardado** apoya contra el **cono del racor**: las dos superficies tienen que estar limpias y sin rayas.",
            "En aviación el cono es de **37°**; en automoción, de **45°**. **No se pueden mezclar.**",
            "Si el abocardado es pequeño, la unión es débil, pierde o se suelta. Si es grande, choca con la tuerca. Si un racor pierde con el par correcto, **no se aprieta más**: se revisa (apretar de más lo **deforma** y pierde más)."],
        key: "Abocardado de aviación: **37°**; de automoción, **45°**. **No se mezclan**." },
      { t: "mc", q: "¿Qué ángulo tiene el cono de un racor abocardado aeronáutico?", o: ["37°","45°","60°"], a: 0, hint: "El ángulo de aviación es distinto del de automoción (45°)." },
      { h: "Simple y doble", img: "img/m6/abocardado-simple-doble.jpg", cap: "Abocardado simple y doble",
        list: ["**Simple**: cortar a escuadra, quitar rebabas, meter **tuerca y casquillo**, sujetar el tubo dejando ≈**1/16\"** fuera de las mordazas y darle forma con **pocos golpes** (muchos golpecitos endurecen el tubo) o a presión.",
               "**Doble**: solo en aluminio **blando** de **3/8\" o menos**. Queda más fino y **centrado**, sella mejor y aguanta mejor el **par de apriete**. Primero herramienta de **recalcado** y luego la de abocardar; el tubo entra en la matriz **hasta el pasador de tope**."],
        key: "**Doble** abocardado: solo en **aluminio blando de 3/8\" o menos**; sella mejor." },
      { t: "tf", s: "El abocardado doble se puede hacer en tubos de aluminio blando de hasta 3/8\".", v: true, hint: "El doble se usa en tubos **finos y blandos**." }
    ],
    ex: [
      { t: "match", pairs: [["37°","Racor de aviación"],["45°","Racor de automoción"],["Abocardado doble","Mejor sellado, ≤3/8\""],["-4","Tubo de 1/4\""]] }
    ]
  },
  {
    id: "6.6-3", title: "Sin abocardar y acollarados", subs: ["6.6b"], kw: "sin abocardar|preajuste|casquillo|mordisco|acollar|abrazadera|flujo en frío", nq: 3,
    cards: [
      { h: "Racores sin abocardar (MS)", img: "img/m6/racor-sin-abocardar.jpg", cap: "Racor sin abocardar: cuerpo, tuerca y casquillo",
        b: ["Para tubos de **pared gruesa** de alta presión, difíciles de abocardar. Aquí el casquillo **muerde** el tubo.",
            "Antes hay que **preajustarlos** con la herramienta: lubricar con fluido hidráulico y apretar **1 a 1⅙ vueltas** en aluminio de hasta ½\", y **1⅙ a 1½ vueltas** en acero y aluminio más grande."],
        list: ["Comprobar: el mordisco es **igual** en todo el contorno y ha levantado material en al menos el **50 %** del espesor del frente del casquillo.",
               "El casquillo puede **girar** pero **no moverse** adelante y atrás; queda ligeramente arqueado."],
        key: "Racores **sin abocardar (MS)**: para alta presión; el **casquillo muerde el tubo** y hay que **preajustarlos**." },
      { t: "mc", q: "Tras el preajuste, ¿cuánto material debe haber levantado el casquillo?", o: ["Al menos el 50 % del espesor de su frente","Exactamente 1/16\" de material","Nada; no debe marcar el tubo"], a: 0, hint: "Una buena parte del frente: **la mitad**." },
      { h: "Tubos acollarados con manguera", img: "img/m6/tubo-acollarado.jpg", cap: "Tubos acollarados unidos con un trozo de manguera y abrazaderas",
        b: ["Para baja presión y tubos gruesos (retorno de aceite, aire de refrigeración): una manguera de goma sobre tubos con **collar (reborde)**, sujeta con **abrazaderas**.",
            "El collar se hace con una herramienta manual en tubos de **1/4 a 1\"**, lubricando con aceite ligero. Las abrazaderas se aprietan a mano y luego **1½ a 2 vueltas**. Si se pasa, hay **flujo en frío**: marcas profundas que no se van.",
            "Las líneas se sujetan a la estructura con **abrazaderas acolchadas y soportes**."],
        key: "Tubos **acollarados** con manguera y abrazaderas: solo **baja presión**." },
      { t: "tf", s: "Apretar en exceso una abrazadera de manguera provoca flujo en frío.", v: true, hint: "Flujo en frío = **apriete excesivo**." }
    ],
    ex: [
      { t: "fill", s: "Las abrazaderas se aprietan a mano y luego entre 1½ y ___ vueltas.", o: ["2","5","½"], a: 0, hint: "Un poco más de vuelta y media." }
    ]
  },
  {
    id: "6.6-4", title: "Mangueras flexibles", subs: ["6.6a"], kw: "manguera|flexible|neopreno|Buna|Butyl|Skydrol|Teflón|lay line|diámetro interior|baja|media|alta presión", nq: 5,
    cards: [
      { h: "Cómo está hecha",
        list: ["**Tubo interior**: compatible con el fluido y poco poroso.",
               "**Refuerzo**: es lo que aguanta la presión (algodón, rayón, poliéster o trenza de acero). Con presión, la manguera tiende a **ensancharse y acortarse**.",
               "**Cubierta exterior**: tejido, goma o acero trenzado para que no se desgaste con el roce."],
        key: "Manguera: **tubo interior** (fluido), **refuerzo** (aguanta la presión) y **cubierta** (contra el roce)." },
      { h: "El tubo interior según el fluido",
        list: ["**Neopreno**: aguanta bien el roce; peor con derivados del petróleo. **No** con éster fosfato.",
               "**Buna-N**: mejor con derivados del petróleo. **No** con éster fosfato.",
               "**Butyl**: **no** con petróleo; excelente con **Skydrol** (éster fosfato).",
               "**Teflón**: de −65 a +450 °F, va con **casi todo**, el fluido pasa con poca resistencia y dura casi para siempre. Es caro."],
        key: "**Butyl**: excelente con **Skydrol**. **Neopreno y Buna-N**: nunca con éster fosfato. **Teflón**: va con casi todo." },
      { t: "mc", q: "¿Qué tubo interior se usa con fluido hidráulico Skydrol?", o: ["Butyl","Buna-N","Neopreno"], a: 0, hint: "El Skydrol necesita un caucho **especial**." },
      { h: "Tamaño y lay line", img: "img/m6/manguera-marcado.jpg", cap: "Marcado de la manguera: especificación, tamaño, fecha y lay line",
        b: ["Una manguera se mide por su **diámetro interior** en 1/16\" (número tras el guion). Una manguera **-10** pasa el mismo caudal que un tubo rígido -10 (5/8\").",
            "La **lay line** es una franja (amarilla, roja o blanca) con la norma MIL, el fabricante, el **trimestre y año** y el tamaño.",
            "Sirve también para ver si está **retorcida**: tiene que quedar **recta**. Si hace una **espiral**, la manguera está retorcida."],
        key: "Manguera: **diámetro interior** en 1/16\". La **lay line** tiene que quedar **recta**." },
      { h: "Baja, media y alta presión",
        list: ["**Baja**: una trenza de algodón; hasta ≈**600 psi** según tamaño (instrumentos, vacío).",
               "**Media (\"1500 psi\")**: una trenza de **acero**, cubierta **basta**. Para petróleo: gris-negra; para **Skydrol**: interior Butyl y trenza **verde**.",
               "**Alta (3000 psi)**: **dos o más** trenzas de acero, cubierta **lisa**. Petróleo: cubierta **negra** y lay line **amarilla**. Skydrol: cubierta **verde** y lay line **blanca**."],
        key: "**Baja**: trenza de algodón. **Media**: una de acero. **Alta (3000 psi)**: dos o más de acero." },
      { t: "tf", s: "Si la lay line forma una espiral, la manguera está retorcida.", v: true, hint: "La línea debe ir **recta**." }
    ],
    ex: [
      { t: "match", pairs: [["Baja presión","Una trenza de algodón"],["Media presión","Una trenza de acero, cubierta basta"],["Alta presión","Dos trenzas de acero, cubierta lisa"],["Teflón","Compatible con casi todo"]] },
      { t: "fill", s: "El tamaño de una manguera se mide por su diámetro ___.", o: ["interior","exterior","medio"], a: 0, hint: "Las mangueras se miden por **dentro**." }
    ]
  },
  {
    id: "6.6-5", title: "Racores e identificación", subs: ["6.6b"], kw: "racor|cónica|pasamuros|AN|AC|azul|negro|AN818|AN819|estampad|reutiliz|FLAM|PHDAN|cinta", nq: 5,
    cards: [
      { h: "Unir el racor al componente", img: "img/m6/racores-an.jpg", cap: "Racores AN para unir las líneas a los componentes",
        list: ["**Rosca cónica (pipe)**: sella **como una cuña**, al estrecharse; conicidad de **1/16\" por pulgada**. Se pone lubricante de rosca o cinta de teflón en el macho (si el fabricante lo permite). Cuidado al roscar en **fundiciones** de aluminio o magnesio: se pueden **agrietar**.",
               "**Pasamuros universal**: rosca **recta**, que no sella. El sellado lo hace el abocardado, una arandela o un sello sintético."],
        key: "La rosca **cónica (pipe)** sella como una **cuña**. La recta del pasamuros **no sella**." },
      { h: "Racores abocardados AN/MS frente a AC", img: "img/m6/an-frente-ac.jpg", cap: "Racor AN (azul o negro) frente a AC (gris o amarillo)",
        list: ["El **AC** (Air Corps, de la II Guerra Mundial) tiene rosca **hasta el cono**; el **AN/MS** tiene un **hombro liso** entre la rosca y el cono. **No se mezclan**.",
               "Colores: AN/MS de **aluminio azul**, de **acero negro**; AC gris o amarillo.",
               "Código: AN + número de pieza + **guion de tamaño en 1/16\"** (diámetro exterior del tubo o interior de la manguera) + material: **D aluminio**, sin letra **acero**, **B latón**, **Z bronce de aluminio** (casquillos AN819).",
               "Apretar de más un abocardado lo **deforma** y pierde más."],
        key: "**AN/MS**: hombro liso entre rosca y cono (aluminio **azul**). **AC**: rosca hasta el cono. **No se mezclan**." },
      { t: "mc", q: "¿Qué color tiene un racor AN/MS de aleación de aluminio?", o: ["Azul","Negro","Amarillo"], a: 0, hint: "El aluminio usa un color **frío**." },
      { h: "Racores de manguera", img: "img/m6/racor-manguera.jpg", cap: "Racor de manguera: tuerca, casquillo (socket) y boquilla (nipple)",
        list: ["**Estampados (swaged)**: se encargan hechos a medida al fabricante; el mecánico no los monta.",
               "**Desmontables/reutilizables**: se pueden volver a usar si no están dañados."],
        key: "Racores **estampados**: los hace el fabricante. **Reutilizables**: se vuelven a usar si están bien." },
      { h: "Identificar líneas de fluido", img: "img/m6/cintas-identificacion.jpg", cap: "Cintas de identificación de líneas de fluido",
        b: ["Las líneas se marcan con cintas de **1\"** o pegatinas con **colores, símbolos y texto** cada cierta distancia. En tubos de 4\" o más, o muy calientes, **etiquetas metálicas**.",
            "**FLAM**: inflamable. **PHDAN**: físicamente peligroso (oxígeno, nitrógeno, freón). También **PRESSURE, RETURN, DRAIN, VENT**."],
        key: "Las líneas se marcan con **cintas de colores**. **FLAM** = inflamable. **PHDAN** = peligro físico." },
      { t: "tf", s: "Un racor AC y uno AN del mismo tamaño son intercambiables.", v: false, hint: "AC y AN tienen roscas **distintas**." }
    ],
    ex: [
      { t: "match", pairs: [["FLAM","Fluido inflamable"],["PHDAN","Físicamente peligroso"],["Racor AN de acero","Negro"],["Rosca cónica","Sella por cuña"]] }
    ]
  }
];
