// Lecciones 6.4 Corrosión. Fuente: M06T EFAV cap. 4 y presentación "M6.04 Corrosión".
// Cubre: 4.1 oxidación y corrosión, potenciales, 4.2 tipos (químico, electroquímico, formas), identificación (visual, penetrantes, ultrasonidos, rayos X), causas y zonas propensas.
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["6.4"] = [
  {
    id: "6.4-1", title: "Oxidación y corrosión", subs: ["6.4a"], kw: "oxidaci|calor|color|paja|azul|oxígeno|agua|humedad", nq: 3,
    cards: [
      { h: "Dos fenómenos distintos",
        b: ["A los metales les «gusta» mucho el **oxígeno**, pero no reaccionan con él hasta que algo de fuera pone en marcha la reacción:",
            "**Oxidación** → lo que la arranca es el **calor**. **Corrosión** → lo que la arranca es la **acción electroquímica**."],
        key: "**Oxidación**: la arranca el **calor**. **Corrosión**: la arranca la **acción electroquímica**." },
      { h: "Oxidación: colores de revenido",
        b: ["Al calentar acero al aire se forma una película de óxido. Su **grosor depende de la temperatura**, y al reflejar la luz da colores distintos:"],
        list: ["**Amarillo paja 225 °C** · paja tostado 240 · amarillo pardo 255 · pardo rojizo 265",
               "**Púrpura 275 °C** · violeta 285 · **azul 300 °C** · azul oscuro 315 · **azul verdoso 330 °C**",
               "La capa de óxido **protege en parte**: el oxígeno tiene que atravesarla para seguir. Cuanto menos deja pasar, menos gruesa hace falta."],
        key: "El color del óxido dice la **temperatura**: **paja 225 °C**, **púrpura 275 °C**, **azul 300 °C**." },
      { t: "mc", q: "Un acero calentado al aire muestra color azul. ¿A qué temperatura aproximada llegó?", o: ["Unos 300 °C","Unos 225 °C","Unos 600 °C"], a: 0, hint: "El azul aparece justo **después del violeta** (285 °C)." },
      { h: "Corrosión: oxígeno + agua", img: "img/m6/electrolito-continuo.jpg", cap: "Sin un electrolito continuo entre ánodo y cátodo no hay corrosión; una película de pintura intacta lo corta",
        b: ["Hacen falta **oxígeno y agua líquida (o humedad) a la vez**. **Ni el aire seco ni el agua pura sin oxígeno** corroen.",
            "Además, el metal tiene que ser **más electronegativo que el hidrógeno**. Algunos de estos, como el **cromo y el níquel**, se **pasivan** (se protegen solos) y no se corroen.",
            "Los metales **sueltan fácilmente los electrones** de su capa de fuera: el hierro **tiende a volver a ser óxido**, que es más estable."],
        key: "Oxígeno y agua tienen que estar **juntos**: por separado no corroen." },
      { t: "tf", s: "El agua pura sin oxígeno disuelto corroe el hierro igual que el agua de lluvia.", v: false, hint: "La corrosión necesita **oxígeno** y agua a la vez." }
    ],
    ex: [
      { t: "match", pairs: [["Amarillo paja","225 °C"],["Púrpura","275 °C"],["Azul","300 °C"],["Azul verdoso","330 °C"]] },
      { t: "fill", s: "En la oxidación el factor activador es el ___; en la corrosión, la acción electroquímica.", o: ["calor","agua","ácido"], a: 0, hint: "La oxidación es la **reacción térmica**." }
    ]
  },
  {
    id: "6.4-2", title: "Potenciales y nobleza", subs: ["6.4a"], kw: "potencial|noble|ánodo|cátodo|galvánic|serie|electronegativ|par", nq: 4,
    cards: [
      { h: "La escala de potenciales", img: "img/m6/par-galvanico-zinc.jpg", cap: "El cinc (ánodo) se sacrifica para proteger al hierro (cátodo)",
        b: "Cada metal tiene un potencial eléctrico en un medio dado: es su **nobleza**. En solución normal:",
        list: ["**Nobles (+)**: oro +0,99 · platino · plata · mercurio · cobre +0,35",
               "**Hidrógeno ≈ 0**",
               "**Activos (−)**: plomo · estaño · níquel · hierro −0,34 · cadmio · cromo · **cinc −0,77** · manganeso · **aluminio −1,34** · **magnesio −1,81** · sodio · potasio",
               "Al elegir un metal hay que equilibrar **resistencia, peso, corrosión, facilidad de trabajo y coste**."],
        key: "**Cuanto menos noble (más negativo), más fácil se corroe.** El magnesio es el más activo de los metales del avión." },
      { h: "Ánodo y cátodo",
        list: ["El metal **atacado** se oxida (**cambio anódico**): es el **ánodo**, el **menos noble**.",
               "El agente corrosivo se **reduce** (**cambio catódico**). El **cátodo** es el **más noble**.",
               "Cuanta **más diferencia de potencial** hay entre los dos, peor es el ataque.",
               "Acero cadmiado o galvanizado con la capa rayada: **se gasta el recubrimiento** (cadmio o cinc) y **el acero, que hace de cátodo, queda protegido**."],
        key: "Se corroe el **ánodo**, el **menos noble**. Cuanta **más diferencia de potencial**, peor el ataque." },
      { t: "mc", q: "Remachamos aluminio con cobre en ambiente húmedo. ¿Qué metal se corroe?", o: ["El aluminio, por ser menos noble","El cobre, por ser más noble","Ninguno, porque se pasivan"], a: 0, e: "El aluminio (−1,34 V) actúa de ánodo frente al cobre (+0,35 V). Por eso el aluminio nunca se remacha con hierro o cobre.", hint: "Se corroe el **menos noble**." },
      { h: "Células locales",
        b: ["Hasta **una misma aleación** tiene partes con potenciales distintos. Si hay un líquido conductor, se forman pequeñas pilas: las **células locales**.",
            "Hacen falta dos cosas: **un fluido conductor y una diferencia de potencial**. Si con limpieza y buen acabado se quita el líquido, **no hay corrosión**: esa es **la base del control** de la corrosión."],
        key: "Sin **fluido conductor** y **diferencia de potencial** no hay corrosión: por eso **limpio y seco**." },
      { t: "tf", s: "Quitar el medio conductor mediante limpieza y acabados es la base del control de la corrosión.", v: true, hint: "Sin electrolito **no hay pila**." }
    ],
    ex: [
      { t: "match", pairs: [["Ánodo","Metal que se corroe"],["Cátodo","Metal más noble"],["Magnesio","El más activo"],["Oro","El más noble"]] },
      { t: "fill", s: "Para que un metal se corroa debe ser más electronegativo que el ___.", o: ["hidrógeno","oxígeno","cobre"], a: 0, hint: "El hidrógeno es la **referencia** de la escala." }
    ]
  },
  {
    id: "6.4-3", title: "Químico frente a electroquímico", subs: ["6.4b"], kw: "químico directo|electroquímic|batería|fundente|cáustic|electrolito", nq: 3,
    cards: [
      { h: "Ataque químico directo",
        b: ["La superficie desnuda queda expuesta a líquidos o gases **cáusticos**. Los cambios anódico y catódico pasan **en el mismo punto**."],
        list: ["**Ácido o humos de batería** (menos con baterías selladas o de Ni-Cd).",
               "**Restos de fundente** de soldadura: son **higroscópicos** (chupan humedad) → picaduras graves. Quitarlos enseguida.",
               "**Limpiadores cáusticos que se quedan atrapados**: si pueden quedarse atrapados, usar un limpiador no corrosivo aunque limpie menos."],
        key: "Ataque **químico directo**: líquidos o gases cáusticos sobre metal desnudo, con todo **en el mismo punto**." },
      { h: "Ataque electroquímico", img: "img/m6/celula-corrosion.jpg", cap: "Célula de corrosión: el metal se disuelve en la zona anódica",
        b: ["Funciona como una pila (o como la galvanoplastia o el anodizado): necesita un **medio conductor** (normalmente agua) y un camino para los electrones.",
            "Aquí los cambios anódico y catódico pueden estar **en sitios distintos**. Es la causa de **la mayor parte** de la corrosión en estructuras de avión."],
        key: "Ataque **electroquímico**: funciona **como una pila** y es la causa de **la mayor parte** de la corrosión del avión." },
      { t: "mc", q: "¿Por qué son peligrosos los restos de fundente de soldadura?", o: ["Son higroscópicos y provocan picaduras","Son conductores y causan cortocircuitos","Son abrasivos y desgastan la pieza"], a: 0, hint: "El fundente **atrae la humedad**." },
      { t: "tf", s: "En el ataque químico directo, ánodo y cátodo pueden estar a cierta distancia.", v: false, e: "Eso ocurre en el electroquímico; en el químico directo los cambios se producen en el mismo punto.", hint: "En el ataque directo **no hay** pila separada." }
    ],
    ex: [
      { t: "match", pairs: [["Ataque químico directo","Mismo punto"],["Ataque electroquímico","Necesita electrolito"],["Fundente","Higroscópico"]] }
    ]
  },
  {
    id: "6.4-4", title: "Formas de corrosión (I)", subs: ["6.4b"], kw: "superficial|disimilar|galvánic|uniforme|picadura|localizada|microbio|bacteria|Cladosporium", nq: 4,
    cards: [
      { h: "Superficial y uniforme", img: "img/m6/corrosion-aluminio.jpg", cap: "Corrosión superficial",
        list: ["**Superficial**: ataque general o picaduras con un **depósito de polvo**. A veces avanza debajo de la pintura y se ve como **ampollas**.",
               "**General uniforme**: adelgaza el metal por igual. Es **la menos peligrosa**."],
        key: "La **general uniforme** adelgaza el metal por igual y es la **menos peligrosa**." },
      { h: "Metales disimilares y galvánica", img: "img/m6/fijacion-acero-7075.jpg", cap: "Fijación de acero en aluminio 7075: el electrolito entra por las grietas de la pintura",
        b: ["Pasa cuando dos metales distintos se tocan con un conductor y el aislante entre ellos falta o se ha roto. Suele estar **escondida**: se detecta **desmontando e inspeccionando** antes de que falle algo.",
            "También por **contaminación**: la lana o el cepillo de acero sobre aluminio o magnesio deja partículas clavadas que se corroen. Los estropajos no se pasan de un metal a otro.",
            "**Galvánica localizada**: también en huecos donde el electrolito tiene distinta concentración (flotadores de hidroavión). Ataca hondo en poco sitio: **más peligrosa** que la uniforme."],
        key: "Dos metales distintos con un conductor y **sin aislante** → galvánica. Los estropajos **no se pasan de un metal a otro**." },
      { t: "mc", q: "¿Por qué no se debe limpiar aluminio con lana de acero?", o: ["Deja partículas de acero que provocan corrosión","Raya la superficie y la vuelve magnética","Elimina la capa de Alclad por fricción"], a: 0, hint: "Quedan restos de un metal **distinto**." },
      { h: "Picaduras", img: "img/m6/picadura.jpg", cap: "Picadura de corrosión",
        b: ["Son zonas anódicas pequeñas que aparecen si la corrosión superficial no se trata, y pueden **atravesar** el metal. Se ven como grupos de **polvo blanco**.",
            "Son agujeros de bordes marcados y paredes casi **rectas**. Hacen un daño **enorme** para el poco metal que se comen."],
        key: "Picaduras: **poco metal comido**, pero **daño enorme**; pueden **atravesar** la pieza." },
      { h: "Corrosión microbiológica",
        b: ["La causan bacterias en el **agua del fondo de los depósitos de combustible**. La típica del aluminio en reactores es el microorganismo **Cladosporium resinae** en el queroseno (agua ≈75 ppm).",
            "Sus ácidos orgánicos hacen **picaduras en la zona donde se tocan combustible y agua**, y atacan el cinc y el magnesio de la **7075**. Se previene purgando el agua y con **biocidas** (cromato de estroncio en el agua o monoetilenglicol en el queroseno)."],
        list: ["Cómo atacan: **chupan el hidrógeno del cátodo** (despolarización catódica), producen **sulfuros y ácidos** (sulfúrico, nítrico u orgánicos) y forman **celdas bajo depósitos** (la más extendida).",
               "Para diagnosticarla, la forma del daño, los productos, el análisis microbiológico y el entorno tienen que **coincidir**. Que haya bacterias no prueba nada por sí solo."],
        key: "Microbiológica: **bacterias en el agua** del fondo de los depósitos. Se previene **purgando el agua** y con **biocidas**." },
      { t: "tf", s: "La corrosión general uniforme es la menos peligrosa.", v: true, hint: "La uniforme **se reparte** por todo el metal." }
    ],
    ex: [
      { t: "match", pairs: [["Uniforme","La menos peligrosa"],["Picadura","Polvo blanco, paredes rectas"],["Microbiológica","Fondo de depósitos"],["Metales disimilares","Oculta en las uniones"]] },
      { t: "fill", s: "El microorganismo típico de la corrosión en depósitos de queroseno es el Cladosporium ___.", o: ["resinae","aluminii","keroseni"], a: 0, hint: "El nombre suena a **resina**." }
    ]
  },
  {
    id: "6.4-5", title: "Formas de corrosión (II)", subs: ["6.4b"], kw: "intergranular|exfolia|tensión|esfuerz|frotamiento|filiforme|brinel|fumando|poliuretano", nq: 5,
    cards: [
      { h: "Intergranular: la más peligrosa",
        b: ["Ataca los **límites de grano** por zonas catódicas (impurezas). El metal se deshace **casi sin que se note** por fuera.",
            "Causas: un **tratamiento térmico mal hecho** (enfriar despacio) o el calor de una **soldadura**, que agranda el grano. Debajo de la superficie salen ampollas llenas de sales.",
            "Solo se detecta bien con **ultrasonidos o corrientes inducidas**. Lo práctico: **cambiar** la pieza."],
        key: "Intergranular: **la más peligrosa**. Ataca los límites de grano y casi **no se ve por fuera**." },
      { h: "Exfoliación", img: "img/m6/corr-exfoliacion.jpg",
        b: ["Es **la intergranular en su forma más extrema**, en **extrusiones** (con el grano en láminas).",
            "El material se abre en **capas**, como hojaldre. Cuando se ve, ya no tiene arreglo."],
        key: "Exfoliación: la intergranular **más extrema**; se abre en capas y **ya no tiene arreglo**." },
      { h: "Corrosión bajo tensión", img: "img/m6/corr-tension.jpg",
        b: ["La causan a la vez un esfuerzo de **tracción** y un ambiente corrosivo. Las tensiones vienen de un mal enfriamiento o de fijaciones **metidas a presión**.",
            "Puede ir por dentro o entre los granos (trans- o intergranular). La grieta crece rápido porque el ataque se concentra en su punta.",
            "Dónde: entre remaches de pieles cargadas, **casquillos prensados**, racores cónicos. Se previene creando **tensión de compresión** en la superficie. Se detecta con **líquidos penetrantes**."],
        key: "Bajo tensión: **tracción + ambiente corrosivo** a la vez. La grieta crece rápido." },
      { t: "mc", q: "¿Qué método muestra el alcance real de una grieta por corrosión bajo tensión?", o: ["Líquidos penetrantes","Inspección visual sin ayudas","Prueba de la moneda"], a: 0, hint: "La grieta es fina: hace falta un líquido que **entre** en ella." },
      { h: "Por frotamiento (fretting)", img: "img/m6/corr-frotamiento.jpg",
        b: ["Dos superficies muy juntas que **se mueven un poquito** entre sí: el roce rompe el óxido y los restos hacen de **abrasivo**.",
            "En superficies de apoyo deja **ranuras como marcas Brinell**: **falso brinelling**.",
            "En remaches deja **estelas oscuras** detrás de la cabeza: es el **remache 'fumando'** → hay que cambiarlo."],
        key: "Fretting: **roce pequeño** entre piezas. Remache que **«fuma»** (estela oscura) → **cambiarlo**." },
      { h: "Filiforme", img: "img/m6/corr-filiforme.jpg",
        b: ["Son **hilos** de corrosión bajo un acabado de **poliuretano**, cuando la **imprimación** (wash primer con ácido fosfórico) no curó por falta de humedad y el ácido quedó atrapado.",
            "La favorece una humedad del **78-90 %**. Se evita pintando con humedad **por debajo del 70 %** y con **imprimación epoxi**. Bajo **acrílico** (que es poroso) casi no sale.",
            "Sale primero en **cabezas de remache y solapes**. La única cura: **decapar todo**, quitar la corrosión, tratar y volver a pintar."],
        key: "Filiforme: hilos bajo el **poliuretano**. Se evita pintando con humedad **por debajo del 70 %**." },
      { t: "tf", s: "La corrosión filiforme suele formarse bajo acabados acrílicos porque son impermeables.", v: false, e: "El acrílico es poroso y deja que la humedad termine de convertir el ácido; aparece bajo poliuretano.", hint: "El acrílico es **poroso**: deja pasar la humedad que termina de convertir el ácido." }
    ],
    ex: [
      { t: "match", pairs: [["Intergranular","Límites de grano"],["Exfoliación","Extrusiones en capas"],["Frotamiento","Remache fumando"],["Filiforme","Hilos bajo poliuretano"]] },
      { t: "mc", img: "img/m6/corr-exfoliacion.jpg", q: "¿Qué tipo de corrosión muestra la figura?", o: ["Exfoliación","Uniforme","Por frotamiento"], a: 0, hint: "Fíjate si el metal se abre en **hojas**." },
      { t: "fill", s: "La corrosión por frotamiento en superficies de apoyo se llama falso ___.", o: ["brinelling","pitting","crazing"], a: 0, hint: "Las marcas se parecen a las del ensayo con **bola**." }
    ]
  },
  {
    id: "6.4-6", title: "Detectar la corrosión", subs: ["6.4b"], kw: "inspecci|visual|penetrante|ultrasonid|pulso|resonancia|radiograf|rayos X|kilovoltio", nq: 4,
    cards: [
      { h: "Inspección visual", img: "img/m6/inspeccion-visual-corrosion.jpg", cap: "Corrosión filiforme junto a un remache y un solape",
        list: ["El **ojo entrenado** sigue siendo la mejor herramienta.",
               "Aluminio y magnesio: **polvo blanco o gris** en los bordes de chapa y en las cabezas de remache.",
               "**Ampollas** debajo de la pintura.",
               "**Solapes abombados**: las sales ocupan más que el metal y empujan la chapa.",
               "Ayudas: lupas, espejos, **boroscopios** y fibra óptica."],
        key: "La mejor herramienta es el **ojo entrenado**: polvo blanco, **ampollas** y **solapes abombados**." },
      { h: "Líquidos penetrantes",
        b: ["Un líquido que se mete en las grietas (tiene poca tensión superficial). Se limpia lo de fuera y el **revelador** (un polvo blanco que hace de secante) lo saca a la vista. Rojo sobre blanco, o **fluorescente** con luz negra (línea **verde**).",
            "Sirve en férreos, no férreos y plásticos no porosos.",
            "**No funciona** si la grieta está llena de **productos de corrosión, aceite o grasa**, ni en superficies **porosas o ásperas** (casi imposibles de limpiar)."],
        key: "Penetrantes: el **revelador** saca el líquido de la grieta. No sirven si la grieta está **llena de corrosión o grasa**." },
      { t: "mc", q: "¿Cuándo puede fallar la inspección por líquidos penetrantes?", o: ["Si la grieta está llena de productos de corrosión","Si el metal es no férreo","Si la grieta está abierta a la superficie"], a: 0, hint: "Si la grieta ya está **llena**, el líquido no entra." },
      { h: "Ultrasonidos",
        list: ["**Pulso-eco**: el transductor manda un pulso que rebota en la cara de enfrente. En pantalla salen picos: 1.º la cara de delante, **uno en medio = defecto**, y el último la cara de atrás. Si el eco de atrás llega antes, el metal ha perdido espesor.",
               "**Resonancia**: cada espesor «vibra» a una frecuencia. Si la corrosión adelgaza el metal, cambia la lectura o el tono. Se calibra con una muestra del mismo material y así mide el **espesor real**.",
               "Es un método **comparativo**: necesita personal muy formado y confirmar después hasta dónde llega el daño."],
        key: "Pulso-eco: un **pico en medio** = defecto. Si el **eco de atrás llega antes**, ha perdido espesor." },
      { h: "Radiografía",
        b: ["Los rayos X atraviesan la estructura: lo **denso** sale **claro** en el negativo y lo poco denso, **oscuro**. Interpretarla exige mucha experiencia.",
            "Es peligrosa: la radiación **quema y daña la sangre**. Se lleva **dosímetro** de película y se hacen análisis de sangre periódicos.",
            "Energía de **8 a 200 kV**; para corrosión se usa **radiografía blanda** (poca energía)."],
        key: "Rayos X: lo **denso** sale **claro**. Para corrosión, **radiografía blanda**. Es peligrosa: **dosímetro**." },
      { t: "tf", s: "Para buscar corrosión se usa radiografía de alta energía (radiografía dura).", v: false, hint: "El aluminio es ligero: se usan rayos de **poca energía**." }
    ],
    ex: [
      { t: "match", pairs: [["Pulso-eco","Pico intermedio = defecto"],["Resonancia","Frecuencia según espesor"],["Revelador","Polvo blanco que absorbe"],["Radiografía blanda","Baja energía para corrosión"]] }
    ]
  },
  {
    id: "6.4-7", title: "Causas de la corrosión", subs: ["6.4b"], kw: "causa|par galvánico|zona catódica|depósito|medio|pulid|impureza|acritud", nq: 3,
    cards: [
      { h: "Cinco factores",
        list: ["**Pares galvánicos**: dos metales distintos tocándose con electrolito. Al hierro le perjudica el cobre; el aluminio **nunca** se remacha con hierro o cobre.",
               "**Zonas catódicas**: cualquier irregularidad (impurezas, óxidos clavados, **acritud**, tensiones internas, constituyentes distintos) forma pequeñas pilas. Por eso **cuanto más puro, mejor aguanta**, y las aleaciones con muchos constituyentes, peor.",
               "**Productos de corrosión**: si son **porosos** (hierro) → picaduras hondas; si son **impermeables y bien pegados** (aluminio, cadmio) → **protegen**.",
               "**El medio**: el agua de mar y los ambientes industriales lo aceleran.",
               "**La superficie**: cuanto más **pulida**, menos corrosión.",
               "Ojo: muchas **soluciones de limpieza** son corrosivas en sí: quitarlas del todo. **Estropajos**: no usarlos luego en otro metal. **Wash primer**: deja una película protectora de **fosfato**."],
        key: "El aluminio **nunca se remacha con hierro o cobre**. Cuanto **más puro**, mejor aguanta." },
      { t: "mc", q: "¿Por qué el óxido del aluminio protege y el del hierro no?", o: ["El del aluminio es impermeable y adherente","El del hierro es más noble que el metal","El del aluminio conduce la electricidad"], a: 0, hint: "Uno **sella**; el otro es **poroso**." },
      { t: "tf", s: "Una aleación de varios constituyentes suele resistir mejor la corrosión que un metal puro.", v: false, hint: "Varios constituyentes = varias **pilas** internas." }
    ],
    ex: [
      { t: "match", pairs: [["Par galvánico","Metales distintos + electrolito"],["Zona catódica","Impurezas o acritud"],["Óxido de hierro","Poroso, no protege"],["Superficie pulida","Dificulta la corrosión"]] }
    ]
  },
  {
    id: "6.4-8", title: "Zonas propensas del avión", subs: ["6.4b"], kw: "zona|escape|batería|bicarbonato|lavabo|cocina|tren|rueda|bisagra|soldad|drenaje|depósito|cables de control|electrónic", nq: 5,
    cards: [
      { h: "Donde se acumula humedad",
        b: ["Las **uniones y fijaciones** atrapan humedad. La mejor prevención: tenerlo todo **limpio y seco**.",
            "Depósitos: el combustible lleva **~75 ppm** de humedad. Hay que **purgar el agua** que se condensa, porque puede atravesar la capa protectora."],
        key: "La mejor prevención: **todo limpio y seco**. En los depósitos, **purgar el agua**." },
      { h: "Motores, escapes y baterías",
        list: ["**Zona que barren los gases de escape**: deja depósitos muy corrosivos en juntas, bisagras y carenados. Limpiarlos antes de que atraviesen el acabado.",
               "**Tomas de motor y de ventilación**: la lluvia, el polvo y las piedras las **erosionan** y quitan la protección; y la sal en ambiente marino.",
               "**Baterías**: pinturas que aguantan los ácidos. Si se derrama: lavar con agua, **neutralizar con bicarbonato sódico** hasta que no haga burbujas, aclarar y comprobar con **papel de pH**. Si salpica a una persona: primero **lavarle la piel** y primeros auxilios."],
        key: "Zonas castigadas: la que barren los **gases de escape**, las **tomas** de motor y las **baterías**." },
      { t: "mc", q: "¿Con qué se neutraliza el ácido de batería derramado sobre la estructura?", o: ["Bicarbonato sódico","Ácido crómico al 10 %","Desinfectante clorado"], a: 0, hint: "El ácido se neutraliza con una base **suave** de cocina." },
      { h: "Cabina, tren y mandos", img: "img/m6/bisagra-corrosion.jpg", cap: "Bisagra de piano: la corrosión oculta agarrota la unión y rompe las orejetas al accionarla",
        list: ["**Lavabos, cocinas y suelos**: comida ácida y excrementos. Los **desinfectantes con cloro** corroen: **no** se usan.",
               "**Pozos del tren**: la zona más castigada (agua, barro, piedras). Vigilar las **ruedas de magnesio**, los tubos bajo abrazaderas, el equipo eléctrico y las rendijas entre costillas.",
               "**Huecos de las superficies de mando**: difíciles de inspeccionar.",
               "**Bisagras** (sobre todo de piano): metales distintos y humedad. Lubricarlas y moverlas varias veces.",
               "**Cables de mando**: para ver por dentro, **retorcer el cable y separar los hilos**."],
        key: "**Pozos del tren**: la zona más castigada. En lavabos, **nada de desinfectantes con cloro**." },
      { h: "Estructura y sistemas", img: "img/m6/soldadura-puntos.jpg", cap: "Soldadura por puntos: la corrosión ondula la costura",
        list: ["**Soldadura por puntos**: atrapa agentes corrosivos entre las capas. Se detecta con una **regla**: la costura queda **ondulada**. Sellar.",
               "**Solapes de extrusiones 7075/7178**: muy sensibles a la **intergranular**; salen bultos bajo la pintura. Quitarla, tratar con **Alodine 1200**, sellar y repintar.",
               "**Drenajes obstruidos** y **puntos bajos de los depósitos integrales** (purgar el agua).",
               "**Compartimentos electrónicos** y **cables de mando** (retorcerlos para ver entre los hilos).",
               "**Bisagras**: atrapan humedad y juntan metales distintos."],
        key: "Soldadura por puntos: si la costura **sale ondulada**, hay corrosión entre capas." },
      { t: "tf", s: "Los desinfectantes clorados son adecuados para limpiar los lavabos del avión.", v: false, hint: "El cloro es **agresivo** con los metales." }
    ],
    ex: [
      { t: "match", pairs: [["Soldadura por puntos","Costura ondulada"],["Extrusiones 7075","Intergranular"],["Ácido de batería","Bicarbonato sódico"],["Cables de mando","Retorcer para ver entre hilos"]] },
      { t: "fill", s: "Tras neutralizar el ácido de batería se comprueba la superficie con papel de ___.", o: ["pH","lija","filtro"], a: 0, hint: "Se mide la **acidez**." }
    ]
  }
];
