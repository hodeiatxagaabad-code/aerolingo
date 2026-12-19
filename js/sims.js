// Simulaciones interactivas de la parte "Aprender" (estilo Brilliant).
// Cada simulación: params (deslizadores u opciones), calc(p) → salidas, out (qué salidas mostrar) y draw(p, o) → SVG 400×220.
// Las fórmulas y los datos salen de las tarjetas de las lecciones (y estas, de fuentes/).
(() => {
  const nf = (x, d = 2) => {
    if (!isFinite(x)) return "—";
    return (Math.round(x * 10 ** d) / 10 ** d).toLocaleString("es-ES", { maximumFractionDigits: d });
  };
  const C = { b: "#5b5bf0", o: "#f08c00", g: "#12a150", r: "#e5484d", k: "#16161d", m: "#6e6e7a", w: "#cfe6ff", l: "#e4e2dc", y: "#ffc94d", p: "#a855f7" };
  const g = 9.8;
  const rad = (d) => (d * Math.PI) / 180;
  const T = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 13}" fill="${o.c || C.k}" text-anchor="${o.a || "middle"}" font-weight="${o.w || 650}">${s}</text>`;
  const LN = (x1, y1, x2, y2, c = C.k, w = 2, x = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="${w}" stroke-linecap="round" ${x}/>`;
  const DASH = (x1, y1, x2, y2, c = C.m) => LN(x1, y1, x2, y2, c, 1.5, 'stroke-dasharray="5 4"');
  const R = (x, y, w, h, f, o = {}) => `<rect x="${x}" y="${y}" width="${Math.max(0, w)}" height="${Math.max(0, h)}" rx="${o.rx ?? 6}" fill="${f}" stroke="${o.s || "none"}" stroke-width="${o.sw || 1.5}" ${o.x || ""}/>`;
  const CI = (x, y, r, f, o = {}) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${o.s || "none"}" stroke-width="${o.sw || 1.5}" ${o.x || ""}/>`;
  const A = (x1, y1, x2, y2, c = C.b, w = 3) => {
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 3) return "";
    const a = Math.atan2(y2 - y1, x2 - x1), h = Math.min(11, L * 0.45);
    const bx = x2 - Math.cos(a) * h * 0.7, by = y2 - Math.sin(a) * h * 0.7;
    return LN(x1, y1, bx, by, c, w) + `<path d="M${x2},${y2} L${x2 - h * Math.cos(a - 0.42)},${y2 - h * Math.sin(a - 0.42)} L${x2 - h * Math.cos(a + 0.42)},${y2 - h * Math.sin(a + 0.42)}Z" fill="${c}"/>`;
  };
  const GROUND = (y, x1 = 10, x2 = 390) => LN(x1, y, x2, y, C.m, 2) + Array.from({ length: Math.floor((x2 - x1) / 14) }, (_, i) => LN(x1 + 6 + i * 14, y + 1, x1 + i * 14, y + 8, C.l, 1.5)).join("");
  const anim = (name, dur, extra = "") => `style="animation:${name} ${Math.max(0.08, dur)}s ${extra}"`;
  const rnd = (i) => { const x = Math.sin(i * 12.9898 + 78.233) * 43758.5453; return x - Math.floor(x); };
  const wave = (x0, x1, y, amp, lam, ph = 0) => {
    let d = ""; for (let x = x0; x <= x1; x += 3) d += (x === x0 ? "M" : "L") + x + "," + (y - amp * Math.sin(((x - x0) / lam) * 2 * Math.PI + ph)).toFixed(1);
    return d;
  };
  const gear = (cx, cy, z, r) => {
    const n = Math.max(6, z), ro = r, ri = r - 7; let d = "";
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * 2 * Math.PI, a1 = a0 + Math.PI / n * 0.5, a2 = a0 + Math.PI / n, a3 = a0 + Math.PI / n * 1.5;
      d += `${i ? "L" : "M"}${cx + ri * Math.cos(a0)},${cy + ri * Math.sin(a0)} L${cx + ro * Math.cos(a1)},${cy + ro * Math.sin(a1)} L${cx + ro * Math.cos(a2)},${cy + ro * Math.sin(a2)} L${cx + ri * Math.cos(a3)},${cy + ri * Math.sin(a3)} `;
    }
    return d + "Z";
  };
  const THERMO = (x, frac, c, lab, val) => {
    const top = 30, bot = 170, h = bot - top, f = Math.max(0, Math.min(1, frac));
    return R(x - 8, top, 16, h + 6, "#fff", { s: C.l, rx: 8 }) + R(x - 4, bot - h * f, 8, h * f + 8, c, { rx: 4 }) + CI(x, bot + 14, 13, c) + T(x, 18, lab, { c: C.m, fs: 12 }) + T(x, 208, val, { fs: 14 });
  };

  const SIMS = {
    // ---------- 2.1 Materia ----------
    atomo: {
      params: [
        { k: "p", l: "Protones", min: 1, max: 10, step: 1, v: 3 },
        { k: "n", l: "Neutrones", min: 0, max: 12, step: 1, v: 4 },
        { k: "e", l: "Electrones", min: 0, max: 12, step: 1, v: 3 },
      ],
      calc: (p) => {
        const q = p.p - p.e;
        return { Z: p.p, A: p.p + p.n, q, sym: ["H", "He", "Li", "Be", "B", "C", "N", "O", "F", "Ne"][p.p - 1], tipo: q === 0 ? "Átomo neutro" : q > 0 ? `Catión (+${q})` : `Anión (${q})` };
      },
      out: [["Z", "Número atómico Z"], ["A", "Número másico"], ["tipo", "Carga"]],
      draw: (p, o) => {
        const cx = 250, cy = 110; let s = "";
        [40, 66, 92].forEach((r) => (s += CI(cx, cy, r, "none", { s: C.l, sw: 1.5 })));
        const nuc = []; for (let i = 0; i < p.p; i++) nuc.push(C.r); for (let i = 0; i < p.n; i++) nuc.push("#9aa0aa");
        const ord = nuc.map((c, i) => [c, rnd(i + 1)]).sort((a, b) => a[1] - b[1]);
        ord.forEach(([c], i) => { const a = i * 2.4, r = 3.2 * Math.sqrt(i); s += CI(cx + r * Math.cos(a), cy + r * Math.sin(a), 5.2, c, { s: "#fff", sw: 1 }); });
        const shells = [[40, Math.min(p.e, 2)], [66, Math.min(Math.max(p.e - 2, 0), 8)], [92, Math.max(p.e - 10, 0)]];
        shells.forEach(([r, n], k) => {
          if (!n) return;
          let g2 = ""; for (let i = 0; i < n; i++) { const a = (i / n) * 2 * Math.PI; g2 += CI(cx + r * Math.cos(a), cy + r * Math.sin(a), 5, C.b); }
          s += `<g style="transform-origin:${cx}px ${cy}px;animation:spin ${6 + k * 3}s linear infinite">${g2}</g>`;
        });
        const qs = o.q === 0 ? "" : o.q > 0 ? `${o.q > 1 ? o.q : ""}+` : `${-o.q > 1 ? -o.q : ""}−`;
        s += `<text x="70" y="105" font-size="46" font-weight="800" fill="${C.k}" text-anchor="middle">${o.sym}</text>`;
        s += T(36, 70, o.A, { fs: 15, a: "start", c: C.m }) + T(36, 122, o.Z, { fs: 15, a: "start", c: C.m }) + (qs ? T(104, 72, qs, { fs: 18, c: o.q > 0 ? C.r : C.b, a: "start" }) : "");
        s += CI(30, 160, 5, C.r) + T(40, 164, "protón (+)", { a: "start", fs: 11.5, c: C.m }) + CI(30, 180, 5, "#9aa0aa") + T(40, 184, "neutrón (0)", { a: "start", fs: 11.5, c: C.m }) + CI(30, 200, 5, C.b) + T(40, 204, "electrón (−)", { a: "start", fs: 11.5, c: C.m });
        return s;
      },
    },
    estados: {
      params: [{ k: "t", l: "Temperatura del agua (°C, a 1 atm)", min: -40, max: 140, step: 1, v: 20 }],
      calc: (p) => ({ fase: p.t < 0 ? "Sólido (hielo)" : p.t === 0 ? "Fusión (0 °C)" : p.t < 100 ? "Líquido" : p.t === 100 ? "Ebullición (100 °C)" : "Gas (vapor)" }),
      out: [["fase", "Estado"]],
      draw: (p) => {
        let s = R(30, 20, 260, 180, "#f7fbff", { s: C.l, rx: 10 });
        const st = p.t < 0 ? 0 : p.t < 100 ? 1 : 2, n = 30;
        for (let i = 0; i < n; i++) {
          let x, y;
          if (st === 0) { x = 70 + (i % 6) * 36; y = 60 + Math.floor(i / 6) * 26; }
          else if (st === 1) { x = 50 + rnd(i) * 220; y = 120 + rnd(i + 50) * 70; }
          else { x = 45 + rnd(i) * 230; y = 35 + rnd(i + 50) * 150; }
          const amp = st === 0 ? 1.5 + Math.max(0, (p.t + 40) / 40) : st === 1 ? 6 : 16, dur = st === 2 ? 0.5 + rnd(i + 9) * 0.5 : 0.25 + rnd(i + 9) * 0.25;
          s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="9" fill="${st === 0 ? "#7cc4ff" : st === 1 ? "#4f9bff" : "#b9d8ff"}" stroke="#fff" stroke-width="1.5" style="--a:${amp}px;animation:jig ${dur.toFixed(2)}s ease-in-out ${(-rnd(i) * 1).toFixed(2)}s infinite alternate"/>`;
        }
        s += THERMO(345, (p.t + 40) / 180, p.t < 0 ? C.b : p.t < 100 ? C.o : C.r, "T", `${p.t} °C`);
        return s;
      },
    },
    latente: {
      params: [{ k: "q", l: "Calor aportado a 1 g de hielo a −20 °C (J)", min: 0, max: 3054, step: 2, v: 0 }],
      calc: (p) => {
        const q = p.q; let t, f;
        if (q <= 41.8) { t = -20 + q / 2.09; f = "Hielo calentándose"; }
        else if (q <= 375.8) { t = 0; f = `Fundiendo: ${Math.round(((q - 41.8) / 334) * 100)} % líquido`; }
        else if (q <= 793.8) { t = (q - 375.8) / 4.18; f = "Agua calentándose"; }
        else if (q < 3053.8) { t = 100; f = `Vaporizando: ${Math.round(((q - 793.8) / 2260) * 100)} % vapor`; }
        else { t = 100; f = "Todo vapor"; }
        return { t, tt: nf(t, 1) + " °C", f };
      },
      out: [["tt", "Temperatura"], ["f", "Qué pasa"]],
      draw: (p, o) => {
        const X = (q) => 50 + (q / 3054) * 330, Y = (t) => 180 - ((t + 20) / 120) * 150;
        let s = LN(50, 180, 385, 180, C.m) + LN(50, 20, 50, 180, C.m) + T(385, 198, "Q (J)", { a: "end", fs: 11, c: C.m }) + T(44, 26, "T", { a: "end", fs: 11, c: C.m });
        [[-20, "−20"], [0, "0"], [100, "100"]].forEach(([t, l]) => (s += DASH(50, Y(t), 385, Y(t), C.l) + T(44, Y(t) + 4, l, { a: "end", fs: 11, c: C.m })));
        const pts = [[0, -20], [41.8, 0], [375.8, 0], [793.8, 100], [3053.8, 100]];
        s += `<polyline points="${pts.map(([q, t]) => X(q) + "," + Y(t)).join(" ")}" fill="none" stroke="${C.l}" stroke-width="4"/>`;
        const done = pts.filter(([q]) => q <= p.q).concat([[p.q, o.t]]);
        s += `<polyline points="${done.map(([q, t]) => X(q) + "," + Y(t)).join(" ")}" fill="none" stroke="${C.o}" stroke-width="4" stroke-linejoin="round"/>`;
        s += CI(X(p.q), Y(o.t), 7, C.r, { s: "#fff", sw: 2 });
        s += T(X(208), Y(0) - 8, "fusión", { fs: 11, c: C.b }) + T(X(1900), Y(100) - 8, "vaporización (2260 J)", { fs: 11, c: C.b });
        return s;
      },
    },
    // ---------- 2.2 Mecánica ----------
    vectores: {
      params: [
        { k: "f1", l: "F₁ (N)", min: 0, max: 10, step: 0.5, v: 6 },
        { k: "f2", l: "F₂ (N)", min: 0, max: 10, step: 0.5, v: 8 },
        { k: "a", l: "Ángulo entre ellas (°)", min: 0, max: 180, step: 5, v: 30 },
      ],
      calc: (p) => {
        const rx = p.f1 + p.f2 * Math.cos(rad(p.a)), ry = p.f2 * Math.sin(rad(p.a));
        return { R: Math.hypot(rx, ry), rx, ry, ang: (Math.atan2(ry, rx) * 180) / Math.PI };
      },
      out: [["R", "Resultante R", "N", 2], ["ang", "Ángulo de R con F₁", "°", 0]],
      draw: (p, o) => {
        const ox = 170, oy = 185, k = 11;
        const x1 = ox + p.f1 * k, x2 = ox + p.f2 * k * Math.cos(rad(p.a)), y2 = oy - p.f2 * k * Math.sin(rad(p.a)), xr = ox + o.rx * k, yr = oy - o.ry * k;
        return DASH(x1, oy, xr, yr) + DASH(x2, y2, xr, yr) + A(ox, oy, xr, yr, C.g, 4) + A(ox, oy, x1, oy, C.b) + A(ox, oy, x2, y2, C.o) + CI(ox, oy, 5, C.k)
          + T(x1, oy + 18, "F₁", { c: C.b }) + T(x2 - 4, y2 - 8, "F₂", { c: C.o }) + T(xr + 8, yr - 6, "R", { c: C.g, a: "start", fs: 15 });
      },
    },
    palanca: {
      params: [
        { k: "w1", l: "Peso izquierdo (N)", min: 10, max: 120, step: 5, v: 60 },
        { k: "d1", l: "Distancia izquierda (m)", min: 0.5, max: 3, step: 0.25, v: 1 },
        { k: "w2", l: "Peso derecho (N)", min: 10, max: 120, step: 5, v: 30 },
        { k: "d2", l: "Distancia derecha (m)", min: 0.5, max: 3, step: 0.25, v: 1 },
      ],
      calc: (p) => { const m1 = p.w1 * p.d1, m2 = p.w2 * p.d2; return { m1, m2, eq: Math.abs(m1 - m2) < 0.01 ? "En equilibrio" : m1 > m2 ? "Gira a la izquierda" : "Gira a la derecha" }; },
      out: [["m1", "Momento izq. (N·m)", "", 1], ["m2", "Momento der. (N·m)", "", 1], ["eq", "Resultado"]],
      draw: (p, o) => {
        const cx = 200, cy = 140, k = 50, tilt = Math.max(-14, Math.min(14, ((o.m2 - o.m1) / Math.max(o.m1, o.m2)) * 14));
        const box = (x, w, c) => { const s = 18 + Math.sqrt(w) * 3; return R(x - s / 2, cy - 6 - s, s, s, c, { rx: 4 }) + T(x, cy - 12 - s, w + " N", { fs: 11, c: C.m }); };
        return `<g style="transform-origin:${cx}px ${cy}px;transform:rotate(${tilt}deg);transition:transform .4s">` + R(cx - 160, cy - 6, 320, 10, "#d9b77a", { rx: 3 }) + box(cx - p.d1 * k, p.w1, C.b) + box(cx + p.d2 * k, p.w2, C.o) + "</g>"
          + `<path d="M${cx},${cy + 4} L${cx - 18},${cy + 40} L${cx + 18},${cy + 40}Z" fill="${C.m}"/>` + GROUND(cy + 40, 120, 280)
          + T(90, 205, `d₁ = ${nf(p.d1)} m`, { fs: 12, c: C.b }) + T(310, 205, `d₂ = ${nf(p.d2)} m`, { fs: 12, c: C.o });
      },
    },
    prensa: {
      params: [
        { k: "f1", l: "Fuerza en el émbolo pequeño (N)", min: 10, max: 200, step: 5, v: 50 },
        { k: "a1", l: "Sección pequeña (cm²)", min: 5, max: 50, step: 5, v: 10 },
        { k: "a2", l: "Sección grande (cm²)", min: 50, max: 500, step: 10, v: 100 },
      ],
      calc: (p) => ({ P: p.f1 / p.a1, F2: (p.f1 * p.a2) / p.a1 }),
      out: [["P", "Presión (N/cm²)", "", 2], ["F2", "Fuerza en el grande", "N", 0]],
      draw: (p, o) => {
        const w1 = 14 + Math.sqrt(p.a1) * 3, w2 = 30 + Math.sqrt(p.a2) * 5, lift = Math.min(40, o.F2 / 30);
        let s = R(60, 70, w1, 120, C.w, { rx: 3 }) + R(220, 70, w2, 120, C.w, { rx: 3 }) + R(60, 160, 160 + w2, 30, C.w, { rx: 3 });
        s += R(60, 70, w1, 10, C.m, { rx: 2 }) + R(220, 70 - lift, w2, 10, C.m, { rx: 2 }) + (lift ? R(220, 80 - lift, w2, lift, C.w, { rx: 0 }) : "");
        s += A(60 + w1 / 2, 20, 60 + w1 / 2, 66, C.b) + T(60 + w1 / 2 + 14, 40, `F₁ = ${p.f1} N`, { a: "start", c: C.b, fs: 12 });
        s += A(220 + w2 / 2, 66 - lift, 220 + w2 / 2, Math.max(8, 20 - lift), C.g) + T(220 + w2 / 2, 210, `F₂ = ${nf(o.F2, 0)} N`, { c: C.g });
        return s;
      },
    },
    hidro: {
      params: [
        { k: "h", l: "Profundidad h (m)", min: 0, max: 10, step: 0.5, v: 3 },
        { k: "rho", l: "Densidad del líquido (kg/m³)", min: 500, max: 1500, step: 50, v: 1000 },
      ],
      calc: (p) => ({ P: (p.rho * g * p.h) / 1000 }),
      out: [["P", "Presión ρ·g·h", "kPa", 1]],
      draw: (p, o) => {
        const top = 30, y = top + p.h * 16;
        let s = R(60, top, 220, 170, `rgba(91,160,255,${0.15 + (p.rho - 500) / 2500})`, { s: C.b, rx: 4 }) + LN(60, top, 280, top, C.b, 2);
        for (let i = 1; i <= 10; i++) s += LN(282, top + i * 16, 290, top + i * 16, C.m, 1) + (i % 2 ? "" : T(296, top + i * 16 + 4, i + " m", { a: "start", fs: 10.5, c: C.m }));
        const L = 8 + o.P * 0.35;
        s += CI(170, y, 6, C.r) + A(170 - L - 8, y, 163, y, C.r, 2.5) + A(170 + L + 8, y, 177, y, C.r, 2.5) + A(170, y + L + 8, 170, y + 7, C.r, 2.5);
        s += T(170, y - 12, `${nf(o.P, 1)} kPa`, { c: C.r });
        return s;
      },
    },
    flotacion: {
      params: [{ k: "rho", l: "Densidad del objeto (kg/m³)", min: 100, max: 2000, step: 50, v: 700 }],
      calc: (p) => {
        const f = Math.min(1, p.rho / 1000);
        return { f: f * 100, est: p.rho < 1000 ? "Flota" : p.rho === 1000 ? "Ni flota ni se hunde" : "Se hunde" };
      },
      out: [["est", "Resultado"], ["f", "Parte sumergida", "%", 0]],
      draw: (p, o) => {
        const wl = 80, bh = 60, bw = 80, sub = (o.f / 100) * bh;
        const by = p.rho > 1000 ? 196 - bh : wl - (bh - sub);
        let s = R(60, wl, 280, 120, "rgba(91,160,255,.25)", { rx: 0 }) + LN(60, wl, 340, wl, C.b, 2) + R(56, 20, 4, 180, C.m, { rx: 1 }) + R(340, 20, 4, 180, C.m, { rx: 1 }) + R(56, 196, 288, 4, C.m, { rx: 1 });
        s += R(160, by, bw, bh, "#d9b77a", { s: "#a07a3e", rx: 4 }) + T(200, by + bh / 2 + 5, `${p.rho}`, { fs: 12 });
        const W = 14 + p.rho / 40, E = 14 + (o.f / 100) * 25;
        s += A(200, by + bh, 200, Math.min(215, by + bh + W), C.r) + A(218, by + bh, 218, by + bh - E - 20 < 0 ? 4 : by + bh - E - 20, C.g);
        s += T(186, Math.min(212, by + bh + W), "P", { c: C.r, a: "end" }) + T(232, by + 18, "E", { c: C.g, a: "start" }) + T(332, 190, "agua 1000 kg/m³", { a: "end", fs: 11, c: C.b });
        return s;
      },
    },
    mrua: {
      params: [
        { k: "v0", l: "Velocidad inicial v₀ (m/s)", min: 0, max: 30, step: 1, v: 10 },
        { k: "a", l: "Aceleración a (m/s²)", min: -3, max: 3, step: 0.5, v: 1 },
        { k: "t", l: "Tiempo t (s)", min: 0, max: 10, step: 0.5, v: 4 },
      ],
      calc: (p) => ({ x: p.v0 * p.t + 0.5 * p.a * p.t * p.t, v: p.v0 + p.a * p.t }),
      out: [["x", "Posición x = v₀t + ½at²", "m", 1], ["v", "Velocidad v = v₀ + at", "m/s", 1]],
      draw: (p, o) => {
        const X = (x) => 30 + Math.max(-20, Math.min(360, x * 0.8));
        let s = GROUND(170);
        for (let m = 0; m <= 450; m += 50) s += LN(X(m), 170, X(m), 176, C.m, 1.5) + T(X(m), 190, m, { fs: 10, c: C.m });
        const cx = X(o.x);
        s += R(cx - 22, 142, 44, 18, C.b, { rx: 6 }) + R(cx - 12, 132, 24, 12, C.b, { rx: 4 }) + CI(cx - 12, 162, 6, C.k) + CI(cx + 12, 162, 6, C.k);
        if (Math.abs(o.v) > 0.2) s += A(cx, 118, cx + Math.max(-60, Math.min(60, o.v * 2)), 118, C.o);
        // mini gráfica v–t
        const gx = 230, gy = 20, gw = 150, gh = 70, V = (v) => gy + gh / 2 - (v / 60) * gh;
        s += R(gx, gy, gw, gh, "#fff", { s: C.l, rx: 6 }) + LN(gx, V(0), gx + gw, V(0), C.l, 1) + T(gx + 6, gy + 13, "v–t", { a: "start", fs: 10.5, c: C.m });
        s += LN(gx, V(p.v0), gx + gw, V(p.v0 + p.a * 10), C.l, 2) + LN(gx, V(p.v0), gx + (p.t / 10) * gw, V(o.v), C.o, 3) + CI(gx + (p.t / 10) * gw, V(o.v), 4, C.o);
        return s;
      },
    },
    tiro: {
      params: [
        { k: "v0", l: "Velocidad inicial v₀ (m/s)", min: 10, max: 50, step: 1, v: 30 },
        { k: "a", l: "Ángulo de lanzamiento α (°)", min: 5, max: 85, step: 1, v: 30 },
      ],
      calc: (p) => ({ x: (p.v0 ** 2 * Math.sin(rad(2 * p.a))) / g, y: (p.v0 ** 2 * Math.sin(rad(p.a)) ** 2) / (2 * g), t: (2 * p.v0 * Math.sin(rad(p.a))) / g }),
      out: [["x", "Alcance", "m", 1], ["y", "Altura máxima", "m", 1], ["t", "Tiempo de vuelo", "s", 2]],
      draw: (p, o) => {
        const k = 1.35, ox = 25, oy = 195; let d = "";
        for (let i = 0; i <= 40; i++) { const t = (o.t * i) / 40, x = p.v0 * Math.cos(rad(p.a)) * t, y = p.v0 * Math.sin(rad(p.a)) * t - 0.5 * g * t * t; d += (i ? "L" : "M") + (ox + x * k).toFixed(1) + "," + (oy - y * k).toFixed(1); }
        let s = GROUND(oy) + `<path d="${d}" fill="none" stroke="${C.o}" stroke-width="3" stroke-dasharray="7 5"/>`;
        s += A(ox, oy, ox + Math.cos(rad(p.a)) * 45, oy - Math.sin(rad(p.a)) * 45, C.b) + CI(ox + o.x * k, oy, 5, C.r) + T(Math.min(370, ox + o.x * k), oy + 18, `${nf(o.x, 0)} m`, { c: C.r, fs: 12 });
        s += DASH(ox + (o.x * k) / 2, oy - o.y * k, ox + (o.x * k) / 2, oy) + T(ox + (o.x * k) / 2 + 6, oy - o.y * k - 6, `h = ${nf(o.y, 0)} m`, { a: "start", fs: 11.5, c: C.m });
        return s;
      },
    },
    circular: {
      params: [
        { k: "n", l: "Régimen n (rpm)", min: 0, max: 600, step: 10, v: 300 },
        { k: "r", l: "Radio r (m)", min: 0.1, max: 1, step: 0.05, v: 0.45 },
      ],
      calc: (p) => { const w = (2 * Math.PI * p.n) / 60, v = w * p.r; return { w, v, an: (v * v) / p.r }; },
      out: [["w", "ω = 2π·n/60", "rad/s", 1], ["v", "v = ω·r", "m/s", 1], ["an", "aₙ = v²/r", "m/s²", 0]],
      draw: (p) => {
        const cx = 125, cy = 110, rr = 20 + p.r * 80, dur = p.n ? Math.max(0.6, 60 / p.n * 4) : 0;
        let s = CI(cx, cy, rr, "#eef0ff", { s: C.b, sw: 2 }) + CI(cx, cy, 4, C.k);
        const rot = `<g style="transform-origin:${cx}px ${cy}px;${dur ? `animation:spin ${dur}s linear infinite` : ""}">` + LN(cx, cy, cx + rr, cy, C.m, 1.5) + CI(cx + rr, cy, 8, C.r) + A(cx + rr, cy, cx + rr, cy - 22 - p.n / 15, C.o) + A(cx + rr - 8, cy, cx + rr - 8 - Math.min(40, 6 + p.n / 12), cy, C.g, 2.5) + "</g>";
        s += rot + T(300, 70, "v (tangente)", { c: C.o, fs: 12 }) + T(300, 92, "aₙ (hacia el centro)", { c: C.g, fs: 12 }) + T(300, 150, "Animación ralentizada", { c: C.m, fs: 10.5 });
        return s;
      },
    },
    engranajes: {
      params: [
        { k: "z1", l: "Dientes del piñón motor Z₁", min: 8, max: 60, step: 1, v: 20 },
        { k: "z2", l: "Dientes de la rueda conducida Z₂", min: 8, max: 60, step: 1, v: 60 },
        { k: "n1", l: "Régimen del motor n₁ (rpm)", min: 100, max: 3000, step: 100, v: 1200 },
      ],
      calc: (p) => ({ n2: (p.n1 * p.z1) / p.z2, i: p.z1 / p.z2 }),
      out: [["n2", "n₂ = n₁·Z₁/Z₂", "rpm", 0], ["i", "Relación i = Z₁/Z₂", "", 2]],
      draw: (p, o) => {
        const r1 = 12 + p.z1 * 1.25, r2 = 12 + p.z2 * 1.25, cy = 110, c1 = 40 + r1 + 8, c2 = c1 + r1 + r2 - 6;
        const d1 = 12000 / p.n1 / 10, d2 = d1 * (p.z2 / p.z1);
        return `<g style="transform-origin:${c1}px ${cy}px;animation:spin ${d1}s linear infinite"><path d="${gear(c1, cy, p.z1, r1)}" fill="${C.b}"/>${CI(c1, cy, 5, "#fff")}</g>`
          + `<g style="transform-origin:${c2}px ${cy}px;animation:spin ${d2}s linear infinite reverse"><path d="${gear(c2, cy, p.z2, r2)}" fill="${C.o}"/>${CI(c2, cy, 5, "#fff")}</g>`
          + T(c1, 214, `${nf(p.n1, 0)} rpm`, { c: C.b, fs: 12 }) + T(Math.min(350, c2), 214, `${nf(o.n2, 0)} rpm`, { c: C.o, fs: 12 });
      },
    },
    plano: {
      params: [
        { k: "m", l: "Masa (kg)", min: 10, max: 100, step: 5, v: 50 },
        { k: "th", l: "Inclinación θ (°)", min: 0, max: 60, step: 1, v: 30 },
      ],
      calc: (p) => ({ F: p.m * g * Math.sin(rad(p.th)), P: p.m * g, N: p.m * g * Math.cos(rad(p.th)) }),
      out: [["P", "Peso m·g", "N", 0], ["F", "F = m·g·sen θ", "N", 0], ["N", "Normal m·g·cos θ", "N", 0]],
      draw: (p, o) => {
        const x0 = 40, y0 = 190, L = 300, a = rad(p.th), x1 = x0 + L * Math.cos(a), y1 = y0 - L * Math.sin(a);
        let s = `<path d="M${x0},${y0} L${x1},${y0} L${x1},${y1}Z" fill="#eef0ff" stroke="${C.b}" stroke-width="2"/>`;
        const bx = x0 + 0.6 * L * Math.cos(a), by = y0 - 0.6 * L * Math.sin(a), k = 0.12;
        s += `<g transform="rotate(${-p.th} ${bx} ${by})">` + R(bx - 22, by - 34, 44, 34, "#d9b77a", { s: "#a07a3e", rx: 4 }) + "</g>";
        const cx = bx + 17 * Math.sin(a), cy = by - 17 * Math.cos(a);
        s += A(cx, cy, cx, cy + o.P * k, C.r) + A(cx, cy, cx + o.F * k * Math.cos(a), cy - o.F * k * Math.sin(a), C.g) + T(cx + 6, cy + o.P * k, "P", { c: C.r, a: "start" }) + T(cx + o.F * k * Math.cos(a) + 8, cy - o.F * k * Math.sin(a), "F", { c: C.g, a: "start" });
        s += T(x0 + 50, y0 - 8, `θ = ${p.th}°`, { c: C.b, fs: 12 });
        return s;
      },
    },
    newton: {
      params: [
        { k: "F", l: "Fuerza F (N)", min: 0, max: 50, step: 1, v: 10 },
        { k: "m", l: "Masa m (kg)", min: 1, max: 20, step: 1, v: 5 },
      ],
      calc: (p) => ({ a: p.F / p.m }),
      out: [["a", "a = F / m", "m/s²", 2]],
      draw: (p, o) => {
        const sz = 22 + Math.cbrt(p.m) * 10; let s = GROUND(170);
        for (let t = 0; t <= 3; t++) { const x = 30 + 0.5 * o.a * t * t * 8; if (x > 360) break; s += R(x, 170 - sz, sz, sz, t === 3 ? "#d9b77a" : "rgba(217,183,122,.3)", { rx: 4, s: t === 3 ? "#a07a3e" : "none" }) + T(x + sz / 2, 192, `t=${t}s`, { fs: 10, c: C.m }); }
        s += A(20, 80, 20 + 20 + p.F * 3, 80, C.r, 4) + T(24, 70, `F = ${p.F} N`, { a: "start", c: C.r }) + T(24, 110, `masa = ${p.m} kg`, { a: "start", c: C.m, fs: 12 });
        return s;
      },
    },
    energia: {
      params: [
        { k: "m", l: "Masa (kg)", min: 1, max: 10, step: 1, v: 2 },
        { k: "h", l: "Altura inicial h (m)", min: 1, max: 20, step: 1, v: 10 },
        { k: "s", l: "Posición en la rampa (%)", min: 0, max: 100, step: 5, v: 0 },
      ],
      calc: (p) => { const E = p.m * g * p.h, Ec = E * (p.s / 100); return { E, Ep: E - Ec, Ec, v: Math.sqrt((2 * Ec) / p.m) }; },
      out: [["Ep", "Ep = m·g·h", "J", 0], ["Ec", "Ec = ½·m·v²", "J", 0], ["v", "Velocidad", "m/s", 1]],
      draw: (p, o) => {
        const H = 20 + p.h * 7.5, x0 = 30, x1 = 260, yb = 190, yt = yb - H;
        const Y = (u) => yt + (yb - yt) * (1 - Math.cos(u * Math.PI)) / 2, X = (u) => x0 + (x1 - x0) * u;
        let d = ""; for (let i = 0; i <= 30; i++) d += (i ? "L" : "M") + X(i / 30).toFixed(1) + "," + Y(i / 30).toFixed(1);
        let s = GROUND(yb, 10, 270) + `<path d="${d}" fill="none" stroke="${C.m}" stroke-width="3"/>` + CI(X(p.s / 100), Y(p.s / 100) - 9, 9, C.r);
        const bh = (v) => (v / o.E) * 150;
        s += R(300, yb - bh(o.Ep), 32, bh(o.Ep), C.b, { rx: 3 }) + R(344, yb - bh(o.Ec), 32, bh(o.Ec), C.o, { rx: 3 }) + T(316, 208, "Ep", { c: C.b }) + T(360, 208, "Ec", { c: C.o });
        return s;
      },
    },
    choque: {
      params: [
        { k: "m1", l: "Masa del carro 1 (kg)", min: 1, max: 10, step: 1, v: 2 },
        { k: "v1", l: "Velocidad del carro 1 (m/s)", min: 0, max: 10, step: 0.5, v: 6 },
        { k: "m2", l: "Masa del carro 2, parado (kg)", min: 1, max: 10, step: 1, v: 2 },
      ],
      calc: (p) => { const P = p.m1 * p.v1, v = P / (p.m1 + p.m2); return { P, v, Ec0: 0.5 * p.m1 * p.v1 ** 2, Ec1: 0.5 * (p.m1 + p.m2) * v * v }; },
      out: [["P", "Cantidad de movimiento (antes = después)", "kg·m/s", 1], ["v", "Velocidad tras el choque (juntos)", "m/s", 2], ["Ec1", "Ec después del choque", "J", 1]],
      draw: (p, o) => {
        const cart = (x, y, m, c) => { const w = 26 + m * 4; return R(x, y - 26, w, 22, c, { rx: 4 }) + CI(x + 8, y - 2, 5, C.k) + CI(x + w - 8, y - 2, 5, C.k) + T(x + w / 2, y - 11, m + " kg", { fs: 10.5, c: "#fff" }); };
        let s = T(12, 22, "Antes", { a: "start", c: C.m, fs: 12 }) + GROUND(90) + cart(40, 88, p.m1, C.b) + A(40 + 26 + p.m1 * 4 + 4, 70, 40 + 26 + p.m1 * 4 + 10 + p.v1 * 6, 70, C.o, 2.5) + cart(240, 88, p.m2, C.p);
        s += T(12, 122, `Después (choque inelástico, Ec inicial = ${nf(o.Ec0, 1)} J)`, { a: "start", c: C.m, fs: 12 }) + GROUND(190) + cart(200, 188, p.m1, C.b) + cart(200 + 26 + p.m1 * 4, 188, p.m2, C.p);
        s += A(200 + 52 + (p.m1 + p.m2) * 4 + 6, 172, 200 + 52 + (p.m1 + p.m2) * 4 + 12 + o.v * 6, 172, C.o, 2.5);
        return s;
      },
    },
    rozamiento: {
      params: [
        { k: "P", l: "Peso del bloque (N)", min: 10, max: 200, step: 5, v: 50 },
        { k: "mu", l: "Coeficiente μ", min: 0, max: 1, step: 0.05, v: 0.2 },
        { k: "F", l: "Fuerza aplicada F (N)", min: 0, max: 100, step: 1, v: 5 },
      ],
      calc: (p) => { const max = p.mu * p.P, Fr = Math.min(p.F, max); return { max, Fr, est: p.F > max ? "Se mueve" : "No se mueve (Fr = F)" }; },
      out: [["max", "Fr máx = μ·N", "N", 1], ["Fr", "Rozamiento actual", "N", 1], ["est", "Resultado"]],
      draw: (p, o) => {
        const mv = p.F > o.max; let s = GROUND(160);
        s += `<g ${mv ? 'style="animation:slide 1.2s ease-in infinite"' : ""}>` + R(150, 110, 90, 50, "#d9b77a", { s: "#a07a3e", rx: 4 }) + "</g>";
        s += A(240, 135, 240 + 10 + p.F * 1.2, 135, C.b) + A(150, 155, 150 - 10 - o.Fr * 1.2, 155, C.r) + A(195, 160, 195, 168 + p.P * 0.2, C.m, 2) + A(195, 110, 195, 100 - p.P * 0.2, C.g, 2);
        s += T(250 + p.F * 1.2, 125, "F", { c: C.b, a: "start" }) + T(140 - o.Fr * 1.2, 150, "Fr", { c: C.r, a: "end" }) + T(205, 92 - p.P * 0.2, "N", { c: C.g, a: "start" }) + T(205, 190 + p.P * 0.2 > 215 ? 212 : 190 + p.P * 0.2, "P", { c: C.m, a: "start" });
        return s;
      },
    },
    venturi: {
      params: [
        { k: "v1", l: "Velocidad en la entrada V₁ (m/s)", min: 5, max: 50, step: 1, v: 10 },
        { k: "r", l: "Relación de secciones A₁/A₂", min: 1, max: 4, step: 0.1, v: 2 },
      ],
      calc: (p) => { const v2 = p.v1 * p.r; return { v2, dp: 0.5 * 1.2 * (v2 * v2 - p.v1 * p.v1) }; },
      out: [["v2", "V₂ = V₁·A₁/A₂", "m/s", 1], ["dp", "Caída de presión estática (aire, ρ = 1,2)", "Pa", 0]],
      draw: (p, o) => {
        const h1 = 70, h2 = h1 / p.r, cy = 140, xa = 20, xb = 130, xc = 270, xd = 380;
        const top = `M${xa},${cy - h1 / 2} L${xb - 30},${cy - h1 / 2} L${xb + 20},${cy - h2 / 2} L${xc - 20},${cy - h2 / 2} L${xc + 30},${cy - h1 / 2} L${xd},${cy - h1 / 2}`;
        const bot = `L${xd},${cy + h1 / 2} L${xc + 30},${cy + h1 / 2} L${xc - 20},${cy + h2 / 2} L${xb + 20},${cy + h2 / 2} L${xb - 30},${cy + h1 / 2} L${xa},${cy + h1 / 2}Z`;
        let s = `<path d="${top} ${bot}" fill="#e6f1ff" stroke="${C.b}" stroke-width="2"/>`;
        const dur1 = 30 / p.v1, dur2 = dur1 / p.r;
        s += `<line x1="${xa}" y1="${cy}" x2="${xb - 30}" y2="${cy}" stroke="${C.b}" stroke-width="2.5" stroke-dasharray="8 10" style="animation:flow ${dur1}s linear infinite"/>`;
        s += `<line x1="${xb + 20}" y1="${cy}" x2="${xc - 20}" y2="${cy}" stroke="${C.r}" stroke-width="2.5" stroke-dasharray="8 10" style="animation:flow ${dur2}s linear infinite"/>`;
        s += `<line x1="${xc + 30}" y1="${cy}" x2="${xd}" y2="${cy}" stroke="${C.b}" stroke-width="2.5" stroke-dasharray="8 10" style="animation:flow ${dur1}s linear infinite"/>`;
        const hp1 = 80, hp2 = Math.max(4, hp1 - o.dp / 15);
        const tube = (x, hgt, yb) => R(x - 6, yb - 90, 12, 90, "#fff", { s: C.m, rx: 2, sw: 1.2 }) + R(x - 4, yb - hgt, 8, hgt, C.b, { rx: 1 });
        s += tube(70, hp1, cy - h1 / 2) + tube(200, hp2, cy - h2 / 2) + T(70, cy + h1 / 2 + 16, `V₁ ${nf(p.v1, 0)}`, { fs: 11.5, c: C.b }) + T(200, cy + h2 / 2 + 16, `V₂ ${nf(o.v2, 0)}`, { fs: 11.5, c: C.r });
        return s;
      },
    },
    // ---------- 2.3 Termodinámica ----------
    escalas: {
      params: [{ k: "c", l: "Temperatura (°C)", min: -50, max: 150, step: 1, v: 20 }],
      calc: (p) => ({ K: p.c + 273.15, F: (p.c * 9) / 5 + 32 }),
      out: [["K", "Kelvin (°C + 273,15)", "K", 2], ["F", "Fahrenheit (°C·9/5 + 32)", "°F", 1]],
      draw: (p, o) => {
        const f = (p.c + 50) / 200;
        return THERMO(90, f, C.r, "Celsius", `${p.c} °C`) + THERMO(200, f, C.p, "Kelvin", `${nf(o.K, 2)} K`) + THERMO(310, f, C.o, "Fahrenheit", `${nf(o.F, 1)} °F`);
      },
    },
    calor: {
      params: [
        { k: "mat", l: "Sustancia", opts: [["Agua", 4.18], ["Aluminio", 0.89], ["Cobre", 0.39]], v: 0 },
        { k: "m", l: "Masa m (kg)", min: 0.5, max: 10, step: 0.5, v: 2 },
        { k: "dt", l: "Aumento de temperatura ΔT (°C)", min: 1, max: 50, step: 1, v: 10 },
      ],
      calc: (p, P) => ({ c: P.mat, Q: p.m * P.mat * p.dt }),
      out: [["c", "Calor específico c", "kJ/kg·K", 2], ["Q", "Q = m·c·ΔT", "kJ", 1]],
      draw: (p, o, P, prm) => {
        const mats = prm[0].opts, mx = Math.max(...mats.map((x) => x[1])) * p.m * p.dt; let s = T(20, 24, "Calor necesario con la misma m y ΔT", { a: "start", fs: 12, c: C.m });
        mats.forEach(([n, c], i) => { const q = p.m * c * p.dt, w = (q / mx) * 205, y = 50 + i * 52; s += T(20, y + 21, n, { a: "start", fs: 12.5, c: i === p.mat ? C.k : C.m }) + R(105, y, w, 30, i === p.mat ? C.o : C.l, { rx: 6 }) + T(110 + w, y + 20, `${nf(q, 1)} kJ`, { a: "start", fs: 12, c: i === p.mat ? C.o : C.m }); });
        return s;
      },
    },
    dilatacion: {
      params: [
        { k: "L", l: "Longitud inicial L₀ del cable de aluminio (m)", min: 1, max: 50, step: 1, v: 30 },
        { k: "dt", l: "Calentamiento ΔT (°C)", min: 0, max: 100, step: 5, v: 40 },
      ],
      calc: (p) => ({ dL: 24e-6 * p.L * p.dt * 100 }),
      out: [["dL", "ΔL = α·L₀·ΔT (α = 24·10⁻⁶ /°C)", "cm", 2]],
      draw: (p, o) => {
        const w = 60 + p.L * 5, ex = o.dL * 4;
        return T(20, 40, "Frío", { a: "start", c: C.b, fs: 12 }) + R(20, 50, w, 22, "#c9ced6", { rx: 4 }) + T(20, 110, "Caliente", { a: "start", c: C.r, fs: 12 }) + R(20, 120, w + ex, 22, "#f3b3a8", { rx: 4 })
          + DASH(20 + w, 44, 20 + w, 160) + (ex > 6 ? A(20 + w, 160, 20 + w + ex, 160, C.r, 2) : "") + T(Math.min(380, 20 + w + ex / 2), 180, `ΔL = ${nf(o.dL, 2)} cm`, { c: C.r }) + T(200, 210, "(alargamiento exagerado ×40 para verlo)", { c: C.m, fs: 10.5 });
      },
    },
    gas: {
      params: [
        { k: "pr", l: "Proceso", opts: [["Boyle (T cte)", 0], ["Gay-Lussac (P cte)", 1], ["Charles (V cte)", 2]], v: 0 },
        { k: "V", l: "Volumen V₂ (L)", min: 0.25, max: 2, step: 0.05, v: 1, show: (p) => p.pr === 0 },
        { k: "T", l: "Temperatura T₂ (K)", min: 150, max: 600, step: 10, v: 300, show: (p) => p.pr !== 0 },
      ],
      calc: (p) => {
        if (p.pr === 0) return { P: 1 / p.V, V: p.V, T: 300 };
        if (p.pr === 1) return { P: 1, V: p.T / 300, T: p.T };
        return { P: p.T / 300, V: 1, T: p.T };
      },
      out: [["P", "Presión", "atm", 2], ["V", "Volumen", "L", 2], ["T", "Temperatura", "K", 0]],
      draw: (p, o) => {
        const bx = 60, bw = 150, by = 200, hh = 40 + o.V * 70, py = by - hh;
        let s = R(bx, 15, bw, by - 15, "#fff", { s: C.m, rx: 4 }) + R(bx + 3, py, bw - 6, hh - 3, "#f2e9ff", { rx: 2 }) + R(bx + 3, py - 12, bw - 6, 12, C.m, { rx: 2 }) + R(bx + bw / 2 - 4, 5, 8, py - 17, C.m, { rx: 2 });
        const sp = 1.6 / Math.sqrt(o.T / 300);
        for (let i = 0; i < 14; i++) s += `<circle cx="${(bx + 15 + rnd(i) * (bw - 30)).toFixed(1)}" cy="${(py + 10 + rnd(i + 30) * (hh - 25)).toFixed(1)}" r="5" fill="${C.p}" style="--a:${Math.min(12, hh / 8)}px;animation:jig ${(sp * (0.25 + rnd(i + 7) * 0.2)).toFixed(2)}s ease-in-out infinite alternate"/>`;
        const gx = 310, gy = 100, ang = -120 + Math.min(4, o.P) * 60;
        s += CI(gx, gy, 52, "#fff", { s: C.m, sw: 2 }) + [0, 1, 2, 3, 4].map((v) => { const a = rad(-210 + v * 60); return T(gx + 38 * Math.cos(a), gy + 38 * Math.sin(a) + 4, v, { fs: 11, c: C.m }); }).join("");
        s += `<g style="transform-origin:${gx}px ${gy}px;transform:rotate(${ang}deg);transition:transform .3s">${LN(gx, gy, gx, gy - 40, C.r, 3)}</g>` + CI(gx, gy, 5, C.k) + T(gx, gy + 30, "atm", { fs: 11, c: C.m }) + T(gx, 185, `T = ${nf(o.T, 0)} K`, { c: o.T > 300 ? C.r : C.b });
        return s;
      },
    },
    carnot: {
      params: [
        { k: "t1", l: "Foco caliente T₁ (K)", min: 300, max: 1500, step: 50, v: 800 },
        { k: "t2", l: "Foco frío T₂ (K)", min: 200, max: 600, step: 50, v: 400 },
      ],
      calc: (p) => ({ eta: p.t2 >= p.t1 ? 0 : (1 - p.t2 / p.t1) * 100 }),
      out: [["eta", "η = 1 − T₂/T₁", "%", 1]],
      draw: (p, o) => {
        const W = (o.eta / 100) * 40, Q2 = 40 - W;
        let s = R(120, 10, 160, 34, "#ffd9d2", { s: C.r, rx: 8 }) + T(200, 32, `Foco caliente ${p.t1} K`, { c: C.r, fs: 12.5 });
        s += R(120, 176, 160, 34, "#d9e6ff", { s: C.b, rx: 8 }) + T(200, 198, `Foco frío ${p.t2} K`, { c: C.b, fs: 12.5 });
        s += R(180, 44, 40, 40, C.r, { rx: 0 }) + CI(200, 110, 30, "#fff", { s: C.k, sw: 2 }) + T(200, 114, "motor", { fs: 11.5 });
        if (W > 0.5) s += R(230, 110 - W / 2, 101, W, C.g, { rx: 0 }) + `<path d="M330,${110 - W / 2 - 6} L352,110 L330,${110 + W / 2 + 6}Z" fill="${C.g}"/>` + T(340, 92 - W / 2, `W = ${nf(o.eta, 0)} %`, { c: C.g, fs: 12.5 });
        if (Q2 > 0.5) s += R(200 - Q2 / 2, 138, Q2, 38, C.b, { rx: 0 });
        s += T(222, 66, "Q₁ = 100 %", { a: "start", fs: 11.5, c: C.r }) + T(222, 162, `Q₂ = ${nf(100 - o.eta, 0)} %`, { a: "start", fs: 11.5, c: C.b });
        return s;
      },
    },
    // ---------- 2.4 Óptica ----------
    reflexion: {
      params: [{ k: "a", l: "Ángulo de incidencia (°)", min: 0, max: 85, step: 1, v: 35 }],
      calc: (p) => ({ r: p.a }),
      out: [["r", "Ángulo de reflexión", "°", 0]],
      draw: (p) => {
        const cx = 200, cy = 170, L = 150, a = rad(p.a);
        let s = R(40, cy, 320, 10, "#c9ced6", { rx: 2 }) + Array.from({ length: 22 }, (_, i) => LN(46 + i * 14, cy + 10, 40 + i * 14, cy + 18, C.l, 1.5)).join("") + DASH(cx, cy, cx, 20);
        s += A(cx - L * Math.sin(a), cy - L * Math.cos(a), cx, cy, C.o) + A(cx, cy, cx + L * Math.sin(a), cy - L * Math.cos(a), C.r);
        s += T(cx - 28, cy - 50, `${p.a}°`, { c: C.o }) + T(cx + 28, cy - 50, `${p.a}°`, { c: C.r }) + T(cx, 14, "normal", { c: C.m, fs: 11 });
        return s;
      },
    },
    snell: {
      params: [
        { k: "m1", l: "Medio de arriba (incidente)", opts: [["Aire", 1.0003], ["Agua", 1.333], ["Vidrio", 1.52], ["Diamante", 2.4173]], v: 2 },
        { k: "m2", l: "Medio de abajo", opts: [["Aire", 1.0003], ["Agua", 1.333], ["Vidrio", 1.52], ["Diamante", 2.4173]], v: 0 },
        { k: "a", l: "Ángulo de incidencia α (°)", min: 0, max: 89, step: 1, v: 30 },
      ],
      calc: (p, P) => {
        const s = (P.m1 * Math.sin(rad(p.a))) / P.m2, crit = P.m1 > P.m2 ? (Math.asin(P.m2 / P.m1) * 180) / Math.PI : NaN;
        return { n1: P.m1, n2: P.m2, b: s <= 1 ? (Math.asin(s) * 180) / Math.PI : NaN, crit, tir: s > 1 ? "¡Reflexión total interna!" : "Se refracta" };
      },
      out: [["b", "Ángulo refractado β", "°", 1], ["crit", "Ángulo crítico", "°", 1], ["tir", "Resultado"]],
      draw: (p, o) => {
        const cx = 200, cy = 110, L = 110, a = rad(p.a), sh = (n) => `rgba(91,91,240,${(n - 1) / 2.2 + 0.04})`;
        let s = R(20, 10, 360, 100, sh(o.n1), { rx: 0 }) + R(20, 110, 360, 100, sh(o.n2), { rx: 0 }) + DASH(cx, 12, cx, 208);
        s += T(28, 28, `n₁ = ${nf(o.n1, 3)}`, { a: "start", fs: 12 }) + T(28, 202, `n₂ = ${nf(o.n2, 3)}`, { a: "start", fs: 12 });
        s += A(cx - L * Math.sin(a), cy - L * Math.cos(a), cx, cy, C.o, 3);
        const tir = isNaN(o.b);
        s += A(cx, cy, cx + L * Math.sin(a), cy - L * Math.cos(a), tir ? C.r : "rgba(229,72,77,.3)", tir ? 3 : 2);
        if (!tir) { const b = rad(o.b); s += A(cx, cy, cx + L * Math.sin(b), cy + L * Math.cos(b), C.g, 3); }
        return s;
      },
    },
    // ---------- 2.5 Ondas y sonido ----------
    muelle: {
      params: [
        { k: "m", l: "Masa m (kg)", min: 0.1, max: 2, step: 0.1, v: 0.2 },
        { k: "k", l: "Constante del muelle k (N/m)", min: 1, max: 50, step: 1, v: 5 },
      ],
      calc: (p) => { const T = 2 * Math.PI * Math.sqrt(p.m / p.k); return { T, f: 1 / T }; },
      out: [["T", "T = 2π·√(m/k)", "s", 2], ["f", "Frecuencia", "Hz", 2]],
      draw: (p, o) => {
        let z = "M200,22"; for (let i = 1; i <= 12; i++) z += ` L${200 + (i % 2 ? 14 : -14)},${22 + i * 6.5}`; z += " L200,104";
        const d = o.T / 2, sz = 26 + p.m * 14;
        return R(130, 10, 140, 12, C.m, { rx: 2 }) + `<g style="transform-origin:200px 22px;animation:sprg ${d}s ease-in-out infinite alternate"><path d="${z}" fill="none" stroke="${C.b}" stroke-width="2.5"/></g>`
          + `<g style="animation:simbob ${d}s ease-in-out infinite alternate">${R(200 - sz / 2, 104, sz, sz, C.o, { rx: 5 })}</g>` + T(320, 110, `T = ${nf(o.T, 2)} s`, { c: C.o, fs: 15 }) + T(320, 132, "(tiempo real)", { c: C.m, fs: 10.5 });
      },
    },
    pendulo: {
      params: [
        { k: "L", l: "Longitud L (m)", min: 0.1, max: 4, step: 0.05, v: 1 },
        { k: "g", l: "Lugar", opts: [["Tierra (g = 9,8)", 9.8], ["Luna (g/6)", 9.8 / 6]], v: 0 },
      ],
      calc: (p, P) => { const T = 2 * Math.PI * Math.sqrt(p.L / P.g); return { T, f: 1 / T }; },
      out: [["T", "T = 2π·√(L/g)", "s", 2], ["f", "Frecuencia", "Hz", 2]],
      draw: (p, o) => {
        const len = 30 + p.L * 40, d = o.T / 2;
        return R(150, 8, 100, 8, C.m, { rx: 2 }) + DASH(200, 16, 200, 16 + len + 14, C.l)
          + `<g style="transform-origin:200px 16px;animation:swing ${d}s ease-in-out infinite alternate">${LN(200, 16, 200, 16 + len, C.k, 2)}${CI(200, 16 + len, 11, C.o)}</g>`
          + T(330, 100, `T = ${nf(o.T, 2)} s`, { c: C.o, fs: 15 }) + T(330, 122, "(tiempo real)", { c: C.m, fs: 10.5 });
      },
    },
    onda: {
      params: [
        { k: "f", l: "Frecuencia f (Hz)", min: 10, max: 500, step: 10, v: 170 },
        { k: "l", l: "Longitud de onda λ (m)", min: 0.5, max: 4, step: 0.1, v: 2 },
      ],
      calc: (p) => ({ v: p.f * p.l, T: 1 / p.f }),
      out: [["v", "v = λ·f", "m/s", 0], ["T", "Periodo T = 1/f", "s", 4]],
      draw: (p) => {
        const lam = p.l * 45;
        return `<g style="animation:wv 1.6s linear infinite;--w:${lam}px"><path d="${wave(-lam * 2, 420, 100, 45, lam)}" fill="none" stroke="${C.b}" stroke-width="3"/></g>`
          + LN(30, 165, 30 + lam, 165, C.o, 2) + LN(30, 159, 30, 171, C.o, 2) + LN(30 + lam, 159, 30 + lam, 171, C.o, 2) + T(30 + lam / 2, 188, `λ = ${nf(p.l, 1)} m`, { c: C.o });
      },
    },
    interferencia: {
      params: [
        { k: "a1", l: "Amplitud onda 1", min: 0, max: 1, step: 0.1, v: 1 },
        { k: "a2", l: "Amplitud onda 2", min: 0, max: 1, step: 0.1, v: 1 },
        { k: "ph", l: "Desfase (°)", min: 0, max: 360, step: 15, v: 0 },
      ],
      calc: (p) => ({ A: Math.sqrt(Math.max(0, p.a1 ** 2 + p.a2 ** 2 + 2 * p.a1 * p.a2 * Math.cos(rad(p.ph)))) }),
      out: [["A", "Amplitud resultante", "", 2]],
      draw: (p, o) => {
        const sum = (x0, x1, y) => { let d = ""; for (let x = x0; x <= x1; x += 3) { const u = ((x - x0) / 90) * 2 * Math.PI; d += (x === x0 ? "M" : "L") + x + "," + (y - 18 * (p.a1 * Math.sin(u) + p.a2 * Math.sin(u + rad(p.ph)))).toFixed(1); } return d; };
        return T(14, 38, "1", { c: C.b }) + `<path d="${wave(30, 390, 35, 18 * p.a1, 90)}" fill="none" stroke="${C.b}" stroke-width="2.5"/>`
          + T(14, 93, "2", { c: C.o }) + `<path d="${wave(30, 390, 90, 18 * p.a2, 90, rad(p.ph))}" fill="none" stroke="${C.o}" stroke-width="2.5"/>`
          + LN(30, 125, 390, 125, C.l, 1) + T(14, 170, "Σ", { c: C.g }) + `<path d="${sum(30, 390, 168)}" fill="none" stroke="${C.g}" stroke-width="3.5"/>`;
      },
    },
    sonido: {
      params: [
        { k: "md", l: "Medio", opts: [["Aire 0 °C", 331.6], ["Aire 20 °C", 344], ["Hidrógeno 0 °C", 1280], ["Agua 20 °C", 1484], ["Cobre", 3580], ["Acero", 5050], ["Vidrio", 5200]], v: 1 },
        { k: "d", l: "Distancia (m)", min: 100, max: 5000, step: 100, v: 1000 },
      ],
      calc: (p, P) => ({ v: P.md, t: p.d / P.md }),
      out: [["v", "Velocidad del sonido", "m/s", 1], ["t", "Tiempo en recorrer la distancia", "s", 3]],
      draw: (p, o, P, prm) => {
        let s = "";
        prm[0].opts.forEach(([n, v], i) => { const y = 14 + i * 29, w = (v / 5200) * 215, on = i === p.md; s += T(110, y + 15, n, { a: "end", fs: 11.5, c: on ? C.k : C.m }) + R(118, y, w, 20, on ? C.b : C.l, { rx: 5 }) + T(124 + w, y + 15, nf(v, 0), { a: "start", fs: 11, c: on ? C.b : C.m }); });
        return s;
      },
    },
    decibel: {
      params: [{ k: "e", l: "Intensidad I = 10^x W/m² (elige x)", min: -12, max: 2, step: 1, v: -6 }],
      calc: (p) => ({ I: "10^" + p.e + " W/m²", b: 10 * (p.e + 12) }),
      out: [["b", "β = 10·log(I/I₀)", "dB", 0]],
      draw: (p, o) => {
        const Y = (db) => 200 - (db / 140) * 180;
        let s = R(120, Y(140), 36, 180, "#f1efe9", { rx: 8 }) + R(120, Y(o.b), 36, 200 - Y(o.b), o.b >= 120 ? C.r : o.b > 100 ? C.o : C.g, { rx: 8 });
        [[0, "0 dB: umbral de audición"], [10, "< 10 dB: difícilmente audible"], [100, "> 100 dB: molesto"], [120, "120 dB: umbral de dolor"], [140, "140 dB: dolor agudo"]].forEach(([d, l]) => (s += LN(160, Y(d), 172, Y(d), C.m, 1.5) + T(178, Y(d) + 4, l, { a: "start", fs: 11.5, c: o.b >= d ? C.k : C.m })));
        s += T(80, Y(o.b) + 5, `${o.b} dB`, { c: C.k, fs: 16, a: "end" });
        return s;
      },
    },
    doppler: {
      params: [
        { k: "u", l: "Velocidad del emisor hacia el observador (m/s)", min: -300, max: 300, step: 10, v: 100 },
        { k: "f", l: "Frecuencia emitida f (Hz)", min: 200, max: 1000, step: 50, v: 500 },
      ],
      calc: (p) => ({ f2: (340 / (340 - p.u)) * p.f }),
      out: [["f2", "Frecuencia que oye (vs = 340 m/s)", "Hz", 0]],
      draw: (p, o) => {
        const sx = 170, cy = 110, step = 24, du = (p.u / 340) * step; let s = "";
        for (let k = 6; k >= 1; k--) s += CI(sx - du * k, cy, step * k, "none", { s: `rgba(91,91,240,${0.25 + 0.1 * (6 - k)})`, sw: 2 });
        s += CI(sx, cy, 9, C.o) + (Math.abs(p.u) > 5 ? A(sx, cy - 20, sx + Math.sign(p.u) * (12 + Math.abs(p.u) / 8), cy - 20, C.o, 2.5) : "");
        s += `<g transform="translate(360 ${cy})">${CI(0, -14, 7, C.k)}${LN(0, -7, 0, 12, C.k, 2.5)}${LN(0, 12, -6, 24, C.k, 2.5)}${LN(0, 12, 6, 24, C.k, 2.5)}</g>` + T(360, 160, "oyente", { fs: 11, c: C.m });
        s += T(200, 210, p.u > 0 ? "Se acerca: más agudo" : p.u < 0 ? "Se aleja: más grave" : "Quieto: misma frecuencia", { c: p.u > 0 ? C.r : p.u < 0 ? C.b : C.m, fs: 12.5 });
        return s;
      },
    },
  };

  window.SIMS = SIMS;
  window.SIMFMT = nf;
  window.SIMKIT = { nf, C, rad, T, LN, DASH, R, CI, A, GROUND, rnd, gear }; // lo usa js/sims-m6.js
})();
