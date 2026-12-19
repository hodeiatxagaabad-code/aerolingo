// Pasos interactivos (estilo Brilliant) para las lecciones de M6.
// Cada paso se muestra justo después de la tarjeta cuyo h coincide con `after`.
// Tipos: order (ordenar; items en el orden correcto), cat (clasificar), code (explorar una designación).
window.INTER = window.INTER || {};
Object.assign(window.INTER, {

  // ───────── 6.1 Metales férreos ─────────
  "6.1-1": [
    { after: "La celda unitaria", step: { t: "cat",
      q: "Clasifica cada ejemplo según su tipo de **cristalización**",
      cats: ["BCC", "FCC", "Hexagonal"],
      items: [["Hierro α a temperatura ambiente", 0], ["Un átomo en el centro del cubo", 0], ["Hierro γ por encima de 723 °C", 1], ["Un átomo en el centro de cada cara", 1], ["Cobre y oro",1],["Prisma de base hexagonal",2],["Celda con dos bases de seis lados",2]],
      e: "**BCC** (cúbica centrada en el cuerpo): hierro α. **FCC** (centrada en las caras): hierro γ por encima de 723 °C. **Hexagonal**: prisma de base hexagonal.",
      hint: "Fíjate en dónde está el átomo extra: en el centro del cubo o en las caras." } }
  ],
  "6.1-2": [
    { after: "Estados de agregación (ejemplo: cinc)", step: { t: "order",
      q: "Ordena los estados del cinc (de menor a mayor temperatura)",
      items: ["Sólido: la red se mantiene", "Líquido: la red cristalina se rompe", "Gas: el metal se vaporiza", "Plasma: los átomos pierden electrones"],
      e: "Cinc: **sólido** a 20 °C, **líquido** a 420 °C, **gas** a 920 °C y **plasma** a 15 000-20 000 °C. El gas es eléctricamente neutro; el plasma conduce la electricidad.",
      hint: "El plasma necesita miles de grados." } }
  ],
  "6.1-4": [
    { after: "Hierro fundido (colado)", step: { t: "order",
      q: "Ordena el camino del mineral a la pieza de fundición",
      items: ["Mineral de hierro (magnetita, hematites…)", "Alto horno con coque y fundente", "Arrabio (3,5-4,5 % C)", "Refundido en horno de cubilote (≈1200 °C)", "Vertido en moldes"],
      e: "El **alto horno** reduce el mineral y da **arrabio**, quebradizo. Se refunde en el **cubilote** con carbón, chatarra y caliza y se vierte en **moldes**: hierro fundido de 4-6 % C.",
      hint: "El arrabio es el producto del alto horno." } }
  ],
  "6.1-5": [
    { after: "Designación por letras según el horno", step: { t: "cat",
      q: "Clasifica los procedimientos de **afino**",
      cats: ["Por soplado", "Afino en solera"],
      items: [["Thomas: se sopla aire", 0], ["LD (Linz-Donawitz): oxígeno", 0], ["Siemens-Martin: reconvierte chatarra", 1], ["Eléctrico: aceros especiales", 1]],
      e: "**Thomas** (aire) y **LD** (oxígeno) son afinos por soplado. **Siemens-Martin** y **eléctrico** son afinos en solera y dan aceros de calidad y especiales.",
      hint: "Dos soplan un gas; dos trabajan en solera." } }
  ],
  "6.1-6": [
    { after: "Según el carbono: eutectoide, hipo e hiper", step: { t: "cat",
      q: "Clasifica cada descripción según el contenido de carbono",
      cats: ["Hipoeutectoide", "Eutectoide", "Hipereutectoide"],
      items: [["Menos de 0,80 % C", 0], ["Perlita en una matriz de ferrita", 0], ["Exactamente 0,80 % C", 1], ["Todo es perlita, aspecto uniforme", 1], ["Más de 0,80 % C", 2], ["Perlita y cementita en límites de grano", 2]],
      e: "**Eutectoide** = 0,80 % C, todo perlita. Por debajo (**hipo**) sobra ferrita; por encima (**hiper**) aparece cementita en los límites de grano.",
      hint: "El punto de referencia es 0,80 % C." } }
  ],
  "6.1-7": [
    { after: "El carbono, el aleante principal", step: { t: "cat",
      q: "Clasifica cada uso según el contenido de carbono del acero",
      cats: ["Bajo carbono", "Medio carbono", "Alto carbono"],
      items: [["Alambre de frenado", 0], ["Casquillos de cable", 0], ["Chapa de estructura secundaria", 0], ["Forja y mecanizado con dureza superficial", 1], ["Muelles", 2], ["Limas", 2], ["Herramientas de corte", 2]],
      e: "**Bajo** (0,10-0,30 %): se suelda bien, templa mal. **Medio** (0,30-0,50 %): tratable conservando ductilidad. **Alto** (0,50-1,05 %): muy duro, para muelles y herramientas.",
      hint: "Cuanto más duro tiene que ser, más carbono." } }
  ],
  "6.1-8": [
    { after: "Solo la primera cifra", step: { t: "code",
      q: "Toca cada parte de la designación **SAE 4130**",
      parts: [["4", "1.er dígito: elemento principal (4XXX = molibdeno)"], ["1", "2.º dígito: subfamilia → 41XX = cromo-molibdeno"], ["30", "Carbono en centésimas de %: 0,30 % C"]],
      e: "**SAE 4130**: acero **cromo-molibdeno** con **0,30 % C**. La familia cromo-molibdeno es la más usada en aviones: se suelda, se mecaniza y responde bien al tratamiento térmico (cilindros y piezas del motor muy cargadas)." } }
  ],
  "6.1-9": [
    { after: "Los demás aleantes", step: { t: "cat",
      q: "Clasifica cada uso o efecto según el aleante",
      cats: ["Vanadio", "Cobalto", "Molibdeno"],
      items: [["Muelles", 0], ["Imanes permanentes", 1], ["Herramientas de corte", 1], ["Camisas de cilindro", 2], ["Resistencia a la deformación en caliente", 2], ["Evita la fragilidad de aceros Cr-Ni al calentar", 2]],
      e: "**Vanadio**: tracción, choque y fatiga (muelles). **Cobalto**: herramientas de corte e imanes. **Molibdeno**: resistencia en caliente, fatiga y camisas de cilindro.",
      hint: "Los imanes permanentes llevan cobalto." } }
  ],
  "6.1-10": [
    { after: "Tres familias de inoxidable", step: { t: "cat",
      q: "Clasifica cada rasgo según la familia de **inoxidable**",
      cats: ["Austenítico", "Ferrítico", "Martensítico"],
      items: [["No magnético", 0], ["El 18-8 (18 % Cr, 8 % Ni)", 0], ["Cromo y algo de aluminio", 1], ["Sin carbono: no responde al tratamiento", 1], ["Solo cromo", 2], ["Magnético y muy duro si se templa", 2]],
      e: "**Austeníticos** (Cr + Ni): no magnéticos, como el 18-8. **Ferríticos** (Cr, algo de Al): sin carbono, no se tratan. **Martensíticos** (solo Cr): magnéticos y templables.",
      hint: "El níquel es el que da los austeníticos." } }
  ],
  "6.1-11": [
    { after: "Recocido: lento, mantener, lento", step: { t: "order",
      q: "Ordena los recocidos (de menor a mayor temperatura)",
      items: ["Recristalización", "Eliminación de tensiones", "Ablandamiento", "Normalizado"],
      e: "**Recristalización** desde 450 °C · **eliminar tensiones** a más de 600 °C (2 h) · **ablandamiento** a ≈723 °C · **normalizado** a 820-920 °C con enfriamiento al aire.",
      hint: "El normalizado es el que más se calienta." } }
  ],
  "6.1-12": [
    { after: "Revenido y bonificado", step: { t: "order",
      q: "Ordena las fases del **bonificado**",
      items: ["Calentar por encima de GS-K hasta austenita", "Enfriar muy rápido en agua o aceite", "Se forma martensita, dura y frágil", "Revenir a 550-650 °C", "Enfriar lento: más tenacidad"],
      e: "**Bonificado = temple + revenido**. El temple da martensita con **dureza de vidrio**; el revenido sacrifica algo de dureza para ganar **tenacidad**.",
      hint: "Primero hay que llegar a la austenita." } }
  ],
  "6.1-13": [
    { after: "3. Nitruración", step: { t: "cat",
      q: "Clasifica cada rasgo según el **endurecimiento superficial**",
      cats: ["Temple superf.", "Cementación", "Nitruración"],
      items: [["Llama o inducción y chorro de agua", 0], ["Profundidad según la velocidad del inductor", 0], ["Medio carburante a 900 °C hasta 10 h", 1], ["Capa de ≈0,8 % C que luego se templa", 1], ["Amoníaco a 500-520 °C, 10-100 h", 2], ["La dureza viene de los nitruros", 2]],
      e: "**Temple superficial**: calienta solo la superficie y enfría al momento. **Cementación**: aporta carbono por difusión y luego templa. **Nitruración**: forma nitruros con amoníaco.",
      hint: "Solo uno de los tres usa amoníaco." } }
  ],
  "6.1-14": [
    { after: "Prueba visual", step: { t: "cat",
      q: "¿Qué material indica cada aspecto?",
      cats: ["Lam. en caliente", "Lam. en frío", "Fundición"],
      items: [["Cantos redondeados y cascarilla", 0], ["Caras bombeadas", 0], ["Superficie mate y cantos vivos", 1], ["Caras planas", 1], ["Basta, granular, gris negruzca", 2]],
      e: "Acero de construcción **laminado en caliente**: cantos redondeados, cascarilla, caras bombeadas. **En frío**: mate, cantos vivos, caras planas. **Fundición**: basta, granular y gris negruzca.",
      hint: "La cascarilla sale al trabajar en caliente." } }
  ],
  "6.1-15": [
    { after: "Leer la curva", step: { t: "order",
      q: "Ordena los puntos del diagrama tensión-alargamiento (de inicio a rotura)",
      items: ["Zona elástica (tramo recto)", "Rp: límite elástico", "Re: límite de fluencia", "Rm: resistencia a la tracción", "Rotura: alargamiento A"],
      e: "Primero el tramo **elástico**; en **Rp** empieza la deformación permanente; en **Re** se alarga sin subir la tensión; **Rm** es el máximo de la curva y al final rompe (**A = ΔL/L₀**).",
      hint: "Rm es el punto más alto de la curva." } }
  ],
  "6.1-16": [
    { after: "Brinell (HB)", step: { t: "code",
      q: "Toca cada parte de la designación **150 HB 5/250/30**",
      parts: [["150", "Valor de dureza"], ["HB", "Método: Brinell"], ["5", "Diámetro de la bola: 5 mm"], ["250", "Fuerza (en unidades de 0,102 N)"], ["30", "Tiempo de aplicación: 30 segundos"]],
      e: "La designación Brinell da **dureza, método, bola, fuerza y tiempo**. Solo son comparables durezas obtenidas con el mismo grado de carga y tiempo." } }
  ],
  "6.1-17": [
    { after: "La fatiga", step: { t: "cat",
      q: "¿Qué cargas producen **fatiga** en un avión?",
      cats: ["Produce fatiga", "No produce fatiga"],
      items: [["Turbulencia", 0], ["Maniobras", 0], ["Rodaje y manejo en tierra", 0], ["Aterrizaje", 0], ["Ciclos de presurización", 0], ["Peso propio del avión aparcado en el hangar", 1]],
      e: "La fatiga la producen las **cargas cíclicas**. El peso del avión aparcado es una carga **estática** y constante: no causa fatiga.",
      hint: "¿La carga se repite o es constante?" } }
  ],
  "6.1-18": [
    { after: "Elegir el END", step: { t: "cat",
      q: "¿Qué detecta sobre todo cada ensayo no destructivo?",
      cats: ["Superficiales", "Internos"],
      items: [["Partículas magnéticas", 0], ["Líquidos penetrantes", 0], ["Radiografía (rayos X o gamma)", 1], ["Ultrasonidos", 1]],
      e: "**Partículas magnéticas** y **penetrantes**: fisuras incipientes en superficie. **Radiografía**: defectos internos. **Ultrasonidos**: ambos, sobre todo **internos**.",
      hint: "Los penetrantes solo entran por lo que está abierto a la superficie." } }
  ],

  // ───────── 6.2 Metales no férreos ─────────
  "6.2-1": [
    { after: "Ligeros y pesados", step: { t: "order",
      q: "Ordena los metales por densidad (del más ligero al más pesado)",
      items: ["Magnesio", "Berilio", "Aluminio", "Titanio", "Cobre", "Plomo"],
      e: "Magnesio **1,74** · berilio **1,9** · aluminio **2,7** · titanio **4,5** (todos ligeros, ≤ 5 kg/dm³) · cobre **8,9** · plomo **11,3** (pesados).",
      hint: "El titanio es el más pesado de los ligeros." } }
  ],
  "6.2-3": [
    { after: "Cómo leer la designación", step: { t: "code",
      q: "Toca cada parte de la designación **1XXX**",
      parts: [["1", "1.er dígito: serie 1xxx, aluminio puro (≥99 %)"], ["X", "2.º dígito: modificación de la aleación (0 = ninguna)"], ["XX", "Dos últimos: centésimas de pureza sobre el 99 %"]],
      e: "En la serie **1xxx** los dos últimos dígitos dan las centésimas de pureza: **75 → 99,75 % Al**. En las demás series solo identifican la aleación." } }
  ],
  "6.2-4": [
    { after: "Cuidados con el Alclad", step: { t: "cat",
      q: "¿Qué se debe hacer con una chapa **Alclad**?",
      cats: ["Correcto", "Incorrecto"],
      items: [["Recocer calentando lo más rápido posible", 0], ["Mantenerla pulida si va sin pintar", 0], ["Anodizarla si se va a pintar", 0], ["Chorro abrasivo en chapa fina Alclad", 1], ["Quitar la capa pura mecánicamente sin necesidad", 1]],
      e: "La capa pura es la protección: no se quita sin necesidad ni se trata con chorro abrasivo. Se **recuece rápido** para que el núcleo no se mezcle con el revestimiento.",
      hint: "Todo lo que destruya la capa pura es incorrecto." } }
  ],
  "6.2-5": [
    { after: "Precipitación (envejecido)", step: { t: "order",
      q: "Ordena el tratamiento de una aleación de aluminio tratable",
      items: ["Calentar justo por debajo del punto de fusión", "Mantener hasta que el aleante se reparta", "Pasar al baño en 10 s como máximo", "Enfriar con agua", "Enjuagar bien los restos de sal", "Envejecer (natural o artificial)"],
      e: "**Solución**: calentar, mantener y enfriar enseguida (si se tarda, corrosión intergranular). Después, **precipitación**: a temperatura ambiente o recalentando.",
      hint: "El envejecido llega cuando la aleación ya está templada." } }
  ],
  "6.2-6": [
    { after: "Designaciones -T", step: { t: "code",
      q: "Toca cada parte de la designación **2024-T36**",
      parts: [["2024", "Aleación de la serie 2xxx (cobre)"], ["-T", "Tratada térmicamente"], ["3", "Solución + endurecido forzado"], ["6", "Espesor reducido un 6 % por laminado en frío"]],
      e: "El segundo dígito tras **T3** indica la cantidad de endurecido forzado: **T36** = solución y laminado en frío un **6 %**." } }
  ],
  "6.2-7": [
    { after: "Tratamiento y usos", step: { t: "code",
      q: "Toca cada parte de la designación ASTM **AZ31**",
      parts: [["A", "1.er aleante: aluminio"], ["Z", "2.º aleante: cinc"], ["3", "3 % de aluminio"], ["1", "1 % de cinc"]],
      e: "Las letras dan los **aleantes** y los números sus **porcentajes**, en el mismo orden. **AZ31A-T4** añade el temple: **T4** = tratada por solución." } }
  ],
  "6.2-8": [
    { after: "La más usada: 6Al-4V", step: { t: "cat",
      q: "Clasifica cada rasgo según la familia de **titanio**",
      cats: ["Alfa", "Alfa-beta", "Beta"],
      items: [["Soldables y forjables", 0], ["Ti-8-1-1", 0], ["Las más versátiles", 1], ["6Al-4V", 1], ["Excelente conformado, muchos aleantes densos", 2], ["Tratadas, hasta 200 Ksi", 2]],
      e: "**Alfa**: soldables, buena resistencia en caliente (Ti-8-1-1). **Alfa-beta**: las más versátiles (6Al-4V, 180 Ksi). **Beta**: excelente conformado y muy alta resistencia tratadas.",
      hint: "La 6Al-4V es una alfa-beta tratada." } }
  ],
  "6.2-9": [
    { after: "Tres familias para aviación", step: { t: "cat",
      q: "¿Dónde se usa cada aleación de níquel?",
      cats: ["Termopares", "Termostatos", "Motores turbina"],
      items: [["Alta resistencia eléctrica a alta temperatura", 0], ["No se oxidan y funden alto", 0], ["Baja dilatación", 1], ["Precisión con cambios de temperatura", 1], ["Nimonic", 2], ["Inconel", 2], ["Hastelloy", 2]],
      e: "**Alta resistividad**: termopares. **Baja dilatación**: láminas de termostatos. **Superaleaciones** (Nimonic, Inconel, Hastelloy): motores de turbina.",
      hint: "Las superaleaciones resisten la corrosión en caliente." } }
  ],
  "6.2-10": [
    { after: "Sus aleaciones", step: { t: "code",
      q: "Toca cada parte de la designación del latón **CuZn37**",
      parts: [["Cu", "Cobre: el resto de la aleación (63 %)"], ["Zn", "Cinc: aleación Cu-Zn → latón"], ["37", "37 % de cinc"]],
      e: "En el latón la cifra tras **Zn** es el porcentaje de cinc y el resto es cobre: **CuZn37 = 63 % Cu y 37 % Zn**." } }
  ],
  "6.2-11": [
    { after: "Cinc y estaño", step: { t: "cat",
      q: "Clasifica cada uso o rasgo según el metal",
      cats: ["Plomo", "Cinc", "Estaño"],
      items: [["Protección contra rayos X", 0], ["Placas de acumuladores", 0], ["Autolubricante: cojinetes antifricción", 0], ["Galvanizado del acero", 1], ["Hace de ánodo", 1], ["Hojalata", 2], ["Se descompone a bajas temperaturas", 2]],
      e: "**Plomo**: baterías, rayos X, antifricción. **Cinc**: galvanizado y ánodo de sacrificio. **Estaño**: hojalata y soldadura blanda.",
      hint: "La hojalata es acero estañado." } }
  ],
  "6.2-12": [
    { after: "Los mismos ensayos que en los férreos", step: { t: "cat",
      q: "¿Qué **grado de carga** Brinell corresponde a cada material?",
      "cats":["10","5","1,25"],
      items: [["Aleaciones ligeras", 0], ["Cobre y latón", 0], ["Aluminio puro", 1], ["Magnesio", 1], ["Cinc", 1], ["Plomo", 2], ["Estaño", 2]],
      e: "Cuanto más blando el material, menor el grado de carga: **10** aleaciones ligeras, cobre y latón; **5** aluminio puro, magnesio y cinc; **1,25** plomo y estaño. El acero usa **30**.",
      hint: "Los más blandos, el grado más bajo." } }
  ],
  "6.2-14": [
    { after: "Superficie sin pintar (Alclad)", step: { t: "order",
      q: "Ordena el tratamiento de la corrosión en Alclad sin pintar",
      items: ["Limpiar grasa y suciedad con limpiador suave", "Pulir a mano con abrasivo fino o pulimento", "Tratar con inhibidor y aclarar", "Proteger con cera impermeable"],
      e: "Limpiar → **pulir** → **inhibidor** (o dicromato sódico + trióxido de cromo, 5-20 min) → **cera**. Nunca eliminar mecánicamente la capa Alclad.",
      hint: "La cera es la protección final." } }
  ],
  "6.2-15": [
    { after: "Fundiciones de magnesio", step: { t: "order",
      q: "Ordena el tratamiento de la corrosión del **magnesio**",
      items: ["Limpiar y decapar la zona", "Quitar los productos de corrosión", "Aplicar ácido crómico con sulfúrico", "Dejar 5-20 min y limpiar con paño húmedo", "Restaurar la protección en cuanto seque"],
      e: "Decapar → quitar productos (cepillo **no metálico**) → **ácido crómico** → 5-20 min sin dejar que se seque → restaurar la protección.",
      hint: "El ácido se aplica cuando ya no quedan productos de corrosión." } }
  ],
  "6.2-16": [
    { after: "La corrosión es un daño", step: { t: "order",
      q: "Ordena la clasificación del daño por corrosión (de menor a mayor)",
      items: ["Insignificante", "Reparable con parche", "Reparable por inserción", "Requiere sustitución"],
      e: "Incluso la **insignificante** exige limpiar, tratar y pintar. Las reparaciones con **parche** e **inserción** siguen el **manual de reparaciones estructurales**; si no, se **sustituye** la pieza.",
      hint: "Lo peor es tener que cambiar la pieza." } },
    { after: "Anodizado y alodizado", step: { t: "cat",
      q: "Clasifica cada rasgo: ¿anodizado o alodizado?",
      cats: ["Anodizado", "Alodizado"],
      items: [["La pieza es el polo positivo", 0], ["Baño de ácido crómico con corriente", 0], ["Película frágil al rayado", 0], ["Tratamiento químico simple", 1], ["Capa de verde azulado a verde oliva", 1], ["Baño de Deoxylyte tras el enjuague", 1]],
      e: "El **anodizado** es electrolítico: engrosa el óxido, protege mucho pero es frágil. El **alodizado** (Alodine) es químico y simple, y está sustituyendo al anodizado.",
      hint: "Alodine deja la capa de color verdoso." } }
  ],

  // ───────── 6.3 Plásticos, composites, madera y tela ─────────
  "6.3-1": [
    { after: "Termoestables, varios y elastómeros", step: { t: "cat",
      q: "Clasifica cada material",
      cats: ["Termoplástico", "Termoestable", "Elastómero"],
      items: [["Polietileno (aislamiento de cables)", 0], ["Acrílico (Plexiglás)", 0], ["Nylon (poliamida)", 0], ["Baquelita (fenol-formaldehído)", 1], ["Epoxi", 1], ["Poliéster", 1], ["Buna-N", 2], ["Neopreno", 2]],
      e: "**Termoplásticos**: cadena lineal, se reconforman con calor. **Termoestables**: endurecen al curar y no se reciclan. **Elastómeros**: gomas vulcanizadas como Buna-N y neopreno.",
      hint: "Las resinas de los composites no se pueden refundir." } }
  ],
  "6.3-2": [
    { after: "Conformar en caliente", step: { t: "cat",
      q: "¿Qué se debe hacer con una lámina acrílica?",
      cats: ["Correcto", "Incorrecto"],
      items: [["Guardarla en bandejas a ≥10° de la vertical", 0], ["Manipularla con guantes de algodón", 0], ["Calentarla en horno de aire forzado", 0], ["Ablandar el adhesivo con nafta aromática", 1], ["Conformarla con agua caliente o vapor", 1], ["Doblarla en frío con radio pequeño", 1]],
      e: "El acrílico se guarda inclinado, se maneja con **guantes de algodón** y se conforma en **horno**. El agua caliente lo vuelve lechoso; el doblado en frío cerrado provoca **crazing**.",
      hint: "Agua caliente, vapor y radios cerrados lo estropean." } }
  ],
  "6.3-3": [
    { after: "Resinas epoxi", step: { t: "cat",
      q: "Clasifica cada rasgo: ¿poliéster o epoxi?",
      cats: ["Poliéster", "Epoxi"],
      items: [["≈95 % de las resinas de composites", 0], ["Acelerador + catalizador (peróxido de MEK)", 0], ["Contracción del 6-10 %", 0], ["Casi sin contracción", 1], ["Necesita postcurado en horno", 1], ["Se mezcla en paletas, no en vasos", 1]],
      e: "El **poliéster** es barato y el más usado, pero contrae mucho. El **epoxi** tiene mejores propiedades, casi no contrae y cura despacio (postcurado).",
      hint: "El epoxi se pega a todo, también al vaso." } }
  ],
  "6.3-4": [
    { after: "Carbono, boro y cerámica", step: { t: "cat",
      q: "Clasifica cada rasgo según la fibra",
      cats: ["Vidrio", "Aramida", "Carbono"],
      items: [["Pesa más y resiste menos que otras", 0], ["Vidrio E: borosilicato", 0], ["Amarilla y muy flexible", 1], ["Palas y cubos de rotor de helicóptero", 1], ["Negra, muy rígida", 2], ["Estructura primaria: costillas", 2], ["Más frágil que el Kevlar", 2]],
      e: "**Vidrio**: barata pero más pesada. **Aramida (Kevlar)**: amarilla, flexible, ideal con vibraciones. **Carbono**: negra, rígida y resistente, para estructura primaria.",
      hint: "El Kevlar es amarillo; el carbono, negro." } }
  ],
  "6.3-5": [
    { after: "Colocación selectiva", step: { t: "cat",
      q: "Clasifica cada rasgo según la disposición de las fibras",
      cats: ["Unidireccional", "Tejido", "Mat"],
      items: [["Fibras en una dirección, sin trama", 0], ["Cintas de carbono preimpregnadas", 0], ["Urdimbre y trama", 1], ["Satén, estilos 7781 y 181", 1], ["Recortes prensados", 2], ["No se usa en reparaciones", 2]],
      e: "**Unidireccional**: cintas sin trama. **Tejidos**: urdimbre y trama, más tolerantes al daño (el satén es el más común). **Mat**: recortes prensados, poco resistente.",
      hint: "El satén es un estilo de tejido." } }
  ],
  "6.3-6": [
    { after: "Tres clases", step: { t: "cat",
      q: "Clasifica cada aplicación según el tipo de sellado",
      cats: ["Sello de caucho", "Compuesto", "Sello especial"],
      items: [["Puertas y cabina, se abren a menudo", 0], ["Costuras remachadas", 1], ["Rellena holguras de hasta 1/16\"", 1], ["PR en depósitos", 1], ["Pasamuros de cables y tubos", 2], ["Mandos que atraviesan zonas selladas", 2]],
      e: "**Caucho**: donde se abre a menudo. **Compuestos**: donde rara vez se abre. **Sellos especiales**: pasamuros de cables, tubos y mandos.",
      hint: "Lo que se abre con frecuencia lleva caucho." } }
  ],
  "6.3-8": [
    { after: "Métodos instrumentales", step: { t: "cat",
      q: "Clasifica cada rasgo según el método de inspección",
      cats: ["Ultrasonidos", "Termografía", "Radiografía"],
      items: [["Onda de alta frecuencia", 0], ["Eco en un osciloscopio", 0], ["Cámara infrarroja", 1], ["Necesita la conductividad térmica", 1], ["Agua en las celdas del panal", 2], ["Grietas internas y superficiales", 2]],
      e: "**Ultrasonidos**: eco de alta frecuencia. **Termografía**: gradientes térmicos con cámara IR y un patrón. **Radiografía**: grietas y agua en el panal.",
      hint: "La termografía mide temperaturas." } }
  ],
  "6.3-9": [
    { after: "Defectos de fabricación y de servicio", step: { t: "cat",
      q: "¿El defecto es de fabricación o de servicio?",
      cats: ["Fabricación", "Servicio"],
      items: [["Curado incorrecto", 0], ["Caída de herramientas", 0], ["Agujeros mal situados", 0], ["Material defectuoso", 0], ["Degradación ambiental", 1], ["Erosión", 1], ["Fatiga", 1], ["Sobrecargas locales", 1]],
      e: "Los de **fabricación** vienen del proceso (curado, mecanizado, taladrado, contaminación). Los de **servicio** aparecen con el uso: ambiente, impactos, fatiga, erosión.",
      hint: "¿Ocurre en la fábrica o volando?" } }
  ],
  "6.3-10": [
    { after: "Delaminación: método del despunte (biselado)", step: { t: "order",
      q: "Ordena la reparación por **despunte** (biselado)",
      items: ["Quitar el daño con radial o lija 180", "Biselar unas 15 veces el espesor", "Limpiar con MEK", "Impregnar los parches entre dos celofanes", "Colocar los parches solapando ½\"", "Cubrir, presionar con sacos de arena y curar"],
      e: "Para daños **< 3\"**: quitar el daño, **biselar** (≈15 × espesor), limpiar con **MEK**, parches impregnados entre celofanes, solapar ½\" y curar a presión.",
      hint: "Hay que limpiar antes de colocar parches." } }
  ],
  "6.3-12": [
    { after: "Defectos que obligan a rechazar", step: { t: "cat",
      q: "¿Defecto permitido o motivo de rechazo?",
      cats: ["Permitido", "Rechazo"],
      items: [["Veta cruzada de no más de 1:15", 0], ["Veta ondulada dentro de límites", 0], ["Nudo duro de 3/8\" bien situado", 0], ["Pequeña bolsa de resina en el centro", 0], ["Nudos puntuales", 1], ["Grietas longitudinales", 1], ["Fallo de compresión", 1], ["Inclusiones minerales con podredumbre", 1]],
      e: "Se toleran defectos pequeños que no desvían la veta más de **1:15**. Nudos puntuales, grietas, fallos de compresión y podredumbre obligan a **rechazar**.",
      hint: "Lo que rompe la continuidad de la veta se rechaza." } }
  ],
  "6.3-13": [
    { after: "Los tres tiempos de una cola", step: { t: "order",
      q: "Ordena el pegado de una unión de madera",
      items: ["Mezclar la cola: empieza la vida del bote", "Aplicar una capa fina en ambas caras", "Unir las piezas: acaba el conjunto abierto", "Aplicar presión: acaba el conjunto cerrado", "Mantener la presión (14 h a 70 °F)"],
      e: "**Conjunto abierto**: de aplicar la cola a unir las piezas. **Conjunto cerrado**: de unirlas a aplicar presión. Resorcinol a 70 °F: 15 min, 25 min y **14 h** de presión.",
      hint: "El conjunto cerrado empieza cuando las piezas ya se tocan." } }
  ],
  "6.3-14": [
    { after: "Largueros", step: { t: "cat",
      q: "Reparación de un larguero de madera: ¿se permite?",
      cats: ["Permitido", "Prohibido"],
      items: [["Empalme con bisel 1:12", 0], ["Placas solo pegadas en grieta longitudinal", 0], ["Placas biseladas 5:1", 0], ["Empalme bajo los herrajes del tren", 1], ["Empalme bajo la bancada de motor", 1], ["Taladrar la parte nueva antes de terminar", 1]],
      e: "Los empalmes llevan bisel **1:10 o mejor 1:12** y nunca bajo herrajes de raíz, tren, bancada ni riostras. La parte nueva no se taladra hasta terminar.",
      hint: "Un empalme no puede solaparse con los herrajes." } }
  ],
  "6.3-15": [
    { after: "Orgánicas e inorgánicas", step: { t: "cat",
      q: "Clasifica las telas de entelado",
      cats: ["Orgánica", "Inorgánica"],
      items: [["Algodón", 0], ["Lino", 0], ["Poliéster tipo Dacrón", 1], ["Ceconite", 1], ["Diatex", 1], ["Fibra de vidrio", 1]],
      e: "**Orgánicas** (algodón, lino): hoy en desuso. **Inorgánicas** (poliéster y fibra de vidrio): resisten UV y microorganismos.",
      hint: "Las fibras naturales son orgánicas." } }
  ],
  "6.3-16": [
    { after: "Tensar y barnizar", step: { t: "order",
      q: "Ordena el acabado clásico de un entelado",
      items: ["1.ª capa de nitrato con fungicida a brocha", "2.ª capa: se colocan cintas, ojales y anillos", "Cosido de costillas", "Cinta de superficie", "Barniz de aluminio (protección UV)", "Pintura de acabado"],
      e: "Orden clásico: nitrato con **fungicida** → cintas, ojales y anillos → **cosido** → cinta de superficie → **barniz de aluminio** contra UV → pintura.",
      hint: "La pintura de color va al final." } }
  ],

  // ───────── 6.4 Corrosión ─────────
  "6.4-1": [
    { after: "Corrosión: oxígeno + agua", step: { t: "order",
      q: "Ordena los colores de revenido del acero (de menor a mayor temperatura)",
      items: ["Amarillo paja", "Púrpura", "Violeta", "Azul", "Azul verdoso"],
      e: "Amarillo paja **225 °C** · púrpura **275 °C** · violeta **285 °C** · azul **300 °C** · azul verdoso **330 °C**. El color depende del espesor de la película de óxido.",
      hint: "Empieza en amarillo y acaba en azul." } }
  ],
  "6.4-2": [
    { after: "Células locales", step: { t: "order",
      q: "Ordena los metales del más noble al más activo",
      items: ["Oro", "Cobre", "Hierro", "Cinc", "Aluminio", "Magnesio"],
      e: "Oro +0,99 · cobre +0,35 · hierro −0,34 · cinc −0,77 · aluminio −1,34 · magnesio −1,81 V. **Cuanto menos noble, antes se corroe.**",
      hint: "El magnesio es el más activo del avión." } }
  ],
  "6.4-3": [
    { after: "Ataque electroquímico", step: { t: "cat",
      q: "¿Ataque químico directo o electroquímico?",
      cats: ["Químico directo", "Electroquímico"],
      items: [["Ácido o humos de batería", 0], ["Soluciones cáusticas de limpieza atrapadas", 0], ["Funciona como una pila", 1], ["Necesita un medio conductor (agua)", 1], ["La mayoría de la corrosión estructural", 1]],
      e: "El **químico directo** es el ataque de líquidos o gases cáusticos sobre la superficie desnuda. El **electroquímico** funciona como una pila y causa la mayoría de la corrosión del avión.",
      hint: "El electroquímico necesita electrolito y circuito." } }
  ],
  "6.4-4": [
    { after: "Corrosión microbiológica", step: { t: "cat",
      q: "Clasifica cada rasgo según la forma de corrosión",
      cats: ["Uniforme", "Galvánica", "Microbiológica"],
      items: [["Reduce el espesor por igual", 0], ["Contacto entre metales distintos", 1], ["Suele estar oculta: se ve desmontando", 1], ["Flotadores de hidroavión", 1], ["Cladosporium resinae", 2], ["Agua del fondo de los depósitos", 2]],
      e: "**Uniforme**: pierde espesor por igual (la menos peligrosa). **Galvánica**: metales distintos o electrolito variable. **Microbiológica**: microorganismos en el agua de los depósitos.",
      hint: "El Cladosporium crece en el queroseno." } }
  ],
  "6.4-5": [
    { after: "Por frotamiento (fretting)", step: { t: "cat",
      q: "Clasifica cada rasgo según la forma de corrosión",
      cats: ["Intergranular", "Bajo tensión", "Fretting"],
      items: [["Ataca los límites de grano", 0], ["Exfoliación en extrusiones", 0], ["Calor de soldadura que agranda el grano", 0], ["Tracción + ambiente corrosivo", 1], ["Casquillos prensados", 1], ["Remache 'fumando'", 2], ["Falso brinelling", 2]],
      e: "**Intergranular**: límites de grano (la exfoliación es su caso extremo). **Bajo tensión**: tracción + corrosión. **Fretting**: pequeño movimiento relativo entre superficies.",
      hint: "El fretting necesita roce." } }
  ],
  "6.4-6": [
    { after: "Radiografía", step: { t: "cat",
      q: "Clasifica cada rasgo según el método de detección",
      cats: ["Penetrantes", "Ultrasonidos", "Radiografía"],
      items: [["Revelador de polvo blanco", 0], ["Fluorescente con luz negra", 0], ["Pulso-eco", 1], ["Resonancia: mide el espesor", 1], ["Lo denso sale claro en el negativo", 2], ["Dosímetro de película", 2]],
      e: "**Penetrantes**: líquido + revelador. **Ultrasonidos**: pulso-eco o resonancia. **Radiografía**: rayos X; peligrosa, exige dosímetro.",
      hint: "El dosímetro mide la radiación recibida." } }
  ],
  "6.4-7": [
    { after: "Cinco factores", step: { t: "cat",
      q: "¿Cada factor reduce o favorece la corrosión?",
      cats: ["La reduce", "La favorece"],
      items: [["Superficie muy pulida", 0], ["Metal muy puro", 0], ["Retirar del todo las soluciones de limpieza", 0], ["Agua de mar", 1], ["Atmósfera industrial", 1], ["Acritud y tensiones internas", 1], ["Remachar aluminio con cobre", 1]],
      e: "Pulido y pureza reducen la corrosión. Agua de mar, atmósferas industriales, heterogeneidades (acritud, tensiones) y **pares galvánicos** la favorecen.",
      hint: "Las heterogeneidades forman micropares." } }
  ],
  "6.4-8": [
    { after: "Estructura y sistemas", step: { t: "order",
      q: "Ordena qué hacer ante un derrame de ácido de batería en la estructura",
      items: ["Lavar con agua", "Neutralizar con bicarbonato hasta que no burbujee", "Aclarar", "Comprobar con papel de pH"],
      e: "Lavar → **bicarbonato sódico** hasta que deje de burbujear → aclarar → **papel de pH**. Si salpica a una persona, primero lavar la piel.",
      hint: "La comprobación va al final." } }
  ],

  // ───────── 6.5 Elementos de unión ─────────
  "6.5-1": [
    { after: "Tres principios de enlace", step: { t: "cat",
      q: "Clasifica cada unión según su principio de enlace",
      cats: ["De fuerza", "De forma", "De material"],
      items: [["Atornillado", 0], ["Prensado", 0], ["Contracción", 0], ["Chavetas", 1], ["Pasadores", 1], ["Rebordeado", 1], ["Soldadura fuerte", 2]],
      e: "**Fuerza**: rozamiento. **Forma**: interconexión geométrica. **Material**: adherencia y cohesión moleculares (soldadura, pegado).",
      hint: "¿Rozamiento, geometría o moléculas?" } }
  ],
  "6.5-2": [
    { after: "Para qué sirve cada tornillo", step: { t: "cat",
      q: "Clasifica cada aplicación según el tipo de tornillo",
      cats: ["De fijación", "Móvil", "Portante"],
      items: [["Tapas y bridas", 0], ["Culatas", 0], ["Tornillo de banco", 1], ["Husillos", 1], ["Cáncamo para levantar con grúa", 2]],
      e: "**Fijación**: unión fuerte o estanca. **Móvil**: convierte giro en avance. **Portante**: unión provisional para levantar piezas.",
      hint: "El móvil convierte giro en avance." } }
  ],
  "6.5-3": [
    { after: "Clases de resistencia (DIN 267)", step: { t: "code",
      q: "Toca cada parte de la clase de resistencia **10.9**",
      parts: [["10", "× 100 = 1000 N/mm² de resistencia mínima a tracción"], ["9", "10 × 9 × 10 = 900 N/mm² de límite elástico mínimo"]],
      e: "1.er número × 100 = **resistencia a tracción**; 1.º × 2.º × 10 = **límite elástico**. Por encima de 600 N/mm² es un tornillo de **alta resistencia**." } }
  ],
  "6.5-4": [
    { after: "Roscas americanas y clases de ajuste", step: { t: "code",
      q: "Toca cada parte de la designación **Tr 36 × 6**",
      parts: [["Tr", "Rosca trapezoidal: cargas axiales alternativas"], ["36", "Diámetro: 36 mm"], ["× 6", "Paso: 6 mm"]],
      e: "Igual se leen **M 10 × 1** (métrica fina, Ø 10 mm y paso 1 mm) o **S 40 × 6** (diente de sierra). **M 12** sin paso indica paso estándar." } }
  ],
  "6.5-5": [
    { after: "Letras del código", step: { t: "code",
      q: "Toca cada parte del código **AN6H34A**",
      parts: [["AN", "Perno estándar Air Force-Navy"], ["6", "Diámetro: 6/16 = 3/8\""], ["H", "Cabeza taladrada para frenar con alambre"], ["34", "Longitud: 3 4/8 = 3½\""], ["A", "Vástago sin taladrar"]],
      e: "Número tras AN = **diámetro en 1/16\"**; guion = **longitud en 1/8\"** (pulgadas y octavos). Sin letra de material = acero cadmiado." } }
  ],
  "6.5-6": [
    { after: "Instalar bien un perno", step: { t: "code",
      q: "Toca cada parte del perno clevis **AN29-20**",
      parts: [["AN29", "Perno clevis (AN21 a AN36): 9/16\" de diámetro"], ["-20", "Longitud en 1/16\": 20/16 = 1¼\""]],
      e: "En los **clevis** el diámetro y la longitud se dan en **1/16\"**: AN29-20 = 9/16\" × 1¼\". Trabajan solo a **cortadura**." } }
  ],
  "6.5-8": [
    { after: "Tuercas autoblocantes", step: { t: "code",
      q: "Toca cada parte del guion **-524** de una tuerca autoblocante",
      parts: [["5", "Diámetro del perno: 5/16\""], ["24", "24 hilos por pulgada (rosca fina)"]],
      e: "En las autoblocantes el guion indica **diámetro e hilos por pulgada**: -524 = 5/16\" con 24 hilos." } }
  ],
  "6.5-9": [
    { after: "Estructurales y autorroscantes", step: { t: "cat",
      q: "Clasifica cada rasgo según el tipo de tornillo",
      cats: ["Mecanizado", "Estructural", "Autorroscante"],
      items: [["Rosca en todo el vástago", 0], ["Fillister taladrado MS35265", 0], ["Avellanado MS24693", 0], ["Grip definido", 1], ["Fillister con cruz AN502/AN503", 1], ["Tipo A: punta afilada", 2], ["Tipo B: punta roma", 2]],
      e: "**Mecanizados**: los más usados, rosca en todo el vástago. **Estructurales**: acero tratado, grip definido, como un perno. **Autorroscantes**: chapa fina, plástico o contrachapado.",
      hint: "Los tipos A y B se refieren a la punta." } }
  ],
  "6.5-10": [
    { after: "Arandelas", step: { t: "cat",
      q: "¿Es un pasador o una arandela?",
      cats: ["Pasador", "Arandela"],
      items: [["AN385 cónico liso", 0], ["AN386 cónico roscado", 0], ["Roll pin", 0], ["Cotter pin", 0], ["AN960", 1], ["AN935 partida", 1], ["MS20002C avellanada", 1]],
      e: "**Pasadores**: elástico, de horquilla, de aleta y cónicos (AN385/AN386). **Arandelas**: planas AN960, de bloqueo AN935/AN936 y especiales como la MS20002C.",
      hint: "'Pin' significa pasador." } }
  ],
  "6.5-11": [
    { after: "Reglas generales", step: { t: "cat",
      q: "Frenado con alambre: ¿correcto o incorrecto?",
      cats: ["Correcto", "Incorrecto"],
      items: [["Alambre nuevo cada vez", 0], ["Tirón en sentido de apriete", 0], ["Coleta de ¼ a ½\" doblada", 0], ["Reutilizar el alambre anterior", 1], ["Aflojar la tuerca para alinear el agujero", 1], ["Coleta recta que pueda enganchar", 1]],
      e: "Alambre **nuevo**, tenso y tirando en sentido de **apriete**; coleta de ¼ a ½\" doblada. Primero el par y luego alinear: nunca aflojar para alinear.",
      hint: "Si la tuerca se afloja, el alambre debe apretarla." } }
  ],
  "6.5-12": [
    { after: "Heli-Coil", step: { t: "order",
      q: "Ordena la instalación de un **Heli-Coil**",
      items: ["Comprobar que agrandar no debilita la pieza", "Taladrar con la broca del kit", "Roscar con el macho especial", "Comprobar con el calibre", "Roscar el inserto con su herramienta", "Romper la lengüeta"],
      e: "Comprobar → **taladrar** → **macho especial** → **calibre** → instalar el inserto (se estira) → **romper la lengüeta**. Necesita aprobación del fabricante o la autoridad.",
      hint: "La lengüeta se rompe cuando el inserto ya está dentro." } }
  ],
  "6.5-13": [
    { after: "Materiales y marcas", step: { t: "cat",
      q: "¿Qué marca lleva en la cabeza cada remache?",
      cats: ["Sin marca", "En relieve", "Hoyuelo(s)"],
      items: [["A (1100)", 0], ["F (acero inoxidable)", 0], ["D (2017)", 1], ["DD (2024)", 1], ["E (7050-T73)", 1], ["B (5056)", 1], ["AD (2117)", 2], ["M (Monel)", 2]],
      e: "Sin marca: **A** y **F**. En relieve: **D** punto, **DD** dos rayas, **E** círculo, **B** cruz. Hoyuelos: **AD** uno, **M** dos.",
      hint: "El remache de campo AD lleva un hoyuelo." } }
  ],

  // ───────── 6.6 Tuberías y racores ─────────
  "6.6-1": [
    { after: "Materiales", step: { t: "cat",
      q: "Clasifica cada tubo o uso según la presión del sistema",
      cats: ["Baja", "Media", "Alta"],
      items: [["Aluminio 1100-H14", 0], ["Aluminio 3003-H14", 0], ["Aire de instrumentos y ventilación", 0], ["Aluminio 5052-O (1000-1500 psi)", 1], ["Inoxidable CRES 304/321", 2], ["Tren, flaps y frenos (≥3000 psi)", 2]],
      e: "**1100/3003-H14**: baja presión. **5052-O**: media (1000-1500 psi), el más habitual. **Inoxidable**: alta (≥3000 psi), zonas de fuego y FOD.",
      hint: "El inoxidable aguanta las presiones más altas." } }
  ],
  "6.6-2": [
    { after: "Simple y doble", step: { t: "order",
      q: "Ordena la ejecución de un **abocardado simple**",
      items: ["Cortar el tubo a escuadra", "Desbarbar", "Meter la tuerca y el casquillo", "Sujetar dejando ≈1/16\" fuera", "Conformar con pocos golpes o a presión"],
      e: "Cortar → desbarbar → **tuerca y casquillo** (¡antes de abocardar!) → sujetar con ≈1/16\" fuera → conformar con **pocos golpes**, que endurecen el tubo.",
      hint: "Después de abocardar ya no entra la tuerca." } }
  ],
  "6.6-4": [
    { after: "Baja, media y alta presión", step: { t: "cat",
      q: "Clasifica cada rasgo según la presión de la manguera",
      cats: ["Baja", "Media", "Alta"],
      items: [["Una trenza de algodón", 0], ["Hasta ≈600 psi", 0], ["Una trenza de acero, cubierta basta", 1], ["Skydrol: trenza verde", 1], ["Dos o más trenzas de acero", 2], ["Cubierta lisa", 2], ["Skydrol: cubierta verde y lay line blanca", 2]],
      e: "**Baja**: algodón, ≈600 psi. **Media** (1500 psi): una trenza de acero. **Alta** (3000 psi): dos o más trenzas de acero y cubierta lisa.",
      hint: "Más presión, más trenzas de acero." } }
  ],

  // ───────── 6.7 Resortes ─────────
  "6.7-3": [
    { after: "Los tipos", step: { t: "cat",
      q: "Clasifica cada rasgo o uso según el tipo de muelle",
      cats: ["Compresión", "Tracción", "Torsión"],
      items: [["Espiras separadas en reposo", 0], ["Válvulas de alivio", 0], ["Válvulas de motor", 0], ["Espiras juntas con tensión inicial", 1], ["Retorno de mandos", 1], ["Bisagras", 2], ["Retorno de palancas", 2]],
      e: "**Compresión**: espiras separadas (válvulas). **Tracción**: espiras juntas y ganchos (retorno de mandos, frenos). **Torsión**: trabajan por par (bisagras, palancas).",
      hint: "El de tracción ya viene con las espiras juntas." } }
  ],
  "6.7-4": [
    { after: "Fabricación y tratamientos", step: { t: "order",
      q: "Ordena la fabricación de un muelle",
      items: ["Enrollar el hilo (en frío o en caliente)", "Templar (815-900 °C)", "Revenir (≈400-450 °C)", "Granallar", "Aplicar el recubrimiento protector", "Hornear contra la fragilización por hidrógeno"],
      e: "Enrollado → **temple y revenido** (bonificado) → granallado → protección → **horneado** a tiempo: el recubrimiento electrolítico mete hidrógeno.",
      hint: "El horneado elimina el hidrógeno que mete el recubrimiento." } }
  ],
  "6.7-5": [
    { after: "Inspección y mantenimiento", step: { t: "cat",
      q: "Mantenimiento de muelles: ¿correcto o incorrecto?",
      cats: ["Correcto", "Incorrecto"],
      items: [["Identificar el P/N según el IPC", 0], ["Medir longitud libre y perpendicularidad", 0], ["Prueba con una carga calibrada", 0], ["Montar un muelle 'parecido'", 1], ["Enderezar una espira deformada", 1], ["Cortar espiras para ajustarlo", 1], ["Calentarlo para recuperarlo", 1]],
      e: "**Un muelle no se repara**: si está fuera de límites se sustituye y se registra. Siempre el P/N exacto del IPC.",
      hint: "Cualquier 'arreglo' del muelle es incorrecto." } }
  ],

  // ───────── 6.8 Cojinetes ─────────
  "6.8-3": [
    { after: "Dimensiones y designación", step: { t: "code",
      q: "Toca cada parte de la designación **63205 L1C3**",
      parts: [["6", "Tipo: rígido de bolas de una hilera"], ["3", "Serie de diámetro"], ["2", "Serie de ancho"], ["05", "Diámetro interior: 05 × 5 = 25 mm"], ["L1", "Jaula de latón"], ["C3", "Juego radial mayor de lo normal"]],
      e: "**Código básico**: tipo + serie de dimensiones + diámetro interior. **Código suplementario**: jaula, juego, precisión…" } }
  ],
  "6.8-4": [
    { after: "Axiales", step: { t: "cat",
      q: "¿Qué cargas soporta cada rodamiento?",
      cats: ["Radial y axial", "Sobre todo radial", "Solo axial"],
      items: [["Rígido de bolas", 0], ["Rodillos cónicos", 0], ["Oscilante de rodillos", 0], ["Rodillos cilíndricos", 1], ["Agujas", 1], ["Axial de bolas de simple efecto", 2], ["Axial de bolas de doble efecto", 2]],
      e: "**Rígido de bolas**, **cónicos** y **oscilantes de rodillos**: radial y axial. **Cilíndricos** y **agujas**: mucha radial, poca axial. Los **axiales de bolas** no admiten radial.",
      hint: "El contacto lineal de los cilíndricos favorece la carga radial." } }
  ],
  "6.8-5": [
    { after: "Los materiales", step: { t: "cat",
      q: "Clasifica cada rasgo según el material de cojinete",
      cats: ["Bronce", "Babbitt", "Aleación de Al"],
      items: [["Punto de fusión alto", 0], ["Poca adaptabilidad", 0], ["Sinterizado con 20-30 % de aceite", 0], ["Base estaño o plomo", 1], ["Capas de 0,25-0,4 mm en motores", 1], ["Pide un árbol muy pulido", 2], ["80 % más carga que el metal blanco", 2]],
      e: "**Bronce**: alta fatiga y fusión alta, poco adaptable. **Babbitt** (metal blanco): blando, se adapta y retiene el lubricante. **Aluminio**: alta fatiga y conductividad, pero dilata mucho.",
      hint: "El metal blanco es el babbitt." } }
  ],

  // ───────── 6.9 Transmisiones ─────────
  "6.9-1": [
    { after: "Relación de transmisión", step: { t: "cat",
      q: "¿Multiplicador o reductor?",
      cats: ["Multiplicador", "Reductor"],
      items: [["i = 3", 0], ["Sube las rpm y baja el par", 0], ["n₂ > n₁", 0], ["i = 0,5", 1], ["Baja las rpm y sube el par", 1], ["n₂ < n₁", 1]],
      e: "**i = n₂ / n₁**. Si **i > 1** la salida gira más rápido (multiplicador); si **i < 1** gira más lento y sube el par (reductor).",
      hint: "Compara la velocidad de salida con la de entrada." } }
  ],
  "6.9-2": [
    { after: "Formas", step: { t: "cat",
      q: "Clasifica cada rasgo según el tipo de engranaje",
      cats: ["Rectos", "Helicoidales", "Cónicos"],
      items: [["Dientes paralelos al eje", 0], ["Trenes de engranajes", 0], ["Más suaves y silenciosos", 1], ["Producen un empuje axial", 1], ["Cajas de cambio", 1], ["Cambian el plano de rotación",2], ["Dientes hipoides", 2]],
      e: "**Rectos**: ejes paralelos, los más usados. **Helicoidales**: suaves y silenciosos, con empuje axial. **Cónicos**: ejes en ángulo (rectos o hipoides).",
      hint: "Los dientes en hélice empujan a lo largo del eje." } }
  ],
  "6.9-3": [
    { after: "Transmisión compuesta (tren)", step: { t: "order",
      q: "Ordena los diámetros de un engranaje (de menor a mayor)",
      items: ["Diámetro de fondo (dp − 2,5·m)", "Diámetro primitivo (dp = m · Z)", "Diámetro exterior (dp + 2·m)"],
      e: "El **pie** del diente mide 1,25·m por debajo del primitivo y la **cabeza** m por encima: df = dp − 2,5·m < dp < de = dp + 2·m.",
      hint: "El exterior pasa por las puntas de los dientes." } }
  ],
  "6.9-5": [
    { after: "Comparativa", step: { t: "cat",
      q: "¿Qué transmisiones resbalan?",
      cats: ["Resbalan", "Sin resbalamiento"],
      items: [["Poleas y correas", 0], ["Ruedas de fricción", 0], ["Engranajes", 1], ["Cadenas y piñones", 1]],
      e: "**Poleas** y **ruedas de fricción** transmiten por rozamiento y resbalan. **Engranajes** y **cadenas** engranan dientes: sin resbalamiento.",
      hint: "Las que trabajan por rozamiento resbalan." } }
  ],

  // ───────── 6.10 Cables de mando ─────────
  "6.10-3": [
    { after: "Tensores", step: { t: "cat",
      q: "Herrajes y tensores: ¿correcto o incorrecto?",
      cats: ["Correcto", "Incorrecto"],
      items: [["Marca testigo de pintura en el terminal", 0], ["Contratuercas en ambos extremos de la varilla", 0], ["Vuelta simple en cable de 1/8\" o menos", 0], ["Manguito de aluminio con cable inoxidable", 1], ["Reutilizar un clip MS21256", 1], ["Varilla que no tapa el taladro de inspección", 1]],
      e: "El clip **MS21256** es de un solo uso; las varillas deben tapar el taladro de inspección; nunca manguitos de aluminio con cable inoxidable.",
      hint: "El clip de bloqueo es de un solo uso." } }
  ],
  "6.10-4": [
    { after: "Temperatura y tensión", step: { t: "cat",
      q: "¿Qué pasa con la tensión del cable en cada situación?",
      cats: ["En vuelo (frío)", "En tierra (calor)"],
      items: [["El cable queda flojo", 0], ["Juego en los mandos", 0], ["La estructura se contrae más", 0], ["Más tensión", 1], ["Más fricción y desgaste", 1]],
      e: "El aluminio dilata casi el doble que el acero: con **frío** la estructura encoge más y el cable se afloja; con **calor** aumenta la tensión.",
      hint: "El aluminio dilata y contrae más que el acero." } }
  ],

  // ───────── 6.11 Cables eléctricos y conectores ─────────
  "6.11-1": [
    { after: "Centralizado o distribuido", step: { t: "cat",
      q: "¿Sistema centralizado o distribuido?",
      cats: ["Centralizado", "Distribuido"],
      items: [["Un centro con las barras principales", 0], ["Mazos que recorren todo el avión", 0], ["Centro ICC y centros secundarios", 1], ["SSPC, p. ej. RPDU del B787", 1], ["Instalación más sencilla y fiable", 1]],
      e: "El **centralizado** lleva mazos desde un centro a todo el avión. El **distribuido** acerca centros secundarios a las cargas: menos cable, menos peso, más fiable.",
      hint: "El B787 usa centros secundarios." } }
  ],
  "6.11-2": [
    { after: "Conductor y recubrimiento", step: { t: "cat",
      q: "Clasifica cada rasgo según el recubrimiento del cobre",
      cats: ["Estañado", "Plateado", "Niquelado"],
      items: [["Uso general", 0], ["≈150 °C", 0], ["≈200 °C", 1], ["Riesgo de 'plaga roja'", 1], ["Alta temperatura y RF", 1], ["≈260 °C", 2], ["Zonas de motor, resistente al fuego", 2]],
      e: "**Estañado**: uso general (≈150 °C). **Plateado**: RF y alta temperatura (≈200 °C), con riesgo de plaga roja. **Niquelado**: zonas calientes y fuego (≈260 °C).",
      hint: "El niquelado es el que más temperatura aguanta." } },
    { after: "Normas y aislantes", step: { t: "code",
      q: "Toca cada parte de la designación **M22759/34-20-9**",
      parts: [["M22759", "Norma (antes MIL-W-22759, hoy SAE AS22759)"], ["/34", "Hoja de especificación /34"], ["20", "Calibre AWG 20"], ["9", "Color 9: blanco"]],
      e: "La designación da la **norma**, la **hoja**, el **calibre AWG** y el **color** del aislante." } }
  ],
  "6.11-3": [
    { after: "La galga AWG", step: { t: "order",
      q: "Ordena los calibres (de menor a mayor sección)",
      items: ["AWG 20", "AWG 16", "AWG 10", "AWG 4", "AWG 0"],
      e: "**Cuanto mayor el número AWG, menor la sección**: 20 ≈ 0,52 · 16 ≈ 1,31 · 10 ≈ 5,26 · 4 ≈ 21 · 0 ≈ 53 mm².",
      hint: "Los números grandes son los cables finos." } }
  ],
  "6.11-4": [
    { after: "Código del fabricante (ej. FILECA)", step: { t: "code",
      q: "Toca cada parte del código **2P162A4N ALUM** (MIL-W-5088)",
      parts: [["2", "Número de unidad"], ["P", "Categoría: P = CC (X = CA)"], ["162", "Número de cable"], ["A", "Tramo"], ["4", "Calibre AWG 4"], ["N", "A masa (A, B, C = fases)"], ["ALUM", "Conductor de aluminio"]],
      e: "No hay un sistema único de marcado: el código depende de la norma y del fabricante. **Mirar siempre el manual.**" } }
  ],
  "6.11-5": [
    { after: "Estructura de un cable de AT", step: { t: "order",
      q: "Ordena las capas de un cable de alta tensión (de dentro a fuera)",
      items: ["Conductor", "Capa semiconductora del conductor", "Aislamiento (XLPE, EPR…)", "Capa semiconductora del aislamiento", "Blindaje metálico (pantalla)", "Cubierta exterior"],
      e: "Las dos **capas semiconductoras** rodean al aislamiento para uniformar la tensión y evitar huecos (ionización). La **pantalla** va siempre a masa.",
      hint: "El aislamiento queda entre las dos capas semiconductoras." } }
  ],
  "6.11-6": [
    { after: "Mantenimiento", step: { t: "cat",
      q: "Clasifica cada coaxial según su impedancia",
      cats: ["50 Ω", "75 Ω", "93 Ω"],
      items: [["RG-58", 0], ["RG-142", 0], ["RG-400", 0], ["RG-59 (vídeo)", 1], ["RG-62", 2]],
      e: "**50 Ω**: la mayoría de la aviónica de RF (RG-58, RG-142, RG-400). **75 Ω**: vídeo (RG-59). **93 Ω**: RG-62.",
      hint: "El de vídeo es el de 75 Ω." } }
  ],
  "6.11-7": [
    { after: "Terminales y herramientas", step: { t: "order",
      q: "Ordena el engarzado de un terminal",
      items: ["Seleccionar terminal y herramienta según calibre", "Pelar con peladora de precisión o térmica", "Retorcer ligeramente los hilos", "Engarzar el alma", "Engarzar la sujeción del aislante", "Verificar: conductor visible y tirón suave"],
      e: "Primero el **alma** (firme) y luego el **aislante** (más suave), con ciclo completo del trinquete. Un engarce defectuoso no se repara: se corta y se rehace.",
      hint: "El aislante se sujeta después del alma." } }
  ],
  "6.11-8": [
    { after: "Cuidados", step: { t: "code",
      q: "Toca cada parte de la designación **D38999/26WB35SN**",
      parts: [["D38999", "Norma MIL-DTL-38999"], ["/26", "Modelo: clavija recta"], ["W", "Acabado: cadmio verde oliva"], ["B", "Tamaño de carcasa B (11)"], ["35", "Disposición del inserto"], ["S", "Contactos socket (P = pin)"], ["N", "Chaveta normal"]],
      e: "Otros modelos: **/20** receptáculo de pared, **/24** receptáculo de tuerca pasamuros. Acabados: **W** cadmio verde oliva, **F** níquel químico, **Z** cinc-níquel, **K** inoxidable resistente al fuego." } }
  ],
  "6.11-9": [
    { after: "Descargadores de estática", step: { t: "code",
      q: "Toca cada parte de la referencia de trenza de masa **75103-A1-5-6-150**",
      parts: [["75103", "Número de norma"], ["A", "Código del manguito"], ["1", "Código de la trenza"], ["5", "Diámetro de la primera lengüeta"], ["6", "Diámetro de la segunda lengüeta"], ["150", "Longitud en mm"]],
      e: "Los **puentes de masa** unen partes móviles o aisladas a la estructura, sobre superficie limpia y sin pintura. La referencia indica sus lengüetas y su **longitud**." } }
  ]
});

// Simulación compartida con M2 (js/sims.js).
window.INTER["6.9-3"].push({ after: "Transmisión simple", step: { t: "sim", sim: "engranajes", q: "Monta la transmisión", goal: "Reproduce el ejemplo: con la conductora a **1200 rpm**, haz que la conducida gire a **3600 rpm**.", ok: (p, o) => p.n1 === 1200 && Math.abs(o.n2 - 3600) < 0.01, e: "n₂ = n₁ · Z₁/Z₂: hace falta **Z₁ = 3·Z₂** (en el ejemplo, 60 y 20 dientes). Es un **multiplicador** y las ruedas giran en **sentido opuesto**." } });
