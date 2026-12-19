// Simulaciones de M6 Materiales (mismo formato que js/sims.js). Datos y fórmulas: los de las tarjetas de las lecciones.
(() => {
  const { nf, C, rad, T, LN, DASH, R, CI, A, GROUND, rnd, gear } = SIMKIT;
  const G1 = "#c9ced6", G2 = "#8d95a3";
  const frac = (n, d) => { const w = Math.floor(n / d); let a = n % d, b = d; while (a && a % 2 === 0 && b % 2 === 0) { a /= 2; b /= 2; } return (w ? w : "") + (a ? (w ? " " : "") + a + "/" + b : w ? "" : "0") + '"'; };
  const spin = (cx, cy, dur, rev, s) => `<g style="transform-origin:${cx}px ${cy}px;animation:spin ${dur}s linear infinite${rev ? " reverse" : ""}">${s}</g>`;
  const bar = (x, y, w, h, f, c, l) => T(x, y - 6, l, { a: "start", fs: 11.5, c: C.m }) + R(x, y, w, h, C.l, { rx: h / 2 }) + R(x, y, w * Math.max(0.02, Math.min(1, f)), h, c, { rx: h / 2 });
  // Mosaico de granos: cada semilla se queda la zona más cercana
  const grains = (n, x0, y0, w, h, seed = 0) => {
    const cols = Math.max(1, Math.round(Math.sqrt(n * w / h))), rows = Math.ceil(n / cols), P = [];
    for (let i = 0; i < n; i++) P.push([x0 + ((i % cols) + 0.15 + 0.7 * rnd(i + seed + 1)) * w / cols, y0 + (Math.floor(i / cols) + 0.15 + 0.7 * rnd(i + seed + 91)) * h / rows]);
    return P.map(([px, py], i) => {
      let g = [[x0, y0], [x0 + w, y0], [x0 + w, y0 + h], [x0, y0 + h]];
      P.forEach(([qx, qy], j) => {
        if (i === j) return;
        const a = qx - px, b = qy - py, c = (qx * qx + qy * qy - px * px - py * py) / 2, f = ([x, y]) => a * x + b * y - c, out = [];
        g.forEach((u, k) => { const v = g[(k + 1) % g.length], fu = f(u), fv = f(v); if (fu <= 0) out.push(u); if (fu * fv < 0) { const t = fu / (fu - fv); out.push([u[0] + t * (v[0] - u[0]), u[1] + t * (v[1] - u[1])]); } });
        g = out;
      });
      return { pts: g.map((q) => q.map((v) => v.toFixed(1)).join(",")).join(" "), x: px, y: py };
    });
  };
  const METALS = [["Oro", 0.99, "#f2c230"], ["Cobre", 0.35, "#c97b4a"], ["Hierro", -0.34, "#8d95a3"], ["Cinc", -0.77, "#b4c0cc"], ["Aluminio", -1.34, "#d5dae1"], ["Magnesio", -1.81, "#e6e6ea"]];
  const REV = [[225, "Amarillo paja", "#e8cf7a"], [240, "Paja tostado", "#d6ad55"], [255, "Amarillo pardo", "#b98743"], [265, "Pardo rojizo", "#9c5a3c"], [275, "Púrpura", "#7d3f78"], [285, "Violeta", "#5f47a0"], [300, "Azul", "#2f62c9"], [315, "Azul oscuro", "#21408a"], [330, "Azul verdoso", "#2c7f86"]];
  const AWG = [[22, 0.33], [20, 0.52], [18, 0.82], [16, 1.31], [12, 3.31], [10, 5.26], [4, 21]];
  const spring = (x, y, w, L, n, d, c = C.b) => { let p = `M${x - w / 2},${y}`; for (let i = 1; i <= n * 2; i++) p += ` L${x + (i % 2 ? w / 2 : -w / 2)},${(y + L * i / (n * 2)).toFixed(1)}`; return `<path d="${p}" fill="none" stroke="${c}" stroke-width="${d}" stroke-linejoin="round" stroke-linecap="round"/>`; };

  Object.assign(SIMS, {
    // ---------- 6.1 Metales ferrosos ----------
    granos: {
      params: [{ k: "v", l: "Velocidad de enfriamiento (lenta → rápida)", min: 1, max: 10, step: 1, v: 3 }],
      calc: (p) => ({ n: p.v <= 3 ? "Pocos" : p.v <= 7 ? "Intermedios" : "Muchos", g: p.v <= 3 ? "Grueso" : p.v <= 7 ? "Medio" : "Fino" }),
      out: [["n", "Núcleos"], ["g", "Grano"]],
      draw: (p) => grains(4 + p.v * p.v, 20, 12, 360, 180).map((q, i) => `<polygon points="${q.pts}" fill="hsl(${215 + rnd(i) * 25},${18 + rnd(i + 5) * 18}%,${66 + rnd(i + 9) * 22}%)" stroke="#4b5263" stroke-width="1.6"/>` + CI(q.x, q.y, 2.2, C.r)).join("") + T(200, 211, "punto rojo: núcleo donde empezó a crecer el grano", { fs: 11, c: C.m }),
    },
    aleacion: {
      params: [{ k: "t", l: "Átomo que se añade", opts: [["De tamaño parecido", 0], ["Mucho más pequeño", 1]], v: 0 }, { k: "n", l: "Cantidad de átomos añadidos", min: 0, max: 12, step: 1, v: 4 }],
      calc: (p) => ({ f: p.n === 0 ? "Metal puro" : p.t ? "Inserción" : "Sustitución", r: p.n && p.t ? "Con tensiones: más dura y resistente" : "Sin tensiones de inserción" }),
      out: [["f", "Cómo se colocan"], ["r", "La red"]],
      draw: (p) => {
        const X = (c) => 62 + c * 40, Y = (r) => 28 + r * 40, ins = p.t === 1, cells = [[1, 1], [5, 2], [3, 3], [6, 0], [0, 3], [6, 3], [2, 0], [4, 1], [4, 3], [0, 0], [3, 2], [5, 0]].slice(0, p.n);
        const pos = (c, r) => { let x = X(c), y = Y(r); if (ins) cells.forEach(([a, b]) => { const dx = x - X(a) - 20, dy = y - Y(b) - 20, d = Math.hypot(dx, dy); if (d < 35) { x += dx / d * 5; y += dy / d * 5; } }); return [x, y]; };
        let s = "";
        for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) { const [x, y] = pos(c, r); if (c < 7) { const q = pos(c + 1, r); s += LN(x, y, q[0], q[1], C.l, 2); } if (r < 4) { const q = pos(c, r + 1); s += LN(x, y, q[0], q[1], C.l, 2); } }
        for (let r = 0; r < 5; r++) for (let c = 0; c < 8; c++) { const [x, y] = pos(c, r), sub = !ins && cells.some(([a, b]) => a === c && b === r); s += CI(x, y, 13, sub ? C.o : G2); }
        if (ins) cells.forEach(([a, b]) => (s += CI(X(a) + 20, Y(b) + 20, 7, C.o)));
        return s;
      },
    },
    acero: {
      params: [{ k: "c", l: "Carbono (%)", min: 0.05, max: 2, step: 0.05, v: 0.3 }],
      calc: (p) => ({ n: Math.abs(p.c - 0.8) < 0.01 ? "Eutectoide" : p.c < 0.8 ? "Hipoeutectoide" : "Hipereutectoide", m: Math.abs(p.c - 0.8) < 0.01 ? "Solo perlita" : p.c < 0.8 ? "Perlita + ferrita" : "Perlita + cementita" }),
      out: [["n", "Tipo de acero"], ["m", "Qué se ve al microscopio"]],
      draw: (p) => {
        const gs = grains(28, 20, 10, 260, 198, 7), k = p.c >= 0.79 ? 28 : Math.round(28 * p.c / 0.8), w = p.c > 0.81 ? 2 + (p.c - 0.8) * 5 : 1.4, ord = gs.map((_, i) => i).sort((a, b) => rnd(a + 3) - rnd(b + 3)), per = new Set(ord.slice(0, k));
        let s = "<defs>" + [0, 45, 90, 135].map((a) => `<pattern id="pl${a}" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(${a})"><rect width="5" height="5" fill="#eef0f4"/><rect width="2" height="5" fill="#4b5263"/></pattern>`).join("") + "</defs>";
        gs.forEach((q, i) => (s += `<polygon points="${q.pts}" fill="${per.has(i) ? `url(#pl${[0, 45, 90, 135][i % 4]})` : "#f7f3e6"}" stroke="${p.c > 0.81 ? C.o : "#4b5263"}" stroke-width="${w}"/>`));
        s += R(295, 30, 20, 20, "url(#pl45)", { s: "#4b5263" }) + T(322, 45, "Perlita", { a: "start", fs: 12 }) + R(295, 64, 20, 20, "#f7f3e6", { s: "#4b5263" }) + T(322, 79, "Ferrita", { a: "start", fs: 12 }) + R(295, 98, 20, 20, C.o) + T(322, 113, "Cementita", { a: "start", fs: 12 });
        return s + T(340, 170, nf(p.c) + " % C", { fs: 18, c: C.b });
      },
    },
    temple: {
      params: [{ k: "e", l: "Enfriamiento desde la austenita", opts: [["Lento", 0], ["Muy rápido (agua o aceite)", 1]], v: 0 }, { k: "r", l: "Revenido (°C; 0 = sin revenir)", min: 0, max: 650, step: 50, v: 0, show: (p) => p.e === 1 }],
      calc: (p) => ({ m: !p.e ? "Ferrita y perlita" : p.r ? "Martensita revenida" : "Martensita", s: !p.e ? "Blanda: no ha templado" : p.r < 200 ? "Dura como el vidrio: frágil" : p.r <= 300 ? "Dureza utilizable" : p.r >= 550 ? "Bonificado: tenaz" : "Más tenaz, menos dura" }),
      out: [["m", "Estructura"], ["s", "Cómo queda la pieza"]],
      draw: (p) => {
        const X = (t) => 30 + t * 170, Y = (c) => 190 - c / 950 * 165;
        let s = LN(30, 15, 30, 190, C.m) + LN(30, 190, 220, 190, C.m) + DASH(30, Y(723), 220, Y(723), C.r) + T(220, Y(723) - 5, "723 °C", { a: "end", fs: 11, c: C.r }) + T(34, 208, "tiempo →", { a: "start", fs: 11, c: C.m });
        const pts = p.e ? [[0, 850], [0.2, 850], [0.26, 30], [0.45, 30], ...(p.r ? [[0.55, p.r], [0.8, p.r], [1.08, 30]] : [[1.08, 30]])] : [[0, 850], [0.2, 850], [1.08, 60]];
        s += `<polyline points="${pts.map(([t, c]) => X(t) + "," + Y(c)).join(" ")}" fill="none" stroke="${C.o}" stroke-width="4" stroke-linejoin="round"/>`;
        const h = p.e ? 1 - p.r / 650 * 0.5 : 0.25, t = p.e ? 0.08 + Math.max(0, p.r - 100) / 550 * 0.75 : 0.7;
        return s + bar(245, 60, 130, 18, h, C.r, "Dureza") + bar(245, 120, 130, 18, t, C.g, "Tenacidad") + T(310, 175, "(barras orientativas)", { fs: 10.5, c: C.m });
      },
    },
    traccion: {
      params: [{ k: "x", l: "Estira la probeta", min: 0, max: 100, step: 1, v: 0 }],
      calc: (p) => {
        const x = p.x, s = x <= 18 ? x / 18 * 0.6 : x <= 22 ? 0.6 + (x - 18) / 4 * 0.04 : x <= 34 ? 0.64 : x <= 75 ? 0.64 + 0.36 * Math.sin((x - 34) / 41 * Math.PI / 2) : 1 - 0.25 * ((x - 75) / 25) ** 2;
        return { s, z: x === 0 ? "Sin carga" : x < 18 ? "Zona elástica" : x < 22 ? "Límite elástico Rp" : x <= 34 ? "Fluencia Re" : x < 73 ? "Deformación permanente" : x <= 77 ? "Máximo: Rm" : x < 100 ? "Adelgaza: va a romper" : "¡Rotura!", d: x < 18 ? "Vuelve a su longitud" : x < 100 ? "Queda alargada" : "—" };
      },
      out: [["z", "Dónde estás"], ["d", "Si la sueltas ahora"]],
      draw: (p, o) => {
        const X = (x) => 160 + x * 2.2, Y = (s) => 185 - s * 150, S = (x) => SIMS.traccion.calc({ x }).s; let d = "";
        for (let x = 0; x <= 100; x++) d += (x ? " L" : "M") + X(x) + "," + Y(S(x)).toFixed(1);
        let s = LN(160, 15, 160, 185, C.m) + LN(160, 185, 392, 185, C.m) + T(166, 18, "Tensión", { a: "start", fs: 11, c: C.m }) + T(390, 202, "Alargamiento", { a: "end", fs: 11, c: C.m });
        s += `<path d="${d}" fill="none" stroke="${C.l}" stroke-width="4"/>` + [[18, "Rp"], [30, "Re"], [75, "Rm"], [100, "A"]].map(([x, l]) => CI(X(x), Y(S(x)), 3.5, C.m) + T(X(x) - (l === "A" ? 4 : 0), Y(S(x)) + (l === "Re" ? 20 : -9), l, { fs: 12, c: C.m })).join("") + CI(X(p.x), Y(o.s), 7, C.r, { s: "#fff", sw: 2 });
        const e = p.x * 0.3, t = 30, b = 125 + e, m = (t + b) / 2, nk = p.x > 75 ? (p.x - 75) / 25 * 8 : 0, w = 12 - p.x * 0.02, gap = p.x >= 100 ? 5 : 0;
        const half = (y, u) => `<path d="M${75 - w},${y} L${75 - w},${m + u * 22} Q${75 - w},${m + u * 8} ${75 - w + nk},${m + u * gap} L${75 + w - nk},${m + u * gap} Q${75 + w},${m + u * 8} ${75 + w},${m + u * 22} L${75 + w},${y}Z" fill="${G1}" stroke="${G1}"/>`;
        return s + half(t, -1) + half(b, 1) + R(45, 8, 60, 22, G2) + R(45, b, 60, 22, G2) + (p.x ? A(75, b + 24, 75, b + 34 + o.s * 18, C.r) : "");
      },
    },
    brinell: {
      params: [{ k: "m", l: "Material (grado de carga)", opts: [["Acero (30)", 30], ["Cobre, latón (10)", 10], ["Plomo, estaño (1,25)", 1.25]], v: 1 }, { k: "D", l: "Bola D (mm)", opts: [["10", 10], ["5", 5], ["2,5", 2.5], ["1", 1]], v: 1 }, { k: "h", l: "Dureza de la pieza (HB)", min: 5, max: 400, step: 5, v: 100 }],
      calc: (p, P) => { const q = 2 * P.m / (Math.PI * p.h), x = q >= 1 ? 1 : Math.sqrt(1 - (1 - q) ** 2); return { F: P.m * P.D ** 2 * 9.807, x, d: x * P.D, ok: x < 0.2 ? "Demasiado pequeña" : x > 0.7 ? "Demasiado grande" : "Válida (0,2 a 0,7 · D)", Rm: p.m === 0 ? nf(3.5 * p.h, 0) + " N/mm²" : "Solo acero" }; },
      out: [["F", "Fuerza = grado · D²", "N", 0], ["d", "Huella", "mm", 2], ["ok", "¿Sirve?"], ["Rm", "Rm ≈ 3,5 · HB"]],
      draw: (p, o) => {
        const r = 62, hr = o.x * r, dep = r - Math.sqrt(Math.max(0, r * r - hr * hr)), y = 140, cy = y + dep - r, bad = o.x < 0.2 || o.x > 0.7;
        return R(20, y, 220, 60, G1, { rx: 3 }) + CI(130, cy, r, "#5d6575") + `<ellipse cx="112" cy="${cy - 24}" rx="14" ry="9" fill="#8d95a3"/>` + A(130, Math.max(2, cy - r - 2), 130, cy - 12, C.r, 5) + DASH(130 - hr, y, 130 - hr, 212, C.o) + DASH(130 + hr, y, 130 + hr, 212, C.o) + T(130, 213, "d", { c: C.o, fs: 12 })
          + T(318, 30, "Huella vista por arriba", { fs: 11, c: C.m }) + CI(318, 105, r, "none", { s: C.l, sw: 2 }) + CI(318, 105, hr, "#aab1bd", { s: bad ? C.r : C.g, sw: 3 }) + DASH(318 - hr, 105, 318 + hr, 105, C.o) + T(318, 190, "círculo gris: la bola", { fs: 10.5, c: C.m });
      },
    },
    charpy: {
      params: [{ k: "t", l: "Tenacidad de la probeta (frágil → tenaz)", min: 5, max: 95, step: 5, v: 50 }, { k: "h", l: "Altura de caída h₁ (m)", min: 0.5, max: 1.5, step: 0.1, v: 1.2 }, { k: "F", l: "Peso del martillo F_G (N)", min: 50, max: 300, step: 10, v: 200 }],
      calc: (p) => { const h2 = p.h * (1 - p.t / 100); return { h2, W: p.F * (p.h - h2) }; },
      out: [["h2", "Altura de subida h₂", "m", 2], ["W", "W = F_G · (h₁ − h₂)", "J", 0]],
      draw: (p, o) => {
        const cx = 200, cy = 70, L = 100, sc = 78, ang = (h) => Math.acos(1 - h * sc / L) * 180 / Math.PI, a = ang(p.h), b = ang(o.h2), end = (g, s) => [cx + s * L * Math.sin(rad(g)), cy + L * Math.cos(rad(g))], e1 = end(a, -1), e2 = end(b, 1);
        const ham = LN(cx, cy, cx, cy + L, C.k, 4) + R(cx - 15, cy + L - 12, 30, 26, G2, { s: C.k });
        return GROUND(204) + R(cx - 22, 186, 44, 18, "#d9b77a") + DASH(40, 170, 360, 170, C.l) + CI(...e1, 5, C.b) + CI(...e2, 5, C.g) + DASH(45, 170, 45, e1[1], C.b) + T(50, (170 + e1[1]) / 2, "h₁", { a: "start", c: C.b }) + DASH(355, 170, 355, e2[1], C.g) + T(349, (170 + e2[1]) / 2 + 4, "h₂", { a: "end", c: C.g }) + DASH(45, e1[1], e1[0], e1[1], C.b) + DASH(355, e2[1], e2[0], e2[1], C.g)
          + `<g style="transform-origin:${cx}px ${cy}px;--a:${a.toFixed(1)}deg;--b:${(-b).toFixed(1)}deg;animation:charpy 3s ease-in-out infinite">${ham}</g>` + CI(cx, cy, 6, C.k);
      },
    },
    fatiga: {
      params: [{ k: "c", l: "Magnitud de la carga cíclica", opts: [["Baja", 0.6], ["Media", 1], ["Alta", 1.6]], v: 1 }, { k: "i", l: "Intervalo entre inspecciones (corto → largo)", min: 1, max: 10, step: 1, v: 9 }],
      calc: (p, P) => { const k = 0.032 * P.c, det = Math.log(2) / k, cr = Math.log(10) / k, step = p.i * 10, first = Math.ceil(det / step) * step, ok = first < cr; return { k, cr, step, first, ok, r: ok ? "Detectada a tiempo" : "Rompe antes de verla" }; },
      out: [["r", "Resultado"]],
      draw: (p, o) => {
        const X = (n) => 45 + n * 2.7, Y = (a) => 180 - a * 14, end = Math.min(120, o.cr); let d = ""; for (let n = 0; n <= end; n += 2) d += (n ? " L" : "M") + X(n) + "," + Y(Math.exp(o.k * n)).toFixed(1);
        let s = LN(45, 15, 45, 180, C.m) + LN(45, 180, 385, 180, C.m) + T(385, 214, "ciclos →", { a: "end", fs: 11, c: C.m }) + T(50, 16, "longitud de la grieta", { a: "start", fs: 11, c: C.m }) + DASH(45, Y(10), 385, Y(10), C.r) + T(383, Y(10) - 5, "longitud crítica", { a: "end", fs: 11, c: C.r }) + DASH(45, Y(2), 385, Y(2), C.g) + T(383, Y(2) - 5, "ya detectable con END", { a: "end", fs: 11, c: C.g });
        s += `<path d="${d}" fill="none" stroke="${C.o}" stroke-width="4"/>`;
        for (let n = o.step; n <= 120; n += o.step) s += LN(X(n), 180, X(n), 190, C.b, 3) + (p.i > 1 || n % 20 === 0 ? T(X(n), 202, "END", { fs: 9, c: C.b }) : "");
        return s + T(50, 216, "ejemplo orientativo", { a: "start", fs: 10, c: C.m }) + (o.ok && o.first <= 120 ? CI(X(o.first), Y(Math.exp(o.k * o.first)), 8, C.g, { s: "#fff", sw: 2 }) : !o.ok ? T(X(end), Y(10) + 8, "✖", { fs: 24, c: C.r }) : "");
      },
    },
    particulas: {
      params: [{ k: "m", l: "Magnetización", opts: [["Longitudinal (bobina)", 0], ["Circular (corriente por la pieza)", 1]], v: 0 }, { k: "a", l: "Ángulo de la grieta con el eje de la pieza (°)", min: 0, max: 90, step: 5, v: 0 }],
      calc: (p) => { const s = p.m ? Math.cos(rad(p.a)) : Math.sin(rad(p.a)); return { s, r: s > 0.9 ? "Muy clara" : s > 0.45 ? "Visible" : "Pasa desapercibida", t: p.a === 0 ? "Longitudinal" : p.a === 90 ? "Transversal" : "Oblicua" }; },
      out: [["t", "Grieta"], ["r", "Indicación"]],
      draw: (p, o) => {
        const fl = 'stroke-dasharray="10 8" style="animation:flow 1.2s linear infinite"';
        let s = R(50, 70, 300, 80, G1, { s: G2, rx: 12, sw: 2 });
        if (p.m) { for (let x = 80; x <= 320; x += 40) s += `<ellipse cx="${x}" cy="110" rx="11" ry="54" fill="none" stroke="${C.b}" stroke-width="1.8" ${fl}/>`; s += A(8, 110, 46, 110, C.o, 4) + A(354, 110, 392, 110, C.o, 4) + T(200, 26, "La corriente atraviesa la pieza: el campo la rodea", { fs: 12, c: C.m }); }
        else { for (let y = 82; y <= 140; y += 14) s += `<line x1="15" x2="385" y1="${y}" y2="${y}" stroke="${C.b}" stroke-width="1.8" ${fl}/>`; for (let x = 70; x <= 110; x += 10) s += `<ellipse cx="${x}" cy="110" rx="7" ry="50" fill="none" stroke="${C.o}" stroke-width="3"/>`; s += T(200, 26, "Bobina alrededor: el campo va a lo largo", { fs: 12, c: C.m }); }
        const c = Math.cos(rad(p.a)), q = Math.sin(rad(p.a)), cx = 230;
        s += LN(cx - 32 * c, 110 + 32 * q, cx + 32 * c, 110 - 32 * q, C.k, 2.5);
        for (let i = 0; i < Math.round(o.s * 90); i++) { const u = (rnd(i) * 2 - 1) * 32, n = (rnd(i + 200) - 0.5) * 13; s += CI((cx + u * c + n * q).toFixed(1), (110 - u * q + n * c).toFixed(1), 1.7, C.r); }
        return s + T(200, 195, "puntos rojos: partículas acumuladas en la grieta", { fs: 11, c: C.m });
      },
    },
    // ---------- 6.2 y 6.3 ----------
    peso: {
      params: [{ k: "m", l: "Compara el aluminio con", opts: [["Cobre (8,96)", 8.96], ["Magnesio (1,74)", 1.74]], v: 0 }, { k: "v", l: "Volumen de cada pieza (dm³)", min: 1, max: 10, step: 1, v: 3 }],
      calc: (p, P) => ({ a: 2.7 * p.v, b: P.m * p.v, r: P.m / 2.7 }),
      out: [["a", "Pieza de aluminio (2,70)", "kg", 1], ["b", "La otra pieza", "kg", 1], ["r", "Pesa respecto al aluminio", "veces", 2]],
      draw: (p, o) => {
        const d = Math.max(-14, Math.min(14, (o.b - o.a) * 0.6)), s = 16 + Math.cbrt(p.v) * 15, r = rad(d), L = 110, yl = 72 - L * Math.sin(r), yr = 72 + L * Math.sin(r), pan = (x, y, c, w, n) => LN(x, y, x - 38, y + 50, C.m, 1.5) + LN(x, y, x + 38, y + 50, C.m, 1.5) + R(x - 46, y + 50, 92, 7, C.m) + R(x - s / 2, y + 50 - s, s, s, c, { s: C.m, rx: 3 }) + T(x, y + 74, n, { fs: 12 }) + T(x, y + 90, nf(w, 1) + " kg", { fs: 13, c: C.b });
        return R(196, 60, 8, 140, C.m) + R(160, 198, 80, 8, C.m) + LN(200 - L * Math.cos(r), yl, 200 + L * Math.cos(r), yr, C.k, 5) + CI(200, 72, 7, C.k) + pan(200 - L * Math.cos(r), yl, "#d5dae1", o.a, "Aluminio") + pan(200 + L * Math.cos(r), yr, p.m ? "#eceae2" : "#c97b4a", o.b, p.m ? "Magnesio" : "Cobre");
      },
    },
    fibras: {
      params: [{ k: "t", l: "Disposición", opts: [["Unidireccional", 0], ["Tejido (urdimbre y trama)", 1]], v: 0 }, { k: "a", l: "Dirección de la carga respecto a la fibra (°)", min: 0, max: 90, step: 5, v: 60 }],
      calc: (p) => { const c = Math.cos(rad(p.a)) ** 2, s = Math.sin(rad(p.a)) ** 2, f = p.t ? Math.max(c, 0.9 * s) : c; return { f, r: f > 0.85 ? "Trabajan las fibras" : f > 0.5 ? "Trabajan a medias" : "Trabaja casi solo la resina" }; },
      out: [["r", "Quién aguanta la carga"]],
      draw: (p, o) => {
        let s = R(105, 25, 150, 150, "#f3ead2", { s: "#d9b77a", rx: 4 });
        for (let i = 0; i < 12; i++) { s += LN(109, 34 + i * 12, 251, 34 + i * 12, "#2b2f3a", 4); if (p.t) s += LN(114 + i * 12, 29, 114 + i * 12, 171, "#6a7183", 3); }
        const c = Math.cos(rad(p.a)), q = Math.sin(rad(p.a));
        s += A(180 + 35 * c, 100 - 35 * q, 180 + 92 * c, 100 - 92 * q, C.r, 5) + A(180 - 35 * c, 100 + 35 * q, 180 - 92 * c, 100 + 92 * q, C.r, 5);
        return s + bar(290, 90, 95, 18, o.f, o.f > 0.85 ? C.g : o.f > 0.5 ? C.o : C.r, "Aprovechamiento") + T(337, 128, "(orientativo)", { fs: 10.5, c: C.m });
      },
    },
    parche: {
      params: [{ k: "d", l: "Tamaño del daño (pulgadas)", min: 1, max: 20, step: 1, v: 4 }, { k: "v", l: "Vne del avión (mph)", min: 100, max: 200, step: 10, v: 170 }],
      calc: (p) => { const out = p.d > 16; return { out, s: out || p.v > 150 ? NaN : p.d <= 8 ? 2 : p.d / 4, m: out ? "Daño > 16 pulgadas: no vale parche" : p.v > 150 ? "Parche cosido" : "Parche pegado" }; },
      out: [["m", "Reparación"], ["s", "Solape del parche pegado", "in", 2]],
      draw: (p, o) => {
        const k = 5.2, r = p.d * k / 2, s = (isNaN(o.s) ? 2 : o.s) * k, cx = 160, cy = 105, sew = p.v > 150; let q = R(20, 10, 280, 190, "#f6e9c9", { s: "#d9b77a" }); for (let i = 1; i < 14; i++) q += LN(20 + i * 20, 10, 20 + i * 20, 200, "#eddcb3", 1) + (i < 10 ? LN(20, 10 + i * 20, 300, 10 + i * 20, "#eddcb3", 1) : "");
        if (!o.out) q += R(cx - r - s, cy - r - s, 2 * (r + s), 2 * (r + s), "rgba(91,91,240,.18)", { s: C.b, x: sew ? 'stroke-dasharray="6 4"' : "", sw: 2.5 });
        q += CI(cx, cy, r, "#4b5263") + T(350, 70, "Daño", { fs: 12, c: C.m }) + T(350, 92, p.d + '"', { fs: 20 });
        return q + (o.out ? T(350, 150, "✖", { fs: 34, c: C.r }) : T(350, 140, sew ? "cosido" : "pegado", { fs: 15, c: C.b }));
      },
    },
    // ---------- 6.4 Corrosión ----------
    revenido: {
      params: [{ k: "t", l: "Temperatura del acero (°C)", min: 200, max: 335, step: 5, v: 200 }],
      calc: (p) => { const q = REV.filter((x) => x[0] <= p.t).pop(); return { c: q ? q[1] : "Aún sin color", hex: q ? q[2] : "#d5dae1" }; },
      out: [["c", "Color del óxido"]],
      draw: (p, o) => {
        let s = R(40, 25, 320, 70, o.hex, { s: C.m, rx: 8 }) + R(50, 32, 300, 10, "rgba(255,255,255,.3)", { rx: 5 });
        for (let i = 0; i < 9; i++) s += `<path d="M${60 + i * 35},128 q-9,-12 0,-26 q9,14 0,26Z" fill="${C.o}"/>`;
        REV.forEach(([t, , h], i) => (s += R(22 + i * 40, 140, 38, 30, h, { rx: 5, s: o.hex === h ? C.k : "none", sw: 3 }) + T(41 + i * 40, 188, t, { fs: 11.5, c: o.hex === h ? C.k : C.m })));
        return s + T(200, 210, "°C a los que aparece cada color", { fs: 11, c: C.m });
      },
    },
    galvanica: {
      params: [{ k: "a", l: "Metal A", opts: METALS.map((x) => [x[0], x[1]]), v: 1 }, { k: "b", l: "Metal B", opts: METALS.map((x) => [x[0], x[1]]), v: 2 }],
      calc: (p, P) => ({ d: Math.abs(P.a - P.b), an: p.a === p.b ? "Ninguno" : METALS[Math.max(p.a, p.b)][0], ca: p.a === p.b ? "—" : METALS[Math.min(p.a, p.b)][0] }),
      out: [["an", "Se corroe (ánodo)"], ["ca", "Queda protegido (cátodo)"], ["d", "Diferencia de potencial", "V", 2]],
      draw: (p, o) => {
        const w = Math.min(1, o.d / 2.8), plate = (x, i, an) => { const e = an ? 4 + w * 14 : 0; let d = `M${x},40 L${x + 46},40 L${x + 46},95`; for (let y = 95; y <= 180; y += 8.5) d += ` L${(x + 46 - e * (0.4 + 0.6 * rnd(y))).toFixed(1)},${y}`; d += ` L${x},180`; for (let y = 180; y >= 95; y -= 8.5) d += ` L${(x + e * (0.4 + 0.6 * rnd(y + 3))).toFixed(1)},${y}`; return `<path d="${d}Z" fill="${METALS[i][2]}" stroke="${C.m}" stroke-width="1.5"/>`; };
        const aAn = p.a > p.b, bAn = p.b > p.a;
        let s = R(60, 85, 280, 115, "rgba(91,160,255,.22)", { s: C.b }) + T(200, 194, "medio conductor", { fs: 11, c: C.b }) + plate(100, p.a, aAn) + plate(254, p.b, bAn) + `<path d="M123,40 L123,16 L277,16 L277,40" fill="none" stroke="${C.k}" stroke-width="3"/>`;
        if (aAn || bAn) { s += A(aAn ? 165 : 235, 28, aAn ? 235 : 165, 28, C.o) + T(200, 46, "electrones", { fs: 11, c: C.o }); const x = aAn ? 154 : 246, dir = aAn ? 1 : -1; for (let i = 0; i < Math.round(w * 12); i++) s += CI(x + dir * rnd(i) * 30, 100 + rnd(i + 40) * 72, 2.6, C.r); }
        return s + T(52, 60, METALS[p.a][0], { fs: 12, c: aAn ? C.r : C.k }) + T(350, 60, METALS[p.b][0], { fs: 12, c: bAn ? C.r : C.k });
      },
    },
    // ---------- 6.5 Fijaciones ----------
    tornillo: {
      params: [{ k: "p", l: "Paso P (mm)", min: 1, max: 6, step: 0.5, v: 2 }, { k: "f", l: "Filetes", min: 1, max: 3, step: 1, v: 1 }, { k: "n", l: "Vueltas", min: 0, max: 5, step: 0.5, v: 1 }],
      calc: (p) => ({ av: p.p * p.f, x: p.p * p.f * p.n }),
      out: [["av", "Avance por vuelta = P · filetes", "mm", 1], ["x", "Avance total", "mm", 1]],
      draw: (p, o) => {
        const x0 = 40, k = 2.9, L = 330, pk = Math.max(6, p.p * 5); let s = R(x0, 80, L, 36, G1, { rx: 3 });
        for (let i = 0, x = x0 + 4; x < x0 + L - 14; x += pk, i++) s += LN(x, 116, x + Math.min(14, pk * p.f / 2 + 3), 80, [C.b, C.o, C.g][i % p.f], 2.5);
        const x1 = x0 + 10, nx = x1 + o.x * k, yy = 98 + 22 * Math.cos(p.n * 2 * Math.PI);
        return s + R(nx, 64, 34, 68, "rgba(93,101,117,.92)", { s: C.k }) + LN(nx, yy, nx + 34, yy, C.y, 3) + A(x1, 160, nx, 160, C.r) + LN(x1, 136, x1, 168, C.m, 1) + LN(nx, 136, nx, 168, C.m, 1) + T(Math.max(80, (x1 + nx) / 2), 184, nf(o.x, 1) + " mm", { c: C.r }) + T(200, 40, p.f === 1 ? "un solo filete" : p.f + " filetes entrelazados (un color cada uno)", { fs: 12, c: C.m });
      },
    },
    perno: {
      params: [{ k: "d", l: "Diámetro (1/16 de pulgada)", min: 3, max: 20, step: 1, v: 4 }, { k: "L", l: "Longitud (octavos de pulgada)", min: 4, max: 32, step: 1, v: 7 }, { k: "m", l: "Material", opts: [["Acero al níquel", ""], ["Inoxidable", "C"], ["Aluminio 2024", "DD"]], v: 0 }, { k: "h", l: "Cabeza", opts: [["Sin taladrar", ""], ["Taladrada", "H"]], v: 0 }, { k: "a", l: "Vástago", opts: [["Taladrado", ""], ["Sin taladrar", "A"]], v: 0 }],
      calc: (p, P) => { const q = P.m + P.h, l = p.L < 8 ? p.L : Math.floor(p.L / 8) * 10 + p.L % 8; return { cod: `AN${p.d}${q || "-"}${l}${P.a}`, D: frac(p.d, 16), Lg: frac(p.L, 8) }; },
      out: [["cod", "Código"], ["D", "Diámetro"], ["Lg", "Longitud"]],
      draw: (p, o) => {
        const w = 10 + p.d * 3.4, L = 40 + p.L * 8.2, x = 68, cy = 108, c = p.m === 2 ? "#dfe3e9" : p.m === 1 ? "#b9c2cd" : "#d8c67a", hw = w * 1.6, th = Math.min(L * 0.42, 60); let s = R(x - 26, cy - hw / 2, 26, hw, c, { s: C.m, rx: 4 }) + LN(x - 26, cy - hw / 5, x, cy - hw / 5, C.m, 1.2) + LN(x - 26, cy + hw / 5, x, cy + hw / 5, C.m, 1.2) + R(x, cy - w / 2, L, w, c, { s: C.m, rx: 2 });
        for (let q = x + L - th; q < x + L - 3; q += 5) s += LN(q, cy - w / 2, q + 3, cy + w / 2, C.m, 1.5);
        if (p.h) s += CI(x - 13, cy, 4, C.r); if (!p.a) s += CI(x + L - 12, cy, 3.6, C.r);
        return s + LN(x, 190, x + L, 190, C.b, 1.5) + LN(x, 184, x, 196, C.b) + LN(x + L, 184, x + L, 196, C.b) + T(x + L / 2, 210, o.Lg, { c: C.b }) + T(200, 26, o.cod, { fs: 24, c: C.b, w: 800 }) + (p.h || !p.a ? T(392, 48, "rojo: taladro", { a: "end", fs: 10.5, c: C.r }) : "");
      },
    },
    remachado: {
      params: [{ k: "g", l: "Golpes de la remachadora", min: 0, max: 20, step: 1, v: 0 }],
      calc: (p) => { const h = 1.125 - p.g * 0.0521, w = Math.sqrt(1.125 / h); return { w, h, r: w < 1.4 ? "Falta remachar" : w > 1.6 ? "Demasiado aplastado" : "Correcto" }; },
      out: [["w", "Diámetro de la cabeza", "D", 2], ["h", "Altura de la cabeza", "D", 2], ["r", "Resultado"]],
      draw: (p, o) => {
        const D = 56, cx = 200, y = 108, w = o.w * D, h = o.h * D, c = "#b9c1cc";
        return R(60, y - 36, 280, 18, "#dfe3e9", { s: C.m, rx: 1 }) + R(60, y - 18, 280, 18, "#eef0f4", { s: C.m, rx: 1 }) + R(cx - D / 2, y - 36, D, 37, c, { rx: 0 }) + `<path d="M${cx - D},${y - 36} Q${cx - D * 0.8},${y - 74} ${cx},${y - 74} Q${cx + D * 0.8},${y - 74} ${cx + D},${y - 36}Z" fill="${c}" stroke="${C.m}" stroke-width="1.5"/>` + R(cx - w / 2, y, w, h, c, { s: C.m, rx: Math.min(13, p.g * 1.2) }) + R(cx - 80, y + h + 2, 160, 18, "#4b5263", { rx: 2 }) + T(cx, y + h + 15, "barra de apoyo", { fs: 10.5, c: "#fff" }) + DASH(cx - D * 0.75, y, cx - D * 0.75, y + 84, C.g) + DASH(cx + D * 0.75, y, cx + D * 0.75, y + 84, C.g) + T(cx + D * 0.75 + 8, y + 100, "1,5 D", { fs: 12, c: C.g }) + T(cx, 20, "cabeza de fábrica", { fs: 11, c: C.m });
      },
    },
    icebox: {
      params: [{ k: "a", l: "Remache", opts: [["DD (2024)", 10], ["D (2017)", 60]], v: 0 }, { k: "t", l: "Minutos fuera del congelador", min: 0, max: 90, step: 5, v: 30 }],
      calc: (p, P) => ({ r: p.t <= P.a ? "Aún blando: ponlo" : "No ponerlo: volver a tratar", m: P.a, q: Math.max(0, P.a - p.t) }),
      out: [["m", "Tiempo máximo", "min", 0], ["q", "Te quedan", "min", 0], ["r", "¿Qué haces?"]],
      draw: (p, o, P) => {
        const f = Math.min(1, p.t / P.a), ok = p.t <= P.a, cx = 285, cy = 105, r = 68, a = f * 359.9, e = [cx + r * Math.sin(rad(a)), cy - r * Math.cos(rad(a))], col = ok ? "#9fd0ff" : "#b7bcc6";
        let s = CI(cx, cy, r, "#fff", { s: C.l, sw: 14 }) + (f ? `<path d="M${cx},${cy - r} A${r},${r} 0 ${a > 180 ? 1 : 0} 1 ${e[0].toFixed(1)},${e[1].toFixed(1)}" fill="none" stroke="${ok ? C.o : C.r}" stroke-width="14"/>` : "") + T(cx, cy + 4, p.t + " min", { fs: 24 }) + T(cx, cy + 26, `de ${P.a}`, { fs: 13, c: C.m });
        s += R(68, 60, 84, 20, col, { s: C.m, rx: 9 }) + R(92, 80, 36, 88, col, { s: C.m, rx: 3 }) + (p.a ? CI(110, 56, 5, C.m) : LN(84, 56, 94, 56, C.m, 5) + LN(126, 56, 136, 56, C.m, 5));
        return s + T(110, 34, p.a ? "punto en relieve" : "dos rayas en relieve", { fs: 11, c: C.m }) + T(110, 196, ok ? "blando" : "endurecido", { c: ok ? C.b : C.r });
      },
    },
    grip: {
      params: [{ k: "e", l: "Espesor total de chapa (1/32 de pulgada)", min: 2, max: 16, step: 1, v: 5 }, { k: "g", l: "Grip del remache (1/16 de pulgada)", min: 1, max: 8, step: 1, v: 2 }],
      calc: (p) => ({ e: frac(p.e, 32), g: `${frac(p.g - 1, 16)} a ${frac(p.g, 16)}`, r: p.e > p.g * 2 ? "Corto: no vale" : p.e < (p.g - 1) * 2 ? "Largo: no vale" : "Correcto" }),
      out: [["e", "Chapas"], ["g", "Rango del remache"], ["r", "Resultado"]],
      draw: (p, o) => {
        const k = 5.5, e = p.e * k, G = p.g * 2 * k, x = 170, y = 60, ok = o.r === "Correcto", short = p.e > p.g * 2, m = Math.max(e, G), by = short ? y + G : y + m, W = ok ? 92 : 56;
        return R(x - 24, short ? y + G : y, 48, short ? e - G + 12 : m + 8, short ? "#fff" : G2, { rx: 2 }) + R(40, y, 260, e / 2, "#dfe3e9", { s: C.m, rx: 1 }) + R(40, y + e / 2, 260, e / 2, "#eef0f4", { s: C.m, rx: 1 }) + R(x - 24, y, 48, e, "#fff", { rx: 0 }) + R(x - 22, y, 44, short ? G : m + 6, G2, { rx: 2 }) + R(x - 46, y - 13, 92, 13, G2, { rx: 6 }) + `<ellipse cx="${x}" cy="${by + 9}" rx="${short ? 22 : W / 2}" ry="11" fill="${ok ? G2 : C.r}"/>` + R(x - 5, y - 45, 10, m + 45, "#4b5263", { rx: 2 }) + LN(318, y, 318, y + G, C.b) + LN(312, y, 324, y, C.b) + LN(312, y + G, 324, y + G, C.b) + T(328, y + G / 2 + 4, "grip", { a: "start", c: C.b, fs: 12 }) + T(170, 212, ok ? "la cabeza ciega aprieta las chapas" : "cabeza mal formada y unión floja", { fs: 12, c: ok ? C.g : C.r });
      },
    },
    par: {
      params: [{ k: "r", l: "Par recomendado (in·lb)", min: 20, max: 150, step: 5, v: 60 }, { k: "g", l: "Par de giro libre de la autoblocante (in·lb)", min: 0, max: 40, step: 2, v: 10 }, { k: "a", l: "Par que aplicas (in·lb)", min: 0, max: 200, step: 1, v: 60 }],
      calc: (p) => ({ u: Math.max(0, p.a - p.g), tot: p.r + p.g, r: p.a < p.r + p.g ? "Falta par" : p.a > p.r + p.g ? "Te has pasado" : "Par correcto" }),
      out: [["tot", "Recomendado + giro libre", "in·lb", 0], ["u", "Aprieta de verdad", "in·lb", 0], ["r", "Resultado"]],
      draw: (p, o) => {
        const cx = 200, cy = 160, r = 112, an = (v) => Math.PI * (1 - v / 200), pt = (v, q) => [+(cx + q * Math.cos(an(v))).toFixed(1), +(cy - q * Math.sin(an(v))).toFixed(1)], arc = (a, b, c) => (b > a ? `<path d="M${pt(a, r)} A${r},${r} 0 0 1 ${pt(b, r)}" fill="none" stroke="${c}" stroke-width="18"/>` : "");
        const e = pt(p.a, r - 14), t = pt(o.tot, r + 24);
        return arc(0, 200, C.l) + arc(0, p.g, C.o) + arc(p.g, o.tot, C.g) + LN(...pt(o.tot, r - 12), ...pt(o.tot, r + 12), C.k, 3) + T(t[0], t[1], o.tot, { fs: 13 }) + LN(cx, cy, e[0], e[1], C.r, 4) + CI(cx, cy, 8, C.k) + T(cx, cy + 26, p.a + " in·lb", { fs: 16, c: C.r }) + T(20, 210, "naranja: giro libre", { a: "start", fs: 11.5, c: C.o }) + T(380, 210, "verde: recomendado", { a: "end", fs: 11.5, c: C.g });
      },
    },
    // ---------- 6.6 Tuberías ----------
    tubo: {
      params: [{ k: "d", l: "Diámetro exterior (1/16 de pulgada)", min: 2, max: 16, step: 1, v: 4 }, { k: "e", l: "Espesor de pared (milésimas de pulgada)", min: 20, max: 60, step: 5, v: 35 }, { k: "c", l: "Cono del abocardado", opts: [["37°", 37], ["45°", 45]], v: 1 }],
      calc: (p) => ({ r: "-" + p.d, D: frac(p.d, 16), i: p.d / 16 - 2 * p.e / 1000, s: p.c === 0 ? "De aviación: asienta" : "De automoción: no vale" }),
      out: [["r", "Racor"], ["D", "Exterior"], ["i", "Interior = ext. − 2·espesor", "in", 3], ["s", "Abocardado"]],
      draw: (p, o) => {
        const h = 22 + p.d * 4, w = Math.max(3, p.e / 8 + 1), cy = 100, x = 190, L = 34, dy = L * Math.tan(rad(p.c ? 45 : 37)), cn = L * Math.tan(rad(37)), hi = h / 2 - w, col = p.c ? C.r : C.b;
        const wall = (s) => `<path d="M20,${cy + s * h / 2} L${x},${cy + s * h / 2} L${x + L},${cy + s * (h / 2 + dy)} L${x + L + 3},${cy + s * (h / 2 + dy - w)} L${x + 2},${cy + s * hi} L20,${cy + s * hi}Z" fill="${col}" opacity=".8"/>`;
        return `<path d="M${x + 2},${cy - hi} L${x + L + 3},${cy - hi - cn} L390,${cy - hi - cn} L390,${cy + hi + cn} L${x + L + 3},${cy + hi + cn} L${x + 2},${cy + hi} Z" fill="${G1}" stroke="${G2}"/>` + R(20, cy - hi, x - 18, 2 * hi, "#e6f1ff", { rx: 0 }) + wall(-1) + wall(1) + T(310, cy + 4, "racor de 37°", { fs: 12.5 }) + T(95, cy + 4, "fluido", { fs: 11, c: C.b }) + (p.c ? T(200, 212, "el cono no asienta en el racor: fuga", { c: C.r, fs: 12.5 }) : T(200, 212, "contacto en todo el cono: sella", { c: C.g, fs: 12.5 }));
      },
    },
    // ---------- 6.7 Muelles ----------
    hooke: {
      params: [{ k: "k", l: "Rigidez k (N/mm)", min: 1, max: 20, step: 1, v: 5 }, { k: "x", l: "Deformación x (mm)", min: 0, max: 50, step: 1, v: 10 }, { k: "c", l: "Montaje", opts: [["Un muelle", 1], ["Dos en paralelo", 2], ["Dos en serie", 0.5]], v: 0 }],
      calc: (p, P) => { const k = p.k * P.c; return { k, F: k * p.x, E: 0.5 * k * p.x * p.x / 1000 }; },
      out: [["k", "Rigidez del conjunto", "N/mm", 1], ["F", "F = k · x", "N", 0], ["E", "E = ½·k·x²", "J", 2]],
      draw: (p, o) => {
        const L = 85 + p.x * 1.2, w = 1.5 + p.k / 7; let s = R(50, 8, 130, 10, C.m, { rx: 2 });
        if (p.c === 1) s += spring(90, 18, 26, L, 8, w) + spring(140, 18, 26, L, 8, w); else if (p.c === 2) s += spring(115, 18, 34, L / 2, 6, w) + spring(115, 18 + L / 2, 34, L / 2, 6, w, C.o); else s += spring(115, 18, 34, L, 8, w);
        s += R(70, 18 + L, 90, 14, G2) + (o.F ? A(115, 32 + L, 115, 40 + L + Math.min(24, o.F / 25), C.r, 4) : "") + DASH(40, 103, 190, 103, C.m);
        const X = (x) => 235 + x * 2.9, Y = (f) => 185 - f / 2000 * 165;
        return s + LN(235, 15, 235, 185, C.m) + LN(235, 185, 388, 185, C.m) + T(241, 20, "F", { a: "start", fs: 12, c: C.m }) + T(388, 203, "x", { a: "end", fs: 12, c: C.m }) + LN(X(0), Y(0), X(50), Y(o.k * 50), C.l, 4) + `<path d="M${X(0)},${Y(0)} L${X(p.x)},${Y(o.F)} L${X(p.x)},${Y(0)}Z" fill="rgba(240,140,0,.25)"/>` + CI(X(p.x), Y(o.F), 6, C.r) + T(305, 212, "área naranja: energía", { fs: 10.5, c: C.o });
      },
    },
    rigidez: {
      params: [{ k: "d", l: "Diámetro del hilo d (mm)", min: 1, max: 5, step: 0.5, v: 2 }, { k: "D", l: "Diámetro medio D (mm)", min: 10, max: 40, step: 2, v: 20 }, { k: "n", l: "Espiras activas n", min: 4, max: 16, step: 1, v: 8 }],
      calc: (p) => { const c = p.D / p.d; return { r: (p.d / 2) ** 4 * (20 / p.D) ** 3 * (8 / p.n), c, u: c < 4 ? "Por debajo de 4" : c > 12 ? "Por encima de 12" : "Habitual (4 a 12)" }; },
      out: [["r", "Rigidez frente al muelle inicial", "veces", 2], ["c", "Índice C = D/d", "", 1], ["u", "Índice"]],
      draw: (p, o) => {
        const s = Math.max(2, Math.min(80, 34 / o.r)), x = 215;
        return T(85, 18, "muelle inicial", { fs: 11, c: C.m }) + R(45, 200, 80, 8, C.m) + spring(85, 70, 60, 130, 8, 5, G2) + R(45, 58, 80, 12, G2) + T(x, 18, "el tuyo, con la misma carga", { fs: 11, c: C.m }) + R(x - 65, 200, 130, 8, C.m) + spring(x, 36 + s, p.D * 3, 164 - s, p.n, p.d * 2.5) + R(x - 45, 24 + s, 90, 12, G2) + DASH(285, 36, 340, 36, C.o) + DASH(285, 36 + s, 340, 36 + s, C.o) + T(344, 42 + s / 2, "se hunde", { a: "start", fs: 11, c: C.o });
      },
    },
    resorte: {
      params: [{ k: "De", l: "Diámetro exterior De (mm)", min: 10, max: 30, step: 1, v: 24 }, { k: "d", l: "Diámetro del hilo d (mm)", min: 1, max: 4, step: 0.5, v: 2 }, { k: "n", l: "Espiras útiles", min: 4, max: 10, step: 1, v: 6 }, { k: "c", l: "Compresión (%)", min: 0, max: 100, step: 5, v: 0 }],
      calc: (p) => ({ t: p.n + 1.5, m: p.De - p.d, i: p.De - 2 * p.d, r: p.c === 0 ? "Longitud libre" : p.c === 100 ? "Longitud sólida" : "Trabajando" }),
      out: [["t", "Espiras totales = útiles + 1,5", "", 1], ["m", "Diámetro medio", "mm", 1], ["i", "Diámetro interior", "mm", 1], ["r", "Longitud"]],
      draw: (p, o) => {
        const w = p.De * 5, n = Math.ceil(o.t), h = Math.min(p.d * 5, 160 / n), L = 174 - (174 - n * h) * p.c / 100, y0 = 198, cx = 205, r = h / 2, stp = (L - h) / (n - 1); let s = R(110, y0, 190, 8, C.m);
        for (let i = 0; i < n; i++) { const y = y0 - r - i * stp; if (i < n - 1) s += LN(cx + w / 2 - r, y, cx - w / 2 + r, y - stp, "#a9aef5", h * 0.8); s += LN(cx - w / 2 + r, y, cx + w / 2 - r, y, C.b, h * 0.9); }
        s += R(120, y0 - L - 8, 170, 8, G2) + (p.c ? A(cx, y0 - L - 40, cx, y0 - L - 10, C.r, 4) : "");
        return s + LN(340, y0, 340, y0 - L, C.o) + LN(334, y0, 346, y0, C.o) + LN(334, y0 - L, 346, y0 - L, C.o) + T(350, y0 - L / 2, "L", { a: "start", c: C.o, fs: 15 });
      },
    },
    // ---------- 6.8 Cojinetes ----------
    rodamiento: {
      params: [{ k: "c", l: "Dos últimas cifras del código", min: 4, max: 20, step: 1, v: 10 }, { k: "n", l: "Giro del aro interior", min: 0, max: 10, step: 1, v: 4 }],
      calc: (p) => ({ cod: "632" + String(p.c).padStart(2, "0"), d: p.c * 5 }),
      out: [["cod", "Código básico"], ["d", "Diámetro interior = cifras × 5", "mm", 0]],
      draw: (p, o) => {
        const cx = 130, cy = 108, ri = 10 + o.d * 0.36, r1 = ri + 12, rb = 11, rm = r1 + rb - 1, re = rm + rb - 1, dur = p.n ? 12 / p.n : 0, n = Math.floor(2 * Math.PI * rm / 32); let b = "";
        for (let i = 0; i < n; i++) { const a = i / n * 2 * Math.PI; b += CI((cx + rm * Math.cos(a)).toFixed(1), (cy + rm * Math.sin(a)).toFixed(1), rb, "#eef0f4", { s: C.m }); }
        const g = (d, s) => (dur ? spin(cx, cy, d, false, s) : s);
        return CI(cx, cy, re + 12, G2, { s: C.k }) + CI(cx, cy, re, "#fff", { s: C.m }) + g(dur * 2.5, CI(cx, cy, rm, "none", { s: C.y, sw: 5 }) + b) + g(dur, CI(cx, cy, r1, G2, { s: C.k }) + CI(cx, cy, ri, "#fff", { s: C.k }) + CI(cx, cy - ri - 6, 3, C.r)) + LN(cx - ri, cy, cx + ri, cy, C.b, 2) + T(cx, cy - 4, "d", { c: C.b }) + T(325, 60, o.cod, { fs: 26, c: C.b, w: 800 }) + T(325, 86, `d = ${o.d} mm`, { fs: 15 }) + T(325, 128, "6: rígido de bolas", { fs: 11, c: C.m }) + T(325, 145, "3: serie de diámetro", { fs: 11, c: C.m }) + T(325, 162, "2: serie de ancho", { fs: 11, c: C.m });
      },
    },
    cargas: {
      params: [{ k: "t", l: "Rodamiento", opts: [["Rodillos cilíndricos", 0], ["Rígido de bolas", 1], ["Rodillos cónicos", 2], ["Axial de bolas", 3]], v: 0 }, { k: "c", l: "Carga", opts: [["Radial", 0], ["Axial", 1], ["Radial + axial", 2]], v: 1 }],
      calc: (p) => ({ r: [["Muy bien: mucha carga radial", "Mal: soporta poca axial", "Mal: soporta poca axial"], ["Bien", "Bien, en ambos sentidos", "Bien"], ["Bien, pero induce axial: por parejas", "Bien, en un solo sentido", "Muy bien: es lo suyo"], ["Mal: no es para radial", "Muy bien", "Mal: no es para radial"]][p.t][p.c] }),
      out: [["r", "Veredicto"]],
      draw: (p, o) => {
        const ok = !o.r.startsWith("Mal"), x = 170, col = ok ? C.g : C.r; let s = R(50, 88, 250, 40, "#dfe3e9", { s: C.m, rx: 3 }) + LN(40, 108, 320, 108, C.m, 1.2, 'stroke-dasharray="12 4 3 4"');
        const el = (g) => { const y = 108 + g * 48, f = (a, b) => Math.min(108 + g * a, 108 + g * b); if (p.t === 3) return R(x - 36, f(24, 72), 16, 48, G2, { s: C.k, rx: 2 }) + CI(x - 9, y, 11, "#fff", { s: col, sw: 3 }) + R(x + 2, f(24, 72), 16, 48, G2, { s: C.k, rx: 2 }); const rings = R(x - 28, f(20, 34), 56, 14, G2, { s: C.k, rx: 2 }) + R(x - 28, f(62, 76), 56, 14, G2, { s: C.k, rx: 2 }); return rings + (p.t === 1 ? CI(x, y, 15, "#fff", { s: col, sw: 3 }) : `<g transform="rotate(${p.t === 2 ? g * 14 : 0} ${x} ${y})">${R(x - 20, y - 13, 40, 26, "#fff", { s: col, sw: 3, rx: 3 })}</g>`); };
        s += el(-1) + el(1);
        if (p.c !== 1) s += A(x + 70, 30, x + 70, 84, C.r, 5) + T(x + 80, 50, "radial", { a: "start", c: C.r, fs: 12 }); if (p.c !== 0) s += A(392, 108, 306, 108, C.o, 5) + T(350, 98, "axial", { c: C.o, fs: 12 });
        return s + T(350, 195, ok ? "✔" : "✖", { fs: 34, c: col });
      },
    },
    // ---------- 6.9 Transmisiones ----------
    poleas: {
      params: [{ k: "d1", l: "Polea motriz d₁ (mm)", min: 50, max: 300, step: 10, v: 200 }, { k: "d2", l: "Polea conducida d₂ (mm)", min: 50, max: 300, step: 10, v: 100 }, { k: "n1", l: "Régimen del motor n₁ (rpm)", min: 300, max: 3000, step: 100, v: 1500 }],
      calc: (p) => ({ n2: p.n1 * p.d1 / p.d2, i: p.d1 / p.d2, r: p.d1 < p.d2 ? "Reductor" : p.d1 > p.d2 ? "Multiplicador" : "Directa" }),
      out: [["n2", "n₂ = n₁·d₁/d₂", "rpm", 0], ["i", "i = d₁/d₂", "", 2], ["r", "Transmisión"]],
      draw: (p, o) => {
        const r1 = p.d1 * 0.27, r2 = p.d2 * 0.27, x1 = 95, x2 = 300, y = 98, q = (r1 - r2) / (x2 - x1), c = Math.sqrt(1 - q * q), d1 = 1800 / p.n1, sp = 2 * Math.PI * r1 / d1; // sp: px/s de la correa
        const wh = (x, r, d, col) => CI(x, y, r, col) + spin(x, y, d, false, CI(x, y, r * 0.72, "rgba(255,255,255,.25)") + [0, 60, 120].map((a) => LN(x - r * 0.7 * Math.cos(rad(a)), y - r * 0.7 * Math.sin(rad(a)), x + r * 0.7 * Math.cos(rad(a)), y + r * 0.7 * Math.sin(rad(a)), "#fff", 3)).join("")) + CI(x, y, 5, C.k) + CI(x, y, r + 1, "none", { s: C.k, sw: 3 });
        const bl = (s) => `<line x1="${x1 + r1 * q}" y1="${y + s * r1 * c}" x2="${x2 + r2 * q}" y2="${y + s * r2 * c}" stroke="${C.k}" stroke-width="5" stroke-dasharray="11 7" style="animation:flow ${(18 / sp).toFixed(3)}s linear infinite${s > 0 ? " reverse" : ""}"/>`;
        return wh(x1, r1, d1, C.b) + wh(x2, r2, d1 * p.d2 / p.d1, C.o) + bl(-1) + bl(1) + T(x1, 205, nf(p.n1, 0) + " rpm", { c: C.b }) + T(x2, 205, nf(o.n2, 0) + " rpm", { c: C.o });
      },
    },
    tren: {
      params: [{ k: "a", l: "Z₁ (motriz)", min: 10, max: 40, step: 5, v: 20 }, { k: "b", l: "Z₂ (eje intermedio, recibe)", min: 10, max: 40, step: 5, v: 40 }, { k: "c", l: "z₂ (eje intermedio, entrega)", min: 10, max: 40, step: 5, v: 20 }, { k: "d", l: "z₃ (salida)", min: 10, max: 40, step: 5, v: 20 }],
      calc: (p) => ({ i1: p.a / p.b, i2: p.c / p.d, i: p.a / p.b * p.c / p.d, n: 1200 * p.a / p.b * p.c / p.d }),
      out: [["i1", "1.ª etapa Z₁/Z₂", "", 2], ["i2", "2.ª etapa z₂/z₃", "", 2], ["i", "i total = producto", "", 2], ["n", "Salida con 1200 rpm", "rpm", 0]],
      draw: (p, o) => {
        const r = (z) => 9 + z * 1.05, y = 95, ab = r(p.a) + r(p.b) - 6, cd = r(p.c) + r(p.d) - 6, lo = Math.min(-r(p.a), ab - Math.max(r(p.b), r(p.c))), hi = Math.max(ab + cd + r(p.d), ab + r(p.b)), x1 = 200 - (lo + hi) / 2, x2 = x1 + ab, x3 = x2 + cd, D = 3, g = (x, z, d, rev, c, op) => spin(x, y, d, rev, `<path d="${gear(x, y, z, r(z))}" fill="${c}" opacity="${op}"/>`);
        return g(x1, p.a, D, false, C.b, 1) + g(x2, p.b, D / o.i1, true, C.o, 0.75) + g(x3, p.d, D / o.i, false, C.g, 0.85) + g(x2, p.c, D / o.i1, true, "#c2410c", 0.9) + [x1, x2, x3].map((x) => CI(x, y, 5, "#fff")).join("") + T(x1, 208, "1200 rpm", { c: C.b, fs: 12 }) + T(x3, 208, nf(o.n, 0) + " rpm", { c: C.g, fs: 12 }) + T(x2, 190, "eje intermedio", { c: C.o, fs: 11 });
      },
    },
    // ---------- 6.10 Cables de mando ----------
    cable: {
      params: [{ k: "t", l: "Construcción", opts: [["1×19", 0], ["6×7", 1], ["7×7", 2], ["7×19", 3]], v: 0 }],
      calc: (p) => [{ n: 19, f: "No flexible", u: "Arriostrar (hoy, varillas)" }, { n: 42, f: "Más que el 7×7, pero menos fuerte", u: "Alma de algodón" }, { n: 49, f: "Flexible", u: "Mandos con poleas poco pronunciadas" }, { n: 133, f: "Extraflexible", u: "Mandos principales" }][p.t],
      out: [["n", "Hilos", "", 0], ["f", "Flexibilidad"], ["u", "Uso / detalle"]],
      draw: (p) => {
        const cx = 130, cy = 108, w1 = { s: "#4b5263", sw: 0.8 }, st = (x, y, r, big) => { const w = big ? r / 5 : r / 3; let s = CI(x, y, r, "#f1f2f5", { s: C.l }) + CI(x, y, w, G2, w1); for (let i = 0; i < 6; i++) s += CI((x + 2 * w * Math.cos(i * Math.PI / 3)).toFixed(1), (y + 2 * w * Math.sin(i * Math.PI / 3)).toFixed(1), w, G2, w1); if (big) for (let i = 0; i < 12; i++) s += CI((x + 3.9 * w * Math.cos(i * Math.PI / 6)).toFixed(1), (y + 3.9 * w * Math.sin(i * Math.PI / 6)).toFixed(1), w, G2, w1); return s; };
        let s = ""; if (p.t === 0) s = st(cx, cy, 92, true); else { const R0 = 31, big = p.t === 3; s = p.t === 1 ? CI(cx, cy, R0, "#f6e9c9", { s: "#d9b77a" }) + T(cx, cy + 4, "algodón", { fs: 11, c: "#a07a3e" }) : st(cx, cy, R0, big); for (let i = 0; i < 6; i++) s += st(cx + 2 * R0 * Math.cos(i * Math.PI / 3), cy + 2 * R0 * Math.sin(i * Math.PI / 3), R0, big); }
        const b = [10, 56, 42, 78][p.t];
        return s + T(315, 30, "al doblarlo", { fs: 11.5, c: C.m }) + `<path d="M252,${80 + b} Q315,${80 - b} 378,${80 + b}" fill="none" stroke="#4b5263" stroke-width="8" stroke-linecap="round"/>`;
      },
    },
    tension: {
      params: [{ k: "t", l: "Cambio de temperatura (°C)", min: -80, max: 40, step: 5, v: 0 }, { k: "L", l: "Longitud del recorrido (m)", min: 5, max: 40, step: 5, v: 20 }],
      calc: (p) => { const a = 23e-6 * p.L * p.t * 1000, c = 12e-6 * p.L * p.t * 1000; return { a, c, d: a - c, r: p.t < 0 ? "Flojo: juego en los mandos" : p.t > 0 ? "Más tensión y desgaste" : "Tensión de reglaje" }; },
      out: [["a", "Estructura de aluminio", "mm", 1], ["c", "Cable de acero", "mm", 1], ["r", "Cable"]],
      draw: (p, o) => {
        const e = 270 + o.a * 1.2, sag = o.d < 0 ? Math.sqrt(-o.d) * 8 : 0, cold = p.t < 0;
        return R(40, 62, e, 26, cold ? "#cfe2ff" : p.t > 0 ? "#ffd9cf" : "#dfe3e9", { s: C.m }) + T(40 + e / 2, 80, "estructura de aluminio", { fs: 12 }) + R(40, 88, 10, 60, C.m, { rx: 1 }) + R(30 + e, 88, 10, 60, C.m, { rx: 1 }) + `<path d="M50,125 Q${40 + e / 2},${125 + sag * 2} ${30 + e},125" fill="none" stroke="${p.t > 0 ? C.r : "#4b5263"}" stroke-width="4"/>` + T(40 + e / 2, 115, "cable de acero", { fs: 12, c: C.m }) + DASH(310, 50, 310, 175, C.o) + T(200, 34, (p.t > 0 ? "+" : "") + p.t + " °C", { fs: 22, c: cold ? C.b : p.t > 0 ? C.r : C.k }) + T(390, 212, "movimiento exagerado", { a: "end", fs: 10.5, c: C.m });
      },
    },
    bowden: {
      params: [{ k: "x", l: "Tira del pomo (mm)", min: 0, max: 50, step: 1, v: 0 }, { k: "f", l: "Funda en la curva", opts: [["Suelta", 0], ["Sujeta con bridas", 1]], v: 0 }],
      calc: (p) => ({ y: p.f ? p.x : Math.max(0, p.x - 12), l: p.f ? 0 : Math.min(12, p.x) }),
      out: [["y", "Se mueve la palanca", "mm", 0], ["l", "Recorrido perdido", "mm", 0]],
      draw: (p, o) => {
        const b = o.l * 1.6, d = `M110,60 C200,${60 - b} ${250 + b},${70 - b} 250,150`;
        return `<path d="${d}" fill="none" stroke="#b9c2cd" stroke-width="15"/><path d="${d}" fill="none" stroke="#4b5263" stroke-width="3.5"/>` + R(100, 35, 12, 50, C.m) + LN(112, 60, 80 - p.x, 60, "#4b5263", 4) + CI(70 - p.x, 60, 12, C.r) + (p.f ? R(172, 46, 12, 32, C.o, { rx: 3 }) + R(226, 100, 40, 11, C.o, { rx: 3 }) + T(290, 60, "bridas", { fs: 11.5, c: C.o }) : "") + R(230, 148, 40, 10, C.m) + LN(250, 158, 250, 200 - o.y * 0.65, "#4b5263", 4) + LN(250, 200 - o.y * 0.65, 345, 190, C.b, 10) + CI(345, 190, 8, C.k) + T(345, 168, "palanca", { fs: 11.5, c: C.m }) + T(60, 100, "pomo", { fs: 11.5, c: C.m }) + T(20, 212, "ejemplo orientativo", { a: "start", fs: 10, c: C.m });
      },
    },
    // ---------- 6.11 Cables eléctricos ----------
    awg: {
      params: [{ k: "w", l: "Calibre AWG", opts: AWG.map((x) => [String(x[0]), x[1]]), v: 1 }, { k: "I", l: "Corriente (A)", min: 1, max: 40, step: 1, v: 10 }, { k: "L", l: "Longitud (m)", min: 1, max: 30, step: 1, v: 10 }],
      calc: (p, P) => { const n = AWG[p.w][0], km = n === 12 ? 5.2 : n === 10 ? 3.3 : 17.3 / P.w, dv = p.I * km * p.L / 1000; return { s: P.w, dv, r: dv <= 1 ? "Cumple (máx. 1 V)" : "No cumple" }; },
      out: [["s", "Sección", "mm²", 2], ["dv", "Caída ΔV = I · R", "V", 2], ["r", "Sistema de 28 V"]],
      draw: (p, o) => {
        const r = 5 + Math.sqrt(o.s) * 11, f = Math.min(1, o.dv / 3), ok = o.dv <= 1, big = p.w > 3, w = big ? r / 5 : r / 3; let s = CI(100, 95, r + 9, "#fff", { s: C.b, sw: 6 }) + CI(100, 95, w, "#d08a52");
        [[6, 2], [12, 3.9]].slice(0, big ? 2 : 1).forEach(([q, m]) => { for (let i = 0; i < q; i++) s += CI((100 + m * w * Math.cos(i / q * 2 * Math.PI)).toFixed(1), (95 + m * w * Math.sin(i / q * 2 * Math.PI)).toFixed(1), (w * 0.97).toFixed(1), "#d08a52", { s: "#a8632f", sw: 0.7 }); });
        s += T(100, 205, "AWG " + AWG[p.w][0], { fs: 15, c: C.b });
        s += T(205, 45, "28 V en la fuente", { a: "start", fs: 12, c: C.m }) + R(205, 55, 170, 22, C.g) + T(205, 105, `${nf(Math.max(0, 28 - o.dv), 2)} V en el equipo`, { a: "start", fs: 12, c: C.m }) + R(205, 115, 170, 22, C.l) + R(205, 115, 170 * (1 - f * 0.6), 22, ok ? C.g : C.r);
        return s + T(290, 175, ok ? "✔ caída admisible" : "✖ caída excesiva", { c: ok ? C.g : C.r, fs: 14 });
      },
    },
    altatension: {
      params: [{ k: "P", l: "Potencia del equipo (kW)", min: 1, max: 20, step: 1, v: 5 }, { k: "V", l: "Tensión del sistema", opts: [["28 V", 28], ["115 V", 115], ["270 V", 270]], v: 0 }],
      calc: (p, P) => ({ I: p.P * 1000 / P.V, f: (28 / P.V) ** 2 * 100 }),
      out: [["I", "I = P / V", "A", 1], ["f", "Pérdidas I²R frente a 28 V (mismo cable)", "%", 1]],
      draw: (p, o, P) => {
        const w = Math.max(4, Math.min(46, Math.sqrt(o.I) * 1.8));
        return R(10, 50, 74, 90, "#eef0ff", { s: C.b }) + T(47, 90, P.V + " V", { fs: 17, c: C.b }) + T(47, 110, "generador", { fs: 10.5, c: C.m }) + R(84, 95 - w / 2, 200, w, "#d08a52", { rx: 2 }) + `<line x1="90" x2="280" y1="95" y2="95" stroke="#fff" stroke-width="2.5" stroke-dasharray="8 10" style="animation:flow .6s linear infinite"/>` + R(284, 50, 106, 90, "#fff6e0", { s: C.o }) + T(337, 90, p.P + " kW", { fs: 17, c: C.o }) + T(337, 110, "equipo", { fs: 10.5, c: C.m }) + T(184, 50, "grosor: cobre necesario", { fs: 11.5, c: C.m }) + bar(90, 182, 220, 16, o.f / 100, C.r, "Calor perdido en el cable");
      },
    },
    coax: {
      params: [{ k: "q", l: "Relación de diámetros D/d", min: 1.5, max: 8, step: 0.1, v: 6 }, { k: "e", l: "Dieléctrico εr", min: 1, max: 3, step: 0.1, v: 2.2 }, { k: "r", l: "Equipo conectado", opts: [["Aviónica de RF (50 Ω)", 50], ["Vídeo (75 Ω)", 75]], v: 0 }],
      calc: (p, P) => { const Z = 138 / Math.sqrt(p.e) * Math.log10(p.q), g = Math.abs((P.r - Z) / (P.r + Z)); return { Z, g, r: g < 0.02 ? "Adaptado: sin reflexiones" : g < 0.1 ? "Casi: algo de reflexión" : "Reflexiones: ROE alta" }; },
      out: [["Z", "Z₀ = (138/√εr) · log(D/d)", "Ω", 1], ["r", "Conexión"]],
      draw: (p, o) => {
        const D = 78, d = D / p.q, cx = 105, cy = 108, ok = o.g < 0.02;
        return CI(cx, cy, D + 13, "#3b4252") + CI(cx, cy, D + 5, "#d08a52") + CI(cx, cy, D, `hsl(45,60%,${96 - p.e * 8}%)`) + CI(cx, cy, d, "#d08a52", { s: "#a8632f" }) + T(cx, cy + 5, "d", { fs: 12 }) + T(cx, cy + D - 5, "D", { fs: 12 }) + T(305, 40, "señal que entra", { fs: 11.5, c: C.m }) + A(220, 62, 390, 62, C.g, 8) + T(305, 112, "señal que rebota", { fs: 11.5, c: C.m }) + (ok ? T(305, 140, "nada", { c: C.g }) : A(390, 134, 360 - Math.min(1, o.g * 3) * 140, 134, C.r, 3 + Math.min(8, o.g * 30))) + T(305, 190, nf(o.Z, 1) + " Ω", { fs: 24, c: ok ? C.g : C.k });
      },
    },
  });
})();
