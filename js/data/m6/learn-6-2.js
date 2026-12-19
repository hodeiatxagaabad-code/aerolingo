// Lecciones 6.2 Materiales no férreos. Fuente: M06T EFAV cap. 2 y presentación "M6.02 Metales no ferrosos".
// Cubre: 2.1 generalidades, 2.2 aluminio, 2.3 magnesio, 2.4 titanio, 2.5 níquel, 2.6 cobre, 2.7 plomo, 2.8 cinc, 2.9 cadmio, 2.10 ensayos, 2.11 inspección y reparación.
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["6.2"] = [
  {
    id: "6.2-1", title: "¿Qué es un metal no férreo?", subs: ["6.2a"], kw: "no férreo|no ferroso|ligero|pesado|densidad|mena|nobles", nq: 3,
    cards: [
      { h: "Definición",
        b: ["Un metal **no férreo** es el que **no está hecho sobre todo de hierro**: metales puros (aluminio, titanio, cobre, magnesio) y aleaciones donde manda otro metal (latón, bronce).",
            "Aguantan bien la corrosión al aire porque se cubren de una **capa de óxido compacta, resistente y bien pegada**."],
        key: "No férreo = metal en el que **no manda el hierro**. Aguanta la corrosión al aire gracias a su **capa de óxido**." },
      { h: "Ligeros y pesados", img: "img/m6/no-ferreos-avion.jpg", cap: "Dónde se usan los metales no férreos en un avión",
        b: "La frontera está en **5 kg/dm³**:",
        list: ["**Ligeros** (hasta 5): aluminio **2,7** · magnesio **1,74** · berilio **1,9** · titanio **4,5**.",
               "**Pesados** (más de 5): cobre **8,9** · cinc **7,1** · estaño **7,3** · plomo **11,3** · níquel **8,83**.",
               "Para hacerse una idea: el aluminio pesa **más o menos un tercio** que el acero o el cobre."],
        key: "Frontera: **5 kg/dm³**. Ligeros: Al, Mg, Be, Ti. Pesados: Cu, Zn, Sn, Pb, Ni." },
      { t: "mc", q: "El titanio, con densidad 4,5 kg/dm³, es un metal:", o: ["Ligero, por no superar 5 kg/dm³","Pesado, por superar 4 kg/dm³","Férreo, por su alta resistencia"], a: 0, hint: "El límite entre ligero y pesado es **5 kg/dm³**." },
      { h: "Cómo se obtienen", img: "img/m6/bauxita-aluminio.jpg", cap: "De la bauxita a la alúmina, el aluminio y sus productos",
        b: ["En la naturaleza solo se encuentran sueltos los **metales nobles**. Los demás están unidos a azufre, carbono u oxígeno, formando **minerales** dentro de las **menas**.",
            "Se sacan y preparan como los de hierro, se **reducen y funden** en hornos y luego se **refinan** (fundiendo otra vez, destilando o por electrólisis).",
            "Muy puros suelen ser **blandos y poco resistentes**; aleados ganan mucha dureza y resistencia."],
        key: "Solo los **metales nobles** salen sueltos. Muy puros son **blandos**; **aleados** ganan dureza y resistencia." }
    ],
    ex: [
      { t: "match", pairs: [["Magnesio","1,74 kg/dm³"],["Aluminio","2,7 kg/dm³"],["Titanio","4,5 kg/dm³"],["Plomo","11,3 kg/dm³"]] },
      { t: "fill", s: "Un metal es ligero si su densidad no supera los ___ kg/dm³.", o: ["5","3","8"], a: 0, hint: "Es un número de **un dígito**." }
    ]
  },
  {
    id: "6.2-2", title: "El aluminio", subs: ["6.2a"], kw: "aluminio puro|bauxita|660|plateado|cúbica|forjar|fundir", nq: 3,
    cards: [
      { h: "El metal no férreo más usado",
        b: ["Símbolo **Al**, número atómico 13. Es el metal **más abundante** de la Tierra, pero nunca está suelto: se saca de la **bauxita**.",
            "Densidad **2,70 g/cm³**, red **cúbica centrada en las caras**, funde a **660 °C** y pesa **un tercio** que el acero o el cobre.",
            "Es el **metal más importante** de la estructura del avión: ligero, fuerte y fácil de conformar, unir, fundir y mecanizar."],
        key: "Aluminio: **2,70 g/cm³**, funde a **660 °C**, pesa **un tercio** que el acero. Se saca de la **bauxita**." },
      { h: "Propiedades",
        list: ["Conduce bien la electricidad y el calor.",
               "Aguanta la corrosión gracias a su capa de óxido. Muy puro (>99,95 %) resiste casi todos los ácidos, pero las **soluciones alcalinas** disuelven el óxido y lo corroen rápido.",
               "**No es magnético** y **no hace chispas** al mecanizarlo.",
               "Blando y dúctil, con poca resistencia a tracción. Tratado llega a ≈ **un tercio** de la del acero.",
               "El **trabajo en frío** (laminado) casi **duplica** su resistencia."],
        key: "Conduce bien, **no es magnético** y no hace chispas. Las soluciones **alcalinas** lo corroen rápido." },
      { t: "tf", s: "El aluminio produce chispas al mecanizarlo, igual que el acero.", v: false, hint: "En esto el aluminio **no** se parece al acero: tampoco es magnético." },
      { h: "Para forjar o para fundir",
        b: ["Se alea sobre todo con **cobre** (hasta 6 %), **magnesio** (hasta 11 %) y **cinc** (hasta 6 %), y un poco de Cr, Mn, Ti y Pb.",
            "Hay dos grupos: aleaciones **para forjar** (se trabajan en caliente) y **para fundir** (se echan en moldes). En cada grupo las hay **endurecibles** y **no endurecibles**.",
            "Algunas se pueden **ablandar un tiempo** con tratamiento térmico para darles forma. Todas se mecanizan bien con herramientas de **gran ángulo de ataque**."],
        key: "Dos grupos: para **forjar** y para **fundir**, y en cada uno las hay **endurecibles y no endurecibles**." },
      { t: "mc", q: "¿Qué medio disuelve la capa de óxido protectora del aluminio?", o: ["Las soluciones alcalinas","El agua de mar","La mayoría de los ácidos"], a: 0, hint: "Muy puro aguanta casi todos los ácidos… pero no las **bases**." }
    ],
    ex: [
      { t: "fill", s: "El aluminio funde a unos ___ °C.", o: ["660","1083","1538"], a: 0, hint: "Funde por debajo de **700 °C**." },
      { t: "tf", s: "El laminado en frío puede casi duplicar la resistencia del aluminio.", v: true, hint: "El endurecimiento en frío aumenta **mucho** la resistencia." }
    ]
  },
  {
    id: "6.2-3", title: "Series de aluminio (4 dígitos)", subs: ["6.2a"], kw: "serie|1xxx|2xxx|3xxx|5xxx|6xxx|7xxx|8xxx|dígito|1100|2024|2117|2017|2014|3003|5052|6061|7075|litio", nq: 4,
    cards: [
      { h: "Cómo leer la designación", img: "img/m6/codigo-aa.jpg", cap: "Código de cuatro cifras de la Aluminum Association",
        list: ["**1.ª cifra**: el aleante principal.",
               "**2.ª cifra**: modificación. **0** = sin control especial de impurezas; **1-9** = número de controles.",
               "**Dos últimas** en la serie 1xxx: centésimas de pureza por encima del 99 % (**…75 → 99,75 % Al**). En las demás series solo dicen qué aleación es."],
        key: "**1.ª cifra**: aleante principal. **2.ª**: control de impurezas. En la serie **1xxx**, las dos últimas dan la **pureza**." },
      { h: "Las ocho series",
        list: ["**1xxx** aluminio puro (99 % o más): aguanta muy bien la corrosión, conduce y se trabaja fácil, pero es **poco resistente**.",
               "**2xxx** **cobre**: la más usada en estructura. Muy resistente, pero sufre **corrosión intergranular** si se trata mal. Ej.: 2017, 2024.",
               "**3xxx** manganeso: **no se trata térmicamente**, resistencia moderada, fácil de trabajar. Ej.: 3003.",
               "**4xxx** **silicio**: baja el punto de fusión → buena para **soldadura fuerte**.",
               "**5xxx** magnesio: se suelda bien y aguanta la corrosión, pero sufre corrosión con calor o con mucho trabajo en frío.",
               "**6xxx** magnesio + silicio: forman **siliciuro de magnesio** → se trata térmicamente. Resistencia media y buen conformado.",
               "**7xxx** **cinc**: las más duras y resistentes, pero difíciles de conformar. Ej.: 7075, 7178.",
               "**8xxx** otros, sobre todo **litio**: pesan menos, resisten como la 7xxx y son compatibles con la fibra de carbono."],
        key: "**2xxx** cobre: la más usada en estructura. **5xxx** magnesio. **6xxx** Mg+Si. **7xxx** cinc." },
      { t: "mc", q: "¿Qué serie usa silicio para bajar el punto de fusión y facilitar la soldadura fuerte?", o: ["4xxx","6xxx","3xxx"], a: 0, hint: "Silicio = **serie 4**." },
      { h: "Aleaciones en el avión", img: "img/m6/aleaciones-aluminio-avion.jpg", cap: "Aleaciones de aluminio en las distintas zonas de un avión",
        list: ["**1100**: no estructural (depósitos, carenados). No se endurece.",
               "**2117**: **remaches de campo**. Vienen tratados de fábrica y se ponen sin tratar.",
               "**2024**: la estructural **más popular** (revestimientos de ala y fuselaje, fijaciones). Resiste como un acero medio, pero se corroe.",
               "**2017**: remaches y revestimientos muy cargados; menos dura que la 2024. **2014**: extrusiones y forjas, más resistente que la 2017 y la 2024.",
               "**3003**: casi aluminio puro con algo de Mn. Como la 1100 pero más dura (endurece en frío). Solo **carenados** y piezas no estructurales.",
               "**5052**: piezas **soldadas**: tanques y tuberías de combustible e hidráulico.",
               "**6061**: tratable, fácil de conformar, resistencia media. **7075**: estructuras de muy alta resistencia."],
        key: "**2024**: la estructural más popular. **2117**: remaches de campo. **1100**: no estructural." },
      { t: "tf", s: "La aleación 2117 se usa para remaches que se instalan sin tratamiento térmico previo.", v: true, hint: "El 2117 es el remache **AD**, el \"de campo\"." }
    ],
    ex: [
      { t: "match", pairs: [["2xxx","Cobre"],["5xxx","Magnesio"],["6xxx","Magnesio y silicio"],["7xxx","Cinc"]] },
      { t: "match", pairs: [["2024","Revestimientos de ala y fuselaje"],["5052","Tanques y tuberías soldados"],["2117","Remaches de campo"],["1100","Piezas no estructurales"]] },
      { t: "fill", s: "Un aluminio 1150 tiene una pureza del ___.", o: ["99,50 %","11,50 %","50 %"], a: 0, hint: "Serie 1: los dos últimos dígitos son los **decimales** sobre 99." }
    ]
  },
  {
    id: "6.2-4", title: "Alclad", subs: ["6.2a"], kw: "alclad|chapado|5 %|recubrimiento", nq: 3,
    cards: [
      { h: "Una piel de aluminio puro", img: "img/m6/alclad.jpg", cap: "Alclad: chapa de aleación con una capa de aluminio puro en cada cara",
        b: ["Las superficies exteriores del avión suelen ser **Alclad**: la aleación tratada lleva **encima una capa de aluminio puro** pegada por laminación.",
            "Cada capa mide ≈ **5 % del espesor** por cada lado. Ej.: chapa de 0,040\" → 0,002\" de aluminio puro por cara y 0,036\" de aleación en medio.",
            "Protege mucho de la corrosión. Pero si se raya, la corrosión ataca la aleación de dentro, y las rayas además concentran tensiones."],
        key: "**Alclad** = aleación con una capa de **aluminio puro** (≈5 % por cara) que la protege de la corrosión." },
      { t: "tf", s: "En una chapa Alclad de 0,040\", cada capa de aluminio puro mide unos 0,002\".", v: true, hint: "La capa es un **5 %** por cara." },
      { h: "Cuidados con el Alclad",
        list: ["**Recocer**: calentar lo más **rápido** posible y con mucho cuidado. Si se pasa de temperatura, el núcleo se mezcla con la capa pura y se pierde la protección.",
               "**Máximo 3 tratamientos** de solución, por esa misma mezcla (difusión) del núcleo en la capa.",
               "**Limpieza**: no quitar el Alclad con medios mecánicos si no hace falta. Nada de chorro abrasivo en chapa fina Alclad.",
               "Sin pintar se deja **pulido** y no hace falta anodizarlo. Si se va a pintar, se anodiza para que agarre la pintura.",
               "Si una raya atraviesa la capa pura, **se corroe el núcleo de 2024**, que queda al aire."],
        key: "Alclad: como mucho **3 tratamientos de solución**, y **nada de chorro abrasivo** en chapa fina." },
      { t: "mc", q: "¿Por qué se limitan los tratamientos de solución en las piezas Alclad?", o: ["El núcleo se difunde en el revestimiento","El aluminio puro se vuelve magnético","La capa pura se endurece y agrieta"], a: 0, hint: "Con cada calentamiento, el núcleo **migra** hacia fuera." }
    ],
    ex: [
      { t: "fill", s: "Las piezas Alclad se limitan a ___ tratamientos térmicos.", o: ["tres","diez","uno"], a: 0, hint: "Es un número **pequeño**." },
      { t: "tf", s: "Al recocer Alclad conviene calentarlo despacio para no deformarlo.", v: false, e: "Debe calentarse lo más rápido y cuidadosamente posible para evitar la difusión del núcleo.", hint: "Cuanto más tiempo caliente, más **difusión**." }
    ]
  },
  {
    id: "6.2-5", title: "Tratamientos térmicos del aluminio", subs: ["6.2a"], kw: "solución|precipita|envejec|recocido|10 segundos|nitrato|CuAl2", nq: 4,
    cards: [
      { h: "Tres tratamientos",
        b: ["Hay tres: **solución**, **precipitación** y **recocido**.",
            "La 2017 y la 2024 llegan a sus propiedades con solución + unos **4 días de envejecido natural**. La 2014 y la 7075 necesitan **los dos** tratamientos."],
        key: "Tres tratamientos: **solución, precipitación y recocido**. 2017 y 2024 se quedan en **solución + envejecido natural**." },
      { h: "Tratamiento de solución",
        b: ["Normalmente solo ≈0,5 % del cobre está disuelto en el aluminio; el resto forma **CuAl₂**. Al calentar, ese cobre se mete en el metal base y lo endurece.",
            "Se calienta en un **baño de nitrato potásico o sódico fundido** o en horno de aire caliente, **justo por debajo del punto de fusión** (±10 °F), hasta que el aleante se reparte.",
            "Del horno al baño de enfriamiento hay **como mucho unos 10 segundos**. Si se tarda más, el aleante se junta en granos grandes → aleación débil y **corrosión intergranular**."],
        list: ["Lo normal: enfriar con rociado o baño de **agua**.",
               "**Grandes forjas**: agua **caliente**, para evitar el choque térmico y las grietas.",
               "**Chapa fina**: se ondula → enderezarla enseguida.",
               "Después, **enjuagar bien**: los restos de sal producen corrosión."],
        key: "Solución: calentar **justo por debajo del punto de fusión** y templar en **10 segundos como mucho**." },
      { t: "mc", q: "¿Cuánto puede tardar como máximo la pieza en pasar del horno al baño en un tratamiento de solución?", o: ["Unos 10 segundos","Unos 10 minutos","Una hora"], a: 0, hint: "Es cuestión de **segundos**." },
      { h: "Precipitación (envejecido)",
        b: ["Recién templada, la aleación está **blanda**, y se va endureciendo con el tiempo.",
            "**Envejecido natural**: a temperatura ambiente, de horas a semanas. La aleación Al-Cu tiene el **90 % de su resistencia en la primera media hora** y está dura del todo en **4-5 días**.",
            "Se puede **retrasar** metiéndola en un **congelador** (de ahí los remaches 'ice box') o **acelerar** volviéndola a calentar: eso es el **envejecido artificial** o tratamiento de precipitación. Las aleaciones con mucho **cinc** lo necesitan.",
            "Un remache 2024 que lleva más de 10 minutos fuera del congelador **no se pone: hay que volver a tratarlo**."],
        key: "Al-Cu: **90 % en media hora**, dura del todo en **4-5 días**. El **frío lo retrasa** (remaches ice box)." },
      { h: "Recocido",
        b: "Ablanda y quita tensiones. Se calienta a la temperatura de recocido, se mantiene hasta que toda la pieza esté caliente y se enfría a unos **50 °F por hora hasta 500 °F**; por debajo, la velocidad ya no importa.",
        list: ["Recocido: 1100 y 5052 a 650 °F; 3003, 2017, 2024, 6061 y 7075 a 775 °F.",
               "Solución: 2017 a 940 °F, 2024 a 920 °F, 6061 a 970 °F y 7075 a 870 °F.",
               "Precipitación: 2024 a 375 °F (7-9 h), 6061 a 350 °F (6-10 h) y 7075 a 250 °F (24-28 h)."],
        key: "Recocido: enfriar a unos **50 °F por hora hasta 500 °F**; por debajo ya no importa." },
      { t: "tf", s: "Meter un remache recién tratado en el congelador retrasa su envejecimiento.", v: true, hint: "El frío **frena** el envejecimiento." }
    ],
    ex: [
      { t: "match", pairs: [["Tratamiento de solución","Reparte el aleante en el metal base"],["Envejecido natural","A temperatura ambiente"],["Envejecido artificial","Recalentar para precipitar"],["Recocido","Ablanda y quita tensiones"]] },
      { t: "fill", s: "En el recocido del aluminio se enfría a 50 °F por hora hasta los ___ °F.", o: ["500","250","940"], a: 0, hint: "El enfriamiento controlado termina en **cientos** de °F." },
      { t: "tf", s: "Tardar demasiado en enfriar tras el tratamiento de solución favorece la corrosión intergranular.", v: true, hint: "Si se tarda, los aleantes precipitan **en los límites de grano**." }
    ]
  },
  {
    id: "6.2-6", title: "Designaciones de temple (-T, -H, -O)", subs: ["6.2a"], kw: "-T|T3|T4|T6|T36|H1|H2|H3|Hx|-F|-O|recocido|endurecido forzado|no tratable|repetici", nq: 4,
    cards: [
      { h: "Aleaciones no tratables",
        b: ["El **1100** (puro) y el **3003** (algo de Mn) no mejoran con tratamiento térmico: se usan en piezas **no estructurales** (carenados, envolturas).",
            "El **5052** (≈2,5 % Mg y algo de Cr) es la no tratable más importante. Todas estas se endurecen **trabajándolas en frío**."],
        key: "**1100, 3003 y 5052** no se tratan térmicamente: se endurecen **trabajándolos en frío**." },
      { h: "Endurecido forzado (trabajo en frío)",
        b: ["Vale para tratables y no tratables: trabajar el metal (laminar, prensar…) **por debajo de su temperatura crítica** deforma el grano y lo endurece.",
            "Las tratables se laminan **después** de la solución. Las no tratables se endurecen al laminarlas a medida; si se pasan, se **recuecen un poco** (parcialmente)."],
        key: "Trabajar el metal **por debajo de su temperatura crítica** deforma el grano y lo **endurece**." },
      { h: "Letras de temple", img: "img/m6/temple-letras.jpg", cap: "Tabla ASTM del magnesio: agentes de aleación y condición de tratamiento",
        list: ["**-F** tal como sale de fábrica · **-O** recocido · **-H** endurecido por deformación · **-T** tratado térmicamente.",
               "**H1** solo endurecido · **H2** endurecido y recocido en parte · **H3** endurecido y estabilizado.",
               "Segunda cifra de H: **Hx2** ¼ duro · **Hx4** ½ duro · **Hx6** ¾ duro · **Hx8** duro · **Hx9** extraduro. 8 = la máxima resistencia y 0 = recocido."],
        key: "**-F** de fábrica · **-O** recocido · **-H** endurecido por deformación · **-T** tratado térmicamente." },
      { h: "Designaciones -T",
        list: ["**T2** recocido (solo fundición) · **T3** solución + endurecido en frío (**T36**: laminado en frío un 6 %).",
               "**T4** solución + **envejecido natural** · **T5** envejecido artificial tras enfriarse al fabricarla (extrusión, fundición).",
               "**T6** solución + **envejecido artificial** · **T7** solución + estabilizado (para controlar deformaciones).",
               "**T8** solución + endurecido en frío + envejecido artificial · **T9** solución + envejecido artificial + endurecido en frío · **T10** envejecido artificial + trabajado en frío."],
        key: "**T3**: solución + frío. **T4**: solución + envejecido natural. **T6**: solución + envejecido artificial." },
      { t: "mc", q: "Una chapa 2024-T4 ha recibido:", o: ["Solución y envejecido natural","Solución y envejecido artificial","Solo endurecido por deformación"], a: 0, hint: "T4 = solución + envejecido **natural**." },
      { h: "Repetir tratamientos",
        b: "Un material tratado se puede volver a tratar **las veces que haga falta**. Los remaches 2017 y 2024 son tan duros que se tratan varias veces para poder ponerlos. **Excepción: el Alclad, máximo tres.**",
        key: "Se puede retratar **las veces que haga falta**, salvo el **Alclad: máximo tres**." },
      { t: "tf", s: "La designación H18 indica un material completamente duro solo por deformación.", v: true, hint: "H1 = solo deformación; 8 = **duro**." }
    ],
    ex: [
      { t: "match", pairs: [["-O","Recocido"],["-F","Tal como sale de fábrica"],["T6","Solución + envejecido artificial"],["H2","Endurecido y parcialmente recocido"]] },
      { t: "match", pairs: [["Hx2","Cuarto de duro"],["Hx4","Medio duro"],["Hx8","Completamente duro"],["Hx9","Extraduro"]] },
      { t: "fill", s: "En T36, el 6 indica que se ha reducido el espesor un 6 % por ___.", o: ["laminado en frío","envejecido","recocido"], a: 0, hint: "T3x: el último número es el **% de laminado**." }
    ]
  },
  {
    id: "6.2-7", title: "Magnesio y berilio", subs: ["6.2a"], kw: "magnesio|AZ31|ASTM|arena|berilio|torio|circonio", nq: 4,
    cards: [
      { h: "El magnesio", img: "img/m6/magnesio-avion.jpg", cap: "Piezas de aleación de magnesio en un reactor ejecutivo",
        b: ["Densidad **1,74** (aluminio 2,69): pesa **unos 2/3 del aluminio**. Se obtiene por **electrólisis del agua de mar** o de salmueras.",
            "Puro es blando y **no aguanta lo suficiente** para estructura: siempre se usa aleado con **cinc, aluminio, torio, circonio o manganeso**. Se usa fundido y en chapa, barra, tubo y extrusión."],
        key: "Magnesio: **1,74**, unos **2/3 del aluminio**. Puro es blando: **siempre se usa aleado**." },
      { h: "Designación ASTM",
        b: "Se escribe con las letras de los aleantes, sus porcentajes y el temple. **AZ31A-T4** = 3 % **A**luminio, 1 % cinc (**Z**), tratado por solución.",
        list: ["**A** aluminio · **E** tierras raras · **H** torio · **K** circonio · **M** manganeso · **Z** cinc.",
               "**F** de fábrica · **O** recocido · **H24** endurecido y recocido en parte · **T4** solución · **T5** envejecido artificial · **T6** solución + envejecido artificial."],
        key: "AZ31A-T4 = **3 % aluminio**, **1 % cinc**, tratado por **solución**." },
      { t: "mc", q: "¿Qué indica la 'Z' en la aleación de magnesio AZ31?", o: ["Cinc","Circonio","Zirconio y estaño"], a: 0, e: "Z = cinc; el circonio es K.", hint: "A = aluminio, Z = …" },
      { h: "Sus tres problemas",
        list: ["**Se corroe muchísimo**: se trata con productos que forman una película de óxido y se usan fijaciones **compatibles**.",
               "**Se agrieta** al conformarlo: se trabaja **en caliente**, y eso limita su uso en chapa fina.",
               "**Arde** en polvo o virutas: cuidado al mecanizar. Se apaga con **arena** o material seco (o extintor de polvo). **Nunca con agua**: aviva el fuego."],
        key: "Sus tres problemas: **arde, se corroe y se agrieta al conformarlo**." },
      { t: "tf", s: "Un fuego de virutas de magnesio se apaga con agua abundante.", v: false, hint: "El agua **aviva** el fuego de magnesio." },
      { h: "Tratamiento y usos",
        b: ["**Solución**: más resistencia a tracción, más ductilidad y aguanta mejor los golpes. **Precipitación** (a menos temperatura, varias horas): más dureza y aguante a golpes.",
            "Usos: **llantas**, cárteres de motores de pistón, **carcasas de compresor**, cajas de engranajes, cuerpos de válvulas y chapa donde el peso es crítico."],
        key: "Magnesio: **llantas, cárteres, carcasas y cajas de engranajes**, donde el peso es crítico." },
      { h: "El berilio",
        b: "Ligero (**1,9**), blanco plateado, **duro y frágil**. Vainas de combustible nuclear, reflectores, conos de cohete y aleante de las aleaciones **cobre-berilio**.",
        key: "Berilio: **ligero (1,9), duro y frágil**. También es aleante del **cobre-berilio**." }
    ],
    ex: [
      { t: "match", pairs: [["A","Aluminio"],["Z","Cinc"],["K","Circonio"],["H","Torio"]] },
      { t: "fill", s: "El magnesio pesa aproximadamente ___ que el aluminio.", o: ["2/3 de lo","el doble de lo","lo mismo"], a: 0, hint: "El magnesio es **más ligero** que el aluminio." }
    ]
  },
  {
    id: "6.2-8", title: "Titanio", subs: ["6.2a"], kw: "titanio|alfa|beta|6Al-4V|Ti-8-1-1|Ksi", nq: 4,
    cards: [
      { h: "Ligero y fuerte",
        b: ["Puro (Ti 99,8) es **blando y dúctil**, ≈**50 % más ligero que el inoxidable** y resiste parecido al hierro. Su densidad está entre la del aluminio y la del hierro.",
            "Aguanta muy bien la **corrosión** (sobre todo del agua salada), la **fatiga** y el **calor**. Es sensible al **nitrógeno y al oxígeno**: para obtenerlo, la superficie se convierte en dióxido de titanio con cloro y un reductor. Obtenerlo es caro.",
            "Se alea con **aluminio, cromo, molibdeno y vanadio**. Usos: **álabes** de turbina, chapas de aviones supersónicos, toberas, antenas de radar, blindajes y **cabezas de rotor** de helicóptero.",
            "Los reactores modernos llevan un **10-15 %** de titanio en zonas estructurales.",
            "Mecanizarlo exige cuidado por su **extrema dureza**."],
        key: "Titanio: **ligero**, resistente y aguanta **corrosión, fatiga y calor**; pero obtenerlo es **caro**." },
      { h: "Alfa, alfa-beta y beta",
        list: ["**Alfa**: 120-150 Ksi, buena resistencia en caliente, **se sueldan y se forjan**. Ej.: **Ti-8-1-1** (8 % Al, 1 % Mo, 1 % V).",
               "**Alfa-beta**: las **más versátiles**. Resistencia media recocidas y mucho mayor tratadas. **No se sueldan**, buen conformado.",
               "**Beta**: resistencia media y **conformado excelente**, con muchos aleantes densos. Tratadas llegan a resistencia **muy alta** (hasta 200 Ksi).",
               "El **aluminio afina el grano** del titanio y el **cobre lo endurece por precipitación**."],
        key: "**Alfa**: se sueldan. **Alfa-beta**: las más versátiles, **no se sueldan**. **Beta**: conformado excelente." },
      { t: "mc", q: "¿Qué familia de titanio no suele ser soldable?", o: ["Alfa-beta","Alfa","Titanio puro"], a: 0, hint: "La familia **mixta** es la que da problemas al soldar." },
      { h: "La más usada: 6Al-4V",
        b: ["Es una aleación **alfa-beta tratada** con **6 % Al y 4 % V**: **180 Ksi** de resistencia y 7 % de elongación. Muy usada en **fijaciones especiales**.",
            "Además: el **titanio** añadido a aleaciones Ni-Co-Cr les da resistencia hasta **1500 °F**."],
        key: "La más usada es la **6Al-4V** (alfa-beta): **180 Ksi**, típica de **fijaciones especiales**." },
      { t: "tf", s: "La aleación Ti-8-1-1 contiene 8 % de aluminio, 1 % de molibdeno y 1 % de vanadio.", v: true, hint: "Ti-8-1-1: 8 de aluminio y dos aleantes al 1 %." }
    ],
    ex: [
      { t: "match", pairs: [["Alfa","Soldable y forjable"],["Alfa-beta","La más versátil"],["Beta","Excelente conformado"],["6Al-4V tratada","180 Ksi"]] },
      { t: "fill", s: "El titanio puro es aproximadamente un ___ más ligero que el acero inoxidable.", o: ["50 %","10 %","90 %"], a: 0, hint: "El titanio pesa **la mitad**." }
    ]
  },
  {
    id: "6.2-9", title: "Níquel y superaleaciones", subs: ["6.2a"], kw: "níquel|Monel|Inconel|Nimonic|Hastelloy|termopar|superaleaci", nq: 3,
    cards: [
      { h: "El níquel",
        b: ["Plateado, se pule muy bien y aguanta bien la corrosión. Es duro, maleable y dúctil, y a veces **ferromagnético** (lo atraen los imanes).",
            "El **níquel puro** (E-Ni 99,8) es tenaz y blanco plateado.",
            "Se usa en recubrimientos electrolíticos, aceros inoxidables y baterías **níquel-cadmio**."],
        key: "Níquel: aguanta la **corrosión**, se pule muy bien y va en **inoxidables, recubrimientos y baterías Ni-Cd**." },
      { h: "Tres familias para aviación", img: "img/m6/superaleaciones-motor.jpg", cap: "Superaleaciones de níquel en un motor de turbina",
        list: ["**Alta resistencia eléctrica a alta temperatura**: no se oxidan, funden alto y tienen mucha resistencia eléctrica. **Termopares**.",
               "**Baja dilatación**: para piezas de precisión con cambios de temperatura. Láminas de **termostatos**.",
               "**Resistentes a la corrosión en caliente (superaleaciones)**: **Nimonic, Inconel, Hastelloy**. Motores de turbina y estructuras muy exigidas."],
        key: "Tres familias: **alta resistencia eléctrica** (termopares), **baja dilatación** (termostatos) y **superaleaciones** (turbinas)." },
      { h: "Monel e Inconel",
        list: ["**Monel**: ≈**68 % Ni y 29 % Cu** (más Fe y Mn). Maleable, soldable, se mecaniza bien y aguanta la corrosión. **Remaches**; con aluminio es tratable y resiste como el acero.",
               "**Inconel**: ≈**80 % Ni y 14 % Cr**. Sigue siendo resistente y aguantando la corrosión a **alta temperatura** (escapes, motor).",
               "Para distinguir Inconel de inoxidable: una gota de **ácido clorhídrico + cloruro de cobre** deja una mancha **brillante** en el Inconel y una **mancha de cobre** en el inoxidable."],
        key: "**Monel** = níquel + **cobre**. **Inconel** = níquel + **cromo**, para **alta temperatura**." },
      { t: "mc", q: "¿Para qué se usa típicamente el Monel en aviación?", o: ["Para fabricar remaches","Para termopares de escape","Para láminas de termostato"], a: 0, hint: "Monel = níquel-cobre, muy usado en **fijaciones**." }
    ],
    ex: [
      { t: "match", pairs: [["Termopares","Alta resistencia eléctrica"],["Termostatos","Baja dilatación"],["Inconel","Corrosión en caliente"],["Monel","Níquel-cobre"]] },
      { t: "tf", s: "El Inconel contiene principalmente níquel y cromo.", v: true, hint: "El Inconel es una superaleación de **níquel**." }
    ]
  },
  {
    id: "6.2-10", title: "Cobre, latones y bronces", subs: ["6.2a"], kw: "cobre|latón|bronce|alpaca|berilio|estaño", nq: 4,
    cards: [
      { h: "El cobre",
        b: ["Pesado: **8,96 g/cm³** a 20 °C (el comercial 8,90-8,94). Funde a **1083 °C**. **No es magnético** (apenas paramagnético), conduce **muchísimo** el calor y la electricidad y es muy tenaz y dúctil.",
            "Se conforma, aguanta el calor y se suelda bien, pero **se mecaniza mal y se cuela mal**. Se mecaniza con herramientas de gran ángulo de ataque y lubricante, y **embota la muela** al rectificar. La acritud se quita con un **recocido de recristalización**.",
            "No se usa en estructura: **conductores eléctricos**, tubos y juntas."],
        key: "Cobre: **8,96 g/cm³**, funde a **1083 °C**, conduce muchísimo y **se mecaniza mal**." },
      { h: "Sus aleaciones", img: "img/m6/bronce-piezas.jpg", cap: "Piezas de bronce: casquillos y cojinetes antifricción",
        list: ["**Latón (Cu-Zn)**: para mecanizar con viruta (lleva Pb, ej. CuZn39Pb2) o sin viruta (CuZn37). Racores y cojinetes. La cifra tras Zn es el % de cinc: **CuZn37 = 63 % Cu, 37 % Zn**.",
               "**Bronce (Cu-Sn)**: **poco estaño** → muelles y piezas de instrumentos (elástico y anticorrosivo); **mucho estaño** → cojinetes y casquillos muy cargados. En el avión: ≈25 % Sn para casquillos y asientos de válvula; menos de 11 % Sn para racores.",
               "**Cu-Pb-Sn**: cojinetes de deslizamiento (el plomo reduce la fricción).",
               "**Cu-Al**: 2-8 % Al para forjar, 9 % para fundir. Piezas anticorrosivas y coronas de tornillo sinfín.",
               "**Alpaca (Cu-Ni-Zn)**: con 10-25 % Ni parece plata. **Cu-Ni** (40-45 % Ni): resistencias eléctricas.",
               "**Cobre-berilio** (≈2 % Be): tratado es muy resistente. **Diafragmas, casquillos de precisión y arandelas elásticas**."],
        key: "**Latón** = cobre + **cinc**. **Bronce** = cobre + **estaño**. En CuZn37, el 37 es el **% de cinc**." },
      { t: "mc", q: "¿Qué aleación de cobre se usa para diafragmas y arandelas elásticas por su gran resistencia tras el tratamiento?", o: ["Cobre-berilio","Latón con plomo","Alpaca"], a: 0, hint: "Es la aleación de cobre de los **muelles**." },
      { t: "tf", s: "El cobre tiene buena maquinabilidad y buena colabilidad.", v: false, e: "Ambas son malas; destaca en conductividad, conformabilidad y soldabilidad.", hint: "El cobre puro exige herramientas de **gran ángulo de ataque** y lubricante." }
    ],
    ex: [
      { t: "match", pairs: [["Latón","Cobre-cinc"],["Bronce","Cobre-estaño"],["Alpaca","Cobre-níquel-cinc"],["Cobre-berilio","Arandelas elásticas"]] },
      { t: "fill", s: "El cobre funde a unos ___ °C.", o: ["1083","660","420"], a: 0, hint: "Funde por encima de **1000 °C**." }
    ]
  },
  {
    id: "6.2-11", title: "Plomo, cinc, estaño y cadmio", subs: ["6.2a"], kw: "plomo|cinc|estaño|cadmio|galvaniz", nq: 3,
    cards: [
      { h: "Plomo",
        b: ["Puro (Pb 99,99) es **blando y dúctil**, funde a baja temperatura y aguanta incluso el **ácido sulfúrico** (baterías). Se **autolubrica**: casquillos y cojinetes antifricción.",
            "Usos: recipientes para ácidos, placas de acumuladores, protección contra **rayos X**, fundas de cables enterrados, pinturas antioxidantes y pesos para equilibrar ruedas. Se alea con estaño, cadmio y antimonio (soldadura blanda).",
            "Sus compuestos son **muy venenosos**: manejarlo tiene normas especiales."],
        key: "Plomo: **blando**, aguanta el **ácido sulfúrico** (baterías) y sus compuestos son **muy venenosos**." },
      { h: "Cinc y estaño",
        list: ["**Cinc** (Zn 98,5): aguanta la corrosión al aire y se suelda y cuela fácil, pero es **muy frágil**: hay que **precalentarlo a 100-150 °C** antes de doblarlo. Protege el acero (**galvanizado**) y hace de **ánodo**.",
               "**Estaño**: muy blando y dúctil; se descompone con frío. **Hojalata** (acero estañado) y **soldadura blanda**."],
        key: "**Cinc**: protege el acero (galvanizado), pero es **frágil**. **Estaño**: blando; hojalata y soldadura blanda." },
      { t: "mc", q: "¿Qué hay que hacer antes de plegar una chapa de cinc?", o: ["Precalentarla a 100-150 °C","Templarla en agua","Recocerla a 650 °F"], a: 0, hint: "El cinc es frágil en frío: hay que **calentarlo** un poco." },
      { h: "Cadmio",
        b: "Metal blanquecino que se usa para **proteger piezas de acero** de la corrosión, también donde hace mucho calor. Ej.: tornillos **cadmiados**.",
        key: "Cadmio: **protege el acero** de la corrosión, también con calor (tornillos **cadmiados**)." }
    ],
    ex: [
      { t: "match", pairs: [["Plomo","Rayos X y baterías"],["Cinc","Galvanizado"],["Estaño","Hojalata y soldadura blanda"],["Cadmio","Recubrimiento de tornillos de acero"]] },
      { t: "tf", s: "El plomo tiene propiedades autolubricantes.", v: true, hint: "El plomo es muy blando y **reduce el rozamiento**." }
    ]
  },
  {
    id: "6.2-12", title: "Ensayos de los no férreos", subs: ["6.2b"], kw: "ensayo|dureza|Brinell|Barcol|tracción|fatiga|impacto", nq: 4,
    cards: [
      { h: "Los mismos ensayos que en los férreos",
        b: ["Dureza, tracción, fatiga e impacto se hacen **igual que en el 6.1**. Solo cambian los **valores** que se leen, que son propios de cada material.",
            "En Brinell se usan grados de carga más bajos: **10** para aleaciones ligeras, cobre y latón; **5** para aluminio puro, magnesio y cinc; **2,5** para metal antifricción; **1,25** para plomo y estaño."],
        key: "Mismos ensayos que en el acero; en Brinell, **grados de carga más bajos** según el metal." },
      { h: "Recordatorio rápido",
        list: ["**Brinell**: bola; se mide el diámetro de la huella. HB = **fuerza / superficie de la huella**, **sin unidades**. Solo se comparan valores con el **mismo grado de carga y tiempo**; **Rm ≈ 3,5·HB** solo vale para aceros sin alear.",
               "**Vickers**: en chapa delgada de aleación ligera (fuerzas de **49 N a 980 N**).",
               "**Barcol**: portátil, ideal para **aluminio**, cobre, latón y plásticos reforzados. Enlaza las escalas de metales (Rockwell, Brinell, Vickers) con las de plásticos (**Shore, IRHD**).",
               "**Tracción**: Rp, Re, Rm y A en el diagrama tensión-alargamiento. Límites al **0,01 %** (técnico de elasticidad), **0,2 %** (elástico aparente) y 1 % de deformación permanente.",
               "**Alargamiento de rotura A** = lo que se alargó al romper dividido entre la longitud inicial (ΔL/L₀): mide la ductilidad.",
               "**Charpy**: resiliencia. **Fatiga**: cargas que se repiten; en estructuras completas, **flexión cíclica de alas y presurización**."],
        key: "**Rm ≈ 3,5·HB solo vale para aceros sin alear**. Para aluminio y plásticos, el **Barcol**." },
      { t: "mc", q: "¿Qué durómetro portátil es especialmente útil en aleaciones de aluminio montadas?", o: ["Barcol","Rockwell C con cono de diamante","Péndulo Charpy"], a: 0, hint: "Es el durómetro portátil del **aluminio**." },
      { t: "tf", s: "Los no férreos necesitan ensayos de dureza totalmente distintos a los del acero.", v: false, e: "Se usan los mismos métodos; solo cambian los valores obtenidos.", hint: "Los métodos son **los mismos**; cambian los valores." }
    ],
    ex: [
      { t: "fill", s: "En Brinell, el grado de carga para aleaciones ligeras y latón es ___.", o: ["10","30","1,25"], a: 0, hint: "Aleaciones ligeras → grado de carga **menor** que el del acero (30)." }
    ]
  },
  {
    id: "6.2-13", title: "Inspección visual y asistida", subs: ["6.2c"], kw: "inspección|visual|lupa|espejo|linterna|sentidos", nq: 3,
    cards: [
      { h: "La inspección visual",
        b: ["Es la gran mayoría de las inspecciones. El ojo ve defectos diminutos, y lo ayudan el **tacto** (yemas, uñas), el **oído** (cómo suena) y el **olfato** (fugas, contaminación).",
            "El inspector decide si la pieza: está **libre de defectos** que afecten a la aeronavegabilidad, **aguantará** hasta la próxima inspección o necesita un **informe**."],
        key: "La **visual** es la mayoría de las inspecciones, ayudada por el **tacto, el oído y el olfato**." },
      { h: "Qué se busca",
        list: ["**En general**: daños, **suciedad** que retenga fluidos corrosivos o cause desgaste, **sellos rotos o cuerpos extraños** (fallos, mal mantenimiento o acceso no autorizado), derrames, drenajes obstruidos, fugas, sobrecalentamientos, fijaciones flojas y rótulos ilegibles.",
               "**Estructura**: rozaduras, abolladuras, grietas, remaches que faltan, uniones separadas, **corrosión** y protección estropeada.",
               "**Composites, radomos**: delaminación, grietas en la resina, daños por rayo.",
               "**Mandos**: recorrido, fricción, cables gastados o deshilachados.",
               "**Tuberías, juntas, mazos y cables**: **cortes, rozaduras, torceduras y pérdida de flexibilidad**.",
               "También **ventanas**, **motores eléctricos** (escobillas), **baterías** (electrolito) y **asientos y cinturones** (costuras)."],
        key: "Se buscan **daños, fugas, corrosión, fijaciones flojas** y todo lo que retenga fluidos corrosivos." },
      { h: "Inspección asistida",
        list: ["**Luz**: buena iluminación. En zonas estrechas, **linterna** aprobada para zonas peligrosas. Dentro de los **depósitos**, solo luces específicamente designadas.",
               "**Lupas** de **2X a 30X** para confirmar un defecto sospechoso; de banco en el taller.",
               "**Espejos**: desde grandes con mango telescópico hasta pequeños 'dentales'.",
               "**Medida**: reglas, calibres vernier y micrómetros."],
        key: "Ayudas: **buena luz**, **lupas de 2X a 30X**, **espejos** y útiles de **medida**." },
      { t: "mc", q: "¿Qué aumentos tienen las lupas de mano usadas en inspección?", o: ["Entre 2X y 30X","Entre 50X y 100X","Siempre 1X"], a: 0, hint: "Lupas **de mano**: hasta unas decenas de aumentos." }
    ],
    ex: [
      { t: "tf", s: "En un depósito de combustible se puede usar cualquier linterna del taller.", v: false, e: "Solo luces específicamente designadas y aprobadas para áreas peligrosas.", hint: "En un depósito hay vapores **inflamables**." }
    ]
  },
  {
    id: "6.2-14", title: "Corrosión del aluminio: tratarla", subs: ["6.2c"], kw: "corrosión|aluminio|alclad|anodiz|intergranular|crómico|dicromato|cera", nq: 4,
    cards: [
      { h: "Reconocerla", img: "img/m6/corrosion-aluminio.jpg", cap: "Corrosión en una chapa de aluminio alrededor de las fijaciones",
        b: ["La corrosión del aluminio deja un polvo **blanco** que abulta más que el metal. Al principio se ve como grabado, picaduras o rugosidad.",
            "**Ojo**: la capa de óxido lisa de **0,001-0,0025\"** es normal y protege; no es corrosión dañina."],
        list: ["Las tres formas más graves: **picaduras** que atraviesan tubos, **corrosión bajo tensión** y **corrosión intergranular** (aleaciones mal tratadas)."],
        key: "Corrosión del aluminio = **polvo blanco**. La capa de óxido **lisa** es normal y **protege**." },
      { h: "Superficie sin pintar (Alclad)",
        list: ["1. Limpiar grasa y suciedad con un limpiador suave de **pH neutro** (los cáusticos que quedan atrapados en los solapes corroen).",
               "2. Pulir a mano con abrasivo fino o pulimento. El pulimento de Alclad **no se usa en piezas anodizadas**: quitaría la película.",
               "3. Tratar con **inhibidor** o con **dicromato sódico + trióxido de cromo** de 5 a 20 min, y aclarar.",
               "4. Proteger con **cera** impermeable.",
               "No quitar la **capa Alclad** con medios mecánicos: dejaría al aire el núcleo, que se corroe más."],
        key: "Alclad sin pintar: **limpiar** (pH neutro), **pulir**, **inhibir** y **encerar**." },
      { h: "Superficie que se va a pintar",
        list: ["1. Limpiar a fondo. 2. Quitar la pintura que quede.",
               "3. Aplicar **ácido crómico al 10 % con algo de ácido sulfúrico**, frotando las picaduras con **cepillo no metálico mientras está mojado**, al menos **5 min**, y aclarar.",
               "4. Secar y volver a proteger **el mismo día**.",
               "El ácido crómico **sigue inhibiendo** aunque quede algo de corrosión, porque se mete en las grietas. El **trióxido de cromo** es un oxidante fuerte: **lejos de materiales combustibles**."],
        key: "Superficie a pintar: **ácido crómico al 10 %** en las picaduras y **volver a proteger el mismo día**." },
      { t: "mc", q: "¿Qué tipo de limpiador se recomienda antes de tratar la corrosión del aluminio?", o: ["Uno suave de pH neutro","Uno muy cáustico para disolverla","Lana de acero con disolvente"], a: 0, hint: "Hay que limpiar **sin atacar** el metal." },
      { h: "Anodizado e intergranular",
        b: ["**Anodizado dañado**: con productos químicos solo se recupera **en parte**. Nada de **lana ni cepillos de acero** ni abrasivos fuertes: usar **estropajo no tejido**, lana de aluminio o cepillos de fibra.",
            "**Intergranular**: ataca los límites de grano. Si es grave, **separa capas** e hincha la pieza. Hay que quitarla toda con medios mecánicos, medir cuánto material se ha perdido y compararlo con los límites del fabricante (o de un ingeniero autorizado)."],
        key: "Intergranular: **quitarla toda**, medir lo perdido y compararlo con los **límites del fabricante**." },
      { t: "tf", s: "El pulimento para Alclad es adecuado para limpiar aluminio anodizado.", v: false, hint: "El pulimento es **abrasivo** y el anodizado es muy fino." }
    ],
    ex: [
      { t: "match", pairs: [["Alclad sin pintar","Pulir y encerar"],["Antes de pintar","Ácido crómico al 10 %"],["Anodizado","Estropajo no tejido"],["Intergranular grave","Capas separadas"]] },
      { t: "fill", s: "Los productos de corrosión del aluminio son de color ___.", o: ["blanco","rojizo","verde"], a: 0, hint: "El óxido de aluminio es de color **claro**." }
    ]
  },
  {
    id: "6.2-15", title: "Corrosión del magnesio y del titanio", subs: ["6.2c"], kw: "magnesio|titanio|fundici|cárter|no metálic|nieve", nq: 3,
    cards: [
      { h: "Magnesio: el más activo",
        b: ["Es el metal del avión **más activo químicamente** y el más difícil de proteger. Pero su corrosión es la **más fácil de ver**: los productos ocupan **varias veces** su volumen.",
            "Primero levanta la pintura y salen manchas blancas; luego, **montoncitos como de nieve**.",
            "En chapa sale en los **bordes de los paneles, bajo las arandelas** y en zonas dañadas. Desmontar si es fácil, o al menos aflojar los tornillos para cepillar bajo las arandelas aislantes."],
        key: "Magnesio: el **más activo** y difícil de proteger, pero su corrosión es la **más fácil de ver**." },
      { h: "Tratamiento del magnesio",
        list: ["1. Limpiar y **decapar** la zona.",
               "2. Quitar los productos con **cepillo de cerdas no metálicas** o estropajo no tejido. **Nunca** cepillos de acero, carborundo ni herramientas de acero o aluminio: las partículas que se clavan dan más problemas que la corrosión.",
               "3. Aplicar **ácido crómico con ácido sulfúrico**, cepillando las picaduras.",
               "4. Dejar **5-20 min** y quitar lo que sobre con un paño húmedo. **Que no se seque**: si se seca, la pintura no agarra.",
               "5. Volver a proteger en cuanto esté seco."],
        key: "En magnesio, **nunca cepillos de acero** ni herramientas de acero o aluminio: las partículas **empeoran** la corrosión." },
      { t: "mc", q: "¿Con qué se deben eliminar los productos de corrosión del magnesio?", o: ["Cepillos de cerdas no metálicas","Cepillos de alambre de acero","Lana de aluminio y carborundo"], a: 0, hint: "Nada **metálico** sobre magnesio." },
      { h: "Fundiciones de magnesio",
        b: ["Son **más porosas** que la chapa y se las comen más los ataques que penetran: cárteres, bielas, tapas, accesorios. Un **cárter que pase una noche en agua salada** puede quedar perforado.",
            "Se tratan igual. Si hay que quitar mucho material de una fundición estructural, decide el **fabricante** con las tolerancias del manual de reparaciones."],
        key: "Las **fundiciones de magnesio** son porosas: una noche en agua salada puede **perforar un cárter**." },
      { h: "Titanio",
        b: ["Muy resistente, pero lo estropean las **sales y las impurezas metálicas**, sobre todo en caliente. Su ataque es **difícil de ver**.",
            "**Prohibido**: lana de acero, rascadores de hierro o cepillos de acero.",
            "Se limpia **puliendo a mano** con pulimento de aluminio o abrasivo suave, o con cepillo de fibra. Después se trata con **dicromato sódico** y se seca con paños, **sin aclarar con agua**."],
        key: "Titanio: **prohibida la lana y los cepillos de acero**. Se trata con dicromato sódico y se seca **sin aclarar con agua**." },
      { t: "tf", s: "Tras tratar el titanio con dicromato sódico se enjuaga con abundante agua.", v: false, e: "Se limpia el exceso con paños secos; no se enjuaga con agua.", hint: "En el titanio el dicromato se deja **sin aclarar**." }
    ],
    ex: [
      { t: "match", pairs: [["Magnesio","Montículos blancos como nieve"],["Fundición de magnesio","Más porosa, ataque penetrante"],["Titanio","Ataque difícil de detectar"],["Herramientas de acero","Prohibidas en Mg, Al y Ti"]] }
    ]
  },
  {
    id: "6.2-16", title: "Límites de corrosión y acabados", subs: ["6.2c"], kw: "límite|insignificante|parche|inserción|anodiz|alodin|galvanopl|limpieza|pintura|acabado", nq: 4,
    cards: [
      { h: "La corrosión es un daño",
        b: "Por poca que sea, la corrosión se clasifica como cualquier otro daño:",
        list: ["1. **Insignificante**: se ha comido la protección y empieza a marcar el metal. **No** quiere decir no hacer nada: limpiar, tratar y pintar.",
               "2. **Reparable con parche**.",
               "3. **Reparable por inserción**.",
               "4. **Hay que cambiar** la pieza.",
               "Los límites de los miembros críticos están en el **manual de reparaciones estructurales**. Usar siempre **fijaciones de material compatible**."],
        key: "Las reparaciones 2 y 3 siguen el **manual de reparaciones estructurales**." },
      { t: "mc", q: "Una corrosión clasificada como 'insignificante':", o: ["Debe limpiarse, tratarse y pintarse","Puede dejarse sin hacer nada","Obliga a sustituir la pieza"], a: 0, hint: "Aunque sea poco, **algo** hay que hacer." },
      { h: "Preparar la superficie",
        list: ["**Mecánica**: cepillo de alambre, lana de acero, estropajo, chorro de arena o de vapor.",
               "**Química**: la preferida, porque **no quita metal base**. En acero: **ácido muriático** (más eficaz) o **sulfúrico** (más barato) en tanque de gres, y luego baño de **cal** para neutralizar.",
               "**Electrolimpieza**: solución alcalina caliente con corriente eléctrica, contra grasas y materia orgánica.",
               "En aluminio fino y Alclad **no** se usa chorro abrasivo; nunca granalla de acero sobre aluminio.",
               "Los **acabados de fábrica** casi nunca se pueden rehacer en el campo, **por falta de equipos**; hay que conocerlos para cuidarlos."],
        key: "La limpieza **química** es la preferida porque **no quita metal base**." },
      { h: "Anodizado y alodizado",
        list: ["**Anodizado**: la pieza hace de **polo positivo** en un baño de ácido crómico, y se engorda su capa de **óxido de aluminio**. Protege muy bien y sirve de base para pintar, pero es **frágil** al rayado y **conduce mal**: se quita donde va una masa.",
               "**Alodizado (Alodine)**: tratamiento químico **sencillo** que mejora la corrosión y el agarre de la pintura; está **sustituyendo al anodizado**. Deja una capa de color **verde azulado** iridiscente (sin cobre) a **verde oliva** (con cobre). Tras aclarar, baño de **Deoxylyte** para dejarla un poco ácida.",
               "**Galvanoplastia**: cubrir un metal con otro por electrólisis (corriente a través de un baño de sales de níquel, cobre, cinc o plata)."],
        key: "**Anodizado**: engorda la capa de óxido, pero **conduce mal**. **Alodizado**: químico sencillo, capa **verde azulada**." },
      { h: "Inhibidores y pintura",
        list: ["**Ácido crómico al 10 %** con algo de sulfúrico: recupera el óxido en aluminio (y magnesio). Pintar **el mismo día**. Es un oxidante fuerte: lejos de disolventes y combustibles.",
               "**Dicromato sódico + ácido crómico**: menos activo; si se queda atrapado, corroe menos.",
               "Productos según **MIL-C-5541**. Aclarar esponjas y paños (pueden **arder** al secarse). Consultar la **MSDS**.",
               "**Pintura intacta** = la mejor barrera. Poliuretano, epoxi de dos componentes, pinturas **al agua** (cada vez más, por las normas de **COV**) y barniz de nitrato/butirato en entelados.",
               "Bordes de ataque: recubrimientos contra la **erosión de la lluvia**."],
        key: "Ácido crómico: recupera el óxido, pero es **oxidante fuerte**. La mejor barrera es la **pintura intacta**." },
      { t: "tf", s: "El recubrimiento anódico es un buen conductor eléctrico.", v: false, e: "Es mal conductor; se retira en el punto donde se conecta la masa.", hint: "El óxido anódico es **aislante**." }
    ],
    ex: [
      { t: "match", pairs: [["Anodizado","Pieza como polo positivo"],["Alodine","Capa verde iridiscente"],["Ácido crómico 10 %","Inhibidor, pintar el mismo día"],["Limpieza química","No quita metal base"]] },
      { t: "fill", s: "Tras el Alodine, el baño de ___ deja la superficie ligeramente ácida.", o: ["Deoxylyte","cal","nitrato"], a: 0, hint: "Es un baño con nombre comercial que empieza por **Deoxy**." }
    ]
  }
];
