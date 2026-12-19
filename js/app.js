(() => {
  "use strict";
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";

  // ---------- Persistencia ----------
  const KEY = "aerolingo-v1";
  const load = () => {
    try { return JSON.parse(localStorage.getItem(KEY)) || {}; } catch { return {}; }
  };
  const S = Object.assign({ xp: 0, streak: 0, lastDay: null, stats: {}, prefs: { count: 10, hearts: false, dark: false }, sel: {}, learn: { done: {} } }, load());
  if (!S.learn || !S.learn.done) S.learn = { done: {} };
  // v2.0: las rutas de Aprender se rehicieron con todo el temario; el progreso antiguo de lecciones ya no corresponde.
  if (S.learn.ver !== 2) S.learn = { done: {}, ver: 2 };
  delete S.plan; // v2.9: se quitó la pestaña Planificar
  delete S.log; delete S.exam; delete S.day; // v4.9: se quitó la nota estimada
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* sin almacenamiento: el progreso dura solo la sesión */ } };

  try { localStorage.removeItem("aerolingo-pos-v1"); } catch { /* v5.45: se quitó «seguir donde lo dejaste» */ }

  // ---------- Reportes de preguntas (locales; se comparten copiando un texto) ----------
  const REP_KEY = "aerolingo-reports-v1";
  const loadReports = () => { try { const r = JSON.parse(localStorage.getItem(REP_KEY)); return Array.isArray(r) ? r : []; } catch { return []; } };
  const saveReports = (l) => { try { localStorage.setItem(REP_KEY, JSON.stringify(l)); } catch { /* sin almacenamiento */ } };
  const FLASH_KEY = "aerolingo-flash-v1";
  const loadFlash = () => { try { const r = JSON.parse(localStorage.getItem(FLASH_KEY)); return Array.isArray(r) ? r : []; } catch { return []; } };
  const saveFlash = (l) => { try { localStorage.setItem(FLASH_KEY, JSON.stringify(l)); } catch { /* sin almacenamiento */ } };

  // ---------- Tema claro/oscuro ----------
  function applyTheme() {
    const dark = !!(S.prefs && S.prefs.dark);
    document.documentElement.classList.toggle("dark", dark);
    const m = document.getElementById("themeColor");
    if (m) m.content = dark ? "#141419" : "#f7f6f2";
  }
  function toggleTheme() {
    S.prefs.dark = !S.prefs.dark;
    save(); applyTheme(); render();
  }

  // Fecha local (no UTC): el día cambia a medianoche de aquí.
  const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const today = () => ymd(new Date());
  const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return ymd(d); };
  const dayDiff = (a, b) => Math.round((new Date(b) - new Date(a)) / 86400000);
  function touchStreak() {
    const t = today();
    if (S.lastDay === t) return;
    S.streak = S.lastDay && dayDiff(S.lastDay, t) === 1 ? S.streak + 1 : 1;
    S.lastDay = t;
  }
  const streakAlive = () => S.lastDay && dayDiff(S.lastDay, today()) <= 1;

  // ---------- Utilidades ----------
  const $app = document.getElementById("app");
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const shuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const LETTERS = ["A", "B", "C", "D"];
  const PASS = 75;

  const moduleById = (id) => MODULES.find((m) => m.id === id);
  const allSubs = (mod) => mod.sections.flatMap((s) => s.subs.map((u) => ({ ...u, section: s })));
  const qsOf = (subId) => (QBANK[subId] || []).map((q, i) => ({ ...q, id: q.id || `${subId}#${i}`, sub: subId }));
  const allQs = (mod) => allSubs(mod).flatMap((u) => qsOf(u.id));
  const mastered = (q) => (S.stats[q.id] || {}).ok > 0;
  const QFILTERS = { all: ["Todas", () => true], new: ["No vistas", (q) => !(S.stats[q.id] || {}).seen], fail: ["Falladas", (q) => (S.stats[q.id] || {}).last === false] };
  const qFilter = () => (QFILTERS[S.prefs.filter] ? S.prefs.filter : "all");
  const failedQs = (mod) => allQs(mod).filter((q) => (S.stats[q.id] || {}).last === false);
  // Secciones de cada capítulo = subcapítulos del manual (js/data/subcaps.js): M6 11.1, 11.2…; M2 2.2.1 Estática…
  // Cada pregunta va a la lección que la explica (Q_SEC, js/data/mN/qsec.js, generado por tools/facts.js) y de ahí a su subcapítulo.
  const unitsOf = (mod) => mod.sections.flatMap((s) => ((window.SUBCAPS || {})[s.id] || [])
    .map((u) => ({ id: u.n, n: u.n, title: u.t, les: u.les.map((k) => `${s.id}-${k}`), section: s })));
  const unitOfQ = (q) => { const lid = (window.Q_SEC || {})[q.id]; return lid && UNIT_OF_LES ? UNIT_OF_LES[lid] : null; };
  let UNIT_OF_LES = null;
  let UNIT_QS = null, UNIT_ORDER = null;
  const unitQs = (uid) => {
    if (!UNIT_QS) {
      UNIT_QS = {}; UNIT_ORDER = {}; UNIT_OF_LES = {};
      MODULES.filter((m) => m.available).forEach((m) => {
        const us = unitsOf(m); us.forEach((u, i) => { UNIT_ORDER[u.id] = i; u.les.forEach((l) => (UNIT_OF_LES[l] = u.id)); });
        m.sections.forEach((s) => {
          const first = us.find((u) => u.section === s);
          s.subs.forEach((sub) => qsOf(sub.id).forEach((q) => { const k = unitOfQ(q) || (first && first.id); if (k) (UNIT_QS[k] = UNIT_QS[k] || []).push(q); }));
        });
      });
    }
    return UNIT_QS[uid] || [];
  };
  const unitPool = (uid, k = qFilter()) => unitQs(uid).filter(QFILTERS[k][1]);
  const unitMastery = (uid) => { const qs = unitQs(uid); return qs.length ? qs.filter(mastered).length / qs.length : 0; };

  // ---------- Repaso espaciado ----------
  // Cada pregunta vista guarda box (aciertos seguidos espaciados), due (día en que vuelve a tocar) y d (último día).
  // Fallo → mañana. Acierto → 2, 7, 20, 45 y 90 días; con pista no sube de escalón.
  const STEPS = [2, 7, 20, 45, 90], ROUND = 20;
  const isDue = (q) => { const s = S.stats[q.id]; return !!s && s.due <= today(); };
  const dueQs = (mod) => allQs(mod).filter(isDue);
  function nextDue(mod) {
    const ds = allQs(mod).map((q) => (S.stats[q.id] || {}).due).filter((d) => d > today()).sort();
    return ds.length ? { days: dayDiff(today(), ds[0]), n: ds.filter((d) => d === ds[0]).length } : null;
  }
  // Primero las falladas y las más atrasadas; salen mezcladas.
  function pickDue(mod) {
    const k = (q) => { const s = S.stats[q.id]; return (s.last ? "1" : "0") + s.due; };
    return shuffle(dueQs(mod).sort((a, b) => (k(a) < k(b) ? -1 : 1)).slice(0, ROUND));
  }
  // Progreso anterior a la v4.8: los fallos tocan hoy y los aciertos se reparten en los días siguientes (30 por día).
  (() => {
    let n = 0;
    MODULES.filter((m) => m.available).forEach((m) => shuffle(allQs(m)).forEach((q) => {
      const s = S.stats[q.id];
      if (!s || s.due) return;
      s.box = s.last ? 1 : 0;
      s.due = s.last ? addDays(1 + Math.floor(n++ / 30)) : today();
    }));
    save();
  })();

  const MASCOT = `
  <svg class="mascot" viewBox="0 0 120 120" aria-hidden="true">
    <circle cx="60" cy="60" r="56" fill="#eef0ff"/>
    <polygon points="60,18 98,40 98,82 60,104 22,82 22,40" fill="#fff" stroke="#1a1a1a" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="60,18 98,40 60,62 22,40" fill="#5b5bf0" stroke="#1a1a1a" stroke-width="3" stroke-linejoin="round"/>
    <polygon points="60,62 98,40 98,82 60,104" fill="#ffc94d" stroke="#1a1a1a" stroke-width="3" stroke-linejoin="round"/>
    <circle cx="60" cy="40" r="5" fill="#fff"/>
  </svg>`;

  const topbar = (left = "") => `
    <div class="topbar">
      ${left || `<div class="brand"><span class="logo-dot"></span>AeroLingo</div>`}
      <div class="spacer"></div>
      <button class="icon-btn" id="themeBtn" title="${S.prefs.dark ? "Modo claro" : "Modo oscuro"}">${ICON(S.prefs.dark ? "sun" : "moon", 19)}</button>
      <div class="stat fire ${streakAlive() ? "" : "off"}" title="Racha de días">${ICON("flame")} ${streakAlive() ? S.streak : 0}</div>
      <div class="stat xp" title="Experiencia total">${ICON("xp")} ${S.xp} XP</div>
    </div>`;

  // ---------- Router ----------
  let view = { name: "home" };
  let animate = false;
  function go(v) {
    view = v;
    animate = true; window.scrollTo(0, 0); render(); animate = false;
  }
  function render() {
    document.onkeydown = null;
    document.body.classList.remove("toc-open");
    if (view.name === "home") renderHome();
    else if (view.name === "module") renderModule();
    else if (view.name === "quiz") renderQuiz();
    else if (view.name === "result") renderResult();
    else if (view.name === "lesson") renderLesson();
    else if (view.name === "lres") renderLessonResult();
  }

  // ---------- Home ----------
  function renderHome() {
    const cards = MODULES.map((m) => {
      if (!m.available) return `
        <div class="mod-card locked">
          <div class="mod-badge">${m.code}</div>
          <h3>${esc(m.title)}</h3>
          <span class="pill grey">${ICON("lock", 13)} Próximamente</span>
        </div>`;
      const qs = allQs(m);
      const pct = qs.length ? Math.round((qs.filter(mastered).length / qs.length) * 100) : 0;
      const due = dueQs(m).length;
      return `
        <button class="mod-card" data-mod="${m.id}">
          <div class="mod-badge" style="background:${m.color}">${m.code}</div>
          <h3>${esc(m.title)}</h3>
          <div class="meta">${m.sections.length} capítulos · ${qs.length} preguntas</div>
          <div class="bar"><span style="width:${pct}%"></span></div>
          <div class="meta">${pct}% dominado${due ? ` · <b class="due">${due} para repasar hoy</b>` : ""}</div>
        </button>`;
    }).join("");

    $app.innerHTML = `
      ${topbar()}
      <div class="screen ${animate ? "anim" : ""}">
        <div class="hero">
          <div>
            <div class="eyebrow">Part-66 · Licencia B1.1</div>
            <h1 class="display">Domina el examen EASA, pregunta a pregunta.</h1>
            <p class="lead">Elige un módulo, practica por capítulos y aprende de cada explicación.</p>
          </div>
          ${MASCOT}
        </div>
        <h2 style="margin-bottom:16px">Módulos</h2>
        <div class="mod-grid">${cards}</div>
        <div class="backup">
          <div><h3>Copia de tu progreso</h3><p>Se guarda solo en este navegador. Con una copia puedes recuperarlo o pasarlo a otro dispositivo. <span id="bkLast">${bkLastTxt()}</span></p></div>
          <div class="backup-b"><button class="btn ghost" id="bkSave">Guardar copia</button><button class="btn ghost" id="bkLoad">Recuperar copia</button><button class="btn ghost" id="bkReports">Reportes (${loadReports().length})</button></div>
        </div>
      </div>`;
    $app.querySelector("#bkSave").onclick = backupSave;
    $app.querySelector("#bkLoad").onclick = backupLoad;
    $app.querySelector("#bkReports").onclick = reportsModal;
    $app.querySelectorAll("[data-mod]").forEach((b) => b.onclick = () => go({ name: "module", mod: b.dataset.mod, tab: "quiz" }));
  }

  // ---------- Module ----------
  function selFor(mod) {
    // Se elige por secciones; una selección antigua (por apartados 6.1a, 6.1b…) se cambia por todas.
    const ids = unitsOf(mod).map((u) => u.id);
    if (!S.sel[mod.id] || S.sel[mod.id].some((id) => !ids.includes(id))) S.sel[mod.id] = ids;
    return new Set(S.sel[mod.id]);
  }

  function renderModule() {
    const mod = moduleById(view.mod);
    const tab = view.tab === "cards" ? "quiz" : (view.tab || "quiz");
    const back = `<button class="icon-btn" id="back" title="Volver">${ICON("back", 22)}</button><div class="brand" style="color:${mod.color}">${mod.code}</div>`;

    let body = "";
    if (tab === "learn") {
      body = pathHTML(mod);
    } else if (tab === "sum") {
      body = sumHTML(mod);
    } else if (tab === "facts") {
      body = factsHTML(mod);
    } else {
      const sel = selFor(mod);
      const failed = failedQs(mod).length;
      const chapters = mod.sections.map((s) => {
        const subIds = s.subs.map((u) => u.id);
        const us = unitsOf(mod).filter((u) => u.section === s);
        const n = us.filter((u) => sel.has(u.id)).length;
        const state = n === 0 ? "" : n === us.length ? "on" : "partial";
        const total = subIds.reduce((a, id) => a + qsOf(id).length, 0);
        const done = subIds.reduce((a, id) => a + qsOf(id).filter(mastered).length, 0);
        const pct = total ? Math.round((done / total) * 100) : 0;
        const exam = s.subs.reduce((a, u) => a + u.exam, 0);
        const rows = us.map((u) => `
          <div class="sub-row" data-sub="${u.id}">
            <div class="check ${sel.has(u.id) ? "on" : ""}">${sel.has(u.id) ? ICON("check", 14) : ""}</div>
            <div class="t"><b>${u.n} · ${esc(u.title)}</b><small>${unitQs(u.id).length} preguntas</small></div>
            <div class="mastery">${Math.round(unitMastery(u.id) * 100)}%</div>
          </div>`).join("");
        return `
          <div class="chap ${view.open === s.id ? "open" : ""}" data-chap="${s.id}">
            <div class="chap-head">
              <div class="check ${state}" data-chk="${s.id}">${state === "on" ? ICON("check", 14) : ""}</div>
              <div class="chap-ico ${pct === 100 ? "done" : ""}">${ILLUS(s.icon, 34)}</div>
              <div class="chap-info">
                <div class="num">CAPÍTULO ${s.id} · ${exam} preg. examen</div>
                <h3>${esc(s.title)}</h3>
                <div class="bar"><span style="width:${pct}%"></span></div>
              </div>
              <div class="chev-btn">${ICON("down", 18)}</div>
            </div>
            <div class="subs">${rows}</div>
          </div>`;
      }).join("");

      const avail = [...sel].reduce((a, id) => a + unitPool(id).length, 0);
      const fcount = (k) => [...sel].reduce((a, id) => a + unitPool(id, k).length, 0);
      let count = Math.min(S.prefs.count, avail);
      const due = dueQs(mod).length, nd = due ? null : nextDue(mod);
      const dueTxt = due ? `${due} pregunta${due > 1 ? "s" : ""} para hoy${due > ROUND ? ` · en rondas de ${ROUND}` : ""}`
        : nd ? `Estás al día. ${nd.days === 1 ? "Mañana" : `En ${nd.days} días`} te ${nd.n > 1 ? "tocan" : "toca"} ${nd.n}.`
        : "Lo que vayas respondiendo volverá aquí justo antes de que se te olvide.";
      body = `
        <button class="feature" id="due" ${due ? "" : "disabled"}>
          <div class="ico" style="background:#e6f6ec">${ILLUS("book", 36)}</div>
          <div><h3>Repaso de hoy</h3><p>${dueTxt}</p></div>
          <div class="chev">${ICON("right", 20)}</div>
        </button>
        <button class="feature" id="exam">
          <div class="ico" style="background:#fff4d6">${ILLUS("trophy", 36)}</div>
          <div><h3>Simulacro examen EASA</h3><p>${mod.examQuestions} preguntas repartidas como en el examen · ${mod.examMinutes} min · aprobado ${PASS}%</p></div>
          <div class="chev">${ICON("right", 20)}</div>
        </button>
        <button class="feature" id="review" ${failed ? "" : "disabled"}>
          <div class="ico" style="background:#ffeee9">${ILLUS("review", 36)}</div>
          <div><h3>Repasar falladas</h3><p>${failed ? `${failed} pregunta${failed > 1 ? "s" : ""} pendiente${failed > 1 ? "s" : ""} de acertar` : "No tienes preguntas falladas. ¡Bien!"}</p></div>
          <div class="chev">${ICON("right", 20)}</div>
        </button>
        <div class="section-h">
          <h2>Capítulos</h2>
          <button class="link" id="toggleAll">${sel.size === unitsOf(mod).length ? "Quitar todos" : "Elegir todos"}</button>
        </div>
        ${chapters}
        <div class="startbar"><div class="inner">
          <div class="qfilter">${Object.keys(QFILTERS).map((k) => `<button class="${qFilter() === k ? "on" : ""}" data-f="${k}">${QFILTERS[k][0]} <small>${fcount(k)}</small></button>`).join("")}</div>
          <div class="info"><b>${count} preguntas</b><span class="det"><br>${sel.size} secci${sel.size === 1 ? "ón" : "ones"} · ${avail} disponibles</span></div>
          <div class="chips">${[5, 10, 20, 30].map((n) => `<button class="chip ${count === n ? "on" : ""}" data-n="${n}" ${n > avail ? "disabled" : ""}>${n}</button>`).join("")}</div>
          <div class="stepper">
            <button id="minus">−</button>
            <input id="cnt" type="number" min="1" max="${avail}" value="${count}">
            <button id="plus">+</button>
          </div>
          <div class="toggle ${S.prefs.hearts ? "on" : ""}" id="hearts"><div class="switch"></div>${ICON("heart", 16)} Vidas</div>
          <button class="btn" id="start" ${avail ? "" : "disabled"}>Empezar</button>
        </div></div>`;
    }

    $app.innerHTML = `
      ${topbar(back)}
      <div class="screen ${animate ? "anim" : ""}">
        <h1 class="page-title">${esc(mod.title)}</h1>
        <p class="page-sub">${mod.code} · ${esc(mod.subtitle)}</p>
        <div class="tabs">
          <button class="tab ${tab === "quiz" ? "active" : ""}" data-tab="quiz">${ICON("quiz")} Cuestionarios</button>
          <button class="tab ${tab === "learn" ? "active" : ""}" data-tab="learn">${ICON("learn")} Aprender</button>
          <button class="tab ${tab === "sum" ? "active" : ""}" data-tab="sum">${ICON("notes")} Resúmenes</button>
          <button class="tab ${tab === "facts" ? "active" : ""}" data-tab="facts">${ICON("bulb")} Facts</button>
        </div>
        ${body}
      </div>`;

    $app.querySelector("#back").onclick = () => go({ name: "home" });
    $app.querySelectorAll("[data-tab]").forEach((b) => b.onclick = () => go({ name: "module", mod: mod.id, tab: b.dataset.tab }));
    if (tab === "learn") { bindPath(mod); return; }
    if (tab === "sum") { bindSum(mod); return; }
    if (tab === "facts") { bindFacts(mod); return; }

    const sel = selFor(mod);
    const commit = () => { S.sel[mod.id] = [...sel]; save(); const y = window.scrollY; render(); window.scrollTo(0, y); };

    $app.querySelectorAll(".chap").forEach((c) => {
      c.querySelector(".chap-head").onclick = (e) => {
        if (e.target.closest("[data-chk]")) return;
        view.open = view.open === c.dataset.chap ? null : c.dataset.chap; commit();
      };
    });
    $app.querySelectorAll("[data-chk]").forEach((el) => el.onclick = () => {
      const us = unitsOf(mod).filter((u) => u.section.id === el.dataset.chk);
      const all = us.every((u) => sel.has(u.id));
      us.forEach((u) => all ? sel.delete(u.id) : sel.add(u.id));
      commit();
    });
    $app.querySelectorAll("[data-sub]").forEach((el) => el.onclick = () => {
      const id = el.dataset.sub; sel.has(id) ? sel.delete(id) : sel.add(id); commit();
    });
    $app.querySelector("#toggleAll").onclick = () => {
      const us = unitsOf(mod);
      if (sel.size === us.length) sel.clear(); else us.forEach((u) => sel.add(u.id));
      commit();
    };
    const avail = [...sel].reduce((a, id) => a + unitPool(id).length, 0);
    $app.querySelectorAll("[data-f]").forEach((b) => b.onclick = () => { S.prefs.filter = b.dataset.f; commit(); });
    const setCount = (n) => { S.prefs.count = Math.max(1, Math.min(avail || 1, n | 0)); commit(); };
    $app.querySelectorAll("[data-n]").forEach((b) => b.onclick = () => setCount(+b.dataset.n));
    $app.querySelector("#minus").onclick = () => setCount(Math.min(S.prefs.count, avail) - 1);
    $app.querySelector("#plus").onclick = () => setCount(Math.min(S.prefs.count, avail) + 1);
    $app.querySelector("#cnt").onchange = (e) => setCount(+e.target.value);
    $app.querySelector("#hearts").onclick = () => { S.prefs.hearts = !S.prefs.hearts; commit(); };
    $app.querySelector("#start").onclick = () => startQuiz(mod, pickQuestions([...sel], Math.min(S.prefs.count, avail)), { mode: "practice" });
    $app.querySelector("#exam").onclick = () => startQuiz(mod, pickExam(mod), { mode: "exam" });
    $app.querySelector("#due").onclick = () => startQuiz(mod, pickDue(mod), { mode: "due" });
    const rv = $app.querySelector("#review");
    if (!rv.disabled) rv.onclick = () => startQuiz(mod, orderQs(failedQs(mod)), { mode: "review" });
  }

  // ---------- Copia del progreso (código de texto) ----------
  // El visor del artefacto no deja descargar archivos, así que la copia es un código para copiar y pegar.
  const b64 = (u8) => { let s = ""; for (let i = 0; i < u8.length; i += 8192) s += String.fromCharCode(...u8.subarray(i, i + 8192)); return btoa(s); };
  const pipe = async (u8, st) => new Uint8Array(await new Response(new Blob([u8]).stream().pipeThrough(st)).arrayBuffer());
  async function packProgress() {
    const st = {};
    Object.keys(S.stats).forEach((id) => { const s = S.stats[id]; st[id] = [s.seen, s.ok, s.last ? 1 : 0, s.box || 0, s.due || "", s.d || ""]; });
    const p = S.prefs || {};
    const u8 = new TextEncoder().encode(JSON.stringify({ v: 1, day: today(), xp: S.xp, streak: S.streak, lastDay: S.lastDay, dark: !!p.dark,
      pf: { count: p.count, hearts: !!p.hearts, filter: p.filter || "all" }, st, learn: S.learn.done, fk: loadFlash() }));
    return window.CompressionStream ? "AL1." + b64(await pipe(u8, new CompressionStream("gzip"))) : "AL0." + b64(u8);
  }
  // Ids de las tarjetas de repaso.
  const flashIds = () => { const s = new Set(); Object.keys(QBANK).forEach((sub) => (QBANK[sub] || []).forEach((q, i) => s.add(q.id || `${sub}#${i}`))); return s; };
  // Errores de la copia con un mensaje claro para cada caso.
  const bkErr = (kind) => Object.assign(new Error(kind), { kind });
  async function unpackProgress(txt) {
    try { return await decodeCopy(txt); } catch (e) {
      // Si hay palabras pegadas detrás del código («AL1.… gracias»), se prueba quitando palabras del final.
      if (e.kind !== "cut") throw e;
      const w = String(txt).split(/\s+/), a = w.findIndex((x) => /AL[01]\./.test(x));
      for (let end = w.length - 1; a >= 0 && end > a && w.length - end <= 40; end--) {
        try { return await decodeCopy(w.slice(a, end).join("")); } catch { /* sigue probando */ }
      }
      throw e;
    }
  }
  async function decodeCopy(txt) {
    // Acepta el código aunque venga entre comillas, con texto alrededor, partido en líneas o con caracteres invisibles
    // (pasa al pegarlo desde WhatsApp, Notas o un correo), y también en la variante «-_» de base64.
    const clean = String(txt).replace(/[\s​-‍⁠﻿"'«»“”‘’`]/g, "");
    const m = clean.match(/AL([01])\.([A-Za-z0-9+/=_-]+)/);
    if (!m) throw bkErr("nocode");
    let b = m[2].replace(/-/g, "+").replace(/_/g, "/").replace(/=+$/, "");
    if (b.length % 4 === 1) throw bkErr("cut");
    b += "=".repeat((4 - (b.length % 4)) % 4);
    let u8, c;
    try { u8 = Uint8Array.from(atob(b), (ch) => ch.charCodeAt(0)); } catch { throw bkErr("cut"); }
    if (m[1] === "1") {
      if (!window.DecompressionStream) throw bkErr("old");
      try { u8 = await pipe(u8, new DecompressionStream("gzip")); } catch { throw bkErr("cut"); }
    }
    try { c = JSON.parse(new TextDecoder().decode(u8)); } catch { throw bkErr("cut"); }
    if (!c || c.v !== 1 || !c.st) throw bkErr("nocode");
    // Solo se acepta lo que la app conoce: nada del código pegado llega a la página sin comprobar.
    const num = (x, max = 1e7) => Math.max(0, Math.min(max, Math.floor(+x) || 0));
    const day = (x) => (/^\d{4}-\d{2}-\d{2}$/.test(x) ? x : "");
    const has = (o, k) => Object.prototype.hasOwnProperty.call(o || {}, k);
    const out = { day: day(c.day), xp: num(c.xp), streak: num(c.streak, 9999), lastDay: day(c.lastDay) || null, dark: c.dark === true ? true : c.dark === false ? false : null, stats: {}, learn: {} };
    Object.keys(QBY).forEach((id) => {
      if (!has(c.st, id) || !Array.isArray(c.st[id])) return;
      const a = c.st[id], seen = num(a[0], 99999);
      if (seen) out.stats[id] = { seen, ok: Math.min(seen, num(a[1], 99999)), last: !!a[2], box: num(a[3], STEPS.length), due: day(a[4]) || today(), d: day(a[5]) };
    });
    MODULES.forEach((m) => {
      if (!m.available) return;
      pathNodes(m).forEach((n) => { if (has(c.learn, n.id)) out.learn[n.id] = num(c.learn[n.id], 100); });
    });
    const fids = flashIds();
    out.flash = Array.isArray(c.fk) ? [...new Set(c.fk.filter((id) => typeof id === "string" && fids.has(id)))] : [];
    // Ajustes del cuestionario (las copias antiguas no los traen: entonces se dejan los de este dispositivo).
    const pf = c.pf && typeof c.pf === "object" ? c.pf : null;
    out.prefs = pf ? { count: Math.max(1, num(pf.count, 999)) || 10, hearts: pf.hearts === true, filter: QFILTERS[pf.filter] ? pf.filter : "all" } : null;
    return out;
  }
  // Junta la copia con lo que ya hay: de cada pregunta se queda la respuesta más reciente, así que no se pierde nada.
  function mergeProgress(c) {
    Object.keys(c.stats).forEach((id) => {
      const a = S.stats[id], b = c.stats[id], ad = (a && a.d) || "";
      if (!a || b.d > ad || (b.d === ad && b.seen > a.seen)) S.stats[id] = b;
    });
    const newer = (c.lastDay || "") > (S.lastDay || "");
    Object.keys(c.learn).forEach((k) => { S.learn.done[k] = Math.max(S.learn.done[k] || 0, c.learn[k]); });
    S.xp = Math.max(S.xp, c.xp);
    if (newer) { S.streak = c.streak; S.lastDay = c.lastDay; }
    else if (c.lastDay === S.lastDay) S.streak = Math.max(S.streak, c.streak);
    if (c.dark !== null) { S.prefs.dark = c.dark; applyTheme(); } // las copias antiguas no traen el tema: se deja el actual
    if (c.prefs) Object.assign(S.prefs, c.prefs);
    if (c.flash && c.flash.length) saveFlash([...new Set([...loadFlash(), ...c.flash])]);
    save();
  }
  // Reinicio total: vuelve al estado de la primera vez (sin preguntas vistas, XP ni lecciones).
  function resetProgress() {
    Object.keys(S).forEach((k) => delete S[k]);
    Object.assign(S, { xp: 0, streak: 0, lastDay: null, stats: {}, prefs: { count: 10, hearts: false, dark: false }, sel: {}, learn: { done: {}, ver: 2 } });
    applyTheme();
    try { localStorage.removeItem(REP_KEY); } catch { /* nada */ }
    try { localStorage.removeItem(FLASH_KEY); } catch { /* nada */ }
    save();
  }
  function modal(html) {
    const bg = document.createElement("div");
    bg.className = "modal-bg";
    bg.innerHTML = `<div class="modal" role="dialog" aria-modal="true">${html}</div>`;
    bg.onclick = (e) => { if (e.target === bg) bg.remove(); };
    document.body.appendChild(bg);
    const x = bg.querySelector("[data-close]"); if (x) x.onclick = () => bg.remove();
    return bg;
  }
  async function backupSave() {
    const code = await packProgress();
    const bg = modal(`<h2>Guardar copia</h2>
      <p>Copia este código y guárdalo donde quieras: una nota, un correo o un mensaje para ti. Para usarlo en otro dispositivo, pégalo en «Recuperar copia».</p>
      <textarea class="code" readonly rows="4" aria-label="Código de la copia"></textarea>
      <button class="btn blue" id="cp">Copiar código</button><button class="btn ghost" data-close>Cerrar</button>`);
    const ta = bg.querySelector("textarea"), b = bg.querySelector("#cp");
    ta.value = code;
    const done = () => { S.lastBackup = today(); save(); const n = document.getElementById("bkLast"); if (n) n.textContent = bkLastTxt(); };
    // Tocar el código lo selecciona entero, para copiarlo a mano si el botón no puede.
    ta.onfocus = ta.onclick = () => ta.select();
    b.onclick = async () => {
      // Primero la copia clásica (funciona dentro del visor del artefacto) y, si no, la del portapapeles moderno.
      ta.focus(); ta.select(); ta.setSelectionRange(0, code.length);
      let ok = false;
      try { ok = document.execCommand("copy"); } catch { ok = false; }
      if (!ok) { try { await navigator.clipboard.writeText(code); ok = true; } catch { ok = false; } }
      b.textContent = ok ? "Copiado ✓" : "No se pudo: mantén pulsado el código y cópialo";
      if (ok) done();
    };
    if (navigator.share) {
      const sh = document.createElement("button");
      sh.className = "btn ghost"; sh.textContent = "Compartir";
      sh.onclick = async () => { try { await navigator.share({ title: "Copia de AeroLingo", text: code }); done(); } catch { /* cancelado o no permitido */ } };
      b.after(sh);
    }
  }
  const bkLastTxt = () => S.lastBackup ? `Última copia: ${S.lastBackup.split("-").reverse().join("/")}.` : "Aún no has guardado ninguna copia.";
  // Comandos de prueba en «Recuperar copia»: COMPLETAR / VACIAR + TODO, M2, M6, un capítulo (6.3) o un apartado (2.2.1),
  // y opcionalmente APRENDE o CUESTIONARIOS. Sin ese último, actúa sobre los dos.
  function parseCmd(v) {
    const t = v.trim().toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ");
    const m = t.match(/^(completar|vaciar) ([a-z0-9.]+)(?: (aprende|aprender|lecciones|cuestionarios?|preguntas))?$/);
    if (!m) return null;
    const what = !m[3] ? "both" : /^(aprende|aprender|lecciones)$/.test(m[3]) ? "learn" : "quiz";
    const mods = MODULES.filter((x) => x.available), key = m[2];
    let secs = [], subs = [];
    if (key === "todo") mods.forEach((x) => { secs.push(...x.sections); subs.push(...allSubs(x)); });
    else if (mods.some((x) => x.id === key || x.code.toLowerCase() === key)) {
      const x = mods.find((y) => y.id === key || y.code.toLowerCase() === key); secs = x.sections; subs = allSubs(x);
    } else {
      mods.forEach((x) => x.sections.forEach((sec) => {
        if (sec.id === key) { secs.push(sec); subs.push(...sec.subs); }
        else { const u = sec.subs.find((y) => y.id === key); if (u) { subs.push(u); if (what === "learn") secs.push(sec); } }
      }));
    }
    if (!secs.length && !subs.length) return { bad: true };
    const qids = what === "learn" ? [] : [...new Set(subs.flatMap((u) => qsOf(u.id).map((q) => q.id)))];
    const nodes = what === "quiz" ? [] : secs.flatMap((sec) => { const ls = lessonsOf(sec.id); return ls.length ? [...ls.map((l) => l.id), "test-" + sec.id] : []; });
    return { op: m[1], key: m[2].toUpperCase(), what, qids, nodes };
  }
  function runCmd(c) {
    if (c.op === "completar") {
      c.qids.forEach((id) => { const o = S.stats[id] || {}; S.stats[id] = { seen: Math.max(1, o.seen || 0), ok: Math.max(1, o.ok || 0), last: true, box: STEPS.length, due: addDays(STEPS[STEPS.length - 1]), d: today() }; });
      c.nodes.forEach((id) => { S.learn.done[id] = 100; });
    } else {
      c.qids.forEach((id) => { delete S.stats[id]; });
      c.nodes.forEach((id) => { delete S.learn.done[id]; });
    }
    save();
  }

  function backupLoad() {
    const bg = modal(`<h2>Recuperar copia</h2>
      <p>Pega aquí el código de tu copia. Se junta con el progreso de este dispositivo: no se borra nada. Si escribes <b>BORRAR</b> en vez de un código, el botón borra <b>todo</b> el progreso de este dispositivo (como un reinicio).</p>
      <p class="muted">Comandos de prueba: <b>COMPLETAR</b> o <b>VACIAR</b> + TODO, M2, M6, un capítulo (6.3) o un apartado (2.2.1), y si quieres <b>APRENDE</b> o <b>CUESTIONARIOS</b>. Ej.: <b>COMPLETAR 6.3 APRENDE</b>.</p>
      <textarea class="code" rows="4" placeholder="AL1…" aria-label="Pega el código"></textarea>
      <div class="code-msg" role="status"></div>
      <button class="btn blue" id="ok" disabled>Recuperar</button><button class="btn ghost" data-close>Cancelar</button>`);
    const ta = bg.querySelector("textarea"), msg = bg.querySelector(".code-msg"), b = bg.querySelector("#ok");
    let data = null, wipe = false;
    ta.oninput = async () => {
      const v = ta.value; data = null; wipe = false; b.disabled = true; msg.textContent = "";
      b.textContent = "Recuperar"; b.className = "btn blue";
      if (!v.trim()) return;
      if (v.trim().toLowerCase() === "borrar") {
        wipe = true; b.disabled = false;
        b.textContent = "Borrar todo"; b.className = "btn red";
        msg.textContent = "Esto borrará TODO el progreso de este dispositivo: preguntas, XP, racha y lecciones. No se puede deshacer.";
        return;
      }
      const cmd = parseCmd(v);
      if (cmd) {
        if (cmd.bad) { msg.textContent = "No conozco ese capítulo o apartado. Ejemplos: COMPLETAR 6.3 APRENDE · COMPLETAR 2.2.1 CUESTIONARIOS · VACIAR M6."; return; }
        data = { cmd }; b.disabled = false;
        b.textContent = cmd.op === "completar" ? "Completar" : "Vaciar"; b.className = cmd.op === "completar" ? "btn blue" : "btn red";
        const parts = [cmd.qids.length ? `${cmd.qids.length} preguntas` : "", cmd.nodes.length ? `${cmd.nodes.length} lecciones y tests` : ""].filter(Boolean).join(" y ");
        msg.textContent = !parts ? "Ahí no hay nada que cambiar." : cmd.op === "completar"
          ? `Comando: marcar como hechas ${parts} de ${cmd.key}.`
          : `Comando: borrar el progreso de ${parts} de ${cmd.key}. El resto no se toca.`;
        if (!parts) { data = null; b.disabled = true; }
        return;
      }
      let c = null, err = "nocode";
      try { c = await unpackProgress(v); } catch (e) { err = e.kind || "cut"; }
      if (ta.value !== v) return;
      if (!c) {
        msg.textContent = {
          nocode: "No encuentro ningún código de copia en lo que has pegado. El código empieza por «AL1.».",
          cut: "El código está cortado o incompleto. Vuelve a copiarlo entero, desde «AL1.» hasta el final.",
          old: "Este navegador es demasiado antiguo para leer la copia. Actualízalo o usa otro navegador.",
        }[err] || "Ese código no es válido.";
        return;
      }
      data = c; b.disabled = false;
      const nl = Object.keys(c.learn).length, nf = c.flash.length;
      msg.textContent = `Copia${c.day ? ` del ${c.day.split("-").reverse().join("/")}` : ""}: ${Object.keys(c.stats).length} preguntas vistas, ${c.xp} XP`
        + `${nl ? `, ${nl} lecciones` : ""}${nf ? `, ${nf} tarjetas sabidas` : ""}.`;
    };
    b.onclick = () => {
      if (wipe) { resetProgress(); bg.remove(); render(); toast("Progreso borrado por completo."); return; }
      if (!data) return;
      if (data.cmd) { runCmd(data.cmd); bg.remove(); render(); toast(data.cmd.op === "completar" ? `${data.cmd.key} completado.` : `${data.cmd.key} vaciado.`); return; }
      mergeProgress(data); bg.remove(); render(); toast("Progreso recuperado.");
    };
  }

  // Parte de «Reportar» en cada pregunta: motivo + comentario, guardado en este dispositivo.
  const MOTIVES = [
    ["answer", "Respuesta dudosa o discutible"],
    ["distractor", "Un distractor también parece correcto"],
    ["hint", "La pista revela la respuesta"],
    ["explain", "Explicación incompleta o confusa"],
    ["image", "La imagen no corresponde"],
    ["other", "Otro motivo"]
  ];
  function openReportModal(q) {
    let motive = null;
    const bg = modal(`<h2>Reportar pregunta</h2>
      <p class="rep-q"><b>${esc(q.id)}</b> · ${esc(String(q.q || "").slice(0, 140))}</p>
      <p>¿Qué tiene de malo? Elige un motivo:</p>
      <div class="rep-motives">${MOTIVES.map((m) => `<button class="motive-chip" data-m="${m[0]}">${m[1]}</button>`).join("")}</div>
      <textarea class="code" rows="3" maxlength="500" placeholder="Comentario opcional: qué has visto tú…" aria-label="Comentario del reporte"></textarea>
      <button class="btn blue" id="repSave" disabled>Guardar reporte</button><button class="btn ghost" data-close>Cancelar</button>`);
    const saveB = bg.querySelector("#repSave"), ta = bg.querySelector("textarea");
    bg.querySelectorAll(".motive-chip").forEach((c) => c.onclick = () => {
      motive = c.dataset.m;
      bg.querySelectorAll(".motive-chip").forEach((x) => x.classList.toggle("sel", x === c));
      saveB.disabled = false;
    });
    saveB.onclick = () => {
      if (!motive) return;
      const list = loadReports();
      const rep = { id: q.id, sub: q.sub || "", q: String(q.q || "").slice(0, 140), motive, label: (MOTIVES.find((m) => m[0] === motive) || [])[1] || motive, comment: ta.value.trim().slice(0, 500), day: today() };
      if (list.some((r) => r.id === rep.id && r.motive === rep.motive && r.comment === rep.comment)) { toast("Ese reporte ya estaba guardado."); bg.remove(); return; }
      list.push(rep); saveReports(list); bg.remove(); render(); toast("Reporte guardado. Cópialo desde «Reportes» en el inicio para enviarlo.");
    };
  }
  function reportsText(list) {
    return "AeroLingo · Reportes de preguntas (" + today().split("-").reverse().join("/") + ")\n" + list.map((r, i) => `${i + 1}. [${r.id}] ${r.label}${r.comment ? " — " + r.comment : ""}\n   Pregunta: ${r.q}`).join("\n");
  }
  function reportsModal() {
    const list = loadReports();
    const bg = modal(`<h2>Mis reportes</h2>
      ${list.length
        ? list.map((r, i) => `<div class="rep-item"><div><b>${esc(r.id)}</b> · ${esc(r.label)} <span>(${esc(String(r.day || "").split("-").reverse().join("/"))})</span><p>${esc(r.q)}${r.comment ? `<br><i>${esc(r.comment)}</i>` : ""}</p></div><button class="rep-del" data-del="${i}" title="Borrar reporte">${ICON("close", 14)}</button></div>`).join("")
          + `<p>Copia este texto y envíalo (por aquí o por correo) para que esa pregunta se revise:</p><textarea class="code" readonly rows="5" aria-label="Texto de los reportes"></textarea>`
        : `<p>Todavía no has reportado ninguna pregunta. Cuando veas algo raro en un cuestionario (una respuesta dudosa, una pista que revela la solución, una imagen que no cuadra…), pulsa <b>Reportar</b> en la pregunta.</p>`}
      <button class="btn blue" id="repCopy" ${list.length ? "" : "disabled"}>Copiar reportes</button><button class="btn ghost" data-close>Cerrar</button>`);
    if (!list.length) return;
    const ta = bg.querySelector("textarea"); ta.value = reportsText(list);
    bg.querySelectorAll("[data-del]").forEach((b) => b.onclick = () => { const l = loadReports(); l.splice(+b.dataset.del, 1); saveReports(l); bg.remove(); render(); reportsModal(); });
    const cp = bg.querySelector("#repCopy");
    cp.onclick = async () => {
      let ok = true;
      try { await navigator.clipboard.writeText(ta.value); } catch { ta.focus(); ta.select(); try { ok = document.execCommand("copy"); } catch { ok = false; } }
      cp.textContent = ok ? "Copiado" : "Selecciona el texto y cópialo a mano";
    };
  }

  // Prioriza preguntas no vistas / falladas y reparte proporcionalmente entre apartados.
  function rankPool(qs) {
    const score = (q) => { const s = S.stats[q.id]; if (!s) return 0; if (s.last === false) return 1; return 2 + (s.seen || 0); };
    return shuffle(qs).sort((a, b) => score(a) - score(b));
  }
  // Orden del temario: por apartado (6.1a, 6.1b, 6.1c…) y, dentro de cada uno, en el orden del banco.
  const SUB_ORDER = {};
  MODULES.filter((m) => m.available).forEach((m) => allSubs(m).forEach((u, i) => { SUB_ORDER[u.id] = i; }));
  const qIndex = (q) => +String(q.id).split("#")[1] || 0;
  // Dentro de cada apartado se sigue el orden del manual: si la pregunta trae "ord" se usa;
  // si no, en la lección que la explica (LESSON_QS) o, en su defecto, en la primera cuyas palabras clave encajen.
  const TOPIC_RANK = {};
  (() => {
    const bySub = {}, byMap = {};
    Object.keys(typeof LEARN !== "undefined" ? LEARN : {}).forEach((sec) => LEARN[sec].forEach((les, li) => {
      ((window.LESSON_QS || {})[les.id] || []).forEach((id) => (byMap[id] = li * 1000));
      if (!les.kw) return;
      let re; try { re = new RegExp(les.kw, "i"); } catch (e) { return; }
      (les.subs || []).forEach((sub) => (bySub[sub] = bySub[sub] || []).push({ li, re }));
    }));
    Object.keys(QBANK).forEach((sub) => {
      let prev = 0;
      qsOf(sub).forEach((q) => {
        let r = q.ord;
        if (r == null) r = byMap[q.id];
        if (r == null) {
          const hit = (bySub[sub] || []).find((l) => l.re.test(q.q));
          r = hit ? hit.li * 1000 : prev;
        }
        TOPIC_RANK[q.id] = r; prev = r;
      });
    });
  })();
  const topic = (q) => TOPIC_RANK[q.id] ?? qIndex(q);
  const orderQs = (qs) => qs.slice().sort((x, y) => (SUB_ORDER[x.sub] - SUB_ORDER[y.sub]) || (topic(x) - topic(y)) || (qIndex(x) - qIndex(y)));

  // Rotación entre secciones: 5.1, 5.2, 5.3, 5.4, 5.1, 5.2… Cada sección aporta las preguntas
  // que más necesitas (no vistas / falladas) y, dentro de ella, salen en el orden del manual.
  function pickQuestions(unitIds, n) {
    unitQs("");
    const pools = unitIds.slice().sort((a, b) => UNIT_ORDER[a] - UNIT_ORDER[b])
      .map((id) => rankPool(unitPool(id))).filter((p) => p.length);
    const quotas = pools.map(() => 0);
    for (let left = n, i = 0; left > 0 && pools.some((p, k) => quotas[k] < p.length); i = (i + 1) % pools.length) {
      if (quotas[i] < pools[i].length) { quotas[i]++; left--; }
    }
    const lists = pools.map((p, i) => orderQs(p.slice(0, quotas[i])));
    const out = [];
    for (let r = 0; out.length < n && lists.some((l) => r < l.length); r++) lists.forEach((l) => { if (r < l.length) out.push(l[r]); });
    return out.slice(0, n);
  }
  function pickExam(mod) {
    // Respeta el orden del examen real: por apartados.
    return orderQs(allSubs(mod).flatMap((u) => rankPool(qsOf(u.id)).slice(0, u.exam)));
  }

  // ---------- Quiz ----------
  let Q = null;
  function startQuiz(mod, questions, opts) {
    if (!questions.length) return;
    Q = {
      mod, mode: opts.mode, back: opts.back, i: 0, answers: [], hearts: S.prefs.hearts && opts.mode !== "exam" ? 5 : null,
      t0: Date.now(),
      items: questions.map((q) => {
        const order = shuffle(q.o.map((_, k) => k));
        return { q, opts: order.map((k) => q.o[k]), correct: order.indexOf(q.a) };
      }),
      picked: null, checked: false
    };
    go({ name: "quiz" });
  }

  function renderQuiz() {
    const it = Q.items[Q.i];
    const sub = allSubs(Q.mod).find((u) => u.id === it.q.sub);
    const pct = (Q.i / Q.items.length) * 100;
    const isExam = Q.mode === "exam";
    const timer = isExam ? `<div class="stat" id="timer" style="color:var(--accent)">${ICON("clock")} <span>--:--</span></div>` : "";
    const hearts = Q.hearts !== null ? `<div class="hearts">${ICON("heart", 20)} ${Q.hearts}</div>` : "";

    const opts = it.opts.map((o, k) => {
      let cls = "";
      if (Q.checked) { if (k === it.correct) cls = "right"; else if (k === Q.picked) cls = "wrong"; }
      else if (k === Q.picked) cls = "sel";
      return `<button class="opt ${cls}" data-k="${k}" ${Q.checked ? "disabled" : ""}><span class="k">${LETTERS[k]}</span><span>${esc(o)}</span></button>`;
    }).join("");

    let footer, explain = "";
    const backBtn = Q.i > 0 ? `<button class="btn ghost back" id="prev" title="Pregunta anterior (←)">${ICON("back", 18)} Atrás</button>` : "";
    if (!Q.checked) {
      footer = `<div class="footer"><div class="inner">
        ${backBtn}
        ${isExam ? `<button class="btn ghost grey" id="skip">Saltar</button>` : `<span class="kbd-hint keys">Teclas 1-3 para elegir · P pista · Enter para comprobar</span>`}
        <button class="btn" id="check" ${Q.picked === null ? "disabled" : ""}>${isExam ? "Siguiente" : "Comprobar"}</button>
      </div></div>`;
    } else {
      const ok = Q.picked === it.correct;
      explain = `
        <div class="explain ${ok ? "ok" : "ko"}">
          <div class="explain-h">
            <span class="badge">${ICON(ok ? "check" : "close", 15)}</span>
            <b>${ok ? pickOne(["¡Correcto!", "¡Bien razonado!", "¡Exacto!", "¡Perfecto!"]) : "No del todo"}</b>
          </div>
          ${ok ? "" : `${Q.picked >= 0 ? `<div class="ans">Has elegido: <b>${LETTERS[Q.picked]}) ${esc(it.opts[Q.picked])}</b></div>` : ""}<div class="ans">Respuesta correcta: <b>${LETTERS[it.correct]}) ${esc(it.opts[it.correct])}</b></div>`}
          ${it.q.e ? `<div class="exp-label">Explicación</div><div class="exp">${md(it.q.e)}</div>` : ""}
          ${it.q.eimg ? `<img class="eimg" src="${esc(it.q.eimg)}" alt="Figura de apoyo">` : ""}
        </div>`;
      footer = `<div class="footer ${ok ? "ok" : "ko"}"><div class="inner">
        ${backBtn}
        <span class="status">${ok ? ICON("check", 16) + " Correcto" : ICON("close", 16) + " Incorrecto"}</span>
        <button class="btn" id="next">Continuar</button>
      </div></div>`;
    }

    $app.innerHTML = `
      <div class="quiz">
        <div class="quiz-top">
          <button class="icon-btn" id="quit" title="Salir">${ICON("close", 22)}</button>
          <button class="icon-btn topback" id="prevtop" title="Pregunta anterior (←)" ${Q.i > 0 ? "" : "disabled"}>${ICON("back", 22)}</button>
          <div class="bar"><span style="width:${pct}%"></span></div>
          ${hearts}${timer}
        </div>
        <div class="qmeta">
          <span class="tag">${(() => { unitQs(""); const u = unitsOf(Q.mod).find((x) => x.id === unitOfQ(it.q)); return u ? `${esc(u.n)} · ${esc(u.title)}` : `${esc(it.q.sub)} · ${esc(sub ? sub.title : "")}`; })()}</span>
          <span class="tag lvl">${Q.i + 1}/${Q.items.length}</span>
          <button class="report-link" id="reportQ" title="Reportar esta pregunta">${ICON("target", 13)} Reportar</button>
          ${Q.mode === "review" || Q.mode === "due" ? `<span class="pill green">Repaso</span>` : ""}
        </div>
        <div class="question">${esc(it.q.q)}</div>
        ${it.q.img ? `<figure class="qimg"><img src="${esc(it.q.img)}" alt="Figura de la pregunta">${it.q.cap ? `<figcaption>${esc(it.q.cap)}</figcaption>` : ""}</figure>` : ""}
        <div class="options">${opts}</div>
        ${hintHTML(it.q.h, it.hint, Q.checked, isExam)}
        ${explain}
      </div>
      ${footer}`;
    const ex = $app.querySelector(".explain");
    if (ex) ex.scrollIntoView({ behavior: "smooth", block: "nearest" });

    if (isExam) tickTimer();
    $app.querySelectorAll(".qimg img, .eimg").forEach((im) => im.onclick = () => lightbox(im.src));
    $app.querySelector("#quit").onclick = confirmQuit;
    $app.querySelectorAll(".opt").forEach((b) => b.onclick = () => { if (!Q.checked) { Q.picked = +b.dataset.k; renderQuiz(); } });
    const check = $app.querySelector("#check"), next = $app.querySelector("#next"), skip = $app.querySelector("#skip");
    if (check) check.onclick = doCheck;
    if (next) next.onclick = advance;
    if (skip) skip.onclick = () => { Q.picked = -1; doCheck(); };
    const prev = $app.querySelector("#prev");
    if (prev) prev.onclick = () => quizGoto(Q.i - 1);
    const prevTop = $app.querySelector("#prevtop");
    if (prevTop && Q.i > 0) prevTop.onclick = () => quizGoto(Q.i - 1);
    const showHint = () => { if (!Q.checked && !isExam && it.q.h && !it.hint) { it.hint = true; renderQuiz(); } };
    const hb = $app.querySelector("#hintbtn");
    if (hb) hb.onclick = showHint;
    const rq = $app.querySelector("#reportQ");
    if (rq) rq.onclick = () => openReportModal(it.q);
    document.onkeydown = (e) => {
      if (document.querySelector(".modal-bg")) return;
      if (/^[pP]$/.test(e.key)) { showHint(); return; }
      if (!Q.checked && /^[1-3]$/.test(e.key) && +e.key <= it.opts.length) { Q.picked = +e.key - 1; renderQuiz(); }
      else if (!Q.checked && /^[abcABC]$/.test(e.key)) { Q.picked = "abc".indexOf(e.key.toLowerCase()); renderQuiz(); }
      else if (e.key === "ArrowLeft" && Q.i > 0) { e.preventDefault(); quizGoto(Q.i - 1); }
      else if (e.key === "Enter") { e.preventDefault(); if (!Q.checked && Q.picked !== null) doCheck(); else if (Q.checked) advance(); }
    };
  }

  // Pista: botón antes de responder; una vez pedida, se queda visible también tras comprobar.
  function hintHTML(h, shown, checked, isExam) {
    if (!h || isExam) return "";
    if (shown) return `<div class="hint">${ICON("bulb", 18)}<div><b>Pista</b>${md(h)}</div></div>`;
    return checked ? "" : `<button class="hint-btn" id="hintbtn">${ICON("bulb", 17)} Ver pista</button>`;
  }

  const pickOne = (a) => a[Math.floor(Math.random() * a.length)];

  let timerId = null;
  function tickTimer() {
    clearInterval(timerId);
    const end = Q.t0 + Q.mod.examMinutes * 60000;
    const upd = () => {
      const el = document.getElementById("timer");
      if (!el || !Q || Q.mode !== "exam") return clearInterval(timerId);
      const ms = Math.max(0, end - Date.now());
      el.querySelector("span").textContent = `${String(Math.floor(ms / 60000)).padStart(2, "0")}:${String(Math.floor(ms / 1000) % 60).padStart(2, "0")}`;
      if (ms <= 0) { clearInterval(timerId); finishExamEarly(); }
    };
    upd(); timerId = setInterval(upd, 1000);
  }
  function finishExamEarly() {
    while (Q.answers.length < Q.items.length) Q.answers.push({ ...Q.items[Q.answers.length], picked: -1, ok: false });
    finish();
  }

  function record(it, ok) {
    const id = it.q.id, t = today(), s = S.stats[id] || { seen: 0, ok: 0, box: 0 };
    const ready = !s.seen || s.due <= t; // nueva o ya le tocaba
    s.seen++; if (ok) s.ok++; s.last = ok; s.d = t;
    if (!ok) { s.box = 0; s.due = addDays(1); }
    else if (ready) { s.box = it.hint ? 1 : Math.min(STEPS.length, (s.box || 0) + 1); s.due = addDays(STEPS[s.box - 1]); }
    S.stats[id] = s;
  }

  function doCheck() {
    const it = Q.items[Q.i];
    const ok = Q.picked === it.correct;
    Q.answers[Q.i] = { ...it, picked: Q.picked, ok };
    if (!it.recorded) { record(it, ok); it.recorded = true; save(); }
    if (Q.mode === "exam") { Q.checked = true; return advance(); }
    Q.checked = true;
    if (!ok && Q.hearts !== null) Q.hearts--;
    renderQuiz();
  }

  function advance() {
    if (Q.hearts === 0) return finish(true);
    if (Q.i + 1 >= Q.items.length) return finish();
    quizGoto(Q.i + 1);
  }

  // Navegar a una pregunta: si ya se respondió se muestra con su respuesta.
  // En práctica queda en solo lectura; en el simulacro se puede cambiar.
  function quizGoto(i) {
    Q.i = i;
    const ans = Q.answers[i];
    if (ans) { Q.picked = ans.picked; Q.checked = Q.mode !== "exam"; }
    else { Q.picked = null; Q.checked = false; }
    renderQuiz();
    window.scrollTo(0, 0);
  }

  function confirmQuit() {
    const bg = document.createElement("div");
    bg.className = "modal-bg";
    bg.innerHTML = `<div class="modal">
      <h2>¿Seguro que quieres salir?</h2>
      <p>Perderás el progreso de esta sesión (las respuestas ya dadas sí se guardan en tus estadísticas).</p>
      <button class="btn blue" id="stay">Seguir practicando</button>
      <button class="btn ghost red-text" id="leave" style="color:var(--red)">Salir</button>
    </div>`;
    document.body.appendChild(bg);
    bg.querySelector("#stay").onclick = () => bg.remove();
    bg.onclick = (e) => { if (e.target === bg) bg.remove(); };
    bg.querySelector("#leave").onclick = () => { bg.remove(); clearInterval(timerId); go({ name: "module", mod: Q.mod.id, tab: "quiz", ...(Q.back || {}) }); };
  }

  function finish(outOfHearts = false) {
    clearInterval(timerId);
    const right = Q.answers.filter((a) => a.ok).length;
    const total = Q.mode === "exam" || !outOfHearts ? Q.items.length : Q.answers.length;
    const pct = Math.round((right / total) * 100);
    const xp = right * 10 + (pct === 100 && total >= 5 ? 20 : 0);
    S.xp += xp; touchStreak(); save();
    Q.result = { right, total, pct, xp, outOfHearts, secs: Math.round((Date.now() - Q.t0) / 1000) };
    go({ name: "result" });
  }

  // ---------- Results ----------
  function renderResult() {
    const r = Q.result;
    const pass = r.pct >= PASS;
    const title = r.outOfHearts ? "¡Te has quedado sin vidas!" : Q.mode === "exam" ? (pass ? "¡Simulacro aprobado!" : "Simulacro no superado") : pass ? pickOne(["¡Lección completada!", "¡Buen trabajo!", "¡Excelente!"]) : "¡Sigue practicando!";
    const mm = `${Math.floor(r.secs / 60)}:${String(r.secs % 60).padStart(2, "0")}`;
    const wrong = Q.answers.filter((a) => !a.ok);
    const reviewList = Q.answers.map((a, n) => `
      <div class="rev-item ${a.ok ? "" : "ko"}">
        <div class="q">${n + 1}. ${esc(a.q.q)}</div>
        ${a.q.img || a.q.eimg ? `<img src="${esc(a.q.img || a.q.eimg)}" alt="">` : ""}
        ${a.ok ? "" : `<div class="a r">${a.picked >= 0 ? `${LETTERS[a.picked]}) ${esc(a.opts[a.picked])}` : "Sin responder"}</div>`}
        <div class="a g">${ICON("check", 14)} ${LETTERS[a.correct]}) ${esc(a.opts[a.correct])}</div>
        ${a.q.e ? `<div class="e">${md(a.q.e)}</div>` : ""}
      </div>`).join("");

    $app.innerHTML = `
      <div class="screen result ${animate ? "anim" : ""}">
        ${MASCOT.replace('class="mascot"', 'class="mascot" style="width:110px;height:110px"')}
        <h1 class="${pass && !r.outOfHearts ? "" : "fail"}">${title}</h1>
        <div class="sub">${r.right} de ${r.total} correctas ${Q.mode === "exam" ? `· aprobado con ${PASS}%` : ""}</div>
        <div class="tiles">
          <div class="tile y"><div class="h">XP total</div><div class="v">${ICON("xp", 22)} ${r.xp}</div></div>
          <div class="tile ${pass ? "g" : "r"}"><div class="h">Precisión</div><div class="v">${ICON("target", 22)} ${r.pct}%</div></div>
          <div class="tile b"><div class="h">Tiempo</div><div class="v">${ICON("clock", 22)} ${mm}</div></div>
        </div>
        <div class="res-actions">
          ${wrong.length ? `<button class="btn red" id="redo">${wrong.length > 1 ? `Repasar mis ${wrong.length} fallos` : "Repasar mi fallo"}</button>` : ""}
          ${Q.mode !== "due" ? `<button class="btn blue" id="again">Otra ronda igual</button>` : dueQs(Q.mod).length ? `<button class="btn blue" id="more">Seguir con el repaso (${dueQs(Q.mod).length})</button>` : ""}
          <button class="btn ghost" id="back">${Q.back ? "Volver al resumen" : "Volver a capítulos"}</button>
        </div>
        <div class="review">
          <h2 style="margin-bottom:14px">Revisión</h2>
          ${reviewList}
        </div>
      </div>`;

    if (pass && !r.outOfHearts) confetti();
    const mod = Q.mod, mode = Q.mode;
    const qb = Q.back; $app.querySelector("#back").onclick = () => go({ name: "module", mod: mod.id, tab: "quiz", ...(qb || {}) });
    const more = $app.querySelector("#more");
    if (more) more.onclick = () => startQuiz(mod, pickDue(mod), { mode: "due" });
    const again = $app.querySelector("#again");
    if (again) again.onclick = () => {
      unitQs(""); const units = [...new Set(Q.items.map((x) => unitOfQ(x.q)).filter(Boolean))];
      startQuiz(mod, mode === "exam" ? pickExam(mod) : pickQuestions(units, Q.items.length), { mode: mode === "review" ? "practice" : mode });
    };
    const redo = $app.querySelector("#redo");
    if (redo) redo.onclick = () => startQuiz(mod, orderQs(wrong.map((a) => a.q)), { mode: "review" });
  }

  function lightbox(src) {
    const bg = document.createElement("div");
    bg.className = "modal-bg lightbox";
    bg.innerHTML = `<img src="${esc(src)}" alt="">`;
    bg.onclick = () => bg.remove();
    document.body.appendChild(bg);
  }

  function confetti() {
    const colors = ["#5b5bf0", "#ffc94d", "#12a150", "#ff8a65", "#8fd0ff", "#c9c3ff"];
    for (let i = 0; i < 70; i++) {
      const c = document.createElement("div");
      c.className = "confetti";
      c.style.left = Math.random() * 100 + "vw";
      c.style.background = colors[i % colors.length];
      c.style.animationDuration = 1.8 + Math.random() * 1.8 + "s";
      c.style.animationDelay = Math.random() * 0.5 + "s";
      document.body.appendChild(c);
      setTimeout(() => c.remove(), 4500);
    }
  }

  // =====================================================================
  // ---------- APRENDER: ruta de lecciones ----------
  // =====================================================================
  const UNIT_COLORS = ["#5b5bf0", "#12a150", "#f08c00", "#e5484d", "#0ea5b7", "#9b5de5", "#d6336c", "#2f9e44", "#3b5bdb", "#e8590c", "#7048e8"];
  const lessonsOf = (secId) => (window.LEARN && LEARN[secId]) || [];
  const md = (s) => esc(s).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>").replace(/\n/g, "<br>");

  function pathNodes(mod) {
    const nodes = [];
    mod.sections.forEach((s, si) => {
      const ls = lessonsOf(s.id);
      if (!ls.length) return;
      ls.forEach((l) => nodes.push({ type: "lesson", id: l.id, sec: s, si, lesson: l, title: l.title }));
      nodes.push({ type: "test", id: "test-" + s.id, sec: s, si, title: `Test del capítulo ${s.id}` });
    });
    // Cada capítulo es independiente: su primera lección siempre está abierta
    // y dentro del capítulo se avanza en orden.
    nodes.forEach((n, i) => {
      n.idx = i;
      n.done = S.learn.done[n.id] != null;
      const first = i === 0 || nodes[i - 1].sec !== n.sec;
      n.unlocked = n.done || first || nodes[i - 1].done;
    });
    mod.sections.forEach((s) => {
      const cur = nodes.find((n) => n.sec === s && n.unlocked && !n.done);
      if (cur) cur.current = true;
    });
    return nodes;
  }

  function pathHTML(mod) {
    const nodes = pathNodes(mod);
    if (!nodes.length) return `<div class="empty"><div class="big">${ILLUS("book", 72)}</div><h2>Lecciones en preparación</h2></div>`;
    const done = nodes.filter((n) => n.done).length;
    const pct = Math.round((done / nodes.length) * 100);
    let html = `
      <div class="path-summary">
        <div class="ps-ill">${ILLUS("book", 40)}</div>
        <div class="ps-info"><b>Tu ruta del ${mod.code}</b><span>${done} de ${nodes.length} pasos completados · aprobado con ${PASS}%</span>
          <div class="bar"><span style="width:${pct}%"></span></div></div>
      </div>`;
    const offs = [0, 46, 70, 46, 0, -46, -70, -46];
    mod.sections.forEach((s, si) => {
      const ns = nodes.filter((n) => n.sec === s);
      if (!ns.length) return;
      const locked = !ns[0].unlocked;
      const nLessons = ns.length - 1;
      html += `
        <section class="unit ${locked ? "locked" : ""}" id="unit-${s.id}" style="--uc:${UNIT_COLORS[si % UNIT_COLORS.length]}">
          <div class="unit-banner">
            <div class="ub-txt">
              <div class="ub-eyebrow">Capítulo ${s.id}</div>
              <h3>${esc(s.title)}</h3>
              <p>${nLessons} ${nLessons === 1 ? "lección" : "lecciones"} · test final</p>
            </div>
            <div class="ub-ill">${ILLUS(s.icon, 52)}</div>
          </div>
          <div class="nodes">
            ${ns.map((n, k) => {
              const ico = n.type === "test" ? ILLUS("trophy", 38) : n.done ? ICON("check", 32) : n.unlocked ? ICON("star", 32) : ICON("lock", 26);
              return `
                <div class="node-wrap" style="transform:translateX(${offs[k % offs.length]}px)">
                  ${n.current ? `<div class="node-bubble">${n.type === "test" ? "Test" : "Empezar"}</div>` : ""}
                  <button class="node ${n.type} ${n.done ? "done" : ""} ${n.current ? "current" : ""} ${n.unlocked ? "" : "locked"}" data-node="${n.id}" aria-label="${esc(n.title)}">${ico}</button>
                  <div class="node-label">${esc(n.title)}</div>
                </div>`;
            }).join("")}
          </div>
        </section>`;
    });
    // Índice lateral desplegable: salta a cada capítulo / lección con un clic
    const toc = mod.sections.map((s, si) => {
      const ns = nodes.filter((n) => n.sec === s);
      if (!ns.length) return "";
      const d = ns.filter((n) => n.done).length;
      return `
        <div class="toc-chap" style="--uc:${UNIT_COLORS[si % UNIT_COLORS.length]}">
          <div class="toc-head">
            <button class="toc-go" data-toc="${s.id}"><span class="toc-num">${s.id}</span><span class="toc-t">${esc(s.title)}</span><small>${d}/${ns.length}</small></button>
            <button class="toc-exp" aria-label="Ver lecciones">${ICON("down", 16)}</button>
          </div>
          <div class="toc-les">${ns.map((n) => `<button data-tocn="${n.id}" class="${n.done ? "done" : ""}">${n.done ? "✓ " : ""}${esc(n.title)}</button>`).join("")}</div>
        </div>`;
    }).join("");
    html += `
      <button class="toc-tab" id="tocOpen" aria-label="Secciones"><svg viewBox="0 0 24 24" width="20" height="20"><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><span>Secciones</span></button>
      <div class="toc-bg" id="tocBg"></div>
      <aside class="toc" id="toc">
        <div class="toc-top"><b>Secciones</b><button class="icon-btn" id="tocClose" aria-label="Cerrar">${ICON("close", 20)}</button></div>
        ${toc}
      </aside>`;
    return html;
  }

  function bindPath(mod) {
    const nodes = pathNodes(mod);
    $app.querySelectorAll("[data-node]").forEach((b) => b.onclick = () => {
      const n = nodes.find((x) => x.id === b.dataset.node);
      if (!n.unlocked) return toast("Completa antes las lecciones anteriores de este capítulo.");
      nodeSheet(mod, n);
    });
    const toc = $app.querySelector("#toc");
    if (toc) {
      // Fuera de .screen para que su animación no desplace el panel fijo
      ["#tocOpen", "#tocBg", "#toc"].forEach((q) => $app.appendChild($app.querySelector(q)));
      // Abierto por defecto; se recuerda si el usuario lo cierra
      const setOpen = (o, keep) => { document.body.classList.toggle("toc-open", o); if (keep && window.innerWidth >= 1100) { S.prefs.toc = o; save(); } };
      // En pantallas anchas es un panel fijo abierto; en móvil es un cajón que se abre con el botón
      setOpen(window.innerWidth >= 1100 && S.prefs.toc !== false);
      $app.querySelector("#tocOpen").onclick = () => setOpen(true, true);
      $app.querySelector("#tocClose").onclick = $app.querySelector("#tocBg").onclick = () => setOpen(false, true);
      const jump = (el) => { if (window.innerWidth < 1100) setOpen(false); el.scrollIntoView({ behavior: "smooth", block: "start" }); };
      toc.querySelectorAll("[data-toc]").forEach((b) => b.onclick = () => jump(document.getElementById("unit-" + b.dataset.toc)));
      toc.querySelectorAll(".toc-exp").forEach((b) => b.onclick = () => b.closest(".toc-chap").classList.toggle("open"));
      toc.querySelectorAll("[data-tocn]").forEach((b) => b.onclick = () => {
        const node = $app.querySelector(`.node[data-node="${b.dataset.tocn}"]`);
        if (window.innerWidth < 1100) setOpen(false);
        node.closest(".node-wrap").scrollIntoView({ behavior: "smooth", block: "center" });
        node.classList.add("flash"); setTimeout(() => node.classList.remove("flash"), 1400);
      });
    }
    // Al volver de una lección/test: ir al capítulo de esa lección (siguiente paso pendiente, o la propia lección)
    if (view.scrollToCurrent) {
      const unit = document.getElementById("unit-" + view.scrollToCurrent);
      const tgt = (unit && unit.querySelector(".node.current")) || $app.querySelector(`.node[data-node="${view.from}"]`) || unit;
      if (tgt) (tgt.closest(".node-wrap") || tgt).scrollIntoView({ block: "center" });
      view.scrollToCurrent = false;
    }
  }

  function openSheet(inner, bind) {
    const bg = document.createElement("div");
    bg.className = "modal-bg";
    bg.innerHTML = `<div class="modal sheet">${inner}</div>`;
    document.body.appendChild(bg);
    bg.onclick = (e) => { if (e.target === bg) bg.remove(); };
    const c = bg.querySelector("#cancel"); if (c) c.onclick = () => bg.remove();
    if (bind) bind(bg);
  }

  function toast(msg) {
    const t = document.createElement("div");
    t.className = "toast"; t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(() => t.remove(), 2400);
  }

  function nodeSheet(mod, n) {
    const best = S.learn.done[n.id];
    const subs = n.type === "test" ? n.sec.subs : n.sec.subs.filter((u) => (n.lesson.subs || []).includes(u.id));
    const desc = n.type === "test"
      ? `10 preguntas de todo el capítulo. Necesitas un ${PASS}% para completarlo.`
      : `${n.lesson.cards.filter((c) => !c.t).length} tarjetas de teoría y un cuestionario de ${(n.lesson.ex || []).length + (window.LESSON_QS ? Math.min(lessonPool(n.lesson).length, n.lesson.nq || 4) : (n.lesson.nq || 4))} preguntas.`;
    openSheet(`
      <div class="sheet-ill">${n.type === "test" ? ILLUS("trophy", 56) : ILLUS(n.sec.icon, 56)}</div>
      <div class="ub-eyebrow" style="color:${UNIT_COLORS[n.si % UNIT_COLORS.length]}">Capítulo ${n.sec.id}${subs.length ? " · " + subs.map((u) => u.id).join(", ") : ""}</div>
      <h2>${esc(n.title)}</h2>
      <p>${desc}${best != null ? `<br><b>Mejor resultado: ${best}%</b>` : ""}</p>
      <button class="btn" id="go">${best != null ? "Repetir" : n.type === "test" ? "Empezar test" : "Empezar lección"}</button>
      <button class="btn ghost" id="cancel">Cerrar</button>`, (bg) => {
      bg.querySelector("#go").onclick = () => { bg.remove(); n.type === "test" ? startChapterTest(mod, n) : startLesson(mod, n); };
    });
  }

  // =====================================================================
  // ---------- RESÚMENES por capítulo ----------
  // =====================================================================
  // Pie de una imagen: el de la tarjeta de lección que la usa
  let IMG_CAPS = null;
  const imgCap = (src) => {
    if (!IMG_CAPS) { IMG_CAPS = {}; for (const k in (window.LEARN || {})) LEARN[k].forEach((l) => l.cards.forEach((c) => { if (c.img && c.cap) IMG_CAPS[c.img] = c.cap; })); }
    return IMG_CAPS[src] || "";
  };
  // Un apartado del resumen: texto, datos, comparativas, tablas, ejemplo, trampa e imágenes del manual.
  const vsOf = (secId, h) => (window.VS || []).filter((v) => v.sec === secId && v.at === h);
  const vsBox = (v) => `<div class="rs-vs">
      ${v.t ? `<div class="rs-vs-t">${esc(v.t)}</div>` : ""}
      <div class="rs-vs-g">
        ${[v.a, v.b].map((s, j) => `<div class="rs-vs-s ${j ? "b" : "a"}"><b>${md(s.h)}</b><ul>${s.items.map((it) => `<li>${md(it)}</li>`).join("")}</ul></div>`).join("")}
      </div></div>`;
  function sumSec(x, k, secId, dir) {
    const tablas = [].concat(x.tabla || [], x.tablas || []);
    const imgs = (x.imgs || []).map((im) => typeof im === "string" ? { src: `img/${dir}/` + im + ".jpg" }
      : Array.isArray(im) ? { src: `img/${dir}/` + im[0] + ".jpg", cap: im[1] } : im);
    const vss = vsOf(secId, x.h);
    // Bloques del apartado, en orden. Las fotos se reparten entre ellos en vez de ir todas juntas al final.
    const blocks = [];
    if (x.clave || x.txt) blocks.push(`${x.clave ? `<p class="rs-clave"><span class="rs-clave-t">La idea</span>${md(x.clave)}</p>` : ""}${x.txt ? `<p class="rs-lead">${md(x.txt)}</p>` : ""}`);
    if ((x.palabras || []).length) blocks.push(`<dl class="rs-words"><div class="rs-sub">Palabras que salen</div>${x.palabras.map(([w, d]) => `<div><dt>${md(w)}</dt><dd>${md(d)}</dd></div>`).join("")}</dl>`);
    if ((x.pasos || []).length) blocks.push(`<div class="rs-sub">${esc(x.pasosT || "Paso a paso")}</div><ol class="rs-steps">${x.pasos.map((it) => `<li>${md(it)}</li>`).join("")}</ol>`);
    const items = x.items || [];
    if (items.some((it) => it.startsWith("## "))) {
      // Lista agrupada: cada "## Título" abre un grupo con su subtítulo.
      const grps = [];
      items.forEach((it) => { if (it.startsWith("## ")) grps.push({ t: it.slice(3), li: [] }); else { if (!grps.length) grps.push({ t: "", li: [] }); grps[grps.length - 1].li.push(it); } });
      grps.forEach((g) => blocks.push(`<div class="rs-grp">${g.t ? `<div class="rs-grp-t">${md(g.t)}</div>` : ""}<ul class="rs-facts">${g.li.map((it) => `<li>${md(it)}</li>`).join("")}</ul></div>`));
    } else if (items.length) {
      // Si hay muchas fotos y pocos bloques, la lista se parte en trozos para intercalar fotos.
      const extra = Math.ceil(imgs.length / 2) - (blocks.length + vss.length + tablas.length + (x.ej || x.ojo ? 1 : 0) + 1);
      const parts = Math.max(1, Math.min(1 + Math.max(0, extra), Math.floor(items.length / 2)));
      const size = Math.ceil(items.length / parts);
      for (let i = 0; i < items.length; i += size) blocks.push(`<ul class="rs-facts">${items.slice(i, i + size).map((it) => `<li>${md(it)}</li>`).join("")}</ul>`);
    }
    vss.forEach((v) => blocks.push(vsBox(v)));
    tablas.forEach((t) => blocks.push(`<div class="rs-tw">${t.t ? `<div class="rs-tt">${md(t.t)}</div>` : ""}<div class="rs-tscroll"><table class="sum-tab">
        <thead><tr>${t.cols.map((c) => `<th>${md(c)}</th>`).join("")}</tr></thead>
        <tbody>${t.rows.map((r) => `<tr>${r.map((c, j) => `<td${j === 0 ? ' class="k"' : ""}>${md(String(c))}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div></div>`));
    if (x.ej || x.ojo) blocks.push(`<div class="rs-notes">
        ${x.ej ? `<div class="rs-ej"><span class="rs-ico">${ICON("star", 18)}</span><div><b>Piénsalo así</b><p>${md(x.ej)}</p></div></div>` : ""}
        ${x.ojo ? `<div class="rs-ojo"><span class="rs-ico">!</span><div><b>Ojo en el examen</b><p>${md(x.ojo)}</p></div></div>` : ""}
      </div>`);
    // Diagramas propios del concepto (js/data/mN/diagramas.js): uno detrás de cada bloque, empezando por el primero.
    (x.dias || []).forEach((d, j) => { const i = Math.min(j, Math.max(0, blocks.length - 1)); blocks[i] = (blocks[i] || "") + `<figure class="rs-dia"><img src="${esc(d.src)}" alt="${esc(d.cap)}" loading="lazy" data-zoom="${esc(d.src)}"><figcaption>${esc(d.cap)}</figcaption></figure>`; });
    const nb = Math.max(1, blocks.length);
    const slots = Array.from({ length: nb }, () => []);
    imgs.forEach((im, j) => slots[Math.floor(j * nb / imgs.length)].push(im));
    const fig = (im) => { const cap = im.cap || imgCap(im.src); return `<figure><img src="${esc(im.src)}" alt="${esc(cap)}" loading="lazy" data-zoom="${esc(im.src)}">${cap ? `<figcaption>${esc(cap)}</figcaption>` : ""}</figure>`; };
    const figs = (g) => !g.length ? "" : `<div class="rs-figs n${Math.min(g.length, 3)}">${g.map(fig).join("")}</div>${g.length > 1 ? `<div class="rs-swipe">Desliza para ver ${g.length} fotos</div>` : ""}`;
    return `<section class="rs-sec" id="s${k}">
      <header class="rs-sh"><span class="rs-n">${k + 1}</span><h3>${esc(x.h)}</h3></header>
      <div class="rs-body">${(blocks.length ? blocks : [""]).map((b, i) => b + figs(slots[i])).join("")}</div>
    </section>`;
  }
  function sumHTML(mod) {
    const R = window.RESUMEN || {};
    const secs = mod.sections.filter((s) => R[s.id]);
    if (!secs.length) return `<div class="empty"><h2>Resúmenes en preparación</h2></div>`;
    const cur = secs.find((s) => s.id === view.sec) || secs[0];
    const i = secs.indexOf(cur), r = R[cur.id], si = mod.sections.indexOf(cur);
    const nq = cur.subs.reduce((a, u) => a + qsOf(u.id).length, 0);
    return `
      <div class="sum-chips">${secs.map((s) => `<button class="chip ${s === cur ? "on" : ""}" data-sec="${s.id}">${s.id}</button>`).join("")}</div>
      <article class="sum rs" style="--uc:${UNIT_COLORS[si % UNIT_COLORS.length]}">
        <header class="rs-hero">
          <div class="rs-hero-txt">
            <span class="rs-eye">${esc(mod.code)} · Capítulo ${cur.id}</span>
            <h2>${esc(cur.title)}</h2>
            <p>${md(r.intro)}</p>
            <div class="rs-meta"><span>${r.secs.length} partes</span><span>${nq} preguntas</span></div>
          </div>
          <div class="rs-hero-ill">${ILLUS(cur.icon, 84)}</div>
        </header>
        ${r.idea ? `<div class="rs-idea"><span class="rs-ico">${ICON("star", 20)}</span><div><b>En una frase</b><p>${md(r.idea)}</p></div></div>` : ""}
        <div class="sum-body">
          <nav class="sum-toc rs-rail">${r.secs.map((x, k) => `<button data-go="s${k}"><span>${k + 1}</span>${esc(x.h)}</button>`).join("")}</nav>
          <div class="sum-main">${r.secs.map((x, k) => sumSec(x, k, cur.id, "m6")).join("")}</div>
        </div>
        <div class="sum-actions">
          <button class="btn" id="sumQuiz">Practicar ${Math.min(10, nq)} preguntas del ${cur.id}</button>
          <button class="btn ghost" id="sumLearn">Ir a las lecciones</button>
        </div>
      </article>
      <div class="sum-nav">
        ${i > 0 ? `<button class="btn ghost" data-sec="${secs[i - 1].id}">${ICON("back", 16)} ${secs[i - 1].id}</button>` : "<span></span>"}
        ${i < secs.length - 1 ? `<button class="btn ghost" data-sec="${secs[i + 1].id}">${secs[i + 1].id} ${ICON("right", 16)}</button>` : "<span></span>"}
      </div>`;
  }

  // ---------- FACTS: pregunta y respuesta, 100 por capítulo (js/data/mN/facts.js) ----------
  function factsHTML(mod) {
    const F = window.FACTS || {};
    const secs = mod.sections.filter((s) => (F[s.id] || []).length);
    if (!secs.length) return `<div class="empty"><h2>Facts en preparación</h2></div>`;
    const cur = secs.find((s) => s.id === view.sec) || secs[0];
    const i = secs.indexOf(cur), groups = F[cur.id], total = groups.reduce((n, g) => n + g.f.length, 0);
    return `
      <div class="sum-chips">${secs.map((s) => `<button class="chip ${s === cur ? "on" : ""}" data-fsec="${s.id}">${s.id}</button>`).join("")}</div>
      <div class="facts-head">
        <div><span class="rs-eye">${esc(mod.code)} · Capítulo ${cur.id}</span><h2>${esc(cur.title)}</h2><p>${total} preguntas con su respuesta · ${groups.length} secciones</p></div>
        <button class="btn ghost" id="factsHide">${S.prefs.factsHide ? "Mostrar respuestas" : "Ocultar respuestas"}</button>
      </div>
      <div class="facts-wrap ${S.prefs.factsHide ? "hide" : ""}">${groups.map((g) => `<h3 class="facts-sec"><span>${esc(g.n)}</span>${esc(g.t)}</h3><ol class="facts">${g.f.map(([q, a]) => `<li><div class="fq">${md(q)}</div><div class="fa">${md(a)}</div></li>`).join("")}</ol>`).join("")}</div>
      <div class="sum-nav">
        ${i > 0 ? `<button class="btn ghost" data-fsec="${secs[i - 1].id}">${ICON("back", 16)} ${secs[i - 1].id}</button>` : "<span></span>"}
        ${i < secs.length - 1 ? `<button class="btn ghost" data-fsec="${secs[i + 1].id}">${secs[i + 1].id} ${ICON("right", 16)}</button>` : "<span></span>"}
      </div>`;
  }
  function bindFacts(mod) {
    $app.querySelectorAll("[data-fsec]").forEach((b) => b.onclick = () => { go({ name: "module", mod: mod.id, tab: "facts", sec: b.dataset.fsec }); window.scrollTo(0, 0); });
    const ol = $app.querySelector(".facts-wrap");
    const hide = $app.querySelector("#factsHide");
    if (hide) hide.onclick = () => { S.prefs.factsHide = !S.prefs.factsHide; save(); ol.classList.toggle("hide", S.prefs.factsHide); ol.querySelectorAll("li.show").forEach((li) => li.classList.remove("show")); hide.textContent = S.prefs.factsHide ? "Mostrar respuestas" : "Ocultar respuestas"; };
    // Con las respuestas ocultas, tocar una pregunta enseña su respuesta.
    if (ol) ol.onclick = (e) => { const li = e.target.closest("li"); if (li && ol.classList.contains("hide")) li.classList.toggle("show"); };
  }

  function bindSum(mod) {
    const R = window.RESUMEN || {};
    const secs = mod.sections.filter((s) => R[s.id]);
    if (!secs.length) return;
    const cur = secs.find((s) => s.id === view.sec) || secs[0];
    $app.querySelectorAll("[data-sec]").forEach((b) => b.onclick = () => go({ name: "module", mod: mod.id, tab: "sum", sec: b.dataset.sec }));
    $app.querySelector("#sumQuiz").onclick = () => {
      const qs = cur.subs.flatMap((u) => qsOf(u.id));
      startQuiz(mod, orderQs(rankPool(qs).slice(0, 10)), { mode: "practice", back: { tab: "sum", sec: cur.id } });
    };
    $app.querySelectorAll("[data-zoom]").forEach((im) => im.onclick = () => lightbox(im.dataset.zoom));
    $app.querySelectorAll("[data-go]").forEach((b) => b.onclick = () => document.getElementById(b.dataset.go).scrollIntoView({ behavior: "smooth", block: "start" }));
    const rail = [...$app.querySelectorAll(".rs-rail [data-go]")];
    if (rail.length && window.IntersectionObserver) {
      const io = new IntersectionObserver((ents) => ents.forEach((en) => { if (en.isIntersecting) rail.forEach((b) => b.classList.toggle("on", b.dataset.go === en.target.id)); }), { rootMargin: "-25% 0px -65% 0px" });
      $app.querySelectorAll(".rs-sec").forEach((x) => io.observe(x));
    }
    $app.querySelector("#sumLearn").onclick = () => go({ name: "module", mod: mod.id, tab: "learn", scrollToCurrent: cur.id });
  }
  // ---------- Construcción de pasos ----------
  // Preguntas del banco que explica cada lección (tools/lessonmap.js genera LESSON_QS).
  const QBY = {}; Object.keys(QBANK).forEach((sub) => qsOf(sub).forEach((q) => (QBY[q.id] = q)));
  const lessonPool = (les) => ((window.LESSON_QS || {})[les.id] || []).map((id) => QBY[id]).filter(Boolean);
  const asMc = (q) => ({ t: "mc", q: q.q, o: q.o, a: q.a, e: q.e, hint: q.h, img: q.img, eimg: q.eimg, bank: q });
  function bankFor(subIds, kw, n) {
    let pool = subIds.flatMap((id) => qsOf(id));
    if (kw) {
      const re = new RegExp(kw, "i");
      const f = pool.filter((q) => re.test(q.q + " " + q.o[0] + " " + (q.e || "")));
      if (f.length >= n) pool = f;
      else pool = [...f, ...rankPool(pool.filter((q) => !f.includes(q)))].slice(0, Math.max(n, f.length));
    }
    return rankPool(pool).slice(0, n).map(asMc);
  }

  function makeStep(ex, graded) {
    const st = { kind: "ex", ex, graded, picked: null, checked: false };
    if (ex.t === "mc" || ex.t === "fill") {
      const order = shuffle(ex.o.map((_, k) => k));
      st.opts = order.map((k) => ex.o[k]); st.correct = order.indexOf(ex.a);
    } else if (ex.t === "tf") {
      st.opts = ["Verdadero", "Falso"]; st.correct = ex.v ? 0 : 1;
    } else if (ex.t === "match") {
      st.left = ex.pairs.map((p, i) => ({ i, txt: p[0] }));
      st.right = shuffle(ex.pairs.map((p, i) => ({ i, txt: p[1] })));
      st.matched = []; st.errors = 0; st.sel = null; st.flash = null;
    } else if (ex.t === "order") {
      do st.pool = shuffle(ex.items.map((_, k) => k)); while (st.pool.every((v, k) => v === k));
      st.seq = [];
    } else if (ex.t === "cat") {
      st.ans = ex.items.map(() => null); st.order = shuffle(ex.items.map((_, k) => k));
    } else if (ex.t === "code") {
      st.seen = []; st.cur = null;
    } else if (ex.t === "sim") {
      st.p = {}; SIMS[ex.sim].params.forEach((q) => (st.p[q.k] = q.v)); Object.assign(st.p, ex.init);
    }
    return st;
  }

  let L = null;
  function startLesson(mod, n) {
    const les = n.lesson;
    // Los pasos interactivos (js/data/*/inter.js) van justo detrás de la tarjeta que los explica.
    const inter = (window.INTER || {})[les.id] || [];
    const steps = les.cards.flatMap((c) => c.t ? [makeStep(c, false)]
      : [{ kind: "card", card: c }, ...inter.filter((x) => x.after === c.h).map((x) => makeStep(x.step, false))]);
    // Solo preguntas cuya respuesta explican las tarjetas de esta lección.
    const bank = window.LESSON_QS ? rankPool(lessonPool(les)).slice(0, les.nq || 4).map(asMc) : bankFor(les.subs || n.sec.subs.map((u) => u.id), les.kw, les.nq || 4);
    const quiz = [...(les.ex || []).map((e) => makeStep(e, true)), ...bank.map((e) => makeStep(e, true))];
    steps.push({ kind: "card", card: { h: "¡A practicar!", b: `Ahora un cuestionario de ${quiz.length} preguntas sobre lo que acabas de ver. Necesitas un ${PASS}% para superar la lección.`, practice: true } });
    L = { mod, node: n, kind: "lesson", steps: [...steps, ...shuffle(quiz)], i: 0, t0: Date.now() };
    go({ name: "lesson" });
  }

  function startChapterTest(mod, n) {
    const subIds = n.sec.subs.map((u) => u.id);
    const extras = shuffle(lessonsOf(n.sec.id).flatMap((l) => l.ex || [])).slice(0, 2);
    const quiz = [...bankFor(subIds, null, 10), ...extras].map((e) => makeStep(e, true));
    L = { mod, node: n, kind: "test", steps: [{ kind: "card", card: { h: `Test del capítulo ${n.sec.id}`, b: `${quiz.length} preguntas de ${n.sec.title.toLowerCase()}. Supera el ${PASS}% para completar el capítulo y desbloquear el siguiente.`, practice: true } }, ...shuffle(quiz)], i: 0, t0: Date.now() };
    go({ name: "lesson" });
  }

  // ---------- Reproductor ----------
  const EX_LABEL = { mc: "Elige la respuesta correcta", tf: "¿Verdadero o falso?", fill: "Completa la frase", match: "Empareja cada concepto", order: "Ordena", cat: "Clasifica", code: "Explora", sim: "Simulación" };

  // ---------- Tarjetas por partes: se van descubriendo una a una ----------
  const liHTML = (x) => {
    const m = /^\*\*([^*]+)\*\*\s*:\s*([\s\S]+)$/.exec(x);
    return m ? `<li class="def"><span class="term">${esc(m[1])}</span>${md(m[2])}</li>` : `<li>${md(x)}</li>`;
  };
  function cardBeats(c) {
    const out = [].concat(c.b || []).map((p) => `<div class="lbody"><p>${md(p)}</p></div>`);
    if (c.img) out.splice(Math.min(1, out.length), 0, `<figure class="qimg"><img src="${esc(c.img)}" alt="">${c.cap ? `<figcaption>${esc(c.cap)}</figcaption>` : ""}</figure>`);
    if (c.tabla) out.push(`<div class="sum-tw ltab">${c.tabla.t ? `<div class="sum-tt">${md(c.tabla.t)}</div>` : ""}<table class="sum-tab"><thead><tr>${c.tabla.cols.map((x) => `<th>${md(x)}</th>`).join("")}</tr></thead><tbody>${c.tabla.rows.map((r) => `<tr>${r.map((x, j) => `<td${j === 0 ? ' class="k"' : ""}>${md(String(x))}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
    const li = c.list || [], n = li.length <= 3 ? 3 : 2;
    for (let i = 0; i < li.length; i += n) out.push(`<ul class="llist">${li.slice(i, i + n).map(liHTML).join("")}</ul>`);
    if (c.ej) out.push(`<div class="sum-box ej"><b>${ICON("check", 16)} Ejemplo</b><p>${md(c.ej)}</p></div>`);
    if (c.key) out.push(`<div class="keybox"><span>Clave</span>${md(c.key)}</div>`);
    if (c.img && !c.b && out.length > 1) out.splice(0, 2, out[0] + out[1]); // la figura nunca sale sola
    for (let i = 0; i < out.length - 1; i++) if (/:<\/p><\/div>$/.test(out[i])) out.splice(i, 2, out[i] + out[i + 1]); // "…son:" sale con lo que anuncia
    if (c.dia) { // diagrama del concepto (js/data/mN/diagramas.js): sale con el último bloque antes de la «Clave»
      const fig = `<figure class="qimg dia"><img src="${esc(c.dia.src)}" alt="${esc(c.dia.cap)}"><figcaption>${esc(c.dia.cap)}</figcaption></figure>`;
      let k = out.findIndex((x) => x.startsWith('<div class="keybox"'));
      if (k < 0) k = out.length;
      if (k > 0) out[k - 1] += fig; else out.unshift(fig);
    }
    return out.length ? out : [""];
  }
  function nextBeat() {
    const st = L.steps[L.i];
    if (st.kind === "card" && st.shown < cardBeats(st.card).length) { st.shown++; st.fresh = true; renderLesson(); } else lessonAdvance();
  }

  // ---------- Pasos interactivos: ordenar, clasificar, descifrar un código y simulaciones (js/sims.js) ----------
  function simRun(st) {
    const S0 = SIMS[st.ex.sim], P = {};
    S0.params.forEach((q) => (P[q.k] = q.opts ? q.opts[st.p[q.k]][1] : st.p[q.k]));
    const o = S0.calc(st.p, P);
    return { o, params: S0.params, svg: S0.draw(st.p, o, P, S0.params),
      outs: S0.out.map(([k, l, u, d]) => `<div class="so"><span>${esc(l)}</span><b>${typeof o[k] === "number" ? SIMFMT(o[k], d) + (u && isFinite(o[k]) ? " " + u : "") : esc(o[k])}</b></div>`).join("") };
  }
  const stepOk = (st) => {
    const ex = st.ex;
    return ex.t === "order" ? st.seq.every((v, k) => v === k)
      : ex.t === "cat" ? ex.items.every((x, i) => st.ans[i] === x[1])
      : ex.t === "sim" ? !!ex.ok(st.p, simRun(st).o)
      : st.picked === st.correct;
  };
  function interHTML(st) {
    const ex = st.ex, dis = st.checked ? "disabled" : "";
    if (ex.t === "order") return `<div class="question">${md(ex.q)}</div>
      <div class="oslots">${ex.items.map((_, k) => { const i = st.seq[k], full = i !== undefined; return `<button class="oslot ${full ? "full" : ""} ${st.checked ? (i === k ? "right" : "wrong") : ""}" data-os="${k}" ${full && !st.checked ? "" : "disabled"}><span class="on">${k + 1}</span><span>${full ? md(ex.items[i]) : ""}</span></button>`; }).join("")}</div>
      <div class="opool">${st.pool.filter((i) => !st.seq.includes(i)).map((i) => `<button class="chipopt" data-op="${i}">${md(ex.items[i])}</button>`).join("")}</div>
      ${hintHTML(ex.hint, st.hint, st.checked, false)}`;
    if (ex.t === "cat") return `<div class="question">${md(ex.q)}</div>
      <div class="cats">${st.order.map((i) => `<div class="catrow ${st.checked ? (st.ans[i] === ex.items[i][1] ? "right" : "wrong") : ""}"><div class="ct">${md(ex.items[i][0])}</div><div class="cbtns">${ex.cats.map((c, j) => `<button class="cbtn ${st.ans[i] === j ? "sel" : ""} ${st.checked && j === ex.items[i][1] ? "corr" : ""}" data-ci="${i}" data-cj="${j}" ${dis}>${esc(c)}</button>`).join("")}</div></div>`).join("")}</div>
      ${hintHTML(ex.hint, st.hint, st.checked, false)}`;
    if (ex.t === "code") return `<div class="question">${md(ex.q)}</div>
      <div class="codebar">${ex.parts.map(([s], i) => `<button class="cseg ${st.seen.includes(i) ? "seen" : ""} ${st.cur === i ? "sel" : ""}" data-cs="${i}">${esc(s)}</button>`).join("")}</div>
      <div class="cexp">${st.cur === null ? "Toca una parte para ver qué significa." : `<b>${esc(ex.parts[st.cur][0])}</b><span>${md(ex.parts[st.cur][1])}</span>`}</div>`;
    const { svg, outs, params } = simRun(st);
    return `<div class="question">${md(ex.q)}</div>
      <div class="simgoal">${ex.goal ? `<b>${ICON("target", 16)} Reto</b> <span>${md(ex.goal)}</span>` : `<b>Explora</b> <span>Mueve los controles y observa qué cambia.</span>`}</div>
      <div class="sim"><svg class="simsvg" viewBox="0 0 400 220">${svg}</svg><div class="simout">${outs}</div>
      <div class="simctl">${params.filter((q) => !q.show || q.show(st.p)).map((q) => q.opts
        ? `<div class="sl"><span class="sl-l">${esc(q.l)}</span><div class="seg">${q.opts.map(([n], i) => `<button class="segb ${st.p[q.k] === i ? "sel" : ""}" data-sg="${q.k}" data-sgi="${i}">${esc(n)}</button>`).join("")}</div></div>`
        : `<label class="sl"><span class="sl-l">${esc(q.l)}</span><b class="sl-v">${SIMFMT(st.p[q.k], 2)}</b><input type="range" min="${q.min}" max="${q.max}" step="${q.step}" value="${st.p[q.k]}" data-sk="${q.k}"></label>`).join("")}</div></div>
      ${st.miss && !st.checked ? `<div class="simmsg">Todavía no. Mira los valores de arriba y sigue ajustando.</div>` : ""}
      ${ex.goal ? "" : `<div class="keybox"><span>Fíjate</span>${md(ex.e)}</div>`}`;
  }
  function interFooter(st) {
    const ex = st.ex, wrap = (l, b) => `<div class="footer"><div class="inner"><span class="kbd-hint ${ex.t === "code" ? "" : "keys"}">${l}</span>${b}</div></div>`;
    if (ex.t === "code") return wrap(`${st.seen.length} de ${ex.parts.length} partes`, `<button class="btn" disabled>Continuar</button>`);
    if (ex.t === "sim" && !ex.goal) return wrap("", `<button class="btn" id="next">Continuar</button>`);
    if (ex.t === "sim") return wrap("", `${st.tries >= 2 ? `<button class="btn ghost" id="solve">Ver solución</button>` : ""}<button class="btn" id="check">Comprobar</button>`);
    const ready = ex.t === "order" ? st.seq.length === ex.items.length : !st.ans.includes(null);
    return wrap(ex.t === "order" ? "Toca en orden; toca de nuevo para quitar" : "Elige un grupo para cada uno", `<button class="btn" id="check" ${ready ? "" : "disabled"}>Comprobar</button>`);
  }
  function bindInter(st) {
    const on = (sel, fn) => $app.querySelectorAll(sel).forEach((b) => b.onclick = () => { fn(b.dataset); renderLesson(); });
    on("[data-op]", (d) => st.seq.push(+d.op));
    on("[data-os]", (d) => st.seq.splice(+d.os, 1));
    on("[data-ci]", (d) => (st.ans[+d.ci] = +d.cj));
    on("[data-cs]", (d) => { const i = +d.cs; st.cur = i; if (!st.seen.includes(i)) st.seen.push(i); if (st.seen.length === st.ex.parts.length) st.checked = st.ok = true; });
    on("[data-sg]", (d) => { st.p[d.sg] = +d.sgi; st.miss = false; });
    on("#solve", () => { st.checked = true; st.ok = false; });
    // El deslizador solo refresca el dibujo, para no cortar el arrastre.
    $app.querySelectorAll("[data-sk]").forEach((inp) => inp.oninput = () => {
      st.p[inp.dataset.sk] = +inp.value; st.miss = false;
      const r = simRun(st);
      $app.querySelector(".simsvg").innerHTML = r.svg;
      $app.querySelector(".simout").innerHTML = r.outs;
      inp.parentElement.querySelector(".sl-v").textContent = SIMFMT(+inp.value, 2);
      const m = $app.querySelector(".simmsg"); if (m) m.remove();
    });
  }

  function renderLesson() {
    const st = L.steps[L.i];
    const pct = (L.i / L.steps.length) * 100;
    const uc = UNIT_COLORS[L.node.si % UNIT_COLORS.length];
    let content = "", footer = "";

    if (st.kind === "card") {
      const c = st.card;
      const beats = cardBeats(c);
      if (!st.shown) st.shown = c.practice ? beats.length : 1;
      const more = st.shown < beats.length;
      content = `
        <div class="lcard ${c.practice ? "practice" : ""} ${st.drawn ? "still" : ""}">
          ${c.practice ? `<div class="lc-ill">${ILLUS(L.kind === "lesson" ? "review" : "trophy", 88)}</div>` : ""}
          <div class="ub-eyebrow" style="color:${uc}">${esc(L.node.title)}</div>
          <h2>${md(c.h)}</h2>
          ${beats.slice(0, st.shown).map((b, k) => `<div class="beat ${st.fresh && k === st.shown - 1 ? "new" : ""}">${b}</div>`).join("")}
        </div>`;
      st.drawn = true;
      footer = `<div class="footer"><div class="inner">${beats.length > 1 && !c.practice ? `<span class="beatdots" aria-label="Parte ${st.shown} de ${beats.length}">${beats.map((_, k) => `<i class="${k < st.shown ? "on" : ""}"></i>`).join("")}</span>` : ""}<button class="btn" id="next">${c.practice ? "Empezar" : more ? "Seguir" : "Continuar"}</button></div></div>`;
    } else {
      const ex = st.ex;
      let body = "";
      if (ex.t === "match") {
        const done = (i) => st.matched.includes(i);
        const fl = (side, i) => st.flash && st.flash[side] === i ? "wrong" : "";
        body = `<div class="match">
          <div class="mcol">${st.left.map((x) => `<button class="mbtn ${done(x.i) ? "right" : ""} ${st.sel === x.i ? "sel" : ""} ${fl(0, x.i)}" data-l="${x.i}" ${done(x.i) || st.checked ? "disabled" : ""}>${md(x.txt)}</button>`).join("")}</div>
          <div class="mcol">${st.right.map((x) => `<button class="mbtn ${done(x.i) ? "right" : ""} ${fl(1, x.i)}" data-r="${x.i}" ${done(x.i) || st.checked ? "disabled" : ""}>${md(x.txt)}</button>`).join("")}</div>
        </div>`;
      } else if (ex.t === "order" || ex.t === "cat" || ex.t === "code" || ex.t === "sim") {
        body = interHTML(st);
      } else {
        const opts = st.opts.map((o, k) => {
          let cls = "";
          if (st.checked) { if (k === st.correct) cls = "right"; else if (k === st.picked) cls = "wrong"; }
          else if (k === st.picked) cls = "sel";
          return ex.t === "fill"
            ? `<button class="chipopt ${cls}" data-k="${k}" ${st.checked ? "disabled" : ""}>${esc(o)}</button>`
            : `<button class="opt ${cls} ${ex.t === "tf" ? "tf" : ""}" data-k="${k}" ${st.checked ? "disabled" : ""}><span class="k">${ex.t === "tf" ? (k ? "F" : "V") : LETTERS[k]}</span><span>${esc(o)}</span></button>`;
        }).join("");
        let qtxt;
        if (ex.t === "tf") qtxt = `<div class="tfq">${md(ex.s)}</div>`;
        else if (ex.t === "fill") {
          const fillv = st.picked !== null ? esc(st.opts[st.picked]) : "&nbsp;";
          qtxt = `<div class="question">${md(ex.s).replace("___", `<span class="blank ${st.checked ? (st.picked === st.correct ? "ok" : "ko") : ""}">${fillv}</span>`)}</div>`;
        } else qtxt = `<div class="question">${md(ex.q)}</div>`;
        body = `${qtxt}
          ${ex.img ? `<figure class="qimg"><img src="${esc(ex.img)}" alt=""></figure>` : ""}
          <div class="${ex.t === "fill" ? "chips-opts" : ex.t === "tf" ? "options tfrow" : "options"}">${opts}</div>
          ${hintHTML(ex.hint, st.hint, st.checked, false)}`;
      }
      let explain = "";
      if (st.checked) {
        const ok = st.ok;
        explain = `
          <div class="explain ${ok ? "ok" : "ko"}">
            <div class="explain-h"><span class="badge">${ICON(ok ? "check" : "close", 15)}</span><b>${ex.t === "code" ? "¡Código descifrado!" : ex.t === "sim" ? (ok ? "¡Conseguido!" : "Así se resuelve") : ok ? pickOne(["¡Correcto!", "¡Exacto!", "¡Muy bien!"]) : ex.t === "match" ? `${st.errors} emparejamiento${st.errors > 1 ? "s" : ""} erróneo${st.errors > 1 ? "s" : ""}` : "No del todo"}</b></div>
            ${!ok && st.opts ? `<div class="ans">Respuesta correcta: <b>${esc(st.opts[st.correct])}</b></div>` : ""}
            ${!ok && ex.t === "order" ? `<div class="ans">Orden correcto: <b>${ex.items.map((x) => md(x)).join(" → ")}</b></div>` : ""}
            ${ex.e ? `<div class="exp-label">Explicación</div><div class="exp">${md(ex.e)}</div>` : ""}
          ${st.ex.bank ? `<div><button class="btn ghost report-btn" id="reportL">Reportar pregunta</button></div>` : ""}
            ${ex.eimg ? `<img class="eimg" src="${esc(ex.eimg)}" alt="">` : ""}
          </div>`;
      }
      content = `
        <div class="qmeta"><span class="tag" style="color:${uc}">${st.graded ? "Cuestionario" : "Comprueba lo aprendido"}</span><span class="tag lvl">${EX_LABEL[ex.t]}</span></div>
        ${body}${explain}`;
      footer = st.checked
        ? `<div class="footer ${st.ok ? "ok" : "ko"}"><div class="inner"><span class="status">${st.ok ? ICON("check", 16) + (ex.t === "sim" ? " Reto superado" : ex.t === "code" ? " Explorado" : " Correcto") : ex.t === "sim" ? "Solución" : ICON("close", 16) + " Incorrecto"}</span><button class="btn" id="next">Continuar</button></div></div>`
        : ex.t === "match"
          ? `<div class="footer"><div class="inner"><span class="kbd-hint">Toca un concepto de la izquierda y su pareja de la derecha</span></div></div>`
          : !st.opts ? interFooter(st)
          : `<div class="footer"><div class="inner"><span class="kbd-hint keys">Teclas 1-3 para elegir${ex.hint ? " · P pista" : ""} · Enter para comprobar</span><button class="btn" id="check" ${st.picked === null ? "disabled" : ""}>Comprobar</button></div></div>`;
    }
    // Botón para volver al paso anterior (las respuestas ya dadas se conservan).
    if (L.i > 0) footer = footer.replace('<div class="inner">', `<div class="inner"><button class="btn ghost back" id="prev" title="Paso anterior (←)">${ICON("back", 18)} Atrás</button>`);
    if (st.kind === "ex" && st.checked && (L.maxI || 0) > L.i)
      content = `<div class="review-note">${ICON("back", 14)} Estás repasando un paso anterior; tu respuesta ya quedó registrada.</div>` + content;

    $app.innerHTML = `
      <div class="quiz lesson" style="--uc:${uc}">
        <div class="quiz-top">
          <button class="icon-btn" id="quit" title="Salir">${ICON("close", 22)}</button>
          <button class="icon-btn topback" id="prevtop" title="Paso anterior (←)" ${L.i > 0 ? "" : "disabled"}>${ICON("back", 22)}</button>
          <div class="bar"><span style="width:${pct}%"></span></div>
        </div>
        ${content}
      </div>
      ${footer}`;

    const ex$ = $app.querySelector(".explain");
    if (ex$) ex$.scrollIntoView({ behavior: "smooth", block: "nearest" });
    const beat = $app.querySelector(".beat.new");
    if (beat) { beat.scrollIntoView({ behavior: "smooth", block: "nearest" }); st.fresh = false; }
    if (st.kind === "ex") bindInter(st);
    $app.querySelectorAll(".qimg img, .eimg").forEach((im) => im.onclick = () => lightbox(im.src));
    $app.querySelector("#quit").onclick = () => openSheet(`
      <h2>¿Salir de la lección?</h2><p>Perderás el progreso de esta lección.</p>
      <button class="btn" id="cancel">Seguir aprendiendo</button>
      <button class="btn ghost" id="leave" style="color:var(--red)">Salir</button>`, (bg) => {
      bg.querySelector("#leave").onclick = () => { bg.remove(); go(L.replay ? { name: "module", mod: L.mod.id, tab: "sum", sec: L.node.sec.id } : { name: "module", mod: L.mod.id, tab: "learn", scrollToCurrent: L.node.sec.id, from: L.node.id }); };
    });
    const next = $app.querySelector("#next"), check = $app.querySelector("#check");
    if (next) next.onclick = nextBeat;
    if (check) check.onclick = lessonCheck;
    const prev = $app.querySelector("#prev");
    if (prev) prev.onclick = lessonBack;
    const prevTop = $app.querySelector("#prevtop");
    if (prevTop && L.i > 0) prevTop.onclick = lessonBack;
    const hb = $app.querySelector("#hintbtn");
    if (hb) hb.onclick = () => { st.hint = true; renderLesson(); };
    const rl = $app.querySelector("#reportL");
    if (rl) rl.onclick = () => openReportModal(st.ex.bank);
    $app.querySelectorAll("[data-k]").forEach((b) => b.onclick = () => { if (!st.checked) { st.picked = +b.dataset.k; renderLesson(); } });
    $app.querySelectorAll("[data-l]").forEach((b) => b.onclick = () => { st.sel = +b.dataset.l; renderLesson(); });
    $app.querySelectorAll("[data-r]").forEach((b) => b.onclick = () => {
      if (st.sel === null) return;
      const r = +b.dataset.r;
      if (r === st.sel) { st.matched.push(r); st.sel = null; }
      else { st.errors++; st.flash = [st.sel, r]; st.sel = null; setTimeout(() => { st.flash = null; if (view.name === "lesson" && L.steps[L.i] === st) renderLesson(); }, 450); }
      if (st.matched.length === st.left.length) { st.checked = true; st.ok = st.errors === 0; if (st.graded) L.results = (L.results || []).concat({ st, ok: st.ok }); }
      renderLesson();
    });
    document.onkeydown = (e) => {
      if (document.querySelector(".modal-bg")) return;
      if (e.target.type === "range" && e.key !== "Enter") return; // las flechas mueven el deslizador
      if (/^[pP]$/.test(e.key) && st.kind === "ex" && !st.checked && st.ex && st.ex.hint && !st.hint) { st.hint = true; renderLesson(); return; }
      if (st.kind === "ex" && !st.checked && st.opts && /^[1-3]$/.test(e.key) && +e.key <= st.opts.length) { st.picked = +e.key - 1; renderLesson(); }
      else if (e.key === "ArrowLeft" && L.i > 0) { e.preventDefault(); lessonBack(); }
      else if (e.key === "Enter") {
        e.preventDefault();
        const b = $app.querySelector("#next") || $app.querySelector("#check");
        if (b && !b.disabled) b.click();
      }
    };
  }

  function lessonCheck() {
    const st = L.steps[L.i];
    const ok = stepOk(st);
    if (st.ex.t === "sim" && !ok) { st.tries = (st.tries || 0) + 1; st.miss = true; renderLesson(); return; } // en los retos se puede reintentar
    st.checked = true; st.ok = ok;
    if (st.ex.bank) { record({ q: st.ex.bank, hint: st.hint }, st.ok); save(); }
    if (st.graded) L.results = (L.results || []).concat({ st, ok: st.ok });
    renderLesson();
  }

  function lessonBack() {
    if (L.i <= 0) return;
    L.i--;
    renderLesson(); window.scrollTo(0, 0);
  }

  function lessonAdvance() {
    L.maxI = Math.max(L.maxI || 0, L.i + 1);
    L.i++;
    if (L.i >= L.steps.length) return finishLesson();
    renderLesson(); window.scrollTo(0, 0);
  }

  function finishLesson() {
    if (L.replay) { go({ name: "module", mod: L.mod.id, tab: "sum", sec: L.node.sec.id }); return; }
    const res = L.results || [];
    const right = res.filter((r) => r.ok).length;
    const pct = res.length ? Math.round((right / res.length) * 100) : 100;
    const pass = pct >= PASS;
    if (pass) {
      S.learn.done[L.node.id] = Math.max(S.learn.done[L.node.id] || 0, pct);
    }
    const xp = right * 10 + (pass ? 20 : 0);
    S.xp += xp; touchStreak(); save();
    L.result = { right, total: res.length, pct, pass, xp, secs: Math.round((Date.now() - L.t0) / 1000), wrong: res.filter((r) => !r.ok) };
    go({ name: "lres" });
  }

  function renderLessonResult() {
    const r = L.result;
    const mm = `${Math.floor(r.secs / 60)}:${String(r.secs % 60).padStart(2, "0")}`;
    const title = r.pass ? (L.kind === "test" ? "¡Capítulo completado!" : "¡Lección superada!") : "Casi lo tienes";
    const wrongList = r.wrong.map(({ st }) => {
      const ex = st.ex;
      const q = ex.t === "tf" ? ex.s : ex.t === "fill" ? ex.s.replace("___", "____") : ex.t === "match" ? "Emparejar conceptos" : ex.q;
      const ans = ex.t === "match" ? ex.pairs.map((p) => `${p[0]} → ${p[1]}`).join(" · ") : st.opts[st.correct];
      return `<div class="rev-item ko"><div class="q">${md(q)}</div><div class="a g">${ICON("check", 14)} ${md(ans)}</div>${ex.e ? `<div class="e">${md(ex.e)}</div>` : ""}</div>`;
    }).join("");
    $app.innerHTML = `
      <div class="screen result ${animate ? "anim" : ""}">
        ${MASCOT.replace('class="mascot"', 'class="mascot" style="width:110px;height:110px"')}
        <h1 class="${r.pass ? "" : "fail"}">${title}</h1>
        <div class="sub">${r.right} de ${r.total} correctas · ${r.pass ? `superado (mínimo ${PASS}%)` : `necesitas un ${PASS}% para avanzar`}</div>
        <div class="tiles">
          <div class="tile y"><div class="h">XP</div><div class="v">${ICON("xp", 22)} ${r.xp}</div></div>
          <div class="tile ${r.pass ? "g" : "r"}"><div class="h">Precisión</div><div class="v">${ICON("target", 22)} ${r.pct}%</div></div>
          <div class="tile b"><div class="h">Tiempo</div><div class="v">${ICON("clock", 22)} ${mm}</div></div>
        </div>
        <div class="res-actions">
          ${r.pass ? `<button class="btn" id="cont">Continuar la ruta</button>` : `<button class="btn" id="retry">Repetir</button>`}
          <button class="btn ghost" id="path">Volver a la ruta</button>
        </div>
        ${wrongList ? `<div class="review"><h2 style="margin-bottom:14px">Para repasar</h2>${wrongList}</div>` : ""}
      </div>`;
    if (r.pass) confetti();
    const back = () => go({ name: "module", mod: L.mod.id, tab: "learn", scrollToCurrent: L.node.sec.id, from: L.node.id });
    const c = $app.querySelector("#cont"); if (c) c.onclick = back;
    $app.querySelector("#path").onclick = back;
    const rt = $app.querySelector("#retry");
    if (rt) rt.onclick = () => L.kind === "lesson" ? startLesson(L.mod, L.node) : startChapterTest(L.mod, L.node);
  }

  document.addEventListener("click", (e) => { if (e.target.closest && e.target.closest("#themeBtn")) toggleTheme(); });
  applyTheme();
  render();
})();
