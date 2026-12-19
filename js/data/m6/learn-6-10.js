// Lecciones 6.10 Cables de mando. Fuente: M06T EFAV cap. 10 y presentación "M6.10 Cables de mando".
// v5.52: teoría reescrita en lenguaje sencillo (frases cortas, una idea por frase, términos explicados con las fuentes).
window.LEARN = window.LEARN || {};
LEARN["6.10"] = [
  {
    id: "6.10-1", title: "Alambres y tipos de cable", subs: ["6.10"], kw: "alambre|cuerda de piano|7 x 7|7 x 19|1 x 19|6 x 7|flexible|rígido|torón|alma", nq: 4,
    cards: [
      { h: "Alambre", img: "img/m6/alambre-bisagra.jpg", cap: "Alambre de acero (cuerda de piano) como pasador de bisagra",
        b: ["El alambre es metal en forma de hilo. En aviación se usa **cuerda de piano** (acero de alta resistencia **estañado**). Antes servía para arriostrar; hoy, para **pasadores de seguridad** y para sujetar carenas.",
            "Alambres de arriostramiento: **de resistencia y contrarresistencia** al avance, **de sustentación** (de aire y de tierra), **de incidencia** (en biplanos, de proa a popa), externos y **fuselados** (de sección como una lente)."],
        key: "En aviación el alambre es **cuerda de piano**; hoy se usa sobre todo para **pasadores de seguridad** y **carenas**." },
      { h: "Tipos de cable", img: "img/m6/tipos-cable.jpg", cap: "Construcciones 1x7, 1x19, 7x7 y 7x19",
        b: "Un cable son **cabos (torones)** de alambre retorcidos alrededor de un **alma**. **Flexibles**: 7×7 y 7×19. **Rígidos**: más de 19 hilos en un solo ramal, para arriostrar.",
        list: ["**1×19**: no es flexible; 19 alambres. Antes para arriostramiento interno (hoy, varillas). Se llama 'cabo o ramal de aviación'.",
               "**6×7 con alma de algodón**: más flexible que el 7×7 pero **menos fuerte**.",
               "**7×7**: seis torones de 7 hilos + uno central de 7. **Flexible**: mandos con poleas **poco pronunciadas** y cargas no muy altas.",
               "**7×19**: seis torones de 19 + uno central de 19. **Extraflexible**: el de los **mandos principales**.",
               "Un cable de 1/8\" de acero al carbono rompe a unos **890 daN**. Se ensaya en un banco de unos **28 m** con **gato hidráulico**."],
        key: "Cable = torones × hilos. Flexibles: **7×7** y **7×19**. El **1×19** no es flexible." },
      { t: "mc", q: "¿Qué cable es el más adecuado para los mandos principales?", o: ["7×19 extraflexible","7×7 flexible","1×19 no flexible"], a: 0, hint: "Más hilos por torón = **más flexible**." },
      { h: "Construcción", img: "img/m6/elementos-cable.jpg", cap: "Elementos de un cable: alma, cabos y alambres",
        list: ["**Preformado**: los torones se doblan en hélice antes de cablearlos → más flexible y **no se deshilacha** al cortarlo. **No preformado**: hay que **ligarlo** antes de cortar.",
               "**Preestirado**: se tensa al **60 % de la carga de rotura** antes de instalarlo, para quitarle el alargamiento inicial. Con los herrajes puestos, se **fija un extremo y se tira del otro con un martinete** o gato.",
               "**Carga de prueba**: ≈**60 % de la de rotura**, aplicada poco a poco y mantenida **3 minutos o más**.",
               "**Torcido regular**: hilos y torones en sentidos **opuestos** (los hilos de fuera quedan paralelos al eje). **A lo largo**: en el mismo sentido.",
               "**Diámetro**: el del **círculo más pequeño que rodea** la sección."],
        key: "**Preformado**: no se deshilacha al cortarlo. **Preestirado** al **60 %** de la rotura: sin alargamiento inicial." },
      { t: "tf", s: "La carga de prueba de un cable es aproximadamente el 60 % de su carga de rotura y se mantiene al menos 3 minutos.", v: true, hint: "La carga de prueba es **algo más de la mitad** de la de rotura." }
    ],
    ex: [
      { t: "match", pairs: [["7×19","Extraflexible, mandos principales"],["7×7","Flexible, poleas suaves"],["1×19","No flexible"],["6×7","Alma de algodón"]] },
      { t: "fill", s: "Un cable preestirado se tensa antes de instalarlo al ___ % de su carga de rotura.", o: ["60","100","25"], a: 0, hint: "El mismo porcentaje que la carga de prueba." }
    ]
  },
  {
    id: "6.10-2", title: "Vocabulario del cable", subs: ["6.10"], kw: "chicote|cabo|ligadura|forro|guarda cable|punto de apoyo|retenedor|banco|longitud para ligar|pasa cables", nq: 3,
    cards: [
      { h: "Términos", img: "img/m6/chicote-cabo.jpg", cap: "Chicote (parte libre) y cabo (parte fija)",
        list: ["**Chicote**: el extremo libre de un cable empalmado. **Cabo (parte fija)**: la parte principal.",
               "**Ligadura**: vueltas de alambre recocido a los dos lados del corte para que no se deshilache; se corta entre dos ligaduras.",
               "**Forro**: envolver una unión con alambre o cuerda para reforzarla.",
               "**Longitud para ligar**: lo que se corta de más para empalmes y herrajes.",
               "**Punto de apoyo**: donde se aplica la carga máxima.",
               "**Guardacables (thimble)**: anillo con reborde, normalmente de inoxidable, que va dentro del ojal para **reforzarlo y que no se rompa ni se deshilache**. **Retenedor**: gancho para sujetar el cable al terminar el empalme.",
               "**Banco de medir** cables y **comprobador** (≈28 m, con gato hidráulico y protección)."],
        key: "**Chicote**: extremo libre. **Ligadura**: vueltas a los dos lados del corte para que **no se deshilache**." },
      { t: "mc", q: "¿Cómo se llama el extremo suelto de un cable empalmado?", o: ["Chicote","Cabo","Alma"], a: 0, hint: "Es una palabra **marinera**." },
      { t: "tf", s: "Las ligaduras sirven para que el cable no se desfleque al cortarlo.", v: true, hint: "Ligar = **atar** a ambos lados del corte." }
    ],
    ex: [
      { t: "match", pairs: [["Chicote","Extremo libre"],["Ligadura","Evita desflecar al cortar"],["Forro","Envolver la unión"],["Guarda cables","Anillo para el ojal"]] }
    ]
  },
  {
    id: "6.10-3", title: "Herrajes, terminales y tensores", subs: ["6.10"], kw: "varilla|tirante|terminal|grillete|horquilla|grapa|cazoleta|embutido|Nicopress|tensor|clip|rosca a izquierdas", nq: 5,
    cards: [
      { h: "Varillas (tirantes)",
        b: ["Las varillas (tirantes) son de acero de alta resistencia estirado en frío (cadmiado, estañado o inox), de sección redonda, cuadrada o **fuselada**.",
            "Tienen rosca **a derechas en un extremo y a izquierdas en el otro**, y deben roscarse hasta **tapar el taladro de inspección**. Llevan **contratuercas** en los dos extremos.",
            "Las que van al aire son fuseladas y van **paralelas a la corriente**."],
        key: "Varillas: rosca a **derechas** en un extremo y a **izquierdas** en el otro, roscadas hasta **tapar el taladro de inspección**." },
      { h: "Terminales y herrajes", img: "img/m6/terminales-cable.jpg", cap: "Terminales de ojal, de horquilla y de manguito",
        list: ["**Grilletes** (varilla doblada con taladros alineados), **horquillas**, **terminales de horquilla y de ojal** y **perno de articulación**.",
               "**Grapas en U**: cabo contra chicote en cables pesados con cargas ligeras. **No están aprobadas** en cables de mando de aeronave.",
               "**Terminal de cazoleta**: se abren los torones en cuña y se rellena con **cinc fundido**.",
               "**Terminales embutidos (estampados)** y **manguitos Nicopress** (con el número y orden de compresiones del fabricante). El chicote sobresale ≈**3 mm**. **Nunca** manguitos de aluminio con cable inoxidable.",
               "Se pinta una **marca testigo** en la salida del cable **para ver si desliza** en servicio."],
        key: "Las **grapas en U** no están aprobadas en **cables de mando**." },
      { t: "mc", q: "¿Están aprobadas las grapas en U para cables de mando de avión?", o: ["No; solo terminales estampados, Nicopress u otros aprobados","Sí, si se ponen al menos tres","Sí, en cables de 1/8\" o menos"], a: 0, hint: "En aviación solo valen terminales **aprobados**." },
      { h: "Tensores", img: "img/m6/tensor.jpg", cap: "Tensor: cuerpo con rosca a derechas y a izquierdas, taladro de inspección y clip de bloqueo",
        b: ["El tensor es un cuerpo con rosca por dentro **en sentidos opuestos** en cada extremo: al girarlo, el conjunto se acorta o se alarga. La **ranura o moleteado** del cuerpo marca el lado de **rosca a izquierdas**.",
            "Antes de frenarlo: **como máximo 3 hilos** del terminal fuera del cuerpo a cada lado, y por el **taladro de inspección** no debe pasar un alambre.",
            "Se frena con un **clip de bloqueo MS21256** (de un solo uso) o con alambre (mejor doble envoltura; la simple, solo en cables de **1/8\" o menos**).",
            "Los terminales estampados se comprueban con una **galga pasa/no pasa**."],
        key: "Tensor: **máx. 3 hilos** fuera a cada lado y por el **taladro de inspección no pasa un alambre**. La **ranura** marca la rosca a izquierdas." },
      { t: "tf", s: "En un tensor, la ranura del cuerpo identifica el extremo con rosca a izquierdas.", v: true, hint: "El lado a izquierdas lleva una **marca** en el cuerpo." }
    ],
    ex: [
      { t: "match", pairs: [["Terminal de cazoleta","Relleno de cinc fundido"],["Nicopress","Manguito comprimido"],["Clip MS21256","Frenado del tensor"],["Grapa en U","No aprobada en mandos"]] }
    ]
  },
  {
    id: "6.10-4", title: "Poleas, fairleads y tensión", subs: ["6.10"], kw: "polea|fairlead|guarda|sello de presión|3°|tensión|temperatura|regulador|tensiómetro|hilos rotos|trapo", nq: 5,
    cards: [
      { h: "Recorrido del cable", img: "img/m6/polea-guarda.jpg", cap: "Polea de cable con su pasador de guarda",
        list: ["**Poleas** (baquelita, nylon, fenólicas) en cada **cambio de dirección**. Bien **alineadas** (el cable en el centro de la garganta), que giren libres y con **guardas** para que el cable no se salga si se afloja.",
               "En cada inspección, **girar las poleas** que no dan vuelta completa, para que el desgaste vaya a otra zona de la garganta.",
               "**Fairlead**: guía de plástico blando o fibra donde el cable podría tocar la estructura. Puede rozar, pero **no cambia la dirección** del cable: desviación máxima **3°**.",
               "**Sellos de presión** con grasa donde el cable atraviesa un mamparo presurizado."],
        key: "Poleas **alineadas**, que giren libres y con **guarda**. Las que no dan vuelta completa se **giran** en cada inspección." },
      { t: "mc", q: "¿Para qué sirve un fairlead?", o: ["Evitar que el cable roce la estructura","Cambiar la dirección del cable 90°","Mantener la tensión constante"], a: 0, hint: "El fairlead solo **guía**." },
      { h: "Temperatura y tensión", img: "img/m6/tension-temperatura.jpg", cap: "Tensión del cable con la temperatura, con y sin regulador",
        b: ["El cable de acero (α ≈ 12·10⁻⁶/°C) y la estructura de aluminio (α ≈ 23·10⁻⁶/°C) **no dilatan igual**.",
            "**En vuelo (frío)**: la estructura de aluminio se encoge más que el cable → el cable queda **flojo** → hay juego en los mandos. **En tierra (calor)**: más tensión, más fricción y más desgaste.",
            "Los aviones grandes llevan un **regulador de tensión** con muelle. Si no, se usa un **tensiómetro** y la gráfica tensión-temperatura."],
        key: "En vuelo, con **frío**, el aluminio encoge más que el cable: **cable flojo** y **juego en los mandos**." },
      { h: "Inspección", img: "img/m6/inspeccion-cable.jpg", cap: "Zonas críticas: junto al terminal, en fairleads y en el contacto con poleas",
        list: ["**Hilos rotos**: pasar un **trapo** a lo largo del cable mientras se mueve el mando (los hilos rotos lo enganchan). **Nunca con la mano desnuda**.",
               "**Desgaste** (zonas aplanadas) y **corrosión interna**: aflojar y doblar un poco el cable para verla. Con corrosión interna, **cambiarlo**.",
               "Terminales sin grietas ni curvaturas; carga de prueba si lo pide el manual."],
        key: "Hilos rotos: pasar **un trapo**, **nunca la mano desnuda**. Con **corrosión interna**, **cambiar** el cable." },
      { t: "tf", s: "Los hilos rotos de un cable se buscan pasando la mano desnuda a lo largo de él.", v: false, hint: "Los hilos rotos **cortan**: se usa un trapo." }
    ],
    ex: [
      { t: "match", pairs: [["Polea","Cambio de dirección"],["Fairlead","Máx. 3° de desviación"],["Sello de presión","Paso por mamparo presurizado"],["Frío en vuelo","Cable flojo"]] }
    ]
  },
  {
    id: "6.10-5", title: "Bowden y push-pull", subs: ["6.10"], kw: "Bowden|push-pull|funda|vernier|carburador|freno", nq: 3,
    cards: [
      { h: "Cable Bowden",
        b: ["Un cable interior de acero que se mueve dentro de una **funda** hueca. La fuerza va **en la dirección de la funda**: sirve para **empujar y tirar**, no para girar.",
            "Se usa donde no caben varillas (distancias largas): **frenos**, **carburadores**, controles de combustible de reactores."],
        key: "Bowden: cable que se mueve dentro de una funda. Sirve para **empujar y tirar**, **no para girar**." },
      { h: "Mandos flexibles push-pull",
        b: ["En aviones **ligeros**: calefacción del carburador, de cabina, etc. Un pomo con pistón en un casquillo roscado al panel, y el alambre dentro de una **funda espiral galvanizada de 3/16\"**.",
            "La funda va **sujeta en los dos extremos** y con bridas a cada lado de las curvas (sin holguras ni pérdida de recorrido).",
            "Se ajusta para que un **pequeño retroceso** del pomo asegure que la palanca hace todo su recorrido."],
        key: "Push-pull: la funda **sujeta en los dos extremos** y con bridas en las curvas, **sin perder recorrido**." },
      { t: "mc", q: "¿Cómo se hace un ajuste fino con un control Vernier push-pull?", o: ["Girando el pomo","Pulsando el botón central y empujando","Aflojando la tuerca del panel"], a: 0, e: "Ajuste común: pulsar el botón de bloqueo y empujar o tirar. Ajuste fino: girar el pomo (derecha aumenta, izquierda reduce). Típico en mariposa y hélice.", hint: "Vernier = ajuste **fino** sin tirar del mando." },
      { t: "tf", s: "Un cable Bowden transmite movimiento de giro a lo largo de su funda.", v: false, hint: "El Bowden **empuja y tira**." }
    ],
    ex: [
      { t: "match", pairs: [["Bowden","Empujar y tirar"],["Push-pull","Calefacción del carburador"],["Vernier","Ajuste fino girando"],["Funda","Sujeta en ambos extremos"]] }
    ]
  }
];
