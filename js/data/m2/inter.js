// Pasos interactivos de las lecciones de M2 (simulaciones, ordenar, clasificar).
// after = título exacto de la tarjeta tras la que aparece. Datos y fórmulas: los de esas tarjetas (fuentes/m2).
window.INTER = window.INTER || {};
Object.assign(window.INTER, {
  "2.1-1": [
    { after: "Masa y carga de las partículas", step: { t: "order", q: "Ordena las partículas de **menor a mayor masa**.", items: ["Electrón (0,00055 u)", "Protón (1,00728 u)", "Neutrón (1,00867 u)"], e: "El electrón es unas **1800 veces** más ligero; protón y neutrón pesan casi lo mismo, aunque el neutrón algo más.", hint: "Mira la columna de masa de la tabla." } },
  ],
  "2.1-2": [
    { after: "Iones", step: { t: "sim", sim: "atomo", q: "Construye un átomo", goal: "Construye un **catión de litio** con carga **+1** (el litio tiene Z = 3).", ok: (p) => p.p === 3 && p.e === 2, e: "Litio: **3 protones**. Para que la carga sea +1 le debe **faltar un electrón**: 3 − 2 = +1. Eso es un **catión**." } },
  ],
  "2.1-3": [
    { after: "Niveles, orbitales y spin", step: { t: "order", q: "Ordena los subniveles de **menos a más** electrones máximos.", items: ["s (2)", "p (6)", "d (10)", "f (14)"], e: "Máximo por subnivel: **s = 2, p = 6, d = 10, f = 14**.", hint: "Van de 4 en 4 a partir de 2." } },
    { after: "La valencia manda", step: { t: "cat", q: "Clasifica cada átomo según su comportamiento.", cats: ["Activo y conductor", "Inactivo, aislante"], items: [["Valencia 1", 0], ["Valencia 8 (nivel saturado)", 1], ["Valencia 2", 0], ["Gas noble", 1], ["Metal", 0]], e: "Valencia **baja (1 o 2)**: activo y buen conductor (metales). Valencia **8**: inactivo y mal conductor (gases nobles).", hint: "Los metales tienen pocos electrones en el último nivel." } },
  ],
  "2.1-4": [
    { after: "Molécula, compuesto y mezcla", step: { t: "cat", q: "Clasifica cada sustancia.", cats: ["Mezcla homogénea", "Mezcla heterogénea"], items: [["Agua de mar", 0], ["Granito", 1], ["Una disolución", 0], ["Arena", 1]], e: "**Homogénea**: no se distinguen los componentes a simple vista (agua de mar, disoluciones). **Heterogénea**: sí se distinguen (granito, arena).", hint: "¿Se ven los componentes a simple vista?" } },
    { after: "Los enlaces químicos", step: { t: "cat", q: "¿Qué enlace corresponde a cada descripción?", cats: ["Metálico", "Covalente", "Iónico"], items: [["Mar de electrones", 0], ["Comparten electrones", 1], ["Catión + anión que se atraen", 2], ["Conductores y maleables", 0], ["Na + Cl (sal)", 2], ["Poco dúctiles, mal conductores", 1]], e: "**Metálico**: mar de electrones, conductores y maleables. **Covalente**: comparten electrones, muy fuertes y poco dúctiles. **Iónico**: uno cede electrones a otro (sal).", hint: "La sal común es el ejemplo típico del iónico." } },
  ],
  "2.1-5": [
    { after: "Los cuatro estados", step: { t: "sim", sim: "estados", q: "Calienta el agua", e: "Al subir la temperatura las moléculas **vibran más** hasta romper los enlaces: de sólido (solo vibran en su sitio) a líquido (fluyen) y a gas (se dispersan)." } },
  ],
  "2.1-6": [
    { after: "Nombres de los cambios", step: { t: "cat", q: "¿Cómo se llama cada cambio de estado?", cats: ["Fusión", "Vaporización", "Sublimación"], items: [["Sólido → líquido", 0], ["Líquido → gas", 1], ["Sólido → gas", 2], ["Hielo que se derrite", 0], ["Yodo que pasa a gas", 2], ["Agua que hierve", 1]], e: "**Fusión**: sólido → líquido. **Vaporización**: líquido → gas (evaporación o ebullición). **Sublimación**: sólido → gas (ej.: yodo).", hint: "El yodo es el ejemplo de sublimación." } },
  ],
  "2.2-1": [
    { after: "La fuerza resultante", step: { t: "sim", sim: "vectores", q: "Suma dos fuerzas", goal: "Con **F₁ = 6 N** y **F₂ = 8 N**, consigue una resultante de **10 N**.", ok: (p, o) => p.f1 === 6 && p.f2 === 8 && Math.abs(o.R - 10) < 0.1, e: "Con las fuerzas **perpendiculares (90°)**: R = √(6² + 8²) = **10 N** (Pitágoras). Si van en la misma dirección se suman (14 N); si son opuestas se restan (2 N)." } },
  ],
  "2.2-2": [
    { after: "Equilibrio estático", step: { t: "sim", sim: "palanca", q: "Equilibra el balancín", goal: "Deja los **60 N a 1 m** y equilibra con **30 N** en el lado derecho.", ok: (p, o) => p.w1 === 60 && p.d1 === 1 && p.w2 === 30 && Math.abs(o.m1 - o.m2) < 0.01, e: "Equilibrio: **momentos iguales**. 60 N · 1 m = 30 N · d → **d = 2 m**. La mitad de fuerza necesita el doble de brazo." } },
  ],
  "2.2-3": [
    { after: "Los cuatro esfuerzos", step: { t: "cat", q: "¿Qué esfuerzo sufre cada pieza?", cats: ["Tracción", "Cortante", "Torsión"], items: [["Una cara del ala en tierra", 0], ["Perno de una horquilla (clevis)", 1], ["Eje de un turbofán transmitiendo par", 2]], e: "**Tracción**: fuerzas opuestas que estiran. **Cortante**: fuerzas paralelas de sentido contrario (perno de horquilla). **Torsión**: momentos de giro opuesto (eje que transmite par).", hint: "Un eje que transmite par se retuerce." } },
    { after: "Líquidos, gases y densidad", step: { t: "order", q: "Ordena de **más a menos denso**.", items: ["Plomo (11,34 g/mL)", "Agua (1 g/mL)", "Nitrógeno (0,00125 g/mL)"], e: "Los sólidos son algo más densos que los líquidos; los gases, **muchísimo menos**.", hint: "Sólido, líquido, gas." } },
  ],
  "2.2-4": [
    { after: "Presión hidrostática", step: { t: "sim", sim: "hidro", q: "Bucea en el depósito", goal: "En **agua** (1000 kg/m³), baja hasta **5 m** de profundidad.", ok: (p) => p.h === 5 && p.rho === 1000, e: "P = ρ·g·h = 1000 · 9,8 · 5 = **49 kPa**. Solo depende de la **densidad** y la **profundidad**, no de la forma del recipiente." } },
    { after: "Principio de Pascal y prensa hidráulica", step: { t: "sim", sim: "prensa", q: "Prensa hidráulica", goal: "Levanta un coche de **1000 N** empujando con **50 N** o menos.", ok: (p, o) => p.f1 <= 50 && o.F2 >= 1000, e: "La presión se transmite igual: F₂ = F₁ · A₂/A₁. Con secciones en relación **20:1** (o más), 50 N se convierten en **1000 N**." } },
  ],
  "2.2-5": [
    { after: "Unidades de presión atmosférica", step: { t: "cat", q: "¿Equivale a 1 atm o a 1 bar?", cats: ["1 atm", "1 bar"], items: [["760 mm Hg", 0], ["1000 mb", 1], ["1013 mb", 0], ["750,076 mm Hg", 1]], e: "**1 atm = 760 mm Hg = 1013 mb**. **1 bar = 1000 mb = 750,076 mm Hg**.", hint: "1 atm es algo más que 1 bar." } },
    { after: "Anticiclones y borrascas", step: { t: "cat", q: "¿Anticiclón o borrasca?", cats: ["Anticiclón", "Borrasca"], items: [["Alta presión", 0], ["Aire caliente que sube", 1], ["Buen tiempo", 0], ["Isóbaras irregulares", 1], ["Gira en sentido horario (h. norte)", 0]], e: "**Anticiclón**: alta presión, aire frío que baja, buen tiempo, sentido horario. **Borrasca**: baja presión, aire caliente que sube, tiempo inestable.", hint: "El anticiclón trae buen tiempo." } },
  ],
  "2.2-6": [
    { after: "¿Flota o se hunde?", step: { t: "sim", sim: "flotacion", q: "¿Flota o se hunde?", goal: "Consigue que el objeto flote con **la mitad sumergida**.", ok: (p) => p.rho === 500, e: "Flota con la parte sumergida necesaria para que el **empuje iguale al peso**. Con la mitad de la densidad del agua (**500 kg/m³**) queda medio sumergido. Por encima de 1000 kg/m³ se hunde." } },
  ],
  "2.2-7": [
    { after: "Trayectoria y desplazamiento", step: { t: "cat", q: "Llevas una caja 5 m y la devuelves al punto de partida. ¿Qué vale cada magnitud?", cats: ["10 m", "0 m"], items: [["Trayectoria recorrida", 0], ["Desplazamiento", 1]], e: "La **trayectoria** es el camino (5 + 5 = 10 m); el **desplazamiento**, la línea recta de la posición inicial a la final: **0**.", hint: "Acabas donde empezaste." } },
  ],
  "2.2-8": [
    { after: "Movimiento rectilíneo uniformemente acelerado (MRUA)", step: { t: "sim", sim: "mrua", q: "Conduce el coche", goal: "Sin velocidad inicial (**v₀ = 0**) y con **a = 2 m/s²**, ¿dónde está a los **5 s**? Ajusta los valores.", ok: (p) => p.v0 === 0 && p.a === 2 && p.t === 5, e: "x = ½·a·t² = ½ · 2 · 25 = **25 m**, y v = a·t = **10 m/s**. En el MRUA la gráfica v–t es una **recta inclinada**." } },
  ],
  "2.2-9": [
    { after: "Fórmulas del tiro", step: { t: "sim", sim: "tiro", q: "Lanza el proyectil", goal: "Con **v₀ = 30 m/s**, busca el ángulo de **máximo alcance**.", ok: (p) => p.v0 === 30 && p.a === 45, e: "El alcance x = v₀²·sen 2α / g es máximo cuando **sen 2α = 1**, es decir, **α = 45°**: 30²/9,8 ≈ **92 m**." } },
  ],
  "2.2-10": [
    { after: "Magnitudes angulares", step: { t: "sim", sim: "circular", init: { n: 100, r: 0.8 }, q: "Haz girar la rueda", goal: "Reproduce el ejemplo: rueda de **0,45 m** a **300 rpm**.", ok: (p) => p.n === 300 && Math.abs(p.r - 0.45) < 0.001, e: "ω = 2π·300/60 ≈ **31,4 rad/s** y v = ω·r ≈ **14,1 m/s**. Más radio o más rpm → más velocidad en la periferia." } },
  ],
  "2.2-11": [
    { after: "Correas, cadenas y engranajes", step: { t: "sim", sim: "engranajes", q: "Reductora de engranajes", e: "Al engranar, los dientes que pasan por segundo son los mismos: **n₁·Z₁ = n₂·Z₂**. La rueda con **más dientes** gira **más despacio** y en sentido contrario." } },
    { after: "Plano inclinado y rendimiento", step: { t: "sim", sim: "plano", init: { m: 20, th: 10 }, q: "Sube por la rampa", goal: "Reproduce el ejemplo: **50 kg** por un plano de **30°**.", ok: (p) => p.m === 50 && p.th === 30, e: "F = m·g·sen θ = 50 · 9,8 · 0,5 = **245 N**, frente a los 490 N de subirlo en vertical. Menos fuerza, pero más recorrido." } },
  ],
  "2.2-12": [
    { after: "Las tres leyes de Newton", step: { t: "sim", sim: "newton", init: { F: 25, m: 5 }, q: "Empuja el bloque", goal: "Con una masa de **5 kg**, consigue una aceleración de **2 m/s²**.", ok: (p, o) => p.m === 5 && Math.abs(o.a - 2) < 0.001, e: "F = m·a = 5 · 2 = **10 N**. Doble de fuerza → doble de aceleración; doble de masa → la mitad." } },
  ],
  "2.2-13": [
    { after: "Energía y su conservación", step: { t: "sim", sim: "energia", q: "Baja por la rampa", e: "Sin rozamiento la energía mecánica **se conserva**: la Ep = m·g·h de arriba se convierte en Ec abajo. La velocidad final v = √(2gh) **no depende de la masa**." } },
  ],
  "2.2-14": [
    { after: "Conservación y choques", step: { t: "sim", sim: "choque", q: "Choque de carros", e: "La **cantidad de movimiento se conserva**: m₁·v₁ = (m₁ + m₂)·v'. En el choque **inelástico** la Ec final es **menor**: parte se va en calor, sonido o deformación." } },
  ],
  "2.2-15": [
    { after: "Rigidez en el espacio, precesión y nutación", step: { t: "cat", q: "¿Qué propiedad del giróscopo describe cada frase?", cats: ["Rigidez", "Precesión", "Nutación"], items: [["Mantiene su eje en la misma dirección", 0], ["El eje se mueve a 90° de la fuerza aplicada", 1], ["Oscilación transitoria del eje", 2], ["Viene de la 1ª ley de Newton", 0]], e: "**Rigidez en el espacio**: mantiene el eje (1ª ley). **Precesión**: el eje se desplaza a 90° de la fuerza, en el sentido de giro. **Nutación**: oscilación transitoria.", hint: "La precesión tiene que ver con los 90°." } },
  ],
  "2.2-16": [
    { after: "La fuerza de rozamiento", step: { t: "sim", sim: "rozamiento", q: "Arrastra el bloque", goal: "Con **50 N de peso** y **μ = 0,2**, busca la fuerza mínima que lo pone en movimiento.", ok: (p) => p.P === 50 && Math.abs(p.mu - 0.2) < 0.001 && p.F === 11, e: "Fr máx = μ·N = 0,2 · 50 = **10 N**. Mientras F ≤ 10 N el rozamiento la iguala y no se mueve; con **11 N** ya lo supera." } },
  ],
  "2.2-17": [
    { after: "Tipos de movimiento y de fluido", step: { t: "cat", q: "¿Continuo o de molécula libre?", cats: ["Continuo", "Molécula libre"], items: [["Avión comercial en el aire", 0], ["Cohete en la alta atmósfera", 1]], e: "**Continuo**: separación entre moléculas mucho menor que el objeto. **Molécula libre**: separación similar al tamaño del objeto.", hint: "En la alta atmósfera el aire está muy enrarecido." } },
  ],
  "2.2-18": [
    { after: "Número de Reynolds", step: { t: "order", q: "Ordena los regímenes de **menor a mayor** número de Reynolds (experimentos de Reynolds).", items: ["Laminar (Re < 2100)", "Transición (2100–40 000)", "Turbulento (Re > 40 000)"], e: "Re = V·l/υ compara inercia y viscosidad: con Re bajo domina la viscosidad (laminar); con Re alto, la inercia (turbulento).", hint: "La turbulencia aparece con Re alto." } },
  ],
  "2.2-19": [
    { after: "Tubo Venturi", step: { t: "sim", sim: "venturi", q: "Tubo Venturi", goal: "Haz que el aire vaya en la garganta al **triple** de velocidad que en la entrada.", ok: (p) => Math.abs(p.r - 3) < 0.001, e: "Continuidad: A₁·V₁ = A₂·V₂ → con un tercio de sección, el **triple de velocidad**. Por Bernoulli, donde la velocidad sube, la **presión estática baja** (los tubos lo muestran)." } },
  ],
  "2.3-1": [
    { after: "Tres conceptos que no hay que confundir", step: { t: "cat", q: "¿A qué concepto corresponde cada definición?", cats: ["Calor", "Energía interna", "Temperatura"], items: [["Energía en tránsito entre sistemas a distinta T", 0], ["Suma de las energías de todas las partículas", 1], ["Energía cinética media de las moléculas", 2]], e: "**Calor**: energía en tránsito. **Energía interna**: la suma de todas las energías. **Temperatura**: la energía cinética **media**.", hint: "No se debe hablar del «calor de un cuerpo»." } },
  ],
  "2.3-2": [
    { after: "Celsius, Fahrenheit y Kelvin", step: { t: "sim", sim: "escalas", q: "Tres termómetros", goal: "Pon los termómetros a **77 °F**.", ok: (p) => p.c === 25, e: "°C = (°F − 32)·5/9 = (77 − 32)·5/9 = **25 °C**, que son **298,15 K**." } },
  ],
  "2.3-3": [
    { after: "Capacidad calorífica y calor específico", step: { t: "sim", sim: "calor", init: { mat: 1, m: 1, dt: 20 }, q: "¿Cuánto calor hace falta?", goal: "Reproduce el ejemplo: calentar **2 kg de agua 10 °C**.", ok: (p) => p.mat === 0 && p.m === 2 && p.dt === 10, e: "Q = m·c·ΔT = 2 · 4,18 · 10 = **83,6 kJ**. Con la misma masa, el **agua** necesita mucho más calor que el aluminio o el cobre: su calor específico es muy alto." } },
  ],
  "2.3-4": [
    { after: "Radiación", step: { t: "cat", q: "¿Por qué mecanismo se transmite el calor?", cats: ["Conducción", "Convección", "Radiación"], items: [["Por contacto, sin mover el material", 0], ["El fluido caliente sube y el frío baja", 1], ["Funciona incluso en el vacío", 2], ["Mejor en metales (electrones libres)", 0], ["Un ventilador mueve el fluido", 1], ["Viaja a la velocidad de la luz", 2]], e: "**Conducción**: contacto molecular, mejor en sólidos y metales. **Convección**: transporte por un fluido en movimiento (natural o forzada). **Radiación**: ondas, incluso en el vacío.", hint: "Solo uno funciona en el vacío." } },
  ],
  "2.3-5": [
    { after: "Dilatación lineal", step: { t: "sim", sim: "dilatacion", init: { L: 10, dt: 10 }, q: "Calienta el cable", goal: "Reproduce el ejemplo: cable de **30 m** calentado de 20 a **60 °C**.", ok: (p) => p.L === 30 && p.dt === 40, e: "ΔL = α·L₀·ΔT = 24·10⁻⁶ · 30 · 40 ≈ **2,9 cm**. Doble de longitud o doble de ΔT → doble de alargamiento." } },
  ],
  "2.3-6": [
    { after: "Segunda ley", step: { t: "cat", q: "¿Qué enunciado de la segunda ley es cada uno?", cats: ["Clausius", "Kelvin-Planck"], items: [["El calor no pasa solo del frío al caliente", 0], ["No se puede convertir todo el calor en trabajo", 1], ["Por eso el frigorífico gasta energía", 0], ["Siempre hay que ceder calor a un foco frío", 1]], e: "**Clausius**: hace falta trabajo para llevar calor de frío a caliente. **Kelvin-Planck**: imposible convertir todo el calor de una fuente en trabajo. Son **equivalentes**.", hint: "Clausius habla del sentido del calor." } },
  ],
  "2.3-7": [
    { after: "Las tres leyes de los gases", step: { t: "sim", sim: "gas", q: "Laboratorio de gases", goal: "Con la **ley de Boyle**, reduce el volumen a la **mitad** (de 1 L a 0,5 L).", ok: (p) => p.pr === 0 && Math.abs(p.V - 0.5) < 0.001, e: "A temperatura constante P₁·V₁ = P₂·V₂: la mitad de volumen → el **doble de presión** (2 atm). Prueba también Gay-Lussac y Charles: con T en **kelvin**, V o P crecen en proporción." } },
  ],
  "2.3-8": [
    { after: "Ciclo de Carnot", step: { t: "sim", sim: "carnot", init: { t1: 500, t2: 400 }, q: "Motor de Carnot", goal: "Consigue un rendimiento del **50 %** con un foco frío de **400 K**.", ok: (p, o) => p.t2 === 400 && Math.abs(o.eta - 50) < 0.01, e: "η = 1 − T₂/T₁ → 0,5 = 1 − 400/T₁ → **T₁ = 800 K**. Cuanto mayor la diferencia de temperaturas, mayor el rendimiento." } },
  ],
  "2.3-9": [
    { after: "Ejercicio resuelto: 1 g de hielo a −20 °C hasta vapor", step: { t: "sim", sim: "latente", q: "Curva de calentamiento", e: "En los **tramos horizontales** (fusión a 0 °C y ebullición a 100 °C) el calor no sube la temperatura: vence las fuerzas de atracción entre las moléculas. La **vaporización** (2260 J) se lleva casi tres cuartas partes de los 3053,8 J." } },
  ],
  "2.4-1": [
    { after: "Teorías sobre la luz", step: { t: "cat", q: "¿De quién es cada teoría de la luz?", cats: ["Newton", "Huygens", "Einstein"], items: [["Corpuscular: partículas en línea recta", 0], ["Ondulatoria: se difracta e interfiere", 1], ["Fotónica: el fotón", 2]], e: "**Newton**: corpuscular. **Huygens** (confirmada por Fresnel y Young): ondulatoria. **Einstein**: fotónica, sobre la teoría cuántica de Planck.", hint: "Einstein y el fotón." } },
    { after: "Ondas electromagnéticas", step: { t: "order", q: "Ordena los colores del espectro visible de **mayor a menor longitud de onda**.", items: ["Rojo (≈700 nm)", "Amarillo", "Verde", "Azul", "Violeta (≈400 nm)"], e: "La longitud de onda **disminuye del rojo al violeta**; la frecuencia (y la energía) aumenta.", hint: "Empieza por el rojo." } },
  ],
  "2.4-2": [
    { after: "Ley de la reflexión", step: { t: "sim", sim: "reflexion", q: "Espejo", e: "El **ángulo de reflexión es igual al de incidencia**, medidos desde la **normal**, y los dos rayos están en el mismo plano." } },
  ],
  "2.4-3": [
    { after: "Reflexión total interna", step: { t: "sim", sim: "snell", q: "Ley de Snell", goal: "Consigue **reflexión total interna** con la luz saliendo del **agua al aire**.", ok: (p, o) => p.m1 === 1 && p.m2 === 0 && isNaN(o.b), e: "Solo ocurre de un medio de **mayor** índice a otro de **menor**. Del agua al aire el ángulo crítico es sen αc = 1/1,333 → **≈ 48,6°**; por encima, toda la luz se refleja." } },
  ],
  "2.4-4": [
    { after: "Monomodo y multimodo", step: { t: "order", q: "Ordena las fibras de **menor a mayor** diámetro de núcleo.", items: ["Monomodo (≈ 9 µm)", "Multimodo de índice gradual (50 o 62,5 µm)", "Multimodo de índice escalonado (100/140)"], e: "La **monomodo** tiene un núcleo del orden de la longitud de onda: un solo camino y la mayor capacidad.", hint: "La monomodo es la más fina." } },
    { after: "Empalmes", step: { t: "cat", q: "¿Empalme de fusión o mecánico?", cats: ["Fusión", "Mecánico"], items: [["Arco eléctrico que funde los extremos", 0], ["Menos de 0,1 dB: el mejor", 0], ["Alineamiento + gel de índice + manguito", 1], ["Corto alcance (< 2 km)", 1]], e: "**Fusión**: arco eléctrico, < 0,1 dB, para enlaces largos. **Mecánico**: alineamiento, retenedor, gel y manguito; 0,1–0,2 dB, sensible a la temperatura, corto alcance.", hint: "El arco eléctrico funde." } },
  ],
  "2.5-1": [
    { after: "Velocidad, aceleración y periodo", step: { t: "sim", sim: "muelle", init: { m: 1, k: 10 }, q: "Masa y muelle", goal: "Reproduce el ejemplo: bloque de **200 g** con un muelle de **k = 5 N/m**.", ok: (p) => Math.abs(p.m - 0.2) < 0.001 && p.k === 5, e: "T = 2π·√(0,2/5) ≈ **1,26 s**. Más masa → más lento; muelle más duro (k mayor) → más rápido. La **amplitud no influye**." } },
  ],
  "2.5-2": [
    { after: "El péndulo simple", step: { t: "sim", sim: "pendulo", init: { L: 0.3 }, q: "Péndulo", goal: "En la Tierra, consigue un periodo de unos **2 s**.", ok: (p, o) => p.g === 0 && Math.abs(o.T - 2) < 0.05, e: "T = 2π·√(L/g): con **L = 1 m**, T ≈ **2 s**. Para duplicar el periodo hay que **cuadruplicar** la longitud. Cambia a la Luna: con g/6 oscila mucho más despacio." } },
  ],
  "2.5-3": [
    { after: "Características de una onda", step: { t: "sim", sim: "onda", init: { f: 60, l: 2 }, q: "Genera una onda", goal: "Con **λ = 2 m**, consigue que la onda viaje a **340 m/s**.", ok: (p, o) => Math.abs(p.l - 2) < 0.001 && o.v === 340, e: "v = λ·f → f = 340/2 = **170 Hz**." } },
    { after: "Interferencias", step: { t: "sim", sim: "interferencia", q: "Superpón dos ondas", goal: "Haz que las dos ondas **se anulen** por completo.", ok: (p, o) => o.A < 0.01, e: "Interferencia **destructiva**: desfase de **180°** y **amplitudes iguales** → se anulan. Con desfase 0 (en fase) la amplitud es la **suma**." } },
  ],
  "2.5-4": [
    { after: "Velocidad del sonido", step: { t: "sim", sim: "sonido", q: "¿Por dónde viaja más rápido?", goal: "Elige el **acero** y una distancia de **1000 m**. ¿Cuánto tarda el sonido?", ok: (p) => p.md === 5 && p.d === 1000, e: "En el **acero** (5050 m/s) tarda 1000/5050 ≈ **0,198 s**, frente a ≈ 2,9 s en el aire a 20 °C. El sonido va **más rápido en sólidos**, luego en líquidos y más despacio en gases." } },
  ],
  "2.5-5": [
    { after: "Intensidad", step: { t: "sim", sim: "decibel", q: "Sonómetro", goal: "Sube la intensidad hasta el **umbral de dolor**.", ok: (p, o) => o.b === 120, e: "β = 10·log(I/10⁻¹²): con **I = 1 W/m²**, β = 10·log(10¹²) = **120 dB**. Cada ×10 de intensidad suma **10 dB**." } },
    { after: "Efecto Doppler", step: { t: "sim", sim: "doppler", q: "Efecto Doppler", e: "Si el emisor **se acerca**, los frentes de onda se apiñan delante: menor λ, **mayor frecuencia** (más agudo). Si **se aleja**, más grave." } },
  ],
});
