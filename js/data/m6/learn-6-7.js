// Lecciones 6.7 Resortes. Fuente: M06T EFAV cap. 7 y presentaciones "M6.07 Resortes" y "Molles_Modul6".
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["6.7"] = [
  {
    id: "6.7-1", title: "La hélice y la ley de Hooke", subs: ["6.7"], kw: "hélice|espira|paso|sentido|Hooke|rigidez|energía|k", nq: 4,
    cards: [
      { h: "¿Qué es un resorte?",
        b: ["Un resorte es una pieza **elástica**: **guarda energía** al deformarse y la **devuelve** al recuperar su forma. Aísla golpes y vibraciones, produce fuerzas o pares y hace de motor (relojes, instrumentos).",
            "Cumple la **ley de Hooke**: **F = k · x** (k = rigidez, en N/mm). Energía guardada: **E = ½ · k · x²**.",
            "Solo funciona así dentro del **límite elástico**: si se pasa, queda deformado."],
        key: "Resorte: guarda energía al deformarse y la devuelve. **F = k · x**, solo dentro del **límite elástico**." },
      { h: "La hélice cilíndrica", img: "img/m6/helice-trazado.jpg", cap: "Trazado de la hélice: desarrollada, es un plano inclinado de altura igual al paso",
        list: ["La hélice es la curva que dibuja un punto que avanza a lo largo de un cilindro mientras este gira (como la herramienta al roscar en un torno).",
               "**Espira**: una vuelta. **Paso**: distancia a lo largo del eje entre dos espiras.",
               "**Sentido**: es **a derechas** si, con el eje vertical, la parte que ves sube hacia la derecha.",
               "**Desenrollada**, la hélice es una **recta**: la hipotenusa de un triángulo con catetos π·d y el paso. **Más ángulo de hélice → más recorrido.**"],
        key: "**Espira** = una vuelta. **Paso** = distancia entre dos espiras a lo largo del eje." },
      { t: "mc", q: "Según la ley de Hooke, si duplicamos la deformación de un resorte, la fuerza:", o: ["Se duplica","Se cuadruplica","Se mantiene igual"], a: 0, hint: "F = k · x: proporcional." },
      { h: "Rigidez de un muelle helicoidal",
        b: ["**k = G · d⁴ / (8 · D³ · n)**: d es el diámetro del hilo, D el diámetro medio y n las espiras activas (las que se deforman con la carga).",
            "**Si el hilo es el doble de grueso, la rigidez se multiplica por 16.** Índice de resorte **C = D/d**, normalmente entre 4 y 12.",
            "En **serie**: 1/k = 1/k₁ + 1/k₂ (más blando, más recorrido). En **paralelo**: k = k₁ + k₂ (más rígido).",
            "En torsión, el momento = **carga × brazo** hasta el eje."],
        key: "**k = G·d⁴ / (8·D³·n)**: con el hilo el doble de grueso, la rigidez **×16**. **Serie**: más blando. **Paralelo**: más rígido." },
      { t: "tf", s: "Dos muelles iguales montados en paralelo forman un conjunto más rígido que uno solo.", v: true, hint: "En paralelo, las rigideces se **suman**." }
    ],
    ex: [
      { t: "match", pairs: [["Espira","Una vuelta de hélice"],["Paso","Distancia entre espiras"],["En serie","Conjunto más blando"],["En paralelo","Conjunto más rígido"]] },
      { t: "fill", s: "Si se duplica el diámetro del hilo, la rigidez se multiplica por ___.", o: ["16","2","8"], a: 0, hint: "La rigidez va con d⁴: 2⁴." }
    ]
  },
  {
    id: "6.7-2", title: "Magnitudes y terminología", subs: ["6.7"], kw: "longitud|altura sólida|espiras activas|muertas|diámetro medio|histéresis|granallado|shot|precarga|frecuencia", nq: 3,
    cards: [
      { h: "Lo que define un resorte", img: "img/m6/resorte-magnitudes.jpg", cap: "Paso p, diámetro del hilo d, diámetro D y longitud libre L₀",
        list: ["**Longitud libre** (sin carga) y **longitud sólida** (altura sólida): todas las espiras tocándose.",
               "**Espiras activas** (trabajan) y **muertas** (en los extremos). Espiras totales = útiles + 1,5.",
               "**Diámetro medio** = exterior − diámetro del hilo. Si trabaja dentro de un tubo se da el **exterior**; sobre una varilla, el **interior** (di = De − 2d).",
               "Carga, recorrido, **precarga** (la fuerza que ya hace montado) y momentos de flexión y torsión.",
               "Extremos **abiertos o cerrados**, **amolados (rectificados)** o no. Con hilo de más de 0,5 mm se aplanan hasta **¼ del diámetro del hilo**."],
        key: "**Longitud libre**: sin carga. **Longitud sólida**: espiras tocándose. Espiras totales = **útiles + 1,5**." },
      { h: "Términos que salen en el examen",
        list: ["**Histéresis**: la energía que se pierde en cada ciclo de carga.",
               "**Frecuencia natural**: la vibración libre más baja con los extremos sujetos.",
               "**Granallado (shot peening)**: lanzar partículas contra la superficie para crear **compresión** y aguantar mejor la **fatiga**.",
               "**Alivio de tensiones**, **ajuste por calor** (para que pierda poca fuerza en caliente), **horneado** tras recubrimientos (contra la fragilización por **hidrógeno**) y **pasivado** del inoxidable.",
               "**Azul**: capa de óxido que indica que se le alivió de tensiones.",
               "En el dibujo normalizado (UNE) **solo se dibujan las dos o tres espiras de los extremos**; las demás se suprimen."],
        key: "**Histéresis**: energía perdida en cada ciclo. **Granallado**: compresión en la superficie contra la **fatiga**." },
      { t: "mc", q: "¿Para qué se granalla (shot peening) un resorte?", o: ["Para crear compresión superficial y mejorar la fatiga","Para eliminar el hidrógeno tras el cadmiado","Para aumentar su longitud libre"], a: 0, hint: "Granallar crea **compresión** en la superficie." },
      { t: "tf", s: "La altura sólida es la longitud del resorte con todas sus espiras en contacto.", v: true, hint: "\"Sólida\" = no puede comprimirse más." }
    ],
    ex: [
      { t: "match", pairs: [["Longitud libre","Sin carga"],["Altura sólida","Espiras en contacto"],["Histéresis","Energía perdida por ciclo"],["Horneado","Contra la fragilización por hidrógeno"]] }
    ]
  },
  {
    id: "6.7-3", title: "Tipos y aplicaciones", subs: ["6.7"], kw: "compresión|tracción|torsión|cónico|espiral|ballesta|Belleville|platillo|barra de torsión|gas|bungee|válvula", nq: 4,
    cards: [
      { h: "Clasificación",
        b: ["Por la **carga**: tracción, compresión o torsión.",
            "Por la **forma**: helicoidal, cónico, de fuelle o platillos, espiral o ballesta. Por la **sección del hilo**: redonda o plana."],
        key: "Por la carga: **tracción, compresión o torsión**." },
      { h: "Los tipos", img: "img/m6/tipos-resortes.jpg", cap: "Tipos de resorte",
        list: ["**Compresión**: espiras **separadas** en reposo. Datos: longitud libre, carga máxima y longitud mínima. Válvulas de motor, **válvulas de alivio** (si el muelle pierde rigidez, abre antes).",
               "**Tracción**: espiras **juntas**, con tensión inicial y **ganchos** (su punto débil). Retorno de mandos, frenos.",
               "**Torsión**: trabajan girando (par): bisagras, retorno de palancas.",
               "**Cónico**: pletina en hélice cónica a compresión (topes de vagón).",
               "**Espiral**: lámina enrollada con el extremo de dentro fijo. Guarda mucha energía (instrumentos, retractores).",
               "**Ballesta**: hojas cada vez más cortas que trabajan a **flexión**; **tren principal** de algunos aviones ligeros.",
               "**Belleville (platillo)**: mucha fuerza en muy poco recorrido. También **barra de torsión**, **muelle de gas** (nitrógeno), **bungee** (cordón de goma) y **arandela elástica**."],
        key: "**Compresión**: espiras separadas. **Tracción**: espiras juntas, con **ganchos** (su punto débil). **Torsión**: trabajan girando." },
      { t: "mc", q: "¿Qué parte de un muelle de tracción suele ser la más débil?", o: ["Los ganchos de los extremos","Las espiras centrales","La primera espira muerta"], a: 0, hint: "El punto débil es donde el alambre se **dobla** bruscamente." },
      { h: "Muelles de válvula dobles", img: "img/m6/muelles-dobles.jpg", cap: "Dos muelles concéntricos enrollados en sentido contrario",
        b: ["En los motores alternativos se ponen **dos muelles uno dentro del otro**, **enrollados en sentidos contrarios**.",
            "Así **vibran a frecuencias distintas** (uno frena la resonancia del otro), sus espiras no se enganchan y hay **redundancia**: si uno se rompe, el otro mantiene la válvula cerrada."],
        key: "Muelles de válvula **dobles y enrollados al revés**: **frecuencias distintas** y **redundancia** si uno rompe." },
      { t: "tf", s: "Los muelles de válvula dobles se enrollan en sentidos contrarios.", v: true, hint: "Así no se **enganchan** entre sí." },
      { h: "Dónde hay muelles en el avión", img: "img/m6/tren-ballesta.jpg", cap: "Tren principal de ballesta en un avión ligero",
        list: ["**Tren**: patas de ballesta, amortiguadores, blocajes arriba/abajo.",
               "**Motor y hélice**: válvulas, muelle del regulador, muelle de embanderamiento, acoplamiento de impulso del magneto.",
               "**Mandos**: centrado, unidades de sensación artificial, down spring del timón de profundidad.",
               "**Fluidos**: válvulas de alivio y antirretorno (el muelle fija la presión a la que abren).",
               "**Fijaciones**: Dzus, Camloc, pasadores elásticos."],
        key: "Hay muelles en el **tren**, el **motor y la hélice**, los **mandos** y las **válvulas** de fluidos." }
    ],
    ex: [
      { t: "match", pairs: [["Compresión","Espiras separadas"],["Tracción","Espiras juntas con ganchos"],["Ballesta","Tren de avión ligero"],["Belleville","Mucha fuerza, poco recorrido"]] }
    ]
  },
  {
    id: "6.7-4", title: "Materiales y tratamientos", subs: ["6.7"], kw: "material|acero armónico|silicio|patentado|cuerda de piano|cromo|vanadio|bronce|berilio|Inconel|temple|revenido", nq: 4,
    cards: [
      { h: "Qué se pide al material",
        b: ["El material de un muelle tiene que ser **elástico y tenaz**, con mucha resistencia mecánica y a la **fatiga**, y no romperse con cargas fijas ni variables.",
            "Ojo: los materiales muy duros son frágiles."],
        key: "El material: **elástico, tenaz** y resistente a la **fatiga**. Ojo: lo **muy duro es frágil**." },
      { h: "Materiales",
        list: ["**Acero armónico** y **acero de muelles al silicio** (duro en caliente, resistente y elástico). **Goma** (silentblocks).",
               "**Patentado**: acero sin alear calentado, enfriado a **500 °C en baño de plomo** y estirado → se deforma más sin quedarse deformado.",
               "**Alto carbono (cuerda de piano)**: barato y resistente, pero aguanta mal la corrosión y el calor (≈120 °C).",
               "**Cr-V (~1 % Cr, 0,2 % V)**: muelles de **válvula** de alto rendimiento; trabaja hasta ≈220-245 °C. **Mn-Si**: muelles grandes.",
               "**Inoxidable** (302, 17-7 PH hasta ≈315 °C): con fluidos y en ambientes húmedos.",
               "**Base cobre**: latón (70/30), **bronce fosforoso** (95/5, para doblarse una y otra vez) y **cobre-berilio** (98/2, aguanta mucha fatiga): contactos y relés.",
               "**Base níquel**: Monel, **Inconel 600** (corrosión) e **Inconel X-750** (alta temperatura, más de 500 °C)."],
        key: "**Cuerda de piano**: barata y resistente, pero aguanta mal la **corrosión** y el **calor (≈120 °C)**." },
      { t: "mc", q: "¿Qué material de resorte se elige para la zona caliente de un motor?", o: ["Inconel X-750","Acero de cuerda de piano","Latón 70/30"], a: 0, hint: "Superaleación de **níquel** para calor." },
      { h: "Fabricación y tratamientos",
        list: ["Se enrollan **en frío** (hilo fino) o **en caliente** (hilo grueso).",
               "**Temple** (815-900 °C) y **revenido** (≈400-450 °C) = bonificado; o solo un revenido de alivio tras enrollar. Acero al carbono: temple en agua a 800-820 °C o en aceite a 815-825 °C y **revenido a 425-450 °C**.",
               "Después: rectificado de extremos, **granallado**, **preasentado** (presetting) y protección: cadmio, cinc-níquel, fosfatado, pasivado.",
               "**Fragilización por hidrógeno**: los recubrimientos electrolíticos meten hidrógeno en el acero. Si no se **hornea** a tiempo, el muelle puede romperse sin avisar horas o días después."],
        key: "Hilo **fino**: se enrolla **en frío**; **grueso**, en **caliente**. Luego temple y **revenido**." },
      { t: "tf", s: "Un muelle de acero de alta resistencia recién cadmiado debe hornearse para evitar la fragilización por hidrógeno.", v: true, hint: "El cadmiado mete **hidrógeno**." }
    ],
    ex: [
      { t: "match", pairs: [["Patentado","Baño de plomo a 500 °C"],["Cr-V","Muelles de válvula"],["Cobre-berilio","Contactos y relés"],["Inconel X-750","Alta temperatura"]] }
    ]
  },
  {
    id: "6.7-5", title: "Fallos e inspección", subs: ["6.7"], kw: "fallo|fatiga|corrosión|relajación|pandeo|inspecci|longitud libre|IPC|prueba de carga|sustitu", nq: 4,
    cards: [
      { h: "Modos de fallo",
        list: ["**Fatiga**: la causa principal. Suele empezar en la primera espira activa o en el gancho, a partir de una raya o una picadura.",
               "**Corrosión**: quita sección y hace picaduras donde nacen grietas.",
               "**Relajación (asentamiento)**: con el tiempo y el calor pierde longitud libre y fuerza. Con **más temperatura**, un muelle de compresión hace **menos fuerza** a la misma longitud.",
               "**Sobrecarga**: se queda deformado si se pasa del límite elástico o se lleva **a bloque** (espiras juntas).",
               "**Pandeo**: en muelles de compresión largos sin guía.",
               "**Fragilización por hidrógeno**.",
               "La **vida útil** se mide en **ciclos**. Si se pasa → pierde rigidez o rompe por fatiga. Un muelle que trabaja en ambiente corrosivo debería cambiarse."],
        key: "La **fatiga** es la causa principal de fallo de un muelle." },
      { t: "mc", q: "¿Cuál es la causa principal de rotura de los muelles?", o: ["La fatiga","La sobrecarga estática","El pandeo lateral"], a: 0, hint: "Los muelles trabajan con cargas **repetidas**." },
      { h: "Inspección y mantenimiento",
        list: ["**Identificar** el P/N según el **IPC**: nunca un muelle «que se parezca».",
               "**Visual**: corrosión, grietas, espiras deformadas o que se tocan, ganchos gastados, recubrimiento dañado.",
               "**Medidas**: **longitud libre** y que esté perpendicular.",
               "**Prueba de carga**: con una carga calibrada, la longitud tiene que cambiar lo que diga el AMM/CMM.",
               "Fuera de límites → **cambiarlo** y anotarlo.",
               "**Un muelle no se repara**: no se endereza, no se calienta, no se cortan espiras, no se estira."],
        key: "Muelle fuera de límites → **cambiarlo** (siempre el P/N del **IPC**)." },
      { t: "tf", s: "Si un muelle de tracción ha perdido longitud libre, se puede estirar para recuperarla.", v: false, hint: "Un muelle fuera de límites se **cambia**." }
    ],
    ex: [
      { t: "match", pairs: [["Fatiga","Causa principal de rotura"],["Relajación","Pierde longitud y fuerza"],["Pandeo","Compresión larga sin guía"],["Fuera de límites","Sustituir según IPC"]] }
    ]
  }
];
