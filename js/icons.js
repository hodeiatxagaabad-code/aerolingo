// Iconos propios en SVG: ilustraciones planas con contorno (capítulos) e iconos de trazo (interfaz).
(() => {
  const INK = "#16161d", S = `stroke="${INK}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"`;
  const C = { accent: "#5b5bf0", lav: "#c9c3ff", sky: "#8fd0ff", yel: "#ffc94d", cor: "#ff8a65", grn: "#5fd3a0", mtl: "#dfe3ec", wht: "#ffffff" };

  function gear(cx, cy, ro, ri, n) {
    let d = "";
    for (let i = 0; i < n * 2; i++) {
      const a0 = (Math.PI * i) / n, a1 = (Math.PI * (i + 1)) / n, r = i % 2 ? ri : ro;
      const p = (a, rr) => `${(cx + rr * Math.cos(a)).toFixed(2)} ${(cy + rr * Math.sin(a)).toFixed(2)}`;
      d += (i ? "L" : "M") + p(a0 + 0.08, r) + "L" + p(a1 - 0.08, r);
    }
    return d + "Z";
  }

  const ILL = {
    // 2.1 Materia: átomo con órbitas
    atom: `<ellipse cx="24" cy="24" rx="19" ry="7.5" fill="none" ${S}/><ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(60 24 24)" fill="none" ${S}/><ellipse cx="24" cy="24" rx="19" ry="7.5" transform="rotate(-60 24 24)" fill="none" ${S}/><circle cx="24" cy="24" r="5" fill="${C.cor}" ${S}/><circle cx="41" cy="22" r="2.4" fill="${C.sky}" ${S}/>`,
    // 2.2 Mecánica: palanca sobre fulcro con pesa
    mech: `<path d="M6 30L42 22" ${S} stroke-width="3"/><path d="M24 26L18 40H30Z" fill="${C.yel}" ${S}/><rect x="7" y="20" width="10" height="9" rx="1.5" transform="rotate(-12 12 24.5)" fill="${C.sky}" ${S}/><path d="M38 12V21" ${S}/><path d="M34.5 15.5L38 12L41.5 15.5" fill="none" ${S}/>`,
    // 2.3 Termodinámica: termómetro
    thermo: `<path d="M20 8A4 4 0 0 1 28 8V28A8 8 0 1 1 20 28Z" fill="${C.wht}" ${S}/><circle cx="24" cy="34" r="5" fill="${C.cor}" ${S}/><path d="M24 30V15" stroke="${C.cor}" stroke-width="3.5" stroke-linecap="round"/><path d="M30 12H34M30 18H34M30 24H34" ${S}/>`,
    // 2.4 Óptica: prisma que separa la luz
    optics: `<path d="M24 8L40 38H8Z" fill="${C.lav}" ${S}/><path d="M3 26L17 23" ${S}/><path d="M31 25L45 20" stroke="${C.cor}" stroke-width="2.4" stroke-linecap="round"/><path d="M31 27L45 27" stroke="${C.yel}" stroke-width="2.4" stroke-linecap="round"/><path d="M31 29L45 34" stroke="${C.accent}" stroke-width="2.4" stroke-linecap="round"/>`,
    // 2.5 Ondas y sonido: altavoz con ondas
    wave: `<path d="M8 19H15L25 11V37L15 29H8Z" fill="${C.grn}" ${S}/><path d="M30 18A8 8 0 0 1 30 30" fill="none" ${S}/><path d="M34.5 13.5A14 14 0 0 1 34.5 34.5" fill="none" ${S}/><path d="M39 9A20 20 0 0 1 39 39" fill="none" ${S}/>`,
    // 6.1 Férreos: perfil en I de acero
    ferrous: `<path d="M9 9H39V16H28V32H39V39H9V32H20V16H9Z" fill="#9fb0d6" ${S}/><path d="M12 12.5H36" stroke="${C.wht}" stroke-width="2" stroke-linecap="round" opacity=".7"/>`,
    // 6.2 No férreos: lingote ligero
    nonferrous: `<path d="M6 35L13 21H35L42 35Z" fill="${C.mtl}" ${S}/><path d="M13 21L17 13H31L35 21Z" fill="${C.sky}" ${S}/><path d="M17 28H31" stroke="${C.wht}" stroke-width="2" stroke-linecap="round"/>`,
    // 6.3 Composites: capas apiladas
    composite: `<path d="M5 30L24 21L43 30L24 39Z" fill="${C.cor}" ${S}/><path d="M5 23L24 14L43 23L24 32Z" fill="${C.grn}" ${S}/><path d="M5 16L24 7L43 16L24 25Z" fill="${C.yel}" ${S}/><path d="M14.5 11.5L33.5 20.5M19 9.5L38 18.5M10 13.5L29 22.5" stroke="${INK}" stroke-width="1.2" opacity=".35"/>`,
    // 6.4 Corrosión: gota con picaduras
    corrosion: `<path d="M24 5C24 5 11 19.5 11 28.5A13 13 0 0 0 37 28.5C37 19.5 24 5 24 5Z" fill="${C.sky}" ${S}/><circle cx="19.5" cy="30" r="3" fill="${C.cor}" ${S}/><circle cx="28.5" cy="34" r="2.2" fill="${C.cor}" ${S}/><circle cx="27.5" cy="25" r="1.6" fill="${C.cor}" ${S}/>`,
    // 6.5 Fijaciones: perno
    fastener: `<rect x="19" y="16" width="10" height="26" rx="1.5" fill="${C.mtl}" ${S}/><path d="M19 22L29 25M19 27L29 30M19 32L29 35M19 37L29 40" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/><path d="M12 7H36V16H12Z" fill="${C.yel}" ${S}/><path d="M20 7V16M28 7V16" stroke="${INK}" stroke-width="1.4" opacity=".45"/>`,
    // 6.6 Tuberías: codo con bridas
    pipe: `<path d="M10 13H25A12 12 0 0 1 37 25V39H29V25A4 4 0 0 0 25 21H10Z" fill="${C.sky}" ${S}/><rect x="5" y="10.5" width="6" height="13" rx="1.5" fill="${C.yel}" ${S}/><rect x="26.5" y="38" width="13" height="6" rx="1.5" fill="${C.yel}" ${S}/>`,
    // 6.7 Resortes: muelle helicoidal
    spring: `<rect x="11" y="5" width="26" height="5" rx="2" fill="${C.grn}" ${S}/><rect x="11" y="38" width="26" height="5" rx="2" fill="${C.grn}" ${S}/><path d="M24 10L34 14L14 19L34 24L14 29L34 34L24 38" fill="none" stroke="${INK}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/><path d="M24 10L34 14L14 19L34 24L14 29L34 34L24 38" fill="none" stroke="${C.accent}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"/>`,
    // 6.8 Cojinetes: rodamiento de bolas
    bearing: `<circle cx="24" cy="24" r="18" fill="${C.mtl}" ${S}/><circle cx="24" cy="24" r="12" fill="${C.wht}" ${S}/>${[0, 60, 120, 180, 240, 300].map((a) => { const r = (a * Math.PI) / 180; return `<circle cx="${(24 + 12 * Math.cos(r)).toFixed(1)}" cy="${(24 + 12 * Math.sin(r)).toFixed(1)}" r="3.4" fill="${C.yel}" ${S}/>`; }).join("")}<circle cx="24" cy="24" r="6.5" fill="${C.accent}" ${S}/><circle cx="24" cy="24" r="2.5" fill="${C.wht}" ${S}/>`,
    // 6.9 Transmisiones: dos engranajes
    gears: `<path d="${gear(18, 20, 13, 9.5, 9)}" fill="${C.yel}" ${S}/><circle cx="18" cy="20" r="3.5" fill="${C.wht}" ${S}/><path d="${gear(33.5, 34, 9.5, 6.8, 7)}" fill="${C.accent}" ${S}/><circle cx="33.5" cy="34" r="2.6" fill="${C.wht}" ${S}/>`,
    // 6.10 Cables de mando: polea con cable
    cable: `<circle cx="24" cy="19" r="12" fill="${C.yel}" ${S}/><circle cx="24" cy="19" r="7" fill="none" stroke="${INK}" stroke-width="1.4" opacity=".4"/><path d="M12 44V19A12 12 0 0 1 36 19V44" fill="none" stroke="${INK}" stroke-width="3.2" stroke-linecap="round"/><circle cx="24" cy="19" r="3" fill="${C.wht}" ${S}/>`,
    // 6.11 Eléctricos: clavija
    electric: `<rect x="16.5" y="6" width="4.5" height="11" rx="1.2" fill="${C.mtl}" ${S}/><rect x="27" y="6" width="4.5" height="11" rx="1.2" fill="${C.mtl}" ${S}/><rect x="11" y="16" width="26" height="17" rx="5" fill="${C.accent}" ${S}/><path d="M24 33V38C24 42 28 43 32 43H40" fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`,
    // Tarjetas: simulacro, repaso y aprender
    trophy: `<path d="M15 8H33V19A9 9 0 0 1 15 19Z" fill="${C.yel}" ${S}/><path d="M15 11H10A5 5 0 0 0 15.5 20M33 11H38A5 5 0 0 1 32.5 20" fill="none" ${S}/><rect x="21" y="28" width="6" height="6" fill="${C.yel}" ${S}/><rect x="14" y="34" width="20" height="7" rx="2" fill="${C.accent}" ${S}/>`,
    review: `<circle cx="24" cy="24" r="17" fill="#ffe3db" ${S}/><path d="M33 19A10 10 0 0 0 15 21" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M15 29A10 10 0 0 0 33 27" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/><path d="M33 13V19.5H26.5" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M15 35V28.5H21.5" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/><circle cx="24" cy="24" r="2.5" fill="${C.cor}"/>`,
    book: `<path d="M6 11H20A4 4 0 0 1 24 15V40A3 3 0 0 0 21 37H6Z" fill="${C.lav}" ${S}/><path d="M42 11H28A4 4 0 0 0 24 15V40A3 3 0 0 1 27 37H42Z" fill="${C.sky}" ${S}/><path d="M10 18H19M10 23H19M29 18H38M29 23H38" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" opacity=".5"/>`
  };

  const UI = {
    flame: `<path d="M12.3 1.8c1.2 4 6.7 6 6.7 12a7 7 0 0 1-14 0c0-3.3 1.7-5.3 3.3-6.6.3 2.2 1.3 3.5 2.8 3.8-.4-3.6.1-6.5 1.2-9.2z" fill="#ff8a3d"/><path d="M12 12.2c.6 1.8 3 2.7 3 5.1a3 3 0 0 1-6 0c0-1.4.7-2.3 1.5-2.9.2.8.7 1.3 1.4 1.4-.1-1.3 0-2.5.1-3.6z" fill="#ffd166"/>`,
    xp: `<path d="M13.2 2.5 5 13.2h6l-1.2 8.3 8.2-10.7h-6z" fill="#ffc94d" stroke="#e0a800" stroke-width="1" stroke-linejoin="round"/>`,
    heart: `<path d="M12 20.5s-7.5-4.6-9.2-9.4A4.9 4.9 0 0 1 12 7.2a4.9 4.9 0 0 1 9.2 3.9c-1.7 4.8-9.2 9.4-9.2 9.4z" fill="#ff6b6b"/>`,
    clock: `<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 7.5V12l3 2" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    target: `<circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4.5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/>`,
    bulb: `<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2V16h5v-.1c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    star: `<path d="M12 3.2l2.7 5.5 6 .9-4.35 4.2 1.03 6-5.38-2.83-5.38 2.83 1.03-6L3.3 9.6l6-.9z" fill="currentColor"/>`,
    lock: `<rect x="5.5" y="10.5" width="13" height="10" rx="2.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
    back: `<path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    right: `<path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    down: `<path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>`,
    close: `<path d="M6.5 6.5l11 11M17.5 6.5l-11 11" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/>`,
    check: `<path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>`,
    quiz: `<rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8.5 12.2l2.5 2.5 4.5-5" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    notes: `<path d="M6 3.5h9l3.5 3.5v13.5H6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9 11h6M9 14.5h6M9 18h4" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`,
    learn: `<path d="M3.5 5.5H9a3 3 0 0 1 3 3v11a2.5 2.5 0 0 0-2.5-2.5h-6zM20.5 5.5H15a3 3 0 0 0-3 3v11a2.5 2.5 0 0 1 2.5-2.5h6z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>`,
    moon: `<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`,
    sun: `<circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M19.1 4.9l-1.4 1.4M6.3 17.7l-1.4 1.4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>`
  };

  window.ICON = (name, size = 18, cls = "") =>
    `<svg class="i ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" aria-hidden="true">${UI[name] || ""}</svg>`;
  window.ILLUS = (name, size = 32) =>
    `<svg class="illus" width="${size}" height="${size}" viewBox="0 0 48 48" aria-hidden="true">${ILL[name] || ""}</svg>`;
})();
