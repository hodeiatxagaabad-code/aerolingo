// Lecciones 6.8 Cojinetes. Fuente: M06T EFAV cap. 8 y presentación "M6.08 Cojinetes".
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["6.8"] = [
  {
    id: "6.8-1", title: "Árboles, ejes y cojinetes", subs: ["6.8"], kw: "árbol|eje|cojinete|rozamiento|deslizamiento|rodadura|ventaja", nq: 3,
    cards: [
      { h: "Árbol frente a eje",
        list: ["**Árbol**: pieza **dinámica**: **gira** y transmite **par** a lo que lleva montado.",
               "**Eje**: pieza **estática**: está quieta y sirve de **apoyo** a piezas que giran sobre ella."],
        b: "Entre el árbol y su soporte va un **cojinete**, que sirve para **que roce lo menos posible**.",
        key: "**Árbol**: gira y transmite par. **Eje**: está quieto y solo apoya." },
      { h: "Dos familias", img: "img/m6/cojinetes-ciguenal.jpg", cap: "Cojinetes radiales y axiales en un cigüeñal",
        b: "Hay dos familias: de **deslizamiento** (casquillos) y de **rodadura** (rodamientos). Los rodamientos tienen estas ventajas:",
        list: ["Rozan poco, sobre todo al **arrancar**.",
               "Admiten más velocidad y necesitan menos lubricante (algunos llevan para toda su vida).",
               "Menos mantenimiento, menos calor y menos desgaste.",
               "Más pequeños para la misma carga, y aguantan mucha carga.",
               "Se cambian fácil y rápido."],
        key: "Frente a los casquillos, el rodamiento **roza poco** (sobre todo al arrancar) y pide **menos mantenimiento**." },
      { t: "mc", q: "¿Cuál es la diferencia entre un árbol y un eje?", o: ["El árbol gira y transmite par; el eje solo sirve de apoyo","El eje gira y transmite par; el árbol es fijo","No hay diferencia; son sinónimos"], a: 0, hint: "Uno **gira y transmite** par; el otro solo **apoya**." },
      { t: "tf", s: "Los rodamientos tienen menos rozamiento en el arranque que los casquillos.", v: true, hint: "Rodar cuesta menos que deslizar al **empezar**." }
    ],
    ex: [
      { t: "match", pairs: [["Árbol","Gira y transmite par"],["Eje","Apoyo estático"],["Casquillo","Deslizamiento"],["Rodamiento","Rodadura"]] }
    ]
  },
  {
    id: "6.8-2", title: "Cojinetes de deslizamiento", subs: ["6.8"], kw: "deslizamiento|plano|bimetálic|trimetálic|níquel|biela|buje|empuje|expansión", nq: 3,
    cards: [
      { h: "En el motor", img: "img/m6/cojinetes-motor.jpg", cap: "Medios cojinetes y bujes de motor",
        b: "En el motor, el cigüeñal, las bielas, los empujadores y el árbol de levas usan cojinetes de fricción, cada uno con el material que mejor va para su trabajo.",
        key: "En el motor, **cigüeñal, bielas y árbol de levas** van sobre cojinetes **de fricción**." },
      { h: "Tipos", img: "img/m6/medio-cojinete.jpg", cap: "Medio cojinete y sus partes",
        list: ["**Planos (medios cojinetes)**: de biela y de bancada. **Bimetálicos**: base de acero + metal antifricción (aluminio con estaño y cobre). **Trimetálicos**: acero + cobre-plomo-estaño + **barrera de níquel** + capa galvánica de deslizamiento.",
               "**Bloqueo por expansión**: el medio cojinete es un poco más grande que su alojamiento y queda apretado contra la pared.",
               "**Ajuste perfecto**: su contorno es más largo que el del alojamiento; al montarlo se deforma elásticamente y queda a presión.",
               "**Bujes**: casquillos finos de fleje enrollado, para bielas, levas y balancines; con la junta abierta o engatillada.",
               "**Medios cojinetes de empuje (de collar)**: guían el cigüeñal **a lo largo del eje**. Sus collares **no se remecanizan**, salvo que lo diga el catálogo."],
        key: "**Bimetálico**: acero + antifricción. **Trimetálico**: además, barrera de **níquel** y capa galvánica." },
      { t: "mc", q: "¿Para qué sirve la barrera de níquel en un cojinete trimetálico?", o: ["Separa el metal antifricción de la capa galvánica","Da rigidez al dorsal de acero","Permite lubricar sin aceite"], a: 0, hint: "La barrera **separa** dos capas." },
      { t: "tf", s: "Los medios cojinetes de empuje guían axialmente el cigüeñal.", v: true, hint: "Empuje = carga **axial**." }
    ],
    ex: [
      { t: "match", pairs: [["Bimetálico","Acero + antifricción"],["Trimetálico","Con barrera de níquel"],["Buje","Bielas y balancines"],["Cojinete de empuje","Guiado axial"]] }
    ]
  },
  {
    id: "6.8-3", title: "Rodamientos: partes y designación", subs: ["6.8"], kw: "aro|jaula|bolas|rodillos|agujas|radial|axial|mixta|designaci|63205|serie|C3", nq: 4,
    cards: [
      { h: "Cómo es un rodamiento", img: "img/m6/rodamiento-partes.jpg", cap: "Partes de un rodamiento de bolas",
        b: ["Partes: **aro exterior** (va en el soporte), **aro interior** (va en el árbol), **elementos rodantes** (bolas o rodillos) y **jaula** que los mantiene separados. De acero duro y tenaz, lubricado con **aceite o grasa**.",
            "Sus medidas y tolerancias están normalizadas: son **intercambiables** entre fabricantes."],
        key: "Rodamiento: **aro exterior**, **aro interior**, **elementos rodantes** y **jaula**. Son **intercambiables**." },
      { h: "Clasificación",
        list: ["Por la carga: **radiales** (perpendicular al eje), **axiales** (a lo largo del eje; de simple o doble efecto) y **mixtas**.",
               "Por el elemento que rueda: **bolas** (mucha velocidad, precisión, poco par y poca vibración) o **rodillos** cilíndricos, cónicos, **de tonel** o **agujas** (mucha carga y más vida a fatiga).",
               "De una o varias hileras, desmontables o no, con o sin agujero de engrase."],
        key: "**Bolas**: mucha velocidad. **Rodillos**: mucha carga. **Radial** ⊥ al eje; **axial**, a lo largo." },
      { t: "mc", q: "¿Qué ventaja tienen los rodamientos de bolas frente a los de rodillos?", o: ["Admiten más velocidad con menos par","Soportan mucha más carga radial","Admiten grandes desalineaciones"], a: 0, hint: "La bola toca en un **punto**: menos rozamiento." },
      { h: "Dimensiones y designación", img: "img/m6/rodamiento-dimensiones.jpg", cap: "Diámetro interior d, exterior D y anchura B",
        b: ["Medidas normalizadas: **d** interior, **D** exterior, **B** ancho (radiales), **T** altura (axiales) y **r** bordes redondeados. Para cada d hay 8 series de diámetro (**7, 8, 9, 0, 1, 2, 3, 4**, de menor a mayor) y de ancho.",
            "**Código básico**: tipo + serie de medidas + diámetro interior. **Código suplementario**: jaula, juego, precisión…",
            "Ej.: **63205 L1C3** → **6** rígido de bolas de una hilera · **3** serie de diámetro · **2** serie de ancho · **05** → d = 05 × 5 = **25 mm** (ojo: el manual pone por error 05 × 12 = 60 mm) · **L1** jaula de latón · **C3** juego radial **mayor de lo normal**."],
        key: "Código: **tipo + serie de medidas + diámetro interior**; detrás, el suplementario (jaula, juego…)." },
      { t: "tf", s: "El sufijo C3 indica un juego radial interno mayor que el normal.", v: true, hint: "C3 habla de la **holgura** interna." }
    ],
    ex: [
      { t: "match", pairs: [["d","Diámetro interior"],["D","Diámetro exterior"],["B","Ancho"],["C3","Juego radial mayor"]] }
    ]
  },
  {
    id: "6.8-4", title: "Tipos de rodamiento", subs: ["6.8"], kw: "rígido|contacto angular|rótula|oscilante|cilíndric|aguja|cónic|axial|espalda|tándem|desalinea", nq: 5,
    cards: [
      { h: "De bolas", img: "img/m6/rodamiento-bolas.jpg", cap: "Rodamiento rígido de bolas",
        list: ["**Rígido de bolas**: el de uso general. Aguanta carga radial y axial en **los dos sentidos** y mucha velocidad. **No** se adapta a desalineaciones. Hay versiones **obturadas** (con contacto: contra el polvo; sin contacto: poco par) y de **máxima capacidad** (con ranura de llenado: +20-35 % de carga, pero poca carga axial).",
               "**Contacto angular**: ángulo de **30°** (también 40°, y 15° para alta velocidad). Mucha carga axial en **un** sentido; se montan **espalda con espalda**, **cara a cara** o **en tándem**.",
               "**Oscilante de bolas (a rótula)**: dos hileras y pista exterior **esférica**: **se adapta a desalineaciones**; poca carga axial."],
        key: "**Rígido de bolas**: el de uso general, radial y axial, mucha velocidad, pero **no admite desalineación**." },
      { t: "mc", q: "El árbol puede flexar y desalinearse respecto al alojamiento. ¿Qué rodamiento conviene?", o: ["Oscilante (a rótula)","Rígido de bolas","Axial de bolas"], a: 0, hint: "Un rodamiento con forma de **rótula**." },
      { h: "De rodillos", img: "img/m6/rodamiento-conico.jpg", cap: "Rodamiento de rodillos cónicos",
        list: ["**Cilíndricos**: desmontables. Tocan en una **línea** → mucha carga **radial**, poca axial. El aceite se calienta más que en los de bolas.",
               "**Agujas**: mucha carga radial en **poco espacio**. Pueden rodar directamente sobre el eje cementado (sin aro interior) o ser solo una jaula con agujas.",
               "**Oscilantes de rodillos**: dos hileras de rodillos **de tonel**; aguantan desalineación, mucha carga radial y axial, vibraciones y golpes.",
               "**Cónicos**: carga radial + axial en **un** sentido; **más ángulo → más carga axial**. Una carga radial les crea carga axial, así que se montan **por parejas enfrentadas**. Desmontables."],
        key: "**Cilíndricos**: mucha carga radial, poca axial. **Agujas**: mucha carga en **poco espacio**." },
      { h: "Axiales", img: "img/m6/rodamiento-axial.jpg", cap: "Rodamiento axial de bolas",
        list: ["**De bolas de simple efecto**: ángulo de **90°**, carga axial en un sentido y poca velocidad; necesitan una **precarga** mínima.",
               "**De doble efecto**: una arandela central en el árbol con dos caminos y **dos coronas de bolas**. Carga axial en los dos sentidos y **nada de radial**.",
               "**De rodillos cilíndricos** y **de agujas**: mucha carga axial en un sentido (los de agujas, en el mínimo espacio).",
               "**De rodillos esféricos**: oscilantes; admiten algo de carga radial."],
        key: "Axial de **doble efecto**: carga axial en **los dos sentidos** y **nada de radial**." },
      { t: "tf", s: "Los rodamientos de rodillos cónicos suelen montarse por parejas opuestas.", v: true, hint: "La forma cónica genera carga **axial**." }
    ],
    ex: [
      { t: "match", pairs: [["Contacto angular","Ángulo de 30°"],["A rótula","Absorbe desalineación"],["Agujas","Poco espacio radial"],["Axial simple efecto","Ángulo de 90°"]] }
    ]
  },
  {
    id: "6.8-5", title: "Materiales de cojinetes", subs: ["6.8"], kw: "material|bronce|babbitt|metal blanco|aluminio|hierro fundido|teflón|antifricción|HRC", nq: 4,
    cards: [
      { h: "Árbol duro, cojinete blando",
        b: ["El árbol (la pieza más cara) es **más duro**: acero de medio carbono tratado (**40-50 HRC**) o aleado (**55-60 HRC** en superficie).",
            "El material del cojinete tiene que: **rozar poco**, aguantar desgaste y fatiga, **adaptarse**, **conducir bien el calor**, dilatar poco, ser poco rígido (bajo módulo elástico), mecanizarse bien, aguantar la corrosión y retener la película de lubricante."],
        key: "El **árbol**, la pieza más cara, es **más duro** que el cojinete." },
      { h: "Los materiales",
        list: ["**Bronce** (Cu con Sn, Pb, P, Ni): con 12-15 % Sn para cargas y velocidades medias; **bronce al plomo** para presiones altas (gasta menos el árbol, pero aguanta peor la corrosión). Mucha fatiga, funde alto y **se adapta poco** (peligro con partículas duras). Sinterizados con **20-30 % de aceite**: silenciosos pero frágiles.",
               "**Babbitt (metal blanco)**: base **estaño o plomo** (B83: 81-84 % Sn, 11 % Sb, 6 % Cu). Blando, plástico, **funde bajo** y aguanta poca fatiga, pero se adapta y retiene el lubricante. En motores, capas de **0,25-0,4 mm**.",
               "**Aleaciones de aluminio**: mucha fatiga y conductividad, pero **dilatan mucho** (hasta 150 °C) y piden un árbol muy pulido. Laminadas sobre acero con una capa de **aluminio puro para que agarren**, aguantan hasta un **80 % más** de carga que el metal blanco. Capa de rodaje: **estaño-plomo con un poco de cobre** (Sn 10 %, Cu 2 %, Pb el resto).",
               "**Hierro fundido**: cojinetes **lentos (1-2 m/s)** y poco cargados; su grafito lubrica. Frágil.",
               "**Carbono-grafito**: se autolubrica y aguanta alta temperatura. **No metálicos (PTFE, teflón)**: de −200 a 280 °C, rozan muy poco y no reaccionan con nada."],
        key: "**Bronce**: mucha fatiga, pero se adapta poco. **Babbitt** (metal blanco): base de estaño o plomo." },
      { t: "mc", q: "¿Qué material de cojinete tiene bajo punto de fusión pero gran adaptabilidad y retención de lubricante?", o: ["Babbitt (metal blanco)","Bronce al plomo","Hierro fundido"], a: 0, hint: "Es el **metal blanco** de los cojinetes de motor." },
      { t: "tf", s: "Los cojinetes de aleación de aluminio deben trabajar por debajo de unos 150 °C por su alta dilatación.", v: true, hint: "El aluminio **dilata** mucho." }
    ],
    ex: [
      { t: "match", pairs: [["Babbitt","Base estaño o plomo"],["Bronce sinterizado","Impregnado de aceite"],["Hierro fundido","Lento y poco cargado"],["Teflón","−200 a 280 °C"]] }
    ]
  }
];
