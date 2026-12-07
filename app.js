/* ADS · Análisis de Sistemas: app de estudio.
   Progreso en localStorage y, si se configura, en un repo de GitHub (progress.json). */
(function () {
"use strict";

const LS_STATE = "ads-estudio-state-v1";
const LS_SYNC = "ads-estudio-sync-v1";
const LS_LAST = "ads-estudio-last";
const FECHAS = [
  { t: "Recuperatorio 2.º parcial", d: new Date("2026-12-10T08:30:00-03:00"), lugar: "Medrano" },
  { t: "Recuperatorio 1.er parcial", d: new Date("2026-12-14T08:30:00-03:00"), lugar: "Medrano" }
];

// ---------- índices ----------
const PUNTOS = {};
PARCIALES.forEach(p => p.puntos.forEach((pt, i) => { PUNTOS[pt.id] = { punto: pt, parcial: p, idx: i }; }));

// ---------- estado ----------
let state = loadJSON(LS_STATE, { entries: {} });
if (!state.entries) state.entries = {};
function loadJSON(k, def) { try { return JSON.parse(localStorage.getItem(k)) || def; } catch (e) { return def; } }
function get(key, def) { const e = state.entries[key]; return e && e.v !== undefined && e.v !== null ? e.v : def; }
function set(key, v) {
  state.entries[key] = { v, ts: Date.now() };
  localStorage.setItem(LS_STATE, JSON.stringify(state));
  Sync.schedule();
  refreshProgress();
}
function mergeStates(a, b) {
  const out = { entries: Object.assign({}, a.entries) };
  for (const [k, e] of Object.entries(b.entries || {})) {
    if (!out.entries[k] || (e.ts || 0) > (out.entries[k].ts || 0)) out.entries[k] = e;
  }
  return out;
}

// ---------- sincronización con GitHub ----------
const Sync = {
  cfg: loadJSON(LS_SYNC, null),
  sha: null, timer: null, busy: false, pending: false,
  enabled() { return !!(this.cfg && this.cfg.token && this.cfg.repo); },
  api(path) { return `https://api.github.com/repos/${this.cfg.repo}/contents/${path || this.cfg.path || "progress.json"}`; },
  headers() { return { "Authorization": "Bearer " + this.cfg.token, "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28" }; },
  status(txt, cls) { const el = document.getElementById("sync-status"); if (el) { el.textContent = txt; el.className = "sync-status " + (cls || ""); } },
  async pull() {
    const r = await fetch(this.api() + "?t=" + Date.now(), { headers: this.headers(), cache: "no-store" });
    if (r.status === 404) { this.sha = null; return null; }
    if (!r.ok) throw new Error("GitHub respondió " + r.status);
    const j = await r.json();
    this.sha = j.sha;
    const bytes = Uint8Array.from(atob(j.content.replace(/\n/g, "")), c => c.charCodeAt(0));
    return JSON.parse(new TextDecoder().decode(bytes));
  },
  async push() {
    const json = JSON.stringify(state, null, 1);
    const bytes = new TextEncoder().encode(json);
    let bin = ""; bytes.forEach(b => bin += String.fromCharCode(b));
    const body = { message: "Progreso " + new Date().toLocaleString("es-AR"), content: btoa(bin) };
    if (this.sha) body.sha = this.sha;
    const r = await fetch(this.api(), { method: "PUT", headers: this.headers(), body: JSON.stringify(body) });
    if (r.status === 409 || r.status === 422) return false;   // sha viejo
    if (!r.ok) throw new Error("GitHub respondió " + r.status);
    this.sha = (await r.json()).content.sha;
    return true;
  },
  async syncNow() {
    if (!this.enabled()) { this.status("Guardado en este navegador", ""); return; }
    if (this.busy) { this.pending = true; return; }
    this.busy = true; this.status("Sincronizando…", "busy");
    try {
      for (let intento = 0; intento < 3; intento++) {
        const remoto = await this.pull();
        if (remoto) {
          const antes = JSON.stringify(state.entries);
          state = mergeStates(state, remoto);
          localStorage.setItem(LS_STATE, JSON.stringify(state));
          if (JSON.stringify(state.entries) !== antes) { refreshProgress(); rerenderIfNeeded(); }
          if (JSON.stringify(remoto.entries) === JSON.stringify(state.entries)) break;  // nada que subir
        }
        if (await this.push()) break;
      }
      this.status("Guardado en GitHub · " + new Date().toLocaleTimeString("es-AR", { hour: "2-digit", minute: "2-digit" }), "ok");
    } catch (e) {
      this.status("Sin sincronizar: " + e.message, "err");
    } finally {
      this.busy = false;
      if (this.pending) { this.pending = false; this.schedule(); }
    }
  },
  schedule() {
    if (!this.enabled()) { this.status("Guardado en este navegador", ""); return; }
    clearTimeout(this.timer);
    this.status("Cambios sin subir…", "busy");
    this.timer = setTimeout(() => this.syncNow(), 2500);
  },
  save(cfg) { this.cfg = cfg; this.sha = null; if (cfg) localStorage.setItem(LS_SYNC, JSON.stringify(cfg)); else localStorage.removeItem(LS_SYNC); }
};
let needsRerender = false;
function rerenderIfNeeded() { needsRerender = true; setTimeout(() => { if (needsRerender && !document.activeElement.matches("textarea, input")) { needsRerender = false; route(); } }, 50); }


// ---------- utilidades ----------
function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
function el(html) { const d = document.createElement("div"); d.innerHTML = html.trim(); return d.firstElementChild; }
const saveTimers = {};
function debounceSave(key, v) { clearTimeout(saveTimers[key]); saveTimers[key] = setTimeout(() => set(key, v), 600); }
function autosize(ta) { ta.style.height = "auto"; ta.style.height = Math.max(90, ta.scrollHeight + 4) + "px"; }
function mcOk(b) { return get("mc:" + b.id) === b.a; }

// ---------- progreso ----------
function itemsDeModulo(m) {
  const items = [];
  m.bloques.forEach(b => {
    if (b.t === "mc") items.push({ k: "mc", ok: mcOk(b) });
    if (b.t === "exam") items.push({ k: "exam", ok: puntoOk(b.ref) });
  });
  return items;
}
function puntoOk(id) {
  const info = PUNTOS[id]; if (!info) return false;
  const pt = info.punto;
  return pt.tipo === "vf" || pt.tipo === "mc" ? get("mc:" + pt.id) === pt.a : !!get("done:" + pt.id);
}
function itemsTP() { return TP.defensa.map((q, i) => ({ ok: !!get("tp:def" + i) })); }
function pct(items) { return items.length ? Math.round(100 * items.filter(i => i.ok).length / items.length) : 0; }
function refreshProgress() {
  MODULOS.forEach(m => {
    const p = pct(itemsDeModulo(m));
    document.querySelectorAll(`[data-prog="${m.id}"]`).forEach(e => e.style.setProperty("--p", p + "%"));
    document.querySelectorAll(`[data-read="${m.id}"]`).forEach(e => e.classList.toggle("leido", !!get("read:" + m.id)));
  });
  PARCIALES.forEach(p => {
    document.querySelectorAll(`[data-prog="${p.id}"]`).forEach(e => e.style.setProperty("--p", pct(p.puntos.map(pt => ({ ok: puntoOk(pt.id) }))) + "%"));
  });
  document.querySelectorAll(`[data-prog="tp"]`).forEach(e => e.style.setProperty("--p", pct(itemsTP()) + "%"));
  const total = [];
  MODULOS.forEach(m => total.push(...itemsDeModulo(m).filter(i => i.k !== "exam")));
  PARCIALES.forEach(p => p.puntos.forEach(pt => total.push({ ok: puntoOk(pt.id) })));
  const g = document.getElementById("global-prog");
  if (g) { const p = pct(total); g.style.setProperty("--p", p + "%"); g.title = p + "% completado"; }
}

// ---------- componentes ----------
function renderMC(b, tag) {
  const box = el(`<div class="card mc" id="${b.id}"><div class="tag">${tag || "Pregunta rápida"}</div><div class="q">${b.q}</div><div class="opts"></div><div class="exp" hidden></div></div>`);
  const opts = box.querySelector(".opts"), exp = box.querySelector(".exp");
  function paint() {
    const ch = get("mc:" + b.id, null);
    opts.innerHTML = "";
    b.o.forEach((o, i) => {
      const btn = el(`<button class="opt">${o}</button>`);
      if (ch !== null) {
        btn.disabled = true;
        if (i === b.a) btn.classList.add("right");
        else if (i === ch) btn.classList.add("wrong");
      }
      btn.onclick = () => { set("mc:" + b.id, i); paint(); };
      opts.appendChild(btn);
    });
    if (ch !== null) {
      exp.hidden = false;
      exp.innerHTML = `<b>${ch === b.a ? "¡Bien!" : "No."}</b> ${b.e} <button class="link retry">Reintentar</button>`;
      exp.querySelector(".retry").onclick = () => { set("mc:" + b.id, null); paint(); };
    } else exp.hidden = true;
  }
  paint();
  return box;
}
// Punto de parcial: V/F o MC se responde con botones; teórico o práctico con caja de texto + solución
function renderPunto(id, enParcial) {
  const info = PUNTOS[id];
  if (!info) return el(`<div class="card">Falta el punto ${id}</div>`);
  const { punto: pt, parcial } = info;
  const tag = enParcial ? `Punto ${pt.n}` : `De parcial · ${parcial.titulo} · punto ${pt.n}`;
  if (pt.tipo === "vf") return renderMC({ id: pt.id, q: pt.enunciado, o: ["Verdadero", "Falso"], a: pt.a, e: pt.explicacion }, tag + " · V o F");
  if (pt.tipo === "mc") return renderMC({ id: pt.id, q: pt.enunciado, o: pt.o, a: pt.a, e: pt.explicacion }, tag);
  const box = el(`<div class="card ej exam" id="ej-${pt.id}">
    <div class="ej-head"><span class="tag">${tag}${pt.tipo === "prac" ? " · práctico" : " · teoría"}</span><label class="done"><input type="checkbox"> Lo resolví</label></div>
    <div class="enun">${pt.enunciado}</div>
    <textarea class="editor txt" spellcheck="true" placeholder="Escribí tu respuesta como en el parcial…"></textarea>
    <div class="ej-actions"><button class="btn ghost sol-toggle">Ver resolución</button></div>
    <div class="sol" hidden><div class="solbody">${pt.solucion}</div>${pt.explicacion ? `<div class="exp">${pt.explicacion}</div>` : ""}</div>
  </div>`);
  const ta = box.querySelector("textarea"), chk = box.querySelector(".done input");
  ta.value = get("txt:" + pt.id, "");
  autosize(ta);
  ta.addEventListener("input", () => { autosize(ta); debounceSave("txt:" + pt.id, ta.value); });
  chk.checked = !!get("done:" + pt.id);
  box.classList.toggle("is-done", chk.checked);
  chk.onchange = () => { set("done:" + pt.id, chk.checked); box.classList.toggle("is-done", chk.checked); };
  const sol = box.querySelector(".sol"), tog = box.querySelector(".sol-toggle");
  tog.onclick = () => { sol.hidden = !sol.hidden; tog.textContent = sol.hidden ? "Ver resolución" : "Ocultar resolución"; };
  return box;
}
function renderBloque(b) {
  if (b.t === "h") return el(`<h2>${b.x}</h2>`);
  if (b.t === "h3") return el(`<h3>${b.x}</h3>`);
  if (b.t === "p") return el(`<p>${b.x}</p>`);
  if (b.t === "tip") return el(`<div class="tip">${b.x}</div>`);
  if (b.t === "ojo") return el(`<div class="tip ojo">${b.x}</div>`);
  if (b.t === "ul") return el(`<ul>${b.x.map(i => `<li>${i}</li>`).join("")}</ul>`);
  if (b.t === "ol") return el(`<ol>${b.x.map(i => `<li>${i}</li>`).join("")}</ol>`);
  if (b.t === "pre") return el(`<pre class="code plain">${esc(b.x)}</pre>`);
  if (b.t === "table") return el(`<div class="tbl"><table><thead><tr>${b.head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`);
  if (b.t === "img") {
    const srcs = Array.isArray(b.src) ? b.src : [b.src];
    return el(`<figure class="fig${srcs.length > 1 ? " duo" : ""}">${srcs.map(s => `<a href="${s}" target="_blank" rel="noopener"><img src="${s}" alt="${esc(b.cap || "")}" loading="lazy"></a>`).join("")}${b.cap ? `<figcaption>${b.cap}</figcaption>` : ""}</figure>`);
  }
  if (b.t === "mc") return renderMC(b);
  if (b.t === "exam") return renderPunto(b.ref, false);
  return el(`<div></div>`);
}

// ---------- vistas ----------
const main = () => document.getElementById("main");
function setActive(hash) {
  document.querySelectorAll("#nav a").forEach(a => a.classList.toggle("active", a.getAttribute("href") === hash));
}
function cuenta(d) {
  const dias = (d - new Date()) / 86400000;
  if (dias <= 0) return "ya fue";
  if (dias < 1) return `faltan <b>${Math.floor(dias * 24)}</b> horas`;
  return `faltan <b>${Math.floor(dias)}</b> días y ${Math.floor((dias % 1) * 24)} h`;
}
function viewHome() {
  const ultimo = localStorage.getItem(LS_LAST);
  const nMC = MODULOS.reduce((a, m) => a + m.bloques.filter(b => b.t === "mc").length, 0);
  const nPts = PARCIALES.reduce((a, p) => a + p.puntos.length, 0);
  main().innerHTML = `
  <section class="hero">
    <h1>Análisis de Sistemas de Información</h1>
    <p class="lead">Toda la cursada 2026 (K2151, aula de Garbarini) para leer de corrido y fijar con multiple choice, más los parciales de la cátedra Pollo, la de Cinthia Vegega, resueltos.</p>
    <div class="fechas">${FECHAS.map(f => `<div class="count"><span>${f.t} · ${f.d.toLocaleDateString("es-AR", { weekday: "short", day: "numeric", month: "numeric" })} 8:30 · ${f.lugar}</span><span>${cuenta(f.d)}</span></div>`).join("")}</div>
    ${ultimo ? `<a class="btn" href="${ultimo}">Seguir donde quedé →</a>` : `<a class="btn" href="#/${MODULOS[0].id}">Empezar por el módulo 1 →</a>`}
    <a class="btn ghost" href="#/tp">TP anual y presentación oral</a>
  </section>
  <section>
    <h2>Cómo está armado</h2>
    <ol class="how">
      <li><b>${MODULOS.length} módulos de lectura</b> en el orden del aula. Entre párrafos hay <b>${nMC} preguntas de multiple choice</b>: elegís, ves si estaba bien y por qué.</li>
      <li>Cuando un tema ya se vio, aparecen <b>puntos de parciales reales</b> en el medio de la lectura.</li>
      <li>Al final, <b>${PARCIALES.length} parciales</b> (${nPts} puntos): los V/F se contestan con botones, la teoría y los prácticos en una caja de texto, y después comparás con la resolución.</li>
      <li>Todo se guarda solo. Si conectás GitHub (arriba a la derecha) queda en tu repo y lo seguís desde otra compu o el celular.</li>
    </ol>
  </section>
  <section><h2>1.er parcial</h2><div class="grid">${MODULOS.filter(m => m.parcial === 1).map(tile).join("")}</div></section>
  <section><h2>2.º parcial</h2><div class="grid">${MODULOS.filter(m => m.parcial === 2).map(tile).join("")}</div></section>
  <section><h2>Parciales</h2><div class="grid">${PARCIALES.map(p => `
    <a class="tile" href="#/parcial/${p.id}"><span class="tt">${p.titulo}</span><span class="rs">${p.fecha} · ${p.puntos.length} puntos</span><span class="bar" data-prog="${p.id}"></span></a>`).join("")}
    <a class="tile" href="#/machete"><span class="tt">Machete</span><span class="rs">Todo lo que se pregunta siempre, en una página.</span></a>
    <a class="tile" href="#/tp"><span class="tt">TP anual · Entropix</span><span class="rs">Qué pide la cátedra, en qué estado está y guion de la presentación.</span><span class="bar" data-prog="tp"></span></a>
  </div></section>
  <section class="fuentes"><h2>Fuentes</h2><p>${FUENTES}</p></section>`;
  refreshProgress();
}
function tile(mo) {
  return `<a class="tile" href="#/${mo.id}" data-read="${mo.id}"><span class="num">${mo.n}</span><span class="tt">${mo.titulo}</span><span class="rs">${mo.resumen}</span><span class="bar" data-prog="${mo.id}"></span></a>`;
}
function viewModulo(id) {
  const mo = MODULOS.find(x => x.id === id);
  if (!mo) return viewHome();
  localStorage.setItem(LS_LAST, "#/" + id);
  const m = main();
  m.innerHTML = `<header class="mod-head"><div class="kicker">Módulo ${mo.n} de ${MODULOS.length} · ${mo.parcial === 1 ? "1.er" : "2.º"} parcial</div><h1>${mo.titulo}</h1><p class="lead">${mo.resumen}</p></header><article class="reading"></article>`;
  const art = m.querySelector(".reading");
  mo.bloques.forEach(b => art.appendChild(renderBloque(b)));
  const i = MODULOS.indexOf(mo), sig = MODULOS[i + 1];
  const foot = el(`<div class="mod-foot"><label class="done big"><input type="checkbox"> Terminé de leer este módulo</label>
    ${sig ? `<a class="btn" href="#/${sig.id}">Siguiente: ${sig.titulo} →</a>` : `<a class="btn" href="#/parcial/${PARCIALES[0].id}">Ir a los parciales →</a>`}</div>`);
  const c = foot.querySelector("input"); c.checked = !!get("read:" + mo.id); c.onchange = () => set("read:" + mo.id, c.checked);
  art.appendChild(foot);
}
function viewParcial(id) {
  const p = PARCIALES.find(x => x.id === id);
  if (!p) return viewHome();
  localStorage.setItem(LS_LAST, "#/parcial/" + id);
  const m = main();
  m.innerHTML = `<header class="mod-head"><div class="kicker">${p.fecha}</div><h1>${p.titulo}</h1>${p.fuente ? `<p class="links">${p.fuente}</p>` : ""}</header>
    <article class="reading"><div class="intro">${p.intro}</div></article>`;
  const art = m.querySelector(".reading");
  let sec = null;
  p.puntos.forEach(pt => {
    if (pt.seccion && pt.seccion !== sec) { sec = pt.seccion; art.appendChild(el(`<h2>${sec}</h2>`)); }
    if (pt.contexto) art.appendChild(el(`<div class="ctx">${pt.contexto}</div>`));
    art.appendChild(renderPunto(pt.id, true));
  });
  const i = PARCIALES.indexOf(p), sig = PARCIALES[i + 1];
  art.appendChild(el(`<div class="mod-foot">${sig ? `<a class="btn" href="#/parcial/${sig.id}">Siguiente: ${sig.titulo} →</a>` : `<a class="btn" href="#/machete">Ver el machete →</a>`}</div>`));
}
function viewMachete() {
  main().innerHTML = `<header class="mod-head"><div class="kicker">Para repasar antes de entrar</div><h1>Machete</h1></header><article class="reading machete">${MACHETE}</article>`;
}
function viewTP() {
  localStorage.setItem(LS_LAST, "#/tp");
  const m = main();
  m.innerHTML = `<header class="mod-head"><div class="kicker">Trabajo Práctico Anual 2026 · Grupo 6 · Matrix Solutions S.A.</div><h1>${TP.titulo}</h1><p class="lead">${TP.resumen}</p>
    <p class="links"><a href="presentacion.html" target="_blank">Abrir la presentación (diapositivas) →</a></p></header><article class="reading"></article>`;
  const art = m.querySelector(".reading");
  TP.bloques.forEach(b => art.appendChild(renderBloque(b)));
  art.appendChild(el(`<h2>Preguntas probables en la defensa</h2>`));
  art.appendChild(el(`<p>Pensá la respuesta en voz alta, después abrí la sugerida y marcá <b>La sé</b>. La guía lo dice clarito: quien no puede explicar lo que modeló, probablemente no lo comprendió.</p>`));
  TP.defensa.forEach((d, i) => {
    const box = el(`<div class="card ej defensa"><div class="ej-head"><span class="tag">Pregunta ${i + 1}</span><label class="done"><input type="checkbox"> La sé</label></div>
      <div class="enun"><b>${d.q}</b></div><div class="ej-actions"><button class="btn ghost small sol-toggle">Ver respuesta sugerida</button></div><div class="sol" hidden><div class="solbody">${d.r}</div></div></div>`);
    const chk = box.querySelector("input"); chk.checked = !!get("tp:def" + i); box.classList.toggle("is-done", chk.checked);
    chk.onchange = () => { set("tp:def" + i, chk.checked); box.classList.toggle("is-done", chk.checked); };
    const sol = box.querySelector(".sol"), tog = box.querySelector(".sol-toggle");
    tog.onclick = () => { sol.hidden = !sol.hidden; tog.textContent = sol.hidden ? "Ver respuesta sugerida" : "Ocultar"; };
    art.appendChild(box);
  });
}
function viewSync() {
  const c = Sync.cfg || { repo: "tomytsa/ads-estudio-progreso", path: "progress.json", token: "" };
  main().innerHTML = `<header class="mod-head"><div class="kicker">Ajustes</div><h1>Guardar el progreso en GitHub</h1></header>
  <article class="reading">
    <p>El progreso siempre se guarda en este navegador. Para que además quede en GitHub (y lo veas desde otra compu o el celular), la página escribe un <code>progress.json</code> en un repo privado tuyo. Necesita un token que sólo pueda tocar ese repo:</p>
    <ol>
      <li>Entrá a <a href="https://github.com/settings/personal-access-tokens/new" target="_blank">crear un fine-grained token</a>.</li>
      <li>Repository access: <b>Only select repositories</b> → <code>${esc(c.repo.split("/")[1] || "ads-estudio-progreso")}</code>.</li>
      <li>Permissions → Repository → <b>Contents: Read and write</b>. Expiración: la que quieras.</li>
      <li>Copiá el token y pegalo acá. Queda guardado sólo en este navegador.</li>
    </ol>
    <div class="form">
      <label>Repo <input id="s-repo" value="${esc(c.repo)}"></label>
      <label>Archivo <input id="s-path" value="${esc(c.path || "progress.json")}"></label>
      <label>Token <input id="s-token" type="password" value="${esc(c.token || "")}" placeholder="github_pat_…"></label>
      <div class="row"><button class="btn" id="s-save">Guardar y sincronizar</button> <button class="btn ghost" id="s-off">Desconectar</button></div>
      <p id="s-msg" class="hint"></p>
    </div>
    <h2>Copia de seguridad</h2>
    <p><button class="btn ghost" id="s-export">Descargar progreso (.json)</button> <label class="btn ghost">Importar .json <input type="file" id="s-import" accept=".json" hidden></label></p>
  </article>`;
  const msg = document.getElementById("s-msg");
  document.getElementById("s-save").onclick = async () => {
    Sync.save({ repo: document.getElementById("s-repo").value.trim(), path: document.getElementById("s-path").value.trim() || "progress.json", token: document.getElementById("s-token").value.trim() });
    msg.textContent = "Probando…";
    await Sync.syncNow();
    msg.textContent = document.getElementById("sync-status").textContent;
  };
  document.getElementById("s-off").onclick = () => { Sync.save(null); Sync.status("Guardado en este navegador", ""); msg.textContent = "Desconectado. El progreso sigue en este navegador."; };
  document.getElementById("s-export").onclick = () => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([JSON.stringify(state, null, 1)], { type: "application/json" }));
    a.download = "ads-estudio-progreso.json"; a.click();
  };
  document.getElementById("s-import").onchange = async (e) => {
    const f = e.target.files[0]; if (!f) return;
    try { state = mergeStates(state, JSON.parse(await f.text())); localStorage.setItem(LS_STATE, JSON.stringify(state)); Sync.schedule(); refreshProgress(); msg.textContent = "Importado."; }
    catch (err) { msg.textContent = "Archivo inválido."; }
  };
}

