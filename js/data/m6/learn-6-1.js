// Lecciones 6.1 Materiales férreos. Fuente: M06T EFAV cap. 1 y presentación "M6.01 Metales ferrosos".
// Cubre todos los apartados: 1.1.1 metales, 1.1.2 férreos, 1.1.3 tratamientos, 1.1.4 aceros estructurales, 1.2 ensayos, 1.3 inspección y reparación.
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["6.1"] = [
  {
    id: "6.1-1", title: "¿Qué es un metal?", subs: ["6.1a"], kw: "metal|cristal|amorf|celda|retículo|cúbica|hexagonal", nq: 3,
    cards: [
      { h: "Lo que distingue a un metal",
        b: "Hay unos 40 metales muy importantes en la técnica. Todos tienen estas propiedades en común:",
        list: ["Conducen **bien la electricidad y el calor**.",
               "Tienen **brillo metálico**.",
               "Son **sólidos a 20 °C** (menos el mercurio).",
               "Se pueden **deformar**.",
               "Son **opacos** y **estancos**: no dejan pasar líquidos ni gases."],
        key: "Todo metal **conduce** bien, tiene **brillo**, es **sólido a 20 °C** (salvo el mercurio), se **deforma** y es **opaco y estanco**." },
      { h: "Átomos ordenados: estructura cristalina", img: "img/m6/cristalino-amorfo.jpg", cap: "Estructura cristalina frente a amorfa",
        b: ["Todo está hecho de átomos. En los **metales**, los átomos están **ordenados** formando una red: es la estructura **cristalina**.",
            "En muchos **no metales** los átomos están **desordenados**: estructura **amorfa**.",
            "Como los átomos del metal están ordenados, sus propiedades **cambian según la dirección** en que se midan. En un material amorfo son iguales en todas direcciones."],
        key: "Metal = cristalino (ordenado). No metal típico = amorfo (desordenado)." },
      { t: "tf", s: "En un material amorfo la resistencia tiene una dirección dominante.", v: false, e: "Es al revés: al estar los átomos desordenados, el material amorfo tiene las mismas características en cualquier dirección.", hint: "Amorfo = **sin orden** en sus átomos. ¿Puede haber una dirección privilegiada?" },
      { h: "La celda unitaria", img: "img/m6/celdas-unitarias.jpg", cap: "Celdas cúbicas centradas en las caras y en el cuerpo",
        b: ["La pieza más pequeña de esa red es la **celda unitaria**. Se dibuja con los átomos como puntos.",
            "No todos los metales se ordenan igual. Hay **tres tipos** de red:"],
        list: ["**Cúbica centrada en el cuerpo (BCC)**: un átomo en cada esquina del cubo y uno en el centro. Ej.: hierro α a temperatura ambiente.",
               "**Cúbica centrada en las caras (FCC)**: un átomo en cada esquina y uno en el centro de cada cara. Ej.: hierro γ por encima de 723 °C.",
               "**Hexagonal**: un prisma con base de seis lados."],
        key: "**BCC**: átomo en el centro del cubo (hierro α). **FCC**: átomo en el centro de cada cara (hierro γ). **Hexagonal**: prisma de seis lados." },
      { t: "mc", q: "¿Cuál es la unidad más pequeña del retículo espacial de un metal?", o: ["La celda unitaria","El grano o cristalita","El límite de grano"], a: 0, e: "La celda unitaria se repite para formar el retículo. Los granos son agrupaciones enormes de celdas.", hint: "Es la \"celda\" mínima que, repetida, forma todo el retículo." }
    ],
    ex: [
      { t: "match", pairs: [["Cristalina","Átomos ordenados"],["Amorfa","Átomos desordenados"],["Celda unitaria","Unidad mínima del retículo"],["Hierro a 20 °C","Cúbica centrada en el cuerpo"]] },
      { t: "fill", s: "Los metales son sólidos a 20 °C, con la excepción del ___.", o: ["mercurio","plomo","cinc"], a: 0, hint: "Es el metal **líquido** de los termómetros antiguos." },
      { t: "tf", s: "Las propiedades de un metal pueden variar según la dirección en que se analicen.", v: true, e: "Al tener una constitución ordenada, sus propiedades dependen de la orientación.", hint: "Los metales son **cristalinos**, y un cristal no es igual en todas las direcciones." }
    ]
  },
  {
    id: "6.1-2", title: "Fundir y solidificar: los granos", subs: ["6.1a"], kw: "grano|enfriamiento|solidific|agregaci|eutéct|plasma|detención|núcleo", nq: 3,
    cards: [
      { h: "Estados de agregación (ejemplo: cinc)", img: "img/m6/electrones-libres.jpg", cap: "Plasma: iones y electrones libres",
        list: ["**20 °C – sólido**: los enlaces entre iones y electrones mantienen la red en su sitio.",
               "**420 °C – líquido**: los iones vibran tanto que la red se rompe: el metal funde.",
               "**920 °C – gas**: los iones se sueltan del todo y el metal se evapora. El gas es eléctricamente neutro.",
               "**15 000-20 000 °C – plasma**: los átomos pierden electrones y quedan como iones. El plasma **conduce la electricidad** (ej.: el aire que rodea una cápsula al volver a la atmósfera)."],
        key: "Al calentar: **sólido → líquido → gas → plasma**. Solo el **plasma** conduce la electricidad." },
      { h: "Cómo se forman los granos",
        b: ["Cuando el metal fundido se enfría cerca de su punto de solidificación, aparecen **núcleos cristalinos**: pequeños cristales que nacen solos o alrededor de impurezas.",
            "Cada cristal crece hasta chocar con sus vecinos. Cada uno es un **grano** (o cristalita). La frontera entre dos granos es el **límite de grano**.",
            "**Enfriar rápido → muchos núcleos → grano fino.** Enfriar lento → pocos núcleos → grano grueso."],
        key: "Cada cristal que crece es un **grano**; donde chocan dos está el **límite de grano**." },
      { t: "mc", q: "Un metal fundido se enfría muy deprisa. ¿Qué tamaño de grano tendrá?", o: ["Fino, por formarse muchos núcleos","Grueso, por formarse pocos núcleos","El mismo, no depende del enfriamiento"], a: 0, e: "Con enfriamiento rápido se forman muchos núcleos que chocan pronto entre sí: los granos quedan pequeños.", hint: "Enfriar rápido = **muchos núcleos** a la vez." },
      { h: "Punto de detención y margen de detención", img: "img/m6/punto-margen.jpg", cap: "Metal puro: punto de solidificación a temperatura constante. Aleación: margen de solidificación",
        b: ["Al cristalizar, el metal suelta calor (**reacción exotérmica**). En un **metal puro**, ese calor compensa el que pierde, y la temperatura se queda **quieta** mientras solidifica: es el **punto de detención**.",
            "En una **aleación**, la temperatura sigue bajando mientras solidifica: tiene un **margen de detención**, que depende de la proporción de cada componente.",
            "Las aleaciones que, con una composición concreta, solidifican a temperatura fija como un metal puro se llaman **eutécticas**."],
        key: "Metal puro: solidifica a **temperatura fija** (punto de detención). Aleación: en un **margen**, salvo la **eutéctica**." },
      { t: "tf", s: "Un metal puro solidifica a temperatura constante.", v: true, e: "Por eso se dice que tiene un punto de detención, a diferencia del margen de una aleación.", hint: "Recuerda el \"punto de detención\" del metal puro." }
    ],
    ex: [
      { t: "match", pairs: [["Cinc a 420 °C","Funde (líquido)"],["Cinc a 920 °C","Se vaporiza (gas)"],["Plasma","Gas ionizado conductor"],["Aleación eutéctica","Solidifica en un punto"]] },
      { t: "fill", s: "Las líneas de contacto entre cristales vecinos se llaman límites de ___.", o: ["grano","celda","fase"], a: 0, hint: "Cada cristal del metal se llama así." },
      { t: "tf", s: "Una aleación cualquiera solidifica a temperatura constante, igual que un metal puro.", v: false, e: "Las aleaciones tienen un margen de detención; solo las eutécticas se comportan como un metal puro.", hint: "Solo un tipo especial de aleación (la **eutéctica**) se comporta como un metal puro." }
    ]
  },
  {
    id: "6.1-3", title: "Aleaciones: sustitución e inserción", subs: ["6.1a"], kw: "aleaci|sustituci|inserci|alear", nq: 3,
    cards: [
      { h: "¿Qué es alear?",
        b: ["Casi nunca se usan metales puros: se usan **aleados**. Alear es **mezclar en estado líquido** dos o más metales, o metales con no metales.",
            "Sirve para **cambiar las propiedades** del material."],
        key: "Alear es mezclar **en estado líquido** metales entre sí o con no metales, para **cambiar sus propiedades**." },
      { h: "Dos formas de colocar los átomos", img: "img/m6/sustitucion-insercion.jpg", cap: "Aleación por sustitución y por inserción",
        list: ["**Por sustitución**: algunos átomos de la red de un metal se **cambian** por átomos del otro.",
               "**Por inserción**: si los átomos son de tamaños muy distintos, los pequeños (normalmente no metálicos) se **meten en los huecos** de la red del otro.",
               "La inserción **tensa la red**, y eso aumenta la **dureza y la resistencia**. Es lo que pasa con el carbono en el hierro."],
        key: "**Sustitución**: un átomo cambia por otro. **Inserción**: el pequeño se mete en los **huecos** de la red." },
      { t: "mc", q: "En el acero, el carbono se aloja entre los átomos de hierro. ¿Qué tipo de aleación es?", o: ["Por inserción cristalina","Por sustitución cristalina","Por mezcla mecánica de granos"], a: 0, e: "El átomo de carbono es mucho más pequeño que el de hierro y se inserta entre sus celdas, tensando la red.", hint: "El carbono es pequeño y se **mete en los huecos**." },
      { h: "Grados de mezcla",
        b: "Según cómo se mezclan sus componentes al solidificar, las aleaciones pueden estar:",
        list: ["**Completamente mezcladas**: una sola red. Se llaman de **cristales mezcla** (solución sólida).",
               "**Parcialmente mezcladas**: hay cristales mezcla y también cristales de cada componente.",
               "**Sin mezclar**: cada componente cristaliza por su lado."],
        key: "Completamente mezcladas = **una sola red** (solución sólida). Parcialmente o sin mezclar = cristales de cada componente." }
    ],
    ex: [
      { t: "match", pairs: [["Sustitución","Un átomo ocupa el lugar de otro"],["Inserción","Átomos pequeños entre las celdas"],["Alear","Mezclar en estado líquido"]] },
      { t: "tf", s: "La aleación por inserción provoca tensiones en la red que aumentan la dureza.", v: true, hint: "Un átomo metido en un hueco **deforma** la red a su alrededor." }
    ]
  },
  {
    id: "6.1-4", title: "Del mineral al hierro fundido", subs: ["6.1a"], kw: "arrabio|mineral|alto horno|hierro fundido|cubilote|magnetita|hematit|gris|blanco|maleable|dúctil|grafito", nq: 4,
    cards: [
      { h: "Los minerales de hierro",
        b: ["El hierro puro es **demasiado blando y se oxida con facilidad**, así que se alea. Se saca de minerales como:"],
        list: ["**Magnetita** Fe₃O₄ (≈72 % de hierro).",
               "**Hematites** Fe₂O₃ (≈70 % de hierro).",
               "**Siderita** FeCO₃.",
               "Metal ferroso = el que lleva sobre todo hierro."],
        key: "El hierro puro es **blando y se oxida**: por eso se alea. Sale de la **magnetita, hematites y siderita**." },
      { h: "El alto horno y el arrabio", img: "img/m6/alto-horno.jpg", cap: "Alto horno: tragante, cuba, vientre, etalaje y crisol",
        b: ["En el **alto horno** se mete mineral, coque y fundente. El carbono y el monóxido de carbono **quitan el oxígeno** al óxido de hierro (lo **reducen**) y queda hierro.",
            "La parte no metálica del mineral (la **ganga**) forma la **escoria**, que flota encima. El hierro fundido, más pesado, se va al fondo.",
            "Sale **arrabio** (hierro bruto): **3,5-4,5 % de carbono**, más silicio y otras impurezas. Es **quebradizo** y no sirve tal cual: hay que refinarlo."],
        key: "Del alto horno sale **arrabio** (3,5-4,5 % C): es **quebradizo** y hay que **refinarlo**." },
      { t: "tf", s: "El arrabio puede usarse directamente para fabricar piezas estructurales.", v: false, e: "Con 3,5-4,5 % de carbono es quebradizo: se refina para obtener acero o se refunde para hacer fundición.", hint: "El arrabio tiene **demasiado carbono** e impurezas." },
      { h: "Hierro fundido (colado)",
        b: ["El arrabio se vuelve a fundir en un **horno de cubilote** con carbón, chatarra y piedra caliza. Funde a unos **1200 °C** (el hierro puro funde a 1538 °C) y se echa en moldes.",
            "Tiene **4-6 % de carbono**. Es barato, rígido, aguanta bien la **compresión** (no la tracción), se mecaniza fácil y es muy fluido para moldear. Ej.: bloques de cilindros y carcasas."],
        list: ["**Fósforo**: lo vuelve frágil, aunque mejora la fluidez → lo mínimo posible.",
               "**Azufre**: lo vuelve frágil y peor para soldar → lo mínimo posible.",
               "**Manganeso**: se une al azufre (anula su efecto) y aumenta la dureza.",
               "**Silicio**: decide en qué forma queda el carbono (ferrita, cementita, grafito) y ablanda el hierro."],
        key: "Fundición: **4-6 % C**, funde a ≈1200 °C, aguanta la **compresión** (no la tracción). Fósforo y azufre, **lo mínimo**." },
      { h: "Cuatro tipos de fundición",
        list: ["**Gris**: se enfría **despacio** y el carbono queda como **grafito**. Blanda y débil a tracción, pero se autolubrica, amortigua vibraciones y se mecaniza fácil.",
               "**Blanca**: se enfría **rápido**, sin grafito y con mucha cementita. **Dura y frágil**.",
               "**Maleable**: se obtiene **recociendo fundición blanca**; el carbono queda en trocitos muy finos.",
               "**Dúctil (nodular)**: se le añade **magnesio** y el carbono forma **bolitas (nódulos esféricos)**. Aguanta golpes y se mecaniza bien."],
        key: "**Gris**: grafito, se autolubrica. **Blanca**: dura y frágil. **Maleable**: blanca recocida. **Dúctil**: magnesio → bolitas." },
      { t: "mc", q: "¿Cómo se obtiene la fundición dúctil?", o: ["Añadiendo magnesio al arrabio fundido","Recociendo piezas de fundición blanca","Enfriando muy rápido la fundición gris"], a: 0, e: "El magnesio hace que el carbono forme pequeños nódulos esféricos. La maleable sale de recocer fundición blanca.", hint: "Es un metal ligero que convierte el grafito en **esferas**." }
    ],
    ex: [
      { t: "match", pairs: [["Fundición gris","Grafito, enfriado lento"],["Fundición blanca","Cementita, enfriado rápido"],["Fundición maleable","Fundición blanca recocida"],["Fundición dúctil","Nódulos por magnesio"]] },
      { t: "fill", s: "El elemento que se combina con el azufre y neutraliza su efecto fragilizante es el ___.", o: ["manganeso","fósforo","silicio"], a: 0, hint: "Es el elemento que siempre \"atrapa\" al azufre." },
      { t: "tf", s: "La fundición gris amortigua bien las vibraciones gracias al grafito.", v: true, hint: "El **grafito** da a la fundición gris autolubricación y amortiguación." }
    ]
  },
  {
    id: "6.1-5", title: "Fabricar acero: el afino", subs: ["6.1a"], kw: "afino|Thomas|Siemens|oxígeno|eléctric|acero es|2,06|grafito", nq: 3,
    cards: [
      { h: "Acero frente a fundición",
        b: ["El **acero** es una aleación de hierro y carburo de hierro que se puede **forjar**, con **hasta un 2,06 % de carbono**.",
            "Todos los metales férreos llevan carbono. La diferencia está en cómo está: **el acero nunca tiene carbono suelto (grafito)**."],
        key: "Acero = **hasta 2,06 % C** y **nunca carbono suelto (grafito)**." },
      { h: "El afino", img: "img/m6/convertidor.jpg", cap: "Afino en el convertidor: llenado, soplado de oxígeno, desescoriado y colada",
        b: "Pasar de arrabio a acero (**afino**) es **bajar el carbono** y las impurezas hasta lo admisible. Hay cuatro formas:",
        list: ["**Thomas (con aire)**: se sopla aire. Contamina y da **acero de baja calidad** por el **nitrógeno** del aire.",
               "**Soplado con oxígeno (LD, Linz-Donawitz)**: el carbono sale como gas y las impurezas pasan a la escoria con cal. Se añade chatarra para enfriar. Acero con **poco nitrógeno**, para construcción general.",
               "**Siemens-Martin (en solera)**: pensado para **aprovechar chatarra** con una llama oxidante. La escoria aísla el baño del aire → **aceros de calidad**.",
               "**Eléctrico (en solera)**: con chatarra buena o coladas ya afinadas, cal y espato flúor. Da **aceros especiales** y de herramientas, muy puros."],
        key: "Afinar es **bajar el carbono y las impurezas**. Thomas (aire) da acero **de baja calidad** por el nitrógeno." },
      { t: "mc", q: "¿Por qué el acero Thomas es de baja calidad?", o: ["Se contamina con el nitrógeno del aire soplado","Se queda con demasiado carbono libre","Tiene demasiado níquel por la chatarra"], a: 0, e: "En el procedimiento Thomas se sopla aire a través del arrabio y el nitrógeno queda en el acero.", hint: "Thomas soplaba **aire**, no oxígeno puro." },
      { h: "Designación por letras según el horno",
        b: "En la designación SAE/AISI, una letra delante dice en qué horno se hizo el acero al carbono:",
        list: ["**B**: horno Bessemer (ácido).",
               "**C**: horno de solera abierta (básico).",
               "**E**: horno eléctrico."],
        key: "Letra delante del código: **B** Bessemer, **C** solera abierta, **E** horno eléctrico." }
    ],
    ex: [
      { t: "match", pairs: [["Thomas","Afino con aire"],["LD","Soplado con oxígeno"],["Siemens-Martin","Reconvertir chatarra"],["Horno eléctrico","Aceros especiales"]] },
      { t: "fill", s: "El acero puede contener hasta un ___ % de carbono.", o: ["2,06","0,80","4,5"], a: 0, hint: "Es el límite entre acero y fundición, algo más del 2 %." },
      { t: "tf", s: "Un acero puede contener carbono libre en forma de grafito.", v: false, e: "Esa es justo la diferencia con la fundición.", hint: "El grafito libre es propio de la **fundición**." }
    ]
  },
  {
    id: "6.1-6", title: "Constituyentes del acero", subs: ["6.1a"], kw: "austenita|ferrita|cementita|perlita|martensita|eutectoide|723|crítico", nq: 4,
    cards: [
      { h: "Los cinco constituyentes",
        list: ["**Ferrita**: hierro α casi sin carbono (<0,008 %). El **más blando**.",
               "**Cementita**: carburo de hierro **Fe₃C** (6,67 % C). El **más duro y frágil**.",
               "**Perlita**: láminas alternas de ferrita (88,7 %) y cementita (11,3 %), con 0,77-0,8 % C. Brilla como una perla.",
               "**Austenita**: carbono disuelto en hierro γ (hasta 2,11 %). Blanda, tenaz, **no magnética** y la más densa. Aparece desde **723 °C**; no existe a temperatura ambiente.",
               "**Martensita**: hierro α **sobresaturado** de carbono, que se forma al **enfriar muy rápido** la austenita. La más dura después de la cementita."],
        key: "**Ferrita**: la más blanda. **Cementita**: la más dura y frágil. **Martensita**: la siguiente en dureza. **Austenita**: no magnética." },
      { t: "mc", q: "¿Cuál es el constituyente más blando del acero?", o: ["La ferrita","La austenita","La perlita"], a: 0, e: "La ferrita es prácticamente hierro α puro. La cementita es el más duro.", hint: "Es la fase de **hierro casi puro**." },
      { h: "Según el carbono: eutectoide, hipo e hiper", img: "img/m6/diagrama-fe-c.jpg", cap: "Diagrama hierro-carburo de hierro",
        list: ["**Eutectoide (0,80 % C)**: todo es **perlita**, con aspecto uniforme.",
               "**Hipoeutectoide (menos de 0,80 % C)**: islas de perlita en un fondo de **ferrita**.",
               "**Hipereutectoide (más de 0,80 % C)**: perlita y **cementita** en los límites de grano."],
        key: "La frontera es **0,80 % C**: eutectoide = todo perlita; por debajo, hipo; por encima, hiper." },
      { h: "El cambio de red a 723 °C",
        b: ["A temperatura ambiente el hierro es **cúbico centrado en el cuerpo (hierro α)**. Por encima de **723 °C** pasa a **cúbico centrado en las caras (hierro γ)** y disuelve el carbono: eso es la **austenita**, una solución sólida.",
            "Si calientas un acero con 0,3 % C a ritmo constante, la temperatura **se para** a 723 °C y otra vez más arriba. En esas pausas el calor se gasta en reordenar el cristal: son los **puntos críticos**.",
            "Punto crítico **inferior ≈ 723 °C**, igual en todos los aceros. El **superior** depende del carbono."],
        key: "Por encima de **723 °C** el hierro pasa de **α** (centrado en el cuerpo) a **γ** (centrado en las caras): la **austenita**." },
      { t: "tf", s: "El punto crítico superior es el mismo para todos los aceros.", v: false, e: "El que es igual (≈723 °C) es el inferior; el superior varía con el carbono.", hint: "El inferior (723 °C) es común; el superior depende del **carbono**." }
    ],
    ex: [
      { t: "match", pairs: [["Cementita","Fe₃C, la más dura"],["Perlita","Láminas ferrita + cementita"],["Austenita","Hierro γ, no magnética"],["Martensita","Aparece al templar"]] },
      { t: "fill", s: "Un acero con más de 0,80 % de carbono se llama ___.", o: ["hipereutectoide","hipoeutectoide","eutectoide"], a: 0, hint: "\"Hiper\" = **por encima** del eutectoide." },
      { t: "tf", s: "Por encima de 723 °C el hierro pasa a red cúbica centrada en las caras.", v: true, hint: "Por encima de 723 °C aparece la **austenita** (hierro γ)." }
    ]
  },
  {
    id: "6.1-7", title: "El carbono y el estado del metal", subs: ["6.1a"], kw: "carbono|frío|caliente|acritud|grano|bajo|medio|alto", nq: 3,
    cards: [
      { h: "El carbono, el aleante principal",
        b: ["El carbono forma **cementita** con el hierro y es lo que permite **tratar térmicamente** el acero. Más carbono → más dureza y resistencia, pero **peor para deformar y soldar**."],
        list: ["**Bajo carbono (0,10-0,30 %, SAE 1010-1030)**: alambre de frenado, casquillos de cable, terminales roscados y chapa de estructura secundaria. Se suelda y mecaniza bien, pero templa mal.",
               "**Medio carbono (0,30-0,50 %)**: admite tratamiento térmico sin perder ductilidad. Para forja, mecanizado y cuando se quiere la superficie dura.",
               "**Alto carbono (0,50-1,05 %)**: muy duro. Muelles, limas y herramientas de corte.",
               "**Fósforo**: un poco sube el límite elástico y la resistencia a la corrosión del aire; con más de **0,05 %** el acero se vuelve **quebradizo en frío**."],
        key: "**Más carbono → más dureza y resistencia**, pero peor para **deformar y soldar**." },
      { t: "mc", q: "¿Qué ocurre al aumentar el carbono de un acero?", o: ["Templa mejor pero se suelda peor","Se suelda mejor pero templa peor","Se vuelve más blando y maleable"], a: 0, e: "Más carbono = más respuesta al tratamiento térmico y más dureza, pero menos maleabilidad y soldabilidad.", hint: "El carbono ayuda al temple, pero **complica** la soldadura." },
      { h: "La condición del grano",
        b: ["**Trabajo en frío** (doblar, comprimir o laminar a temperatura normal): el grano se deforma y el metal queda **duro y frágil**. Se llama **acritud**: gana dureza y resistencia, pierde ductilidad.",
            "**Trabajo en caliente** (forja, laminado, extrusión): el grano puede **crecer demasiado** y debilitar el metal, aunque no llegue a fundir.",
            "Los dos problemas se arreglan **recristalizando** el metal con un tratamiento térmico."],
        key: "**En frío**: grano deformado, **duro y frágil** (acritud). **En caliente**: el grano puede **crecer demasiado**." },
      { t: "tf", s: "La acritud aumenta la dureza del metal pero reduce su ductilidad.", v: true, hint: "Acritud = endurecimiento por **deformación en frío**." }
    ],
    ex: [
      { t: "match", pairs: [["Bajo carbono","Alambre de frenado"],["Medio carbono","Piezas forjadas"],["Alto carbono","Limas y muelles"],["Trabajo en frío","Acritud"]] },
      { t: "fill", s: "El trabajo en caliente excesivo puede provocar un crecimiento del ___.", o: ["grano","carbono","níquel"], a: 0, hint: "Mucho calor durante mucho tiempo hace **crecer** algo." }
    ]
  },
  {
    id: "6.1-8", title: "Designación SAE de los aceros", subs: ["6.1a"], kw: "SAE|serie|dígito|4130|AISI", nq: 4,
    cards: [
      { h: "Cuatro dígitos",
        b: ["Se lee así: **1.ª cifra** = elemento de aleación principal · **2.ª** = su porcentaje (o subfamilia) · **3.ª y 4.ª** = **carbono en centésimas de %**.",
            "Ejemplo: **SAE 4130** → familia 41XX (**cromo-molibdeno**) con **0,30 % C**. Es la familia más usada en aviones: se suelda (arco o gas), se mecaniza y responde bien al tratamiento térmico. Se usa en cilindros y otras piezas del motor muy cargadas."],
        list: ["**1XXX** carbono · **2XXX** níquel · **3XXX** cromo-níquel",
               "**4XXX** molibdeno · **5XXX** cromo · **6XXX** cromo-vanadio",
               "**7XXX** tungsteno · **8XXX** níquel-cromo-molibdeno · **9XXX** manganeso-silicio"],
        key: "SAE de 4 cifras: las **dos primeras** dicen la aleación; las **dos últimas**, el **carbono en centésimas de %**." },
      { t: "mc", q: "¿Qué indican los dos últimos dígitos de SAE 1045?", o: ["0,45 % de carbono","4,5 % de níquel","Dureza de 45 HRC"], a: 0, hint: "Dos últimas cifras ÷ 100 = % de carbono." },
      { h: "Solo la primera cifra",
        list: ["**1** carbono · **2** níquel · **3** cromo-níquel · **4** molibdeno",
               "**5** cromo · **6** cromo-vanadio · **7** tungsteno",
               "**8** níquel-cromo-molibdeno · **9** manganeso-silicio",
               "Ejemplo: **4130** → empieza por 4 (molibdeno), familia **41XX** cromo-molibdeno; el 30 del final es 0,30 % de carbono."],
        key: "La primera cifra da la familia: **1** carbono, **2** níquel, **3** Cr-Ni, **4** molibdeno, **5** cromo…" },
      { t: "tf", s: "Un acero SAE 5140 es un acero al cromo con 0,40 % de carbono.", v: true, hint: "Serie 5 = cromo; 40 → 0,40 % C." }
    ],
    ex: [
      { t: "match", pairs: [["SAE 1XXX","Carbono"],["SAE 41XX","Cromo-molibdeno"],["SAE 2XXX","Níquel"],["SAE 6XXX","Cromo-vanadio"]] },
      { t: "fill", s: "La serie SAE 6XXX corresponde a aceros al ___.", o: ["cromo-vanadio","cromo","molibdeno"], a: 0, hint: "Primera cifra 6: cromo con un segundo aleante." }
    ]
  },
  {
    id: "6.1-9", title: "Elementos de aleación", subs: ["6.1a"], kw: "níquel|cromo|manganeso|vanadio|cobalto|molibdeno|tungsteno|aleado|A286|Inconel", nq: 4,
    cards: [
      { h: "¿Para qué alear el acero?",
        list: ["Para tener **mucha resistencia**, o resistencia al desgaste, elasticidad o resistencia a la corrosión.",
               "Para conseguirlo con **tratamientos térmicos más suaves**.",
               "Para que el tratamiento **llegue igual a toda la pieza**."],
        b: "Los aceros aleados van en trenes de aterrizaje, bancadas de motor, anclajes de ala y motor, bisagras, pernos y piezas de motor. Se alea:",
        key: "Se alea para ganar **resistencia** con **tratamientos más suaves** y que el tratamiento **llegue a toda la pieza**." },
      { h: "Níquel y cromo",
        list: ["**Níquel**: impide que el grano crezca, sube resistencia y tenacidad, mejora la corrosión y baja las temperaturas críticas (temple más suave). Con **25 % Ni** el acero es austenítico y **no magnético**; con **35 %** casi **no se dilata**. Pernos y pasadores.",
               "**Cromo**: sube dureza, resistencia y resistencia a la corrosión, pero **hace crecer el grano** (al revés que el níquel). Bolas y rodillos de rodamientos.",
               "**Poco Ni/Cr (3 % Ni, 1 % Cr)**: cigüeñales y bielas. **Mucho Ni/Cr (18 % Cr, 8 % Ni)**: aceros inoxidables."],
        key: "**Níquel**: impide que crezca el grano. **Cromo**: lo hace crecer, pero sube dureza y resistencia a la corrosión." },
      { t: "mc", q: "¿Qué efecto tiene añadir un 35 % de níquel al acero?", o: ["Su coeficiente de dilatación es casi cero","Se vuelve magnético y muy duro","Se puede nitrurar sin cromo"], a: 0, e: "Con 25 % Ni el acero es austenítico (no magnético); con 35 % su dilatación es prácticamente nula.", hint: "Con tanto níquel, la pieza **no cambia de medida** con la temperatura." },
      { h: "Los demás aleantes",
        list: ["**Manganeso**: resistencia, tenacidad y aguante a golpes y desgaste. Con **12 % Mn** es blando, pero su superficie se endurece mucho al trabajarlo en frío (trituradoras).",
               "**Vanadio** (muy poco): más resistencia a tracción, límite elástico, golpes y fatiga. **Muelles**.",
               "**Cobalto**: herramientas de corte e **imanes permanentes**.",
               "**Molibdeno** (muy poco): afina el grano, aguanta mejor la deformación en caliente, los golpes, el desgaste y la **fatiga**, y evita que algunos aceros Cr-Ni se vuelvan frágiles al calentarlos. Estructura de alta resistencia y **camisas de cilindro**.",
               "**Tungsteno (volframio)**: funde a temperatura altísima, así que el acero **sigue duro aunque se caliente**. Herramientas de corte rápidas y platinos de magnetos.",
               "**Cromo-vanadio**: acero dúctil, tenaz y fuerte. **Rodamientos de bolas y llaves**."],
        key: "**Vanadio**: muelles. **Cobalto**: herramientas e imanes. **Molibdeno**: afina el grano. **Manganeso 12 %**: se endurece al trabajarlo." },
      { h: "Superaleaciones",
        list: ["**A-286**: superaleación de **base hierro**, con mucha resistencia mecánica y a la corrosión hasta unos **700 °C**.",
               "**Inconel**: familia hierro-cromo-níquel parecida al inoxidable, pero se clasifica como **aleación de níquel**, no como acero."],
        key: "**A-286**: base hierro, hasta ≈700 °C. **Inconel**: es **aleación de níquel**, no acero." },
      { t: "tf", s: "El cromo frena el crecimiento del grano igual que el níquel.", v: false, e: "El cromo lo favorece; por eso se combinan níquel y cromo para controlarlo.", hint: "El níquel afina el grano. ¿Y el cromo hace lo mismo?" }
    ],
    ex: [
      { t: "match", pairs: [["Vanadio","Muelles"],["Cobalto","Imanes permanentes"],["Cromo","Bolas de rodamiento"],["Manganeso 12 %","Se endurece al trabajarlo"]] },
      { t: "fill", s: "El A286 es una superaleación con base de ___.", o: ["hierro","níquel","cobalto"], a: 0, hint: "Es una superaleación **férrea**." }
    ]
  },
  {
    id: "6.1-10", title: "Inoxidables y aceros estructurales", subs: ["6.1a"], kw: "inoxidable|austen|ferrít|martens|18-8|maraging|maragin", nq: 4,
    cards: [
      { h: "Tres familias de inoxidable",
        b: "Llevan mucho **cromo y níquel**: aguantan la corrosión y el calor. Se usan en **cortafuegos** y **sistemas de escape**. Hay tres familias:",
        list: ["**Austeníticos** (Cr + Ni, a veces Mn): **no son magnéticos**. Solo se endurecen **trabajándolos en frío**; el tratamiento térmico solo los recuece. El más usado es el **18-8** (18 % Cr, 8 % Ni).",
               "**Ferríticos** (Cr y algo de Al): **sin carbono**, así que no responden al tratamiento térmico.",
               "**Martensíticos** (solo Cr): **son magnéticos** y quedan muy duros si se templan."],
        key: "**Austeníticos**: no magnéticos, solo endurecen en frío. **Ferríticos**: sin tratamiento térmico. **Martensíticos**: magnéticos y templables." },
      { t: "mc", q: "El acero 18-8 aumenta su resistencia mecánica mediante:", o: ["Trabajo en frío","Temple y revenido","Nitruración en amoníaco"], a: 0, hint: "Los austeníticos **no templan**." },
      { h: "Los tres aceros estructurales del avión",
        list: ["**Maraging** (también llamados martensíticos): **muy tenaces y muy resistentes a la vez**. Casi sin carbono (**0,03 %**, para que no se forme carburo de titanio), con **18 % Ni o más**, cobalto y titanio. Se calientan a **850 °C** y se enfrían despacio. **No son inoxidables**: hay que protegerlos.",
               "**Medio carbono y baja aleación** (0,25-0,50 % C con Mo, V, Co, Cr, Ni): se usan **templados**. Versátiles, aguantan bien la fatiga y tienen una tenacidad aceptable. **Trenes de aterrizaje**.",
               "**Inoxidables**: 0,08-0,25 % C, **15 % Cr o más** y ≈5 % Ni. Resistencia moderada, parecida a la de los de medio carbono."],
        key: "**Maraging**: muy tenaz, 0,03 % C, **no inoxidable**. **Medio carbono baja aleación**: trenes de aterrizaje." },
      { t: "tf", s: "Los aceros maraging son resistentes a la corrosión por su alto contenido en níquel.", v: false, e: "Pese al níquel no son inoxidables y requieren protección contra la corrosión.", hint: "Pese a su mucho níquel, el manual dice que **requieren protección**." }
    ],
    ex: [
      { t: "match", pairs: [["Austenítico","No magnético"],["Martensítico","Magnético y templable"],["Ferrítico","Sin carbono, no se trata"],["Maraging","Tenaz y muy resistente"]] },
      { t: "fill", s: "El carbono de los aceros maraging se limita para evitar formar carburo de ___.", o: ["titanio","cromo","níquel"], a: 0, hint: "Los maraging llevan un aleante que formaría carburos con el carbono." }
    ]
  },
  {
    id: "6.1-11", title: "Recocidos", subs: ["6.1a"], kw: "recocido|normaliz|tensiones|ablandamiento|recristaliz|tratamiento", nq: 3,
    cards: [
      { h: "¿Qué es un tratamiento térmico?",
        b: ["Un tratamiento térmico es **calentar y enfriar** el metal **sin fundirlo** para cambiar sus propiedades: hacerlo más duro, más resistente, más tenaz, más blando o quitarle tensiones.",
            "Lo que mejora una cosa suele empeorar otra: si se endurece, se vuelve más **frágil**. Lo que manda es la **temperatura** y la **velocidad de enfriamiento** (en horno, aire, agua, aceite o baño de sales)."],
        list: ["**Recocidos**: quitar tensiones, ablandar, normalizar y recristalizar.",
               "**Endurecimiento**: temple a fondo, temple superficial y nitruración.",
               "**Revenido** y **bonificado**."],
        key: "Tratamiento térmico = **calentar y enfriar sin fundir**. Mandan la **temperatura** y la **velocidad de enfriamiento**." },
      { h: "Recocido: lento, mantener, lento", img: "img/m6/temperaturas-tratamiento.jpg", cap: "Márgenes de temperatura de normalizado, temple, recocido de ablandamiento y de eliminación de tensiones",
        b: "Todos siguen el mismo esquema: calentar despacio, mantener un tiempo y **enfriar despacio**.",
        list: ["**Eliminar tensiones**: las dejan el conformado en frío, la soldadura, el mecanizado o un enfriamiento desigual. **Más de 600 °C unas 2 h** y enfriamiento muy lento.",
               "**Ablandamiento**: a **≈723 °C**. Las láminas de cementita se vuelven **bolitas (esferoidales)**: la herramienta corta mejor y la pieza se conforma mejor en frío.",
               "**Normalizado**: para el grano grueso o irregular que dejan laminar, forjar o fundir. Un recocido corto a **820-920 °C** y **enfriar al aire** → grano fino y uniforme.",
               "**Recristalización**: quita la **acritud** del conformado en frío (cuando se deforma mucho, los planos de deslizamiento se bloquean y el acero se vuelve frágil). Desde **450 °C** crecen granos nuevos que sustituyen a la red tensionada; dura menos de una hora."],
        key: "Todo recocido: **calentar despacio, mantener y enfriar despacio**." },
      { t: "mc", q: "¿Qué recocido termina con enfriamiento al aire?", o: ["El normalizado","El de eliminar tensiones","El de ablandamiento"], a: 0, e: "El normalizado se calienta a 820-920 °C y se enfría al aire para afinar el grano.", hint: "Es el recocido que deja el acero \"normal\"." },
      { t: "tf", s: "El recocido de ablandamiento convierte las láminas de cementita en granos esferoidales.", v: true, hint: "Ablandar = la cementita pasa de láminas a **bolitas**." }
    ],
    ex: [
      { t: "match", pairs: [["Eliminar tensiones",">600 °C, 2 h"],["Ablandamiento","≈723 °C, cementita esferoidal"],["Normalizado","820-920 °C, al aire"],["Recristalización","Desde 450 °C, quita acritud"]] },
      { t: "fill", s: "Un acero muy deformado en frío que se ha vuelto frágil necesita un recocido de ___.", o: ["recristalización","normalizado","ablandamiento"], a: 0, hint: "Hay que **rehacer** los granos." }
    ]
  },
  {
    id: "6.1-12", title: "Temple, revenido y bonificado", subs: ["6.1a"], kw: "temple|templ|revenido|bonific|martensita|enfriamiento", nq: 3,
    cards: [
      { h: "Temple a fondo",
        b: ["Se calienta un acero con **más de 0,20 % C** por encima de la línea GS-K, hasta que es **austenita**, y se enfría **muy rápido** (agua, aceite o aire).",
            "A unos **1000 °C/s** a la austenita **no le da tiempo** a volver a ser ferrita y perlita. El carbono queda atrapado en una red centrada en el cuerpo que se deforma: es la **martensita**, dura y frágil.",
            "Hay una velocidad **máxima** (si se pasa → **grietas**) y una **mínima** (si no se llega → la pieza **no se endurece**)."],
        key: "Temple = austenita enfriada **muy rápido** → **martensita**, dura y frágil." },
      { t: "tf", s: "Si el enfriamiento del temple es demasiado lento, la pieza no llega a endurecer.", v: true, hint: "El temple necesita un enfriamiento **rápido**." },
      { h: "Revenido y bonificado",
        b: ["Recién templada, la pieza tiene **dureza de vidrio**: muy dura y frágil.",
            "El **revenido** la vuelve a calentar a **200-300 °C** y la enfría: pierde algo de dureza y gana **tenacidad**. Queda una dureza **que se puede usar**.",
            "**Bonificado = temple + revenido**, para aceros con **0,2-0,6 % C**: temple en agua o aceite y revenido a **550-650 °C** enfriando despacio. Cambiando el enfriamiento se ajustan las propiedades."],
        key: "**Revenido** a 200-300 °C: menos dura, más tenaz. **Bonificado** = temple + revenido a **550-650 °C**." },
      { t: "mc", q: "¿Cómo se llama el tratamiento formado por temple seguido de revenido?", o: ["Bonificado","Normalizado","Cementado"], a: 0, hint: "Temple + revenido = tratamiento de \"mejora\"." }
    ],
    ex: [
      { t: "match", pairs: [["Temple","Enfriamiento muy rápido"],["Revenido","Recupera tenacidad"],["Bonificado","Temple + revenido"],["Enfriar demasiado rápido","Grietas"]] },
      { t: "fill", s: "El revenido tras el temple se hace a ___.", o: ["200-300 °C","820-920 °C","900 °C"], a: 0, hint: "Revenido **bajo** para mantener la dureza." }
    ]
  },
  {
    id: "6.1-13", title: "Endurecimiento superficial", subs: ["6.1a"], kw: "superficial|cementa|nitrur|inducción|llama|amoníaco", nq: 3,
    cards: [
      { h: "Superficie dura, núcleo tenaz",
        b: "Se busca una capa exterior **dura y que aguante el desgaste**, con un interior **tenaz**. Hay tres formas de conseguirlo:",
        key: "Se busca **fuera dura** contra el desgaste y **dentro tenaz**." },
      { h: "1. Temple superficial (con el carbono propio)",
        b: ["Para aceros con **más de 0,2 % C** (usa el carbono que ya tiene).",
            "Se calienta solo la superficie con **llama** o con **corriente alterna de alta frecuencia** (inducción) y se enfría al momento con un **chorro de agua**.",
            "La profundidad depende de la **velocidad** a la que avanza el conjunto inductor-chorro."],
        key: "Temple superficial: aceros con **más de 0,2 % C**. Se calienta **solo la superficie** y se enfría al momento." },
      { h: "2. Cementación (con carbono aportado)",
        b: ["Para aceros **con poco carbono (menos de 0,2 %)**: se le añade carbono por fuera.",
            "La pieza se recuece en un medio con carbono (gas, polvo, pasta o sales) a **900 °C hasta 10 h**: el carbono entra por **difusión**. Queda una capa de **≈0,8 % C** y **0,2-1,8 mm**, y después se **templa**.",
            "Las zonas que no deben endurecerse se tapan con pasta, se cobrean o se dejan con material de sobra que se mecaniza luego. Si el grano crece demasiado, se normaliza."],
        key: "Cementación: aceros con **menos de 0,2 % C**. Se **añade carbono** por fuera y **después se templa**." },
      { t: "mc", q: "¿Qué aceros necesitan cementación para endurecer su superficie?", o: ["Los de menos de 0,2 % de carbono","Los de más de 0,8 % de carbono","Los inoxidables austeníticos"], a: 0, e: "Sin suficiente carbono no se forma martensita: primero hay que aportarlo por difusión.", hint: "Por debajo de cierto carbono el acero **no templa**." },
      { h: "3. Nitruración", img: "img/m6/horno-nitruracion.jpg", cap: "Horno de nitruración con amoníaco",
        b: ["Aquí la dureza no sale de tensar la red, sino de **nitruros**: compuestos de Fe, Cr, Al o Ni con nitrógeno.",
            "**Nitruración gaseosa**: solo para aceros con **Cr y Al** (o Cr, Al y Ni). Horno cerrado con **amoníaco** a **500-520 °C** durante **10-100 h**, y se deja enfriar **despacio** en el horno, **sin temple**. Típico de engranajes."],
        key: "Nitruración: dureza por **nitruros**, a 500-520 °C, y **sin temple** al final." },
      { t: "tf", s: "La nitruración requiere templar la pieza al final.", v: false, e: "Se enfría lenta y uniformemente en el horno; los nitruros ya son durísimos.", hint: "La nitruración endurece **sin** temple." }
    ],
    ex: [
      { t: "match", pairs: [["Temple superficial","Llama o inducción + agua"],["Cementación","Carbono por difusión a 900 °C"],["Nitruración","Amoníaco a 500-520 °C"]] },
      { t: "fill", s: "La capa cementada tiene un espesor de ___.", o: ["0,2 a 1,8 mm","5 a 10 mm","0,01 a 0,02 mm"], a: 0, hint: "Es una capa de **pocos** milímetros." }
    ]
  },
  {
    id: "6.1-14", title: "Ensayos de taller", subs: ["6.1b"], kw: "taller|sonido|plegado|chispa|lima|visual|sulfato", nq: 3,
    cards: [
      { h: "Para qué sirven los ensayos",
        b: ["Los ensayos dicen qué material es, cómo se comporta (calor, frío, corrosión, rozamiento…) y qué defectos tiene: grietas, huecos, inclusiones.",
            "Hay dos tipos: **ensayos de taller**, rápidos y orientativos, y **ensayos tecnológicos**, de laboratorio y normalizados (DIN, ISO).",
            "Los **tecnológicos** dan valores exactos y quedan en **informes escritos**, así que los datos se pueden comprobar y demostrar más tarde."],
        key: "Ensayos de **taller**: rápidos y orientativos. **Tecnológicos**: de laboratorio, normalizados y con **valores exactos**." },
      { h: "Pruebas rápidas", img: "img/m6/prueba-chispa.jpg", cap: "Prueba de la chispa",
        list: ["**Imán**: los aceros **austeníticos no son magnéticos**.",
               "**Sulfato de cobre**: el cobre **no se pega** al acero inoxidable.",
               "**Sonido**: se cuelga la pieza y se golpea con madera dura. Sana → suena limpio y largo. Con grietas → suena sucio y apagado.",
               "**Plegado**: se dobla en el tornillo de banco hasta que rompe. Más dobleces → más **tenacidad y deformabilidad**.",
               "**Chispa**: en la muela, la forma y el color de las chispas dicen cuánto **carbono** tiene. Mejor a oscuras y comparando con una barra patrón.",
               "**Lima**: si **muerde**, esa zona **no** está endurecida; si resbala, sí."],
        key: "Pieza sana → **suena limpio y largo**. Si la **lima muerde**, esa zona **no está endurecida**." },
      { t: "mc", q: "En la prueba de sonido, ¿qué indica un sonido impuro y amortiguado?", o: ["Que la pieza tiene grietas","Que la pieza está templada","Que el acero es inoxidable"], a: 0, hint: "Una pieza sana **suena limpia**." },
      { h: "Prueba visual",
        b: "Los **semielaborados** suelen venir marcados con **pintura de color o un sello**. Si no, el aspecto ayuda:",
        list: ["Cantos redondeados, cascarilla y caras abombadas → acero de construcción **laminado en caliente**.",
               "Superficie mate, cantos vivos y caras planas → acero de construcción **laminado o estirado en frío**.",
               "Negro brillante y poca cascarilla → acero de herramientas laminado en caliente. Liso y plateado → de herramientas estirado y rectificado.",
               "Colores naturales (amarillo, pardo rojizo, blanco, gris), **radios pequeños y cantos vivos** → **no férreos**.",
               "Mate con poros y gris claro → **acero moldeado**. Basta, granulosa y gris negruzca → **fundición**."],
        key: "Cantos redondeados y cascarilla → **en caliente**. Mate y cantos vivos → **en frío**. Colores naturales → **no férreo**." }
    ],
    ex: [
      { t: "match", pairs: [["Prueba de la chispa","Contenido de carbono"],["Prueba de la lima","¿Está endurecida?"],["Prueba de plegado","Tenacidad"],["Sulfato de cobre","Detecta inoxidable"]] },
      { t: "tf", s: "Si la lima muerde la pieza, esa zona está endurecida.", v: false, e: "Si muerde, no está endurecida; si resbala sin efecto, sí lo está.", hint: "Una pieza dura hace que la lima **resbale**." }
    ]
  },
  {
    id: "6.1-15", title: "Ensayo de tracción", subs: ["6.1b"], kw: "tracción|alargamiento|fluencia|elástico|Rm|probeta", nq: 3,
    cards: [
      { h: "Cómo se hace", img: "img/m6/diagrama-traccion.jpg", cap: "Diagrama tensión-alargamiento",
        b: ["Una **probeta proporcional** (normalizada) del material se sujeta por los dos extremos y se **estira poco a poco hasta que rompe**.",
            "Un **tambor registrador** va dibujando el **diagrama tensión-alargamiento**, que es distinto para cada material."],
        key: "Se estira una **probeta normalizada** hasta que rompe y se dibuja la curva **tensión-alargamiento**." },
      { h: "Leer la curva",
        list: ["**Zona elástica**: tramo recto; la tensión crece igual que el alargamiento. Si se descarga, vuelve a cero.",
               "**Rp, límite elástico**: desde aquí queda alargamiento permanente. Se mide al 0,01 %, al **0,2 %** (límite aparente) o al 1 %.",
               "**Re, límite de fluencia**: el material se alarga **sin que suba la tensión**.",
               "**Rm, resistencia a la tracción**: el punto **más alto** de la curva. Es la base del cálculo.",
               "**A, alargamiento de rotura**: lo que se ha alargado al romper (ΔL) dividido entre la longitud inicial L₀."],
        key: "**Rp** límite elástico · **Re** fluencia · **Rm** punto más alto (base del cálculo) · **A** alargamiento de rotura." },
      { t: "mc", q: "¿Cómo se llama el fenómeno en que el material sigue alargándose con tensión casi constante?", o: ["Fluencia","Acritud","Resiliencia"], a: 0, hint: "El material \"fluye\"." },
      { t: "tf", s: "La resistencia a la tracción Rm es el punto más alto del diagrama.", v: true, hint: "Rm es la **máxima** tensión." }
    ],
    ex: [
      { t: "match", pairs: [["Rp","Límite elástico"],["Re","Límite de fluencia"],["Rm","Resistencia a la tracción"],["A","Alargamiento de rotura"]] },
      { t: "fill", s: "El límite elástico aparente se toma para un alargamiento permanente del ___.", o: ["0,2 %","2 %","20 %"], a: 0, hint: "Es un porcentaje **pequeño**, menos del 1 %." }
    ]
  },
  {
    id: "6.1-16", title: "Ensayos de dureza", subs: ["6.1b"], kw: "dureza|Brinell|Vickers|Rockwell|Barcol|Baumann|HB|HV|HRC|HRB", nq: 4,
    cards: [
      { h: "Qué es la dureza", img: "img/m6/ensayos-dureza.jpg",
        b: ["La **dureza** es la resistencia de un cuerpo a que otro **se le clave**.",
            "Se aprieta un penetrador duro con una fuerza y un tiempo fijos. Las huellas son pequeñas, así que se puede ensayar la pieza real."],
        key: "Dureza = resistencia a que **otro cuerpo se le clave**. La huella es pequeña: se puede ensayar **la pieza real**." },
      { h: "Brinell (HB)",
        b: ["Se clava una **bola** de acero templado o metal duro de **10, 5, 2,5 o 1 mm** y se mide el **diámetro de la huella** (debe quedar entre 0,2·D y 0,7·D). HB = fuerza / superficie de la huella, **sin unidades**.",
            "La fuerza sale del **grado de carga** × D²: **30** para acero y fundición, **10** para aleaciones ligeras, cobre y latón, **5** y **2,5** para no férreos blandos, **1,25** para plomo y estaño. Acero con bola de 10 mm → **29 420 N**.",
            "Se escribe así: **150 HB 5/250/30** = dureza, método, bola (mm), fuerza (en 0,102 N) y segundos.",
            "En **aceros sin alear**: **Rm ≈ 3,5 · HB** (N/mm²)."],
        key: "Para aceros **no endurecidos** y metales no férreos." },
      { h: "Vickers (HV)",
        b: ["Se clava una **pirámide de diamante** de base cuadrada, con **136°** en la punta, y se miden con microscopio las **diagonales** de la huella (±0,002 mm).",
            "Fuerzas de **49 a 980 N**. Ideal para aceros **endurecidos**, capas cementadas finas y **piezas delgadas**. Se escribe: 250 HV 100/30."],
        key: "Vickers: **pirámide de diamante de 136°**; se miden las **diagonales**. Ideal para capas finas y piezas delgadas." },
      { h: "Rockwell (HRC / HRB)",
        b: ["Aquí se mide directamente **cuánto se hunde** el penetrador (la **profundidad** de la huella) y se lee en una escala de 100 divisiones.",
            "**HRC**: **cono de diamante**. Precarga de 98 N, se pone la escala a cero y se añaden 1373 N hasta **1471 N**. Una vuelta del indicador = 0,2 mm.",
            "**HRB**: **bola de 1,59 mm**. Precarga de 98 N y carga principal de 883 N. 0 HRB = 0,26 mm de penetración, y cada 0,002 mm menos es una unidad más."],
        key: "Rockwell mide la **profundidad**. **HRC**: cono de diamante. **HRB**: bola de 1,59 mm." },
      { t: "mc", q: "Una bola HRB penetra 0,18 mm. ¿Qué dureza indica?", o: ["40 HRB","18 HRB","80 HRB"], a: 0, e: "Faltan 0,26 − 0,18 = 0,08 mm hasta el máximo; 0,08 / 0,002 = 40 HRB.", hint: "En HRB, 1 unidad = 0,002 mm. Dureza = 130 − (profundidad / 0,002)." },
      { h: "Durezas en el taller",
        list: ["**Martillo de bola**: de un golpe se marcan a la vez la pieza y una barra patrón de dureza conocida; se comparan las huellas con una tabla.",
               "**Martillo Baumann**: un **resorte calibrado** dispara una bola; el diámetro de la huella da la dureza Brinell con tablas.",
               "**Barcol**: portátil y enlaza las escalas de metales con las de plásticos (Shore). Para **aluminio, cobre, latón, plásticos y fibra de vidrio**. **No requiere experiencia**, va en cualquier posición y la lectura es instantánea."],
        key: "En el taller: **martillo de bola** (compara con patrón), **Baumann** (resorte) y **Barcol** (metales y plásticos)." },
      { t: "tf", s: "El ensayo Vickers usa una bola de acero templado como penetrador.", v: false, e: "Usa una pirámide de diamante de 136°. La bola es de Brinell (y de HRB).", hint: "Vickers usa **diamante**." }
    ],
    ex: [
      { t: "match", pairs: [["Brinell","Diámetro de huella de bola"],["Vickers","Diagonales, pirámide 136°"],["HRC","Cono de diamante"],["Barcol","Aluminio y fibra de vidrio"]] },
      { t: "fill", s: "En Brinell, el grado de carga para acero es ___.", o: ["30","10","2,5"], a: 0, hint: "El acero usa el grado de carga **más alto**." },
      { t: "tf", s: "Para aceros sin alear, Rm ≈ 3,5 · HB.", v: true, hint: "Es la regla rápida de los aceros sin alear." }
    ]
  },
  {
    id: "6.1-17", title: "Resiliencia y fatiga", subs: ["6.1b"], kw: "resiliencia|Charpy|péndulo|fatiga|cíclic|impacto", nq: 3,
    cards: [
      { h: "Ensayo de resiliencia (Charpy)", img: "img/m6/charpy.jpg", cap: "Péndulo Charpy",
        b: ["Mide la **tenacidad** (cuánta energía aguanta un golpe) con una probeta **con entalla**. El martillo de un **péndulo Charpy** cae, rompe la probeta y sigue subiendo.",
            "Energía absorbida: **W = F_G · (h₁ − h₂)**: h₁ es la altura desde la que cae y h₂ la altura a la que sube después.",
            "**Cuanto más frágil** es el material, menos energía absorbe y **más alto sube** el péndulo (h₂ mayor → resiliencia menor)."],
        key: "La tenacidad cambia con la temperatura, así que se ensaya entre **−180 °C y +120 °C**. Cómo rompe la probeta dice si es tenaz o frágil." },
      { t: "mc", q: "Tras romper la probeta, el péndulo Charpy sube casi hasta su altura inicial. El material es:", o: ["Muy frágil, absorbió poca energía","Muy tenaz, absorbió mucha energía","Elástico, no llegó a romper"], a: 0, hint: "Si sube mucho, la probeta le ha \"robado\" **poca** energía." },
      { h: "La fatiga",
        b: ["La **fatiga** es la pérdida **poco a poco** de resistencia por **cargas que se repiten** (cíclicas). La pieza puede romper con esfuerzos **mucho menores que los previstos**. Le pasa a casi todos los metales y a algunos plásticos.",
            "Empieza en **pequeñas grietas** donde se concentra la carga: inclusiones, rayas, corrosión o defectos. Cuántos ciclos aguanta depende de lo grande que sea la carga."],
        list: ["Cargas de fatiga en un avión: **turbulencia, maniobras, rodaje, manejo en tierra, aterrizaje y ciclos de vuelo** (presurización).",
               "Una carga **estática** y constante, como el **peso del avión aparcado en el hangar**, no se repite: no produce fatiga."],
        key: "Fatiga: **cargas que se repiten** hacen romper la pieza con esfuerzos **mucho menores** de lo previsto. Una carga **estática** no la causa." },
      { h: "Ensayar la fatiga",
        b: ["Se carga la pieza **una y otra vez, como en servicio real**, hasta que falla.",
            "También se ensayan **estructuras completas** durante la certificación: alas que se doblan una y otra vez y fuselajes que se presurizan muchas veces."],
        key: "Se ensaya cargando **una y otra vez** hasta el fallo, también con **estructuras completas** en la certificación." },
      { t: "tf", s: "La fatiga puede romper una pieza con cargas muy inferiores a su resistencia a la tracción.", v: true, hint: "La fatiga rompe con cargas **pequeñas** repetidas." }
    ],
    ex: [
      { t: "match", pairs: [["Charpy","Resiliencia"],["h₂ grande","Material frágil"],["Fatiga","Cargas cíclicas"],["Presurización de fuselaje","Ensayo de fatiga a escala real"]] },
      { t: "fill", s: "Los ensayos de resiliencia se hacen entre −180 °C y ___.", o: ["+120 °C","+723 °C","+20 °C"], a: 0, hint: "Es una temperatura **positiva**, por encima de 100 °C." }
    ]
  },
  {
    id: "6.1-18", title: "Inspección por partículas magnéticas", subs: ["6.1c"], kw: "magnétic|partículas|magnetiza|fluorescente|grieta|costura|inclusi|END", nq: 4,
    cards: [
      { h: "Elegir el END",
        list: ["**Partículas magnéticas** o **líquidos penetrantes**: grietas que empiezan en la superficie.",
               "**Radiografía** (rayos X o gamma): defectos **internos**.",
               "**Ultrasonidos**: las dos cosas, sobre todo **internos**."],
        key: "Superficie: **partículas** o **penetrantes**. Interior: **radiografía**. Las dos: **ultrasonidos**." },
      { h: "Cómo funciona",
        b: ["Es el END **más usado en piezas férreas**. Se **imanta** la pieza y se echan limaduras de hierro.",
            "Donde hay un defecto en la superficie (o muy cerca), aparecen **polos N y S** que atraen y acumulan las partículas: el defecto se ve.",
            "Encuentra grietas, costuras, huecos e **inclusiones** de fundición o laminación. Algunos defectos profundos no crean polos suficientes y no se ven."],
        key: "Se **imanta** la pieza: en el defecto aparecen **polos N y S** que juntan las partículas." },
      { h: "Orientar el campo",
        b: "Para ver una grieta, las líneas del campo tienen que **cruzarla lo más perpendicular posible**:",
        list: ["**Longitudinal**: la corriente pasa por una **bobina** que rodea la pieza, o por un **yugo**. El campo va a lo largo → se ven las grietas **transversales**.",
               "**Circular**: la corriente pasa **a través de la pieza**. El campo la rodea → se ven las grietas **longitudinales**.",
               "Tinte gris, negro o rojo → **luz blanca**. Tinte **fluorescente** → **luz negra** en una cabina oscura. Lo más importante es la experiencia del inspector."],
        key: "El campo tiene que **cruzar la grieta**: campo **longitudinal** → grietas **transversales**; campo **circular** → grietas **longitudinales**." },
      { t: "mc", q: "Para detectar una grieta a lo largo del eje de un bulón, ¿qué magnetización se usa?", o: ["Circular, con corriente a través de la pieza","Longitudinal, metiendo el bulón en una bobina","Ninguna, solo se ve con líquidos penetrantes"], a: 0, e: "La grieta longitudinal necesita un campo que la cruce: el circular rodea la pieza.", hint: "Grieta **a lo largo** → campo **en círculo**." },
      { h: "Interpretar las indicaciones",
        list: ["**Fatiga**: línea nítida, **continua** y algo irregular, en zonas muy cargadas. **Nunca en piezas nuevas**: solo en piezas que han estado en servicio. Aunque sea pequeña, el fallo ya ha empezado.",
               "**Tratamiento térmico**: contorno suave y menos acumulación que la fatiga; líneas cortas, irregulares y en grupo.",
               "**Encogimiento (contracción)**: nítida y muy irregular, con poca acumulación.",
               "**Rectificado**: líneas finas a **90°** del movimiento de la muela; desde una sola línea hasta una red. **Limado**: finas y afiladas, casi sin acumulación.",
               "**Costuras**: rectas, finas y a menudo cortadas a trozos.",
               "**Inclusiones** (escoria atrapada): indicación **ancha y difusa**, de varias líneas paralelas. Van desde huecos visibles hasta partículas que solo se ven con aumento.",
               "Algunos defectos **bajo la superficie** no crean polos lo bastante fuertes: no dan buena indicación."],
        key: "Indicación de **fatiga**: línea nítida y continua en zona cargada, **nunca en pieza nueva**." },
      { t: "tf", s: "Una indicación de fatiga puede aparecer en una pieza nueva sin servicio.", v: false, hint: "La fatiga aparece **con el uso**." }
    ],
    ex: [
      { t: "match", pairs: [["Magnetización circular","Grietas longitudinales"],["Magnetización longitudinal","Grietas transversales"],["Tinte fluorescente","Luz negra"],["Radiografía","Defectos internos"]] },
      { t: "match", pairs: [["Fatiga","Solo en piezas en servicio"],["Rectificado","A 90° de la muela"],["Costura","Recta e intermitente"],["Inclusión","Difusa, líneas paralelas"]] }
    ]
  },
  {
    id: "6.1-19", title: "Reparar fisuras por fatiga", subs: ["6.1c"], kw: "repara|fisura|fatiga|prevent|soldadura", nq: 3,
    cards: [
      { h: "La fisura es un efecto, no la causa",
        b: "Lo habitual es **quitar el material** de la fisura sin dejar puntos donde se concentre la tensión y, si hace falta, rellenar. Pocas veces lo arregla del todo, porque:",
        list: ["Si hay fisura, la pieza **ya está dañada por fatiga**, y las zonas de alrededor pueden estarlo también.",
               "Hay que quitar material suficiente para que **no quede el fondo de la grieta**, que seguiría creciendo.",
               "Rellenar con **soldadura** puede crear más fisuras si no se quitan las **tensiones residuales**.",
               "La pieza reparada queda bajo **revisiones periódicas**, más seguidas al principio."],
        key: "Quitar la fisura **pocas veces lo arregla del todo**: la zona puede estar dañada por fatiga y la pieza queda **bajo revisión**." },
      { t: "tf", s: "Eliminar la fisura elimina también la fatiga de la zona.", v: false, e: "La fatiga puede seguir en el material de alrededor; por eso hay que vigilar la pieza.", hint: "El material de alrededor puede seguir **dañado**." },
      { h: "Prevenir es mejor",
        b: "El **mantenimiento preventivo** con END en las zonas críticas busca encontrar la fisura **antes de que llegue a su longitud crítica**. Se programa según lo que crecen las grietas, que depende del **número de ciclos**.",
        list: ["En el diseño: **evitar marcas de herramienta** en zonas críticas.",
               "**Evitar bordes afilados**.",
               "Ensayar a escala y en condiciones lo más reales posible."],
        key: "El **END preventivo** busca la fisura **antes de su longitud crítica**." },
      { t: "mc", q: "¿De qué depende el programa de inspecciones de fatiga?", o: ["Del crecimiento de la grieta con los ciclos","Solo de las horas de calendario","Del color del tinte penetrante"], a: 0, hint: "Se programa según lo **rápido** que crece la grieta." }
    ],
    ex: [
      { t: "fill", s: "La inspección preventiva busca la fisura antes de que alcance su longitud ___.", o: ["crítica","elástica","nominal"], a: 0, hint: "Es la longitud a partir de la cual la pieza **rompe**." },
      { t: "tf", s: "Los bordes agudos en zonas críticas favorecen la aparición de grietas por fatiga.", v: true, hint: "Los bordes agudos **concentran** tensiones." }
    ]
  }
];
