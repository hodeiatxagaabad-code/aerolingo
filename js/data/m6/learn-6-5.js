// Lecciones 6.5 Elementos de fijación. Fuente: M06T EFAV cap. 5 y presentaciones M6_05_01 a M6_05_04.
// Cubre: uniones, fundamento del tornillo, nomenclatura, roscas, designación y ajuste (5.1); pernos, tuercas, par, tornillos (5.2);
// pasadores, arandelas, frenado, snaprings, cierres rápidos, reparación de agujeros (5.3); remaches y fijaciones especiales (5.4).
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["6.5"] = [
  {
    id: "6.5-1", title: "Tipos de unión", subs: ["6.5.1"], kw: "unión|enlace|fuerza|forma|material|desmontable|permanente|móvil", nq: 3,
    cards: [
      { h: "Tres principios de enlace", img: "img/m6/principios-enlace.jpg", cap: "Uniones de fuerza (atornillada), de forma (remachada) y de material (soldada)",
        list: ["**De fuerza**: el **rozamiento** entre superficies las sujeta (atornillado, roblonado, acuñado, prensado, contracción, expansión). Las fuerzas de fuera tienen que ser menores que ese rozamiento.",
               "**De forma**: las piezas **encajan** entre sí por su forma (remachado, pasadores, chavetas, rebordeado, plegado, encajado).",
               "**De material**: las fuerzas entre moléculas las **pegan** (adherencia y cohesión): soldadura blanda y fuerte, pegado."],
        key: "Tres formas de unir: **por fuerza** (rozamiento), **por forma** (encaje) y **por material** (soldar o pegar)." },
      { h: "Móviles o fijas; desmontables o permanentes",
        list: ["**Móviles**: las piezas pueden moverse entre sí dentro de unos límites (bisagras, husillo y tuerca).",
               "**Fijas desmontables**: se sueltan sin romper nada y todo se puede volver a usar. Para piezas que se reparan o cambian a menudo.",
               "**Fijas permanentes**: solo se sueltan rompiendo la unión. Son **más seguras** porque no se aflojan, y **más baratas**."],
        key: "**Desmontable**: se suelta sin romper nada. **Permanente**: solo rompiendo, pero **no se afloja** y es más barata." },
      { t: "mc", q: "Un remache es un enlace de:", o: ["Forma, y una unión permanente","Fuerza, y una unión desmontable","Material, y una unión móvil"], a: 0, hint: "El remache sujeta por su **forma**, y no se desmonta sin destruirlo." },
      { t: "tf", s: "La soldadura y el pegado son enlaces de material.", v: true, hint: "Unen por el propio **material**." }
    ],
    ex: [
      { t: "match", pairs: [["Enlace de fuerza","Rozamiento"],["Enlace de forma","Geometría de las piezas"],["Enlace de material","Adherencia y cohesión"],["Unión permanente","Se rompe para deshacerla"]] }
    ]
  },
  {
    id: "6.5-2", title: "El tornillo: plano inclinado", subs: ["6.5.1"], kw: "plano inclinado|paso|autobloque|filete|fijación|móvil|portante", nq: 3,
    cards: [
      { h: "Un plano inclinado enrollado", img: "img/m6/plano-inclinado.jpg", cap: "Del plano inclinado a la rosca",
        b: ["La rosca es un **plano inclinado enrollado** alrededor de un cilindro: un lado es la vuelta del cilindro y el otro, el **paso P**.",
            "Al apretar, la fuerza se divide en dos: **F_A**, que intenta hacer bajar la tuerca, y **F_N**, que aprieta los flancos de la rosca.",
            "En una rosca de **dos filetes**, el tornillo avanza **dos pasos** por cada vuelta."],
        key: "**Paso pequeño** → F_A pequeña y F_N grande → **no se afloja sola**: rosca de **fijación**. **Paso grande** → puede aflojarse sola: rosca **móvil**." },
      { t: "mc", q: "¿Por qué una rosca de paso fino se usa para fijación?", o: ["Es autobloqueante por el gran apriete entre flancos","Avanza más por cada vuelta que se da","Necesita menos par de apriete para cerrarla"], a: 0, hint: "Paso fino = rosca **poco inclinada**." },
      { h: "Para qué sirve cada tornillo",
        list: ["**De fijación**: unión fuerte y/o estanca que se puede desmontar (tapas, bridas, culatas).",
               "**Móvil**: convierte el giro en avance en línea recta (tornillo de banco, husillos).",
               "**Portante**: unión provisional para levantar piezas pesadas con grúa (**cáncamo**).",
               "Unión **directa**: las propias piezas llevan la rosca (una bombilla). **Indirecta**: con tornillo, tuerca y arandela."],
        key: "Tornillo **de fijación**, **móvil** (giro → avance) o **portante** (cáncamo para la grúa)." },
      { t: "tf", s: "Una rosca de varios filetes tiene varios comienzos de rosca.", v: true, hint: "Varios filetes = varias **entradas**." }
    ],
    ex: [
      { t: "match", pairs: [["Paso pequeño","Rosca de fijación"],["Paso grande","Rosca móvil"],["Cáncamo","Tornillo portante"],["Husillo de banco","Tornillo móvil"]] }
    ]
  },
  {
    id: "6.5-3", title: "Nomenclatura y calidades", subs: ["6.5.1"], kw: "pasante|prisionero|tapón|ajuste|clase de resistencia|8\\.8|DIN 267|tuerca|profundidad", nq: 4,
    cards: [
      { h: "Partes y tipos", img: "img/m6/esparrago.jpg",
        b: "Partes: **cabeza**, superficie de asiento, **vástago**, rosca, punta, **longitud de agarre (grip)** = la **parte lisa del vástago, sin rosca**, longitud roscada y total. En la rosca: **cresta, filete y fondo (raíz)**.",
        list: ["**Con cabeza**: los más usados. Pueden ir **pasantes**, **de ajuste** (también hacen de pasador y aguantan cortadura) o roscados en la pieza.",
               "**Espárragos (pasadores roscados)**: un extremo va fijo en la bancada; para soltar basta con quitar la tuerca. Cuanto más **blando** es el material de la bancada, **más hondo** se rosca: acero 1·d, fundición 1,25·d, aluminio 2·d, metal blando 2,5·d.",
               "**Prisioneros**: roscados en toda su longitud, con ranura o hexágono hembra; sujetan piezas en su posición.",
               "**Tapones**: cierran agujeros que ya no hacen falta.",
               "Herramienta según la cabeza: hexagonal o cuadrada → **llave fija**; semiesférica o avellanada → destornillador; **cilíndrica con hexágono por dentro → llave Allen**."],
        key: "El **grip** es la parte **lisa del vástago**, sin rosca." },
      { t: "mc", q: "Un espárrago va roscado en una carcasa de aluminio. ¿Qué profundidad de roscado necesita?", o: ["2 veces el diámetro","1 vez el diámetro","0,5 veces el diámetro"], a: 0, hint: "El aluminio es **blando**." },
      { h: "Clases de resistencia (DIN 267)",
        tabla: {"cols":["Clase","Rm mín. (N/mm²)","Límite elástico mín. (N/mm²)","Material"],"rows":[["4.6 · 4.8","400","240 · 320","Bajo o medio carbono"],["5.6 · 5.8","500","300 · 400","Bajo o medio carbono"],["6.8","600","480","Bajo o medio carbono"],["**8.8** · 9.8","800 · 900","640 · 720","Medio carbono **templado**"],["**10.9**","1000","900","Medio carbono con aditivos (B, Mn, Cr) o aleado, templado"],["12.9","1200","1080","Acero **aleado** templado"]]},
        b: ["En el tornillo van **dos números separados por un punto**. 1.º × 100 = **resistencia mínima a tracción**; 1.º × 2.º × 10 = **límite elástico** mínimo.",
            "Ej.: **3.6** → 300 N/mm² y 180 N/mm². **10.9** → 1000 N/mm² y **900 N/mm²**. Más de **600 N/mm²** = tornillo de alta resistencia.",
            "En la tuerca va **un solo número** × 100 (desde la clase 8 llevan marca).",
            "Ejecuciones **media (m)**, **embasta (mg)** y **basta (g)**: dicen **la tolerancia y el acabado**."],
        key: "Clase 10.9: **10 × 100** = 1000 N/mm² de rotura y **10 × 9 × 10** = 900 N/mm² de límite elástico." },
      { t: "tf", s: "Un tornillo de clase 8.8 tiene un límite elástico mínimo de 640 N/mm².", v: true, e: "8 × 8 × 10 = 640 N/mm²; resistencia a tracción 8 × 100 = 800 N/mm².", hint: "Re = 8 × 100 × 0,8." },
      { h: "Seguros",
        list: ["**De forma** (los más seguros): chapa de seguridad, **tuerca almenada con pasador**.",
               "**De fuerza** (por rozamiento; más rápidos pero menos seguros): anillo y arandela elásticos, **contratuerca**, inserto de plástico, tuerca de seguridad.",
               "**De material**: **adhesivo microencapsulado** en la rosca. Al enroscar se rompen las cápsulas y se endurece. **Solo vale una vez**.",
               "Nunca alargar la llave con un tubo. Si hay par especificado, **llave dinamométrica**."],
        key: "Seguros **de forma** (los más seguros), **de fuerza** (por rozamiento) y **de material** (adhesivo, **una sola vez**)." }
    ],
    ex: [
      { t: "match", pairs: [["Espárrago","Extremo fijo en la bancada"],["Prisionero","Roscado entero, sin cabeza"],["Tuerca almenada + pasador","Seguro de forma"],["Contratuerca","Seguro de fuerza"]] },
      { t: "fill", s: "En la clase 3.6, la resistencia mínima a tracción es de ___ N/mm².", o: ["300","180","36"], a: 0, hint: "Primer número × 100." }
    ]
  },
  {
    id: "6.5-4", title: "Formas y designación de roscas", subs: ["6.5.1"], kw: "métrica|Whitworth|trapezoidal|sierra|redonda|M 12|Tr|izquierdas|NC|NF|UNC|UNF|clase", nq: 4,
    cards: [
      { h: "Cómo se clasifican", img: "img/m6/rosca-derechas-izquierdas.jpg", cap: "Rosca a derechas (se aprieta en sentido horario) y a izquierdas (antihorario)",
        list: ["Por uso: **de fijación** o **móviles**.",
               "Por la forma del perfil: **triangular, trapezoidal, diente de sierra o redonda**.",
               "Exteriores o interiores; **a derechas** o **a izquierdas** (estas se aprietan girando en sentido **antihorario**); de uno o varios filetes; paso **normal** o **fino**.",
               "**Paso**: distancia a lo largo del eje entre dos crestas seguidas."],
        key: "**Paso** = distancia entre dos crestas seguidas. La rosca **a izquierdas** se aprieta en sentido **antihorario**." },
      { h: "Roscas de fijación y de movimiento", img: "img/m6/perfiles-rosca.jpg", cap: "Perfiles de rosca: métrica ISO, métrica fina, Whitworth para tubos, trapezoidal, diente de sierra y redonda",
        list: ["**Métrica ISO (DIN 13)**, ej. **M 12**: la más usada.",
               "**Métrica fina**, ej. **M 10 × 1**: para tubos de pared fina; se afloja menos.",
               "**Whitworth para tubos (DIN 259)**, ej. **R 1**: estanca. La medida es el **diámetro interior** del tubo en pulgadas.",
               "**Trapezoidal (Tr 36 × 6)**: grandes cargas a lo largo del eje que **van y vienen** (husillos de máquina).",
               "**Diente de sierra (S 40 × 6)**: grandes cargas **en un solo sentido** (prensas).",
               "**Redonda (Rd)**: uniones bastas con suciedad o calor (enganches de vagón)."],
        key: "**Métrica ISO** (M 12): la más usada. **Fina**: se afloja menos. **Trapezoidal**: husillos con grandes cargas." },
      { t: "mc", q: "¿Qué rosca se usa para grandes cargas axiales en un solo sentido?", o: ["Diente de sierra","Trapezoidal","Métrica fina"], a: 0, hint: "La forma de **sierra** resiste en un solo sentido." },
      { h: "Roscas americanas y clases de ajuste",
        b: ["Series **NC/NF** (American National) y **UNC/UNF** (Unified). La National tiene **más hilos por pulgada**: en 1\", **1-14 NF** frente a **1-12 UNF**.",
            "Clases de ajuste: **1 holgado** (la tuerca baja con los dedos, ej. la **palomilla**), **2 libre**, **3 medio**, **4 cerrado** y **5 apretado** (estas dos, con llave de principio a fin).",
            "**Pernos de avión: rosca fina, clase 3. Tornillos: clase 2 o 3.**",
            "Los diámetros de 1/4\" o menos (salvo el AN3) se dan con **números del 0 al 12**. Nº 10 de rosca fina: **32 hilos**. **Nº 5 NF: 44 hilos y Ø 0,125\"** (broca nº 25 para el cuerpo y nº 38 para el macho)."],
        key: "Clases de ajuste de **1 (holgado) a 5 (apretado)**. Pernos de avión: **rosca fina, clase 3**." },
      { t: "tf", s: "Una tuerca de palomilla tiene típicamente un ajuste de clase 1.", v: true, hint: "Se aprieta a **mano**: ajuste holgado." }
    ],
    ex: [
      { t: "match", pairs: [["M 10 × 1","Métrica fina"],["Tr 36 × 6","Trapezoidal"],["R 1","Whitworth para tubos"],["Clase 3","Pernos de avión"]] },
      { t: "fill", s: "Un perno de 1\" en serie NF tiene ___ hilos por pulgada.", o: ["14","12","8"], a: 0, hint: "Es el mismo número que en la rosca \"1-14 NF\"." }
    ]
  },
  {
    id: "6.5-5", title: "Pernos AN: el código", subs: ["6.5.2"], kw: "AN3|AN4|AN5|AN6|código|grip|DD|C|A\\b|H|longitud|diámetro|1/16|1/8", nq: 5,
    cards: [
      { h: "Diámetro y longitud", img: "img/m6/perno-longitud-grip.jpg", cap: "Longitud, grip (agarre) y diámetro de un perno",
        b: ["Pernos estructurales **AN3 a AN20**. El número tras AN = **diámetro en 1/16\"**; el número tras el guion = **largo en 1/8\"**.",
            "**AN4-7** → 4/16 = **1/4\"** de diámetro y **7/8\"** de largo.",
            "Las longitudes van en **octavos solo hasta 7/8**; después se cuenta en pulgadas y octavos. Por eso tras -7 viene **-10 = 1\"** (no hay -8 ni -9): -14 = 1 4/8 = **1½\"**, -22 = **2¼\"**.",
            "**Grip** = largo de la parte **sin rosca**. El largo total se mide desde debajo de la cabeza hasta la punta."],
        key: "AN4-7: **4/16\" = 1/4\"** de diámetro y **7/8\"** de largo. Tras **-7 viene -10** (= 1\")." },
      { t: "mc", q: "¿Qué medidas tiene un perno AN5-14?", o: ["5/16\" de diámetro y 1½\" de largo","5/8\" de diámetro y 14/16\" de largo","5/32\" de diámetro y 1,4\" de largo"], a: 0, hint: "Diámetro = 5/16\"; longitud: 1\" + 4/8\"." },
      { h: "Letras del código",
        list: ["Sin letra: **acero al níquel cadmiado** (lo normal).",
               "**C**: acero **resistente a la corrosión** (AN4C6).",
               "**DD**: aleación de aluminio **2024** (AN4DD6).",
               "**A** detrás del largo: vástago **sin taladrar** (sin agujero para pasador). Sin A → taladrado.",
               "**H** detrás del diámetro: **cabeza taladrada** para frenar con alambre (AN6H34A)."],
        b: "En la cabeza: **asterisco** = AN estándar; **triángulo** = tolerancia cerrada.",
        key: "**C**: inoxidable · **DD**: aluminio 2024 · **A** detrás: **sin taladrar** · **H**: cabeza taladrada." },
      { h: "Restricciones",
        list: ["**Prohibido** usar en estructura pernos de aluminio o de acero aleado **más pequeños que AN3**.",
               "Los de aluminio no se ponen donde se desmonta a menudo (se estropea la rosca).",
               "Tuercas de aluminio con pernos de acero a cortadura: solo en **aviones terrestres**, **nunca en hidroaviones** (corrosión)."],
        key: "En estructura, **nada más pequeño que AN3** ni pernos de aluminio que se desmonten a menudo." },
      { t: "tf", s: "El perno AN6C12A es de acero resistente a la corrosión, 3/8\" de diámetro, 1¼\" de largo y sin taladrar.", v: true, hint: "C = material; 12 = 1\" + 2/8\"; A = sin taladrar." }
    ],
    ex: [
      { t: "match", pairs: [["C","Acero resistente a la corrosión"],["DD","Aluminio 2024"],["A","Vástago sin taladrar"],["H","Cabeza taladrada"]] },
      { t: "fill", s: "En AN4-7, el 4 indica un diámetro de ___.", o: ["1/4\"","4/32\"","4 mm"], a: 0, hint: "Diámetro en dieciseisavos: 4/16." }
    ]
  },
  {
    id: "6.5-6", title: "Otros pernos e instalación", subs: ["6.5.2"], kw: "AN73|AN74|tolerancia cerrada|AN173|clevis|AN21|llave interna|MS20004|ojo|AN42|IDA|instala", nq: 4,
    cards: [
      { h: "Familias de pernos", img: "img/m6/familias-pernos.jpg", cap: "Perno de tolerancia cerrada (triángulo), clevis y de ojo",
        list: ["Siglas: **AN** Air Force-Navy, **MS** Military Standard, **NAS** National Aircraft Standard.",
               "**AN3-AN20** hexagonales (tolerancia del AN3: **+0,0000 −0,0025 in**).",
               "**AN73/AN74** (MS20073/74): de **motor**, cabeza gruesa **taladrada**. AN73 rosca **fina**, AN74 **gruesa**. El primer guion = diámetro en 1/16\" (AN73-03 = 3/16\").",
               "**AN173 a AN186**: **tolerancia cerrada** (+0,000 −0,0005\"), marca de **triángulo**. Para uniones con **golpeteo** o **remachadas y atornilladas a la vez**. Sin cadmio: se protegen con **grasa**.",
               "**AN21 a AN36 clevis**: cabeza **abombada** con ranura, poca rosca y una muesca → **solo cortadura**, grip largo. Diámetro **y largo en 1/16\"** (AN29-20 = 9/16\" × 1¼\"). En los mandos de cables.",
               "**MS20004 a MS20024 de llave interna (Allen)**: **mucha tracción** (bancadas de motor). Avellanar en acero; en aluminio, arandela **MS20002C**. **Nunca** se cambian por AN.",
               "**AN42 a AN49 de ojo**: para cargas de **tracción**; sujetan horquillas de tensor y grilletes de cables."],
        key: "**AN** Air Force-Navy · **MS** Military Standard · **NAS** National Aircraft Standard. **Triángulo** = tolerancia cerrada." },
      { t: "mc", q: "¿Qué perno se usa para unir el terminal de un cable a un guiñol que debe pivotar?", o: ["Perno clevis AN21-AN36","Perno de llave interna MS20004","Perno de motor AN73"], a: 0, hint: "Un perno que trabaja como **pasador**." },
      { h: "Instalar bien un perno",
        list: ["El **grip** tiene que ser igual al espesor de las piezas. Algo más largo → se compensa con **arandelas**. Mucho más corto → la rosca queda dentro del material y la unión es débil.",
               "Arandela bajo la cabeza y bajo la tuerca; en aluminio o magnesio, **arandelas de aluminio**.",
               "Cabeza **arriba o hacia delante**: regla **IDA** (*Inboard, Down, Aft*): el perno entra hacia dentro, hacia abajo o hacia atrás, para que no se caiga si se pierde la tuerca.",
               "Comprobar el **recorrido completo** del guiñol antes de dar por libre un cable."],
        key: "Grip **igual al espesor** de las piezas. Cabeza **arriba, hacia delante o hacia dentro** (regla IDA)." },
      { t: "tf", s: "Un perno de llave interna puede sustituirse por un AN estándar del mismo diámetro.", v: false, hint: "Los de llave interna son **mucho más** resistentes." }
    ],
    ex: [
      { t: "match", pairs: [["AN73","Motor, rosca fina"],["AN173","Tolerancia cerrada"],["AN21-AN36","Clevis, solo cortadura"],["MS20004","Llave interna, alta tracción"]] }
    ]
  },
  {
    id: "6.5-7", title: "Tuercas no autoblocantes", subs: ["6.5.2"], kw: "AN310|AN320|AN315|AN316|AN340|AN345|AN355|AN360|AN350|almenada|palomilla|contratuerca", nq: 4,
    cards: [
      { h: "Toda tuerca necesita un seguro", img: "img/m6/tipos-tuercas.jpg", cap: "Tuercas aeronáuticas",
        b: "Las tuercas **no autoblocantes** no se sujetan solas: necesitan un **pasador**, una **contratuerca** o una **arandela de bloqueo**.",
        key: "Una tuerca **no autoblocante** siempre necesita un **seguro** (pasador, contratuerca o arandela)." },
      { h: "El catálogo",
        list: ["**AN310 almenada (castle)**: rosca fina clase 3, para tracción y cortadura, con pasador. **C** = inox, **D** = aluminio (AN310D-6).",
               "**AN320 almenada de cortadura**: más **delgada**, solo para cortadura en **pernos clevis**.",
               "**AN315 lisa**: sin almenas; necesita **arandela de muelle**. Rosca a **derechas (R)** o **izquierdas (L)**.",
               "**AN316 contratuerca**: una segunda tuerca apretada contra la primera.",
               "**AN340** (rosca gruesa) y **AN345** (fina): para **tornillos mecanizados**; B = latón, DD = aluminio.",
               "**AN355** ranurada y **AN360** lisa (negra): **solo para motor**, no para la célula.",
               "**AN350 palomilla**: se quita **sin herramientas**; ajuste **holgado, clase 1** (el manual también la cita como clase 2)."],
        key: "**AN310** almenada (tracción y cortadura) · **AN320** solo cortadura · **AN315** lisa · **AN316** contratuerca." },
      { t: "mc", q: "¿Qué tuerca se usa con un perno clevis a cortadura y pasador?", o: ["AN320 almenada de cortadura","AN310 almenada normal","AN360 lisa de motor"], a: 0, hint: "El clevis va a **cortadura**: tuerca fina y con almenas." },
      { t: "tf", s: "Las tuercas AN355 y AN360 están aprobadas para la estructura del avión.", v: false, e: "Son tuercas de motor, no aprobadas para la célula.", hint: "AN355 y AN360 son de **motor**." }
    ],
    ex: [
      { t: "match", pairs: [["AN310","Almenada"],["AN315","Lisa"],["AN316","Contratuerca"],["AN350","Palomilla"]] },
      { t: "fill", s: "La letra L en una tuerca AN315C-4L indica rosca a ___.", o: ["izquierdas","lado largo","latón"], a: 0, hint: "L = **left**." }
    ]
  },
  {
    id: "6.5-8", title: "Autoblocantes, anclajes y par", subs: ["6.5.2"], kw: "autoblocante|AN365|AN363|AN364|nylon|250|anclaje|Tinnerman|par|torque|dinamométric", nq: 5,
    cards: [
      { h: "Tuercas autoblocantes", img: "img/m6/tuercas-autoblocantes.jpg", cap: "Tuercas autoblocantes de nylon (AN365, AN364) y metálicas (AN363)",
        list: ["**AN365 de nylon**: lleva un aro de nylon con el agujero algo más pequeño que la rosca, que la agarra. Se puede reutilizar mientras **no se pueda roscar con la mano**. **Nunca pasarle un macho**.",
               "**Límite del nylon: 250 °F (≈121 °C)**. Más calor → **todo metal (AN363)**: su extremo estrechado (ranurado y cerrado u ovalado) agarra la rosca.",
               "**AN364**: autoblocante **de cortadura**, de perfil bajo y todo metal; para clevis sin taladrar.",
               "El número tras el guion dice **diámetro e hilos por pulgada**: **-524** = 5/16\" con 24 hilos."],
        key: "**AN365** de nylon: hasta **250 °F**. Con más calor, **toda metal (AN363)**. Nunca pasarle un macho." },
      { h: "Reglas de montaje",
        list: ["Tiene que asomar todo el **chaflán** del perno; si no tiene chaflán, **de 1 a 3 hilos**. Si asoman más de 3, puede hacer tope: perno más corto o **arandela**.",
               "Con pernos **taladrados**, solo si el perno es de **5/16\" o más** y el agujero está achaflanado y sin rebabas.",
               "**No** se usan donde el perno o la tuerca **giran**. Sí en poleas y rodamientos si la pista interior va apretada a la estructura."],
        key: "Tiene que asomar **todo el chaflán** (o 1 a 3 hilos). **No** se usan donde el perno o la tuerca **giran**." },
      { t: "mc", q: "En una zona a 300 °F, ¿qué tuerca autoblocante se usa?", o: ["Una todo metal tipo AN363","Una de nylon AN365","Una de cortadura AN320"], a: 0, hint: "A 300 °F el nylon no aguanta." },
      { h: "Tuercas de anclaje y Tinnerman", img: "img/m6/tuercas-anclaje.jpg", cap: "Tuercas de anclaje",
        list: ["**De anclaje (nut plate)**: van remachadas a la estructura, para paneles de inspección. Hay **flotantes** (se alinean solas con el tornillo) y **en serie (gang)** dentro de un canal.",
               "**Tinnerman**: de chapa estampada, baratas. Para instrumentos se hacen de **latón** con jaula de **bronce fosforoso** (no interfieren con el magnetismo). Las de **tipo U**, en los capós."],
        key: "**De anclaje**: remachadas a la estructura (paneles). **Tinnerman**: de chapa, baratas." },
      { h: "Par de apriete",
        b: ["La fuerza de la unión depende de la **precarga** (lo que estira el perno al apretar). Con mucho par se daña la rosca; con poco, la unión aguanta cargas de más. Valores en los manuales o en la **AC 43.13-1B**, para rosca **limpia y seca**.",
            "Con tuercas autoblocantes: medir el **par que hace falta para girarla** antes de que apoye y **sumarlo** al par recomendado."],
        key: "Mandan la **precarga** y el **par**. Con autoblocante: **sumar** el par que cuesta girarla antes de que apoye." },
      { t: "tf", s: "Se puede pasar un macho de roscar por una tuerca de nylon para que entre más fácil.", v: false, hint: "El macho **destruye** el inserto." }
    ],
    ex: [
      { t: "match", pairs: [["AN365","Nylon, hasta 250 °F"],["AN363","Todo metal"],["AN364","Autoblocante de cortadura"],["Tinnerman de latón","Montar instrumentos"]] },
      { t: "fill", s: "Si el perno no tiene chaflán, deben asomar de 1 a ___ hilos por la autoblocante.", o: ["3","6","10"], a: 0, hint: "Pocos hilos, como máximo **unos pocos**." }
    ]
  },
  {
    id: "6.5-9", title: "Tornillos de avión", subs: ["6.5.2"], kw: "tornillo|fillister|truss|estructural|AN502|AN503|MS24694|autorroscante|MS35265|MS24693", nq: 4,
    cards: [
      { h: "Tornillo frente a perno",
        b: ["Comparados con los pernos, los tornillos suelen ser de **material menos resistente**, con ajuste **más holgado** (clase 2) y cabeza para destornillador.",
            "Hay tres familias: **mecanizados** (los más usados), **estructurales** y **autorroscantes**."],
        key: "Frente al perno, el tornillo: **menos resistente**, ajuste **clase 2** y **cabeza para destornillador**." },
      { h: "Mecanizados (machine screws)", img: "img/m6/tornillos-mecanizados.jpg", cap: "Tornillos de cabeza fillister, redonda, truss y avellanada de 100° y 82°",
        b: "Tienen rosca en **todo el vástago**. Carenados, tapas, abrazaderas.",
        list: ["**Fillister**: cabeza ranurada y **taladrada** (MS35265 gruesa, MS35266 fina).",
               "**Cabeza plana** avellanada de **100°** (MS24693; la **MS24693S** es de acero al carbono cadmiado) o de **82°** (AN505 / MS35109).",
               "**Redonda** MS35206 (de latón: MS35214, para instrumentos).",
               "**Truss (seta)** AN526: cabeza grande para **chapa fina**.",
               "Un tornillo de 1/4\" de rosca fina tiene **28 hilos por pulgada (1/4-28)**."],
        key: "Mecanizados: **rosca en todo el vástago**. Carenados, tapas y abrazaderas." },
      { t: "mc", q: "¿Qué tornillo tiene una cabeza grande para sujetar bien chapa fina?", o: ["El de cabeza truss (AN526)","El fillister (MS35265)","El de cabeza plana de 100°"], a: 0, hint: "Busca la cabeza **más ancha**." },
      { h: "Estructurales y autorroscantes", img: "img/m6/tornillos-autorroscantes.jpg", cap: "Tornillos autorroscantes",
        list: ["**Estructurales**: de acero aleado tratado, con **grip definido** y **la misma resistencia a cortadura que un perno**. Fillister con **cruz** (AN502 gruesa, AN503 fina), plana con **X** (MS24694) y con arandela.",
               "**Autorroscantes**: rosca gruesa que se hace su propio camino en chapa fina, plástico o contrachapado. **Tipo A** punta afilada; **tipo B** punta roma y rosca algo más fina."],
        key: "**Estructurales**: tan resistentes a cortadura como un perno. **Autorroscantes**: se hacen su propia rosca." },
      { t: "tf", s: "Un tornillo estructural tiene la misma resistencia a cortadura que un perno del mismo tamaño.", v: true, hint: "El estructural es tan fuerte como un **perno**." }
    ],
    ex: [
      { t: "match", pairs: [["Fillister","Cabeza taladrada"],["Truss","Chapa fina"],["X en la cabeza","Estructural plano"],["Tipo A","Autorroscante de punta afilada"]] }
    ]
  },
  {
    id: "6.5-10", title: "Pasadores y arandelas", subs: ["6.5.3"], kw: "pasador|roll pin|clevis pin|cotter|aleta|cónico|taper|arandela|AN960|AN970|AN935|AN936|MS20002", nq: 4,
    cards: [
      { h: "Pasadores (pins)",
        list: ["**Elástico (roll pin)**: chapa de muelle enrollada; se aprieta al meterlo y se sujeta empujando contra el agujero. Para articulaciones que no se desmontan (asientos). Se saca con botador.",
               "**De horquilla (clevis pin)**: bisagras de los mandos. Cabeza **arriba**, con arandela y **pasador de aleta**.",
               "**De aleta (cotter pin)**: frena las tuercas almenadas. Lo **preferido**: una pata sobre la punta del perno y otra hacia abajo sobre una cara de la tuerca. Alternativa: girado 90° y las patas alrededor de las almenas.",
               "**Cónico** AN385 (liso, en agujero escariado Morse) y AN386 (roscado): cortadura **sin holgura**.",
               "**Nunca** apretar de más la tuerca para que coincida el agujero: poner **arandelas**."],
        key: "**Roll pin** (elástico), **clevis pin** (cabeza **arriba**) y **cotter pin** (frena las tuercas almenadas)." },
      { t: "mc", q: "La almena no coincide con el agujero del perno al par correcto. ¿Qué se hace?", o: ["Añadir o cambiar arandelas","Apretar más hasta alinearla","Aflojar hasta el agujero anterior"], a: 0, hint: "Nunca se pasa del par ni se afloja: se **suplementa**." },
      { h: "Arandelas", img: "img/m6/arandela-an936.jpg",
        list: ["**Planas AN960**: superficie lisa y ajustar el grip. La **AN960L** es ligera (la mitad de gruesa), para alinear las almenas. **AN970**, de gran superficie, para **madera**.",
               "**De bloqueo**: **AN935 partida** y **AN936 dentada** (shakeproof), en uniones no críticas.",
               "**Especiales**: **MS20002C avellanada** bajo pernos de llave interna; **de acabado** (cara avellanada para tornillos enrasados; sujetan **tapicería y paneles**); **con lengüeta (keyed)**, para **impedir que gire cuando no se puede frenar con alambre**."],
        key: "**AN960** plana · **AN935** partida y **AN936** dentada, de bloqueo, solo en **uniones no críticas**." },
      { t: "tf", s: "Las arandelas AN970 de gran superficie se usan en estructuras de madera.", v: true, hint: "La madera es **blanda**: necesita mucho apoyo." }
    ],
    ex: [
      { t: "match", pairs: [["AN960L","Arandela ligera"],["AN935","Bloqueo partida"],["AN936","Bloqueo dentada"],["MS20002C","Avellanada para llave interna"]] }
    ]
  },
  {
    id: "6.5-11", title: "Frenado con alambre", subs: ["6.5.3"], kw: "alambre|frenado|safety|tensor|pigtail|doble|simple|snapring|conector", nq: 5,
    cards: [
      { h: "El método más seguro",
        b: ["Une dos o más piezas de forma que, si una intenta aflojarse, el alambre **tira de ella para apretarla**.",
            "**Doble trenzado**: el más común. **Alambre simple**: tornillos pequeños muy juntos, sistemas eléctricos y sitios de difícil acceso."],
        list: ["Pernos muy separados: **3 como máximo** en serie. Muy juntos: los que alcance un alambre de **24\"**.",
               "Primero se da el **par** y se alinean los agujeros. Nunca pasarse ni aflojar para alinear.",
               "**Conectores eléctricos**: alambre lo más corto posible, tirando en sentido de apriete.",
               "Tapones de aceite y grifos: al tornillo fillister o a la oreja más cercana."],
        key: "El frenado con alambre es **el método más seguro**: si una pieza se afloja, **el alambre la aprieta**." },
      { h: "Reglas generales",
        list: ["**Coleta (pigtail)** de **¼ a ½\"** (3 a 6 vueltas), doblada para que no se enganche.",
               "Alambre **nuevo** cada vez.",
               "Tuerca almenada: apretar al **mínimo del rango** de par y seguir hasta que coincidan los agujeros.",
               "Tenso, pero sin que la vibración o el manejo lo rompan. El tirón, **siempre en sentido de apriete**.",
               "Trenzas apretadas y uniformes. El **lazo** alrededor de la cabeza va **hacia abajo**.",
               "En los **tensores**, mínimo **cuatro vueltas** alrededor del vástago."],
        key: "Alambre **nuevo cada vez**, coleta de **¼ a ½\"** y el tirón **siempre en sentido de apriete**." },
      { t: "mc", q: "¿Cuántos pernos muy separados pueden frenarse en serie con doble trenzado?", o: ["Tres como máximo","Seis como máximo","Los que quepan en 24\""], a: 0, hint: "Con pernos separados, la serie es **corta**." },
      { h: "Tensores",
        list: ["Los modernos llevan **clip de bloqueo**; los antiguos, alambre.",
               "**Doble envoltura** (la preferida) o **simple**. Tras pasar por el cuerpo, los extremos se **doblan hacia lados opuestos** y se dan **4 vueltas o más** alrededor del vástago.",
               "Una vez frenado, no deben quedar **más de 3 hilos** fuera del cuerpo del tensor.",
               "Grosor del alambre según el cable: 0,020\" (1/16), 0,040\" y 0,057\" para cables gruesos."],
        key: "Tensor frenado: **no más de 3 hilos** fuera del cuerpo. La **doble envoltura** es la preferida." },
      { h: "Anillos elásticos (snaprings)", img: "img/m6/snapring.jpg",
        b: ["Anillos templados que entran en una ranura. Se ponen y quitan con alicates específicos y se reutilizan si conservan su forma.",
            "**Exteriores** (en ejes): se pueden frenar con alambre. **Interiores**: **nunca** se frenan."],
        key: "Anillos **exteriores** se pueden frenar con alambre; los **interiores, nunca**." },
      { t: "tf", s: "Un snapring interior se asegura con alambre de frenado.", v: false, hint: "Solo los **exteriores** pueden frenarse." }
    ],
    ex: [
      { t: "match", pairs: [["Pigtail","¼-½\", 3-6 vueltas"],["Doble trenzado","Método más común"],["Tensor","≥4 vueltas al vástago"],["Snapring exterior","Puede frenarse"]] },
      { t: "fill", s: "El alambre de frenado debe ser ___ en cada aplicación.", o: ["nuevo","engrasado","reutilizado"], a: 0, hint: "**Nunca** se aprovecha el alambre anterior." }
    ]
  },
  {
    id: "6.5-12", title: "Cierres rápidos y reparar agujeros", subs: ["6.5.3"], kw: "Dzus|Airloc|Camloc|cuarto de vuelta|Heli-Coil|Acres|inserto|casquillo", nq: 4,
    cards: [
      { h: "Cierres de cuarto de vuelta", img: "img/m6/dzus.jpg",
        list: ["**Dzus**: **perno** (stud), **arandela/ojal** (grommet, de aluminio) y **muelle** de acero cadmiado. **¼ de vuelta a derechas** lo cierra: se nota **un clic al pasar el resalte** y las ranuras quedan alineadas.",
               "Marcas del Dzus: **diámetro en 1/16\"** y **largo en centésimas de pulgada** (de la cabeza al agujero del muelle). Cabezas: palomilla, enrasada u oval.",
               "**Airloc**: perno con un **pasador transversal** que cae en una muesca de un receptáculo de chapa de muelle.",
               "**Camloc**: perno con muelle y pasador dentro de una carcasa; receptáculo de acero estampado."],
        key: "Dzus: **¼ de vuelta** a derechas lo cierra, con un **clic**." },
      { t: "mc", q: "En un perno Dzus, ¿en qué unidad se indica la longitud?", o: ["En centésimas de pulgada","En dieciseisavos de pulgada","En milímetros"], a: 0, hint: "Una unidad **pequeña** de pulgada." },
      { h: "Heli-Coil", img: "img/m6/heli-coil.jpg",
        b: ["Es una espiral de **acero inoxidable** de sección **en rombo** que protege o recupera roscas en **materiales blandos** (aluminio, magnesio, plástico). Si intenta salirse, se **acuña** más.",
            "Pasos: comprobar que agrandar el agujero no debilita la pieza → **taladrar** con la broca del kit → pasar el **macho especial** → **calibre** → meter el inserto con su herramienta (lo estira) → **romper la lengüeta**.",
            "Hace falta la aprobación del fabricante o de la autoridad."],
        key: "Heli-Coil: espiral de **inoxidable** que **recupera roscas** en aluminio, magnesio o plástico." },
      { h: "Casquillos Acres",
        b: ["Para agujeros **gastados a un diámetro mayor** o con corrosión que no se puede limpiar.",
            "Es un casquillo de pared fina con el borde abocardado. Se agranda el agujero ≈**1/64\"**, se mete a presión o pegado, y luego va la fijación original."],
        key: "Casquillo **Acres**: para agujeros **gastados**; luego va **la fijación original**." },
      { t: "tf", s: "Tras instalar un Heli-Coil se rompe la lengüeta inferior para que pase el perno.", v: true, hint: "La lengüeta sirve solo para **instalarlo**." }
    ],
    ex: [
      { t: "match", pairs: [["Dzus","Muelle y ¼ de vuelta"],["Airloc","Pasador transversal"],["Heli-Coil","Rosca en material blando"],["Acres","Agujero desgastado o corroído"]] }
    ]
  },
  {
    id: "6.5-13", title: "Remaches sólidos", subs: ["6.5.4"], kw: "remache|AN470|AN426|cabeza|AD|DD|2117|2017|2024|5056|congelador|icebox|MS20470|marca", nq: 5,
    cards: [
      { h: "El remache", img: "img/m6/remache-cabeza-taller.jpg", cap: "Cabeza formada de 1,5 D de diámetro y 0,5 D de altura; el remache se hincha hasta llenar el agujero",
        b: ["Un remache es una espiga con una cabeza de fábrica; la otra cabeza se forma al ponerlo. Al remachar, la espiga **se ensancha**, y con ella sube su resistencia a cortadura y aplastamiento. Es la fijación **más numerosa** del avión.",
            "La cabeza que se forma (de taller) mide **1,5 D de diámetro y 0,5 D de alto**.",
            "Especificaciones comunes (**AN, MS, NAS, AMS, SAE, ASTM…**) permiten fabricar cada avión sin escribir normas nuevas."],
        key: "Remache: **la fijación más numerosa**. Cabeza de taller: **1,5 D** de ancho y **0,5 D** de alto." },
      { h: "Cabezas", img: "img/m6/remache-cabezas.jpg", cap: "Cabeza universal y avellanada: diámetro, longitud y ángulo de avellanado",
        list: ["**AN470 universal**: sustituye a casi todas las de cabeza saliente; la cabeza mide ≈**2 veces la espiga**. Para interior y exterior no crítico.",
               "**AN426 avellanada**: queda a ras; ángulo de **100°** (el más usado) o 78°. Superficies aerodinámicas.",
               "Antiguos: **AN430 redonda** (antes de 1955), **AN442 plana** (interior), **AN455 gota de sebo**."],
        key: "**AN470** universal (cabeza saliente). **AN426** avellanada a **100°**, para superficies aerodinámicas." },
      { t: "mc", q: "¿Qué significa AN470AD4-8?", o: ["Universal, 2117, 4/32\" de diámetro, 8/16\" de largo","Avellanado, 2024, 4/16\" de diámetro, 8/32\" de largo","Universal, 1100, 4 mm de diámetro, 8 mm de largo"], a: 0, e: "470 = cabeza universal; AD = 2117-T4; diámetro en 1/32\"; longitud en 1/16\". En los avellanados la longitud incluye la cabeza.", hint: "470 = cabeza; AD = aleación; luego 1/32\" y 1/16\"." },
      { h: "Materiales y marcas",
        list: ["**A (1100)**: sin marca; puro, para conjuntos **no estructurales** (carenados).",
               "**AD (2117)**: **hoyuelo**; el **remache de campo**, se pone sin tratar.",
               "**D (2017)**: **punto en relieve**; **de congelador**. El 2017-T3 'libre de grietas' aguanta **34 ksi** a cortadura (el antiguo T31, 30).",
               "**DD (2024)**: **dos rayas** en relieve; **de congelador**.",
               "**E (7050-T73)**: **círculo** en relieve; lleva cinc y sustituye al 2024 (Boeing 767).",
               "**B (5056)**: **cruz** en relieve; ≈5 % Mg, para **estructuras de magnesio**.",
               "**F (acero inoxidable)**: sin marca; cortafuegos y escapes. **M (Monel)**: **dos hoyuelos**."],
        key: "**AD (2117)**: hoyuelo, el de campo. **D (2017)** y **DD (2024)**: de **congelador**." },
      { h: "Remaches de congelador (icebox)",
        b: ["Se tratan (horno de aire **1 h** o baño de sal **30 min**; 2024 a 910-930 °F, 2017 a 925-950 °F), se enfrían **enseguida en agua fría (~70 °F / 21 °C)** y se guardan **bajo 32 °F**: así siguen blandos hasta **2 semanas**.",
            "Fuera del congelador, el **2024** tiene que ponerse en **10 min** y el **2017** en **1 hora**; si no, hay que volver a tratarlos. Los que no se usen en 15 min van aparte, sin mezclarlos con los fríos.",
            "Tras remacharlos: **mitad de resistencia en 1 h** y **completa en 4 días**. Antes de ponerlos son **T4**; puestos, **T3** (tratado + trabajo en frío)."],
        key: "Fuera del congelador: el **2024 en 10 min** y el **2017 en 1 hora**; si no, volver a tratarlos." },
      { t: "tf", s: "El remache 2117 (AD) necesita tratamiento térmico justo antes de instalarlo.", v: false, hint: "El AD es el remache **de campo**." }
    ],
    ex: [
      { t: "match", pairs: [["Hoyuelo","2117 (AD)"],["Dos rayas","2024 (DD)"],["Cruz","5056 (B)"],["Círculo","7050 (E)"]] },
      { t: "fill", s: "El diámetro de un remache sólido se expresa en ___ de pulgada.", o: ["treintaidosavos","dieciseisavos","octavos"], a: 0, hint: "Es una fracción **pequeña**, la mitad de 1/16." }
    ]
  },
  {
    id: "6.5-14", title: "Remaches ciegos y especiales", subs: ["6.5.4"], kw: "ciego|Pop|Cherry|fricción|mecánico|Huck|CherryMAX|Olympic|explosivo|Rivnut|Hi-Shear|NACA|grip", nq: 5,
    cards: [
      { h: "Remaches ciegos",
        b: "Se ponen **desde un solo lado**: se usan sobre todo donde solo se llega por una cara (bordes de salida, timones, alerones).",
        list: ["**Pop**: uso limitado; uniones **temporales** y aviones amateur; **casi nunca** en reparaciones estructurales.",
               "**Cherry de bloqueo por fricción**: el clavo se sujeta por rozamiento y **se puede caer** con las vibraciones. Para sustituir uno sólido hay que subir **1/32\"** de diámetro.",
               "**Bloqueo mecánico**: el clavo queda **bloqueado**, y sí sustituyen a los sólidos del mismo tamaño: **Huck-Lok** (el primero, herramientas caras), **CherryLOCK** (anillo de bloqueo), **Olympic-Lok** (barato, 3 herramientas), **CherryMAX** (**una sola herramienta**, 50-75 ksi, de 250 a 1400 °F).",
               "**Autobloqueo**: el clavo se rompe solo; **se corta el muñón y se lima hasta dejarlo liso**."],
        key: "Ciegos: se ponen **desde un solo lado**. El **pop** casi nunca va en reparaciones estructurales." },
      { t: "mc", q: "¿Por qué un remache ciego de fricción debe ser un tamaño mayor que el sólido al que sustituye?", o: ["Porque el clavo puede caerse por vibración","Porque el casquillo es de aluminio puro","Porque su cabeza es más pequeña"], a: 0, hint: "El clavo de fricción no tiene **bloqueo** mecánico." },
      { h: "Grip de un remache ciego",
        b: ["El primer guion es el **diámetro en 1/32\"** (-4 = 1/8\"), con sobremedidas de **1/64\"**. El segundo guion es el **grip**: el espesor máximo de chapa que une, con un rango de 1/16\".",
            "Se mide con un **calibre de grip**. La espiga tiene que sobresalir **3/64 a 1/8\"** antes de tirar.",
            "Si el grip es incorrecto → la cabeza se forma mal y la unión queda floja."],
        key: "1.er guion: **diámetro en 1/32\"**. 2.º guion: **grip** (espesor máximo de chapa)." },
      { h: "Otros remaches especiales", img: "img/m6/rivnut.jpg",
        list: ["**Explosivos Du Pont**: llevan una **carga explosiva** en la espiga; al **detonarla**, la espiga se ensancha.",
               "**Rivnut** (Goodrich): remache ciego **con rosca por dentro**. Se inventó para fijar las **botas antihielo**. El agujero lleva una **muesca** para que no gire.",
               "**Hi-Shear**: espiga de acero y **collar** de aluminio; aguanta mucha **cortadura**; agujero de tolerancia muy ajustada.",
               "**Remachado NACA**: avellanado a **60°** por fuera. El remache entra desde dentro, la cabeza se forma en el avellanado y se fresa a ras."],
        key: "**Rivnut**: ciego **con rosca** (botas antihielo). **Hi-Shear**: acero + collar de aluminio, mucha cortadura." },
      { t: "tf", s: "El CherryMAX necesita una herramienta distinta para cada diámetro.", v: false, e: "Su ventaja económica es que una sola herramienta instala todos los tipos.", hint: "El CherryMAX simplifica las **herramientas**." }
    ],
    ex: [
      { t: "match", pairs: [["Pop","Uniones temporales"],["CherryMAX","Una sola herramienta"],["Rivnut","Botas antihielo"],["NACA","Avellanado de 60°"]] },
      { t: "fill", s: "Antes de tirar, la espiga de un remache ciego debe sobresalir de 3/64 a ___\".", o: ["1/8","1/2","1"], a: 0, hint: "Debe sobresalir **un poco**." }
    ]
  },
  {
    id: "6.5-15", title: "Fijaciones especiales", subs: ["6.5.4"], kw: "lockbolt|Hi-Lok|Hi-Lite|CherryBUCK|Taper-Lok|Hi-Tigue|Jo-Bolt|collar", nq: 4,
    cards: [
      { h: "¿Por qué fijaciones especiales?",
        b: ["Al apretar un perno, se **estira** y su vástago **adelgaza**, así que gana holgura en el agujero. Las fijaciones especiales se sujetan con un **collar** apretado o estampado y no sufren esa tracción al montarlas. Dan mucha resistencia con poco peso.",
            "Ojo: si pierden el collar, las de varias piezas pueden acabar **tragadas por el compresor**."],
        key: "Se sujetan con un **collar** y no se estiran al montarlas: **mucha resistencia con poco peso**." },
      { h: "El catálogo", img: "img/m6/taper-lok.jpg",
        list: ["**Lockbolt**: permanente y tan fuerte como un perno. Tipos **de tracción (pull)**, **ciego** y **stump** (poco espacio). Para cortadura: cabeza fina y **2 ranuras**; para tracción: **4-5 ranuras**. Collares con código de color.",
               "**Hi-Lok**: vástago recto roscado en agujero **con interferencia** (más justo que el perno). El collar se aprieta con Allen y llave hasta que su parte hexagonal **se rompe** al par correcto.",
               "**Hi-Lite**: como el Hi-Lok pero **más ligero** (transición más corta): mejor relación resistencia/peso.",
               "**CherryBUCK**: **de una sola pieza**, con dos aleaciones de **titanio** (6Al-4V y Ti-Cb), **95 ksi**. Ideal en **tomas de motor**: no puede soltar un collar (**FOD**).",
               "**Taper-Lok**: **cónico**, el **más resistente**; llena el agujero como un tapón de corcho sin hinchar el vástago.",
               "**Hi-Tigue**: lleva un **cordón** en el vástago que **precarga** el agujero → aguanta más la fatiga.",
               "**Jo-Bolt**: ciego de alta resistencia, para agujeros de tolerancia cerrada con poco espacio. Un manguito forma la cabeza ciega y se rompe la parte de arrastre."],
        key: "**Lockbolt**: permanente, tan fuerte como un perno. **Hi-Lok**: el collar se aprieta hasta que **se rompe su hexágono**." },
      { t: "mc", q: "¿Qué fijación es la más adecuada en la toma de un reactor por no tener piezas que puedan soltarse?", o: ["CherryBUCK de una pieza","Hi-Lok con collar","Lockbolt de tracción"], a: 0, hint: "Una fijación de **una pieza**." },
      { t: "mc", img: "img/m6/hi-tigue.jpg", q: "¿Qué tiene de especial el Hi-Tigue?", o: ["Un cordón que precarga el agujero","Una forma cónica que se acuña","Un collar que se parte al par"], a: 0, hint: "Tiene un cordón que **comprime** las paredes." },
      { t: "tf", s: "El Taper-Lok es la fijación especial más resistente.", v: true, hint: "El Taper-Lok es **cónico** y llena el agujero como un corcho." }
    ],
    ex: [
      { t: "match", pairs: [["Hi-Lok","Collar que se parte al par"],["Taper-Lok","Cónico, el más fuerte"],["Hi-Tigue","Cordón de precarga"],["Jo-Bolt","Ciego, poco espacio"]] }
    ]
  }
];