function buildNav() {
  document.getElementById("nav").innerHTML = `
    <a href="#/">Inicio</a>
    <a href="#/tp"><span class="nt">TP anual y presentación</span><span class="mini" data-prog="tp"></span></a>
    <div class="navsec">1.er parcial</div>
    ${MODULOS.filter(m => m.parcial === 1).map(navItem).join("")}
    <div class="navsec">2.º parcial</div>
    ${MODULOS.filter(m => m.parcial === 2).map(navItem).join("")}
    <div class="navsec">Parciales</div>
    ${PARCIALES.map(p => `<a href="#/parcial/${p.id}"><span class="nt">${p.titulo}</span><span class="mini" data-prog="${p.id}"></span></a>`).join("")}
    <a href="#/machete"><span class="nt">Machete</span></a>`;
}
function navItem(m) { return `<a href="#/${m.id}" data-read="${m.id}"><span class="nn">${m.n}</span><span class="nt">${m.titulo}</span><span class="mini" data-prog="${m.id}"></span></a>`; }
function route() {
  const h = location.hash || "#/";
  const parts = h.slice(2).split("/");
  if (!parts[0]) viewHome();
  else if (parts[0] === "parcial") viewParcial(parts[1]);
  else if (parts[0] === "machete") viewMachete();
  else if (parts[0] === "sync") viewSync();
  else if (parts[0] === "tp") viewTP();
  else viewModulo(parts[0]);
  setActive(h);
  document.body.classList.remove("nav-open");
  window.scrollTo(0, 0);
  refreshProgress();
}

window.addEventListener("hashchange", route);
document.addEventListener("DOMContentLoaded", () => {
  buildNav();
  document.getElementById("menu-btn").onclick = () => document.body.classList.toggle("nav-open");
  route();
  if (Sync.enabled()) Sync.syncNow(); else Sync.status("Guardado en este navegador", "");
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible" && Sync.enabled()) Sync.syncNow(); });
});
})();
