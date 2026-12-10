/* app.js — interfaz de la guía del final de AGA (mismo esqueleto que la guía de EDD) */
(function () {
'use strict';
var A = AL;
var $ = function (s, r) { return (r || document).querySelector(s); };
var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
function h(tag, attrs, html) {
  var e = document.createElement(tag);
  if (attrs) for (var k in attrs) { if (k === 'class') e.className = attrs[k]; else e.setAttribute(k, attrs[k]); }
  if (html != null) e.innerHTML = html;
  return e;
}
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
function rnd(n) { return Math.floor(Math.random() * n); }
function pick(a) { return a[rnd(a.length)]; }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function store(k, v) {
  try { if (v === undefined) { var r = localStorage.getItem('aga.' + k); return r ? JSON.parse(r) : null; } localStorage.setItem('aga.' + k, JSON.stringify(v)); } catch (e) { return null; }
}
function sameSet(a, b) { return a.length === b.length && a.every(function (x) { return b.indexOf(x) >= 0; }); }
function m(s) { return '\\(' + s + '\\)'; }
function strip(s) { return String(s).replace(/<[^>]+>/g, '').replace(/\\\(|\\\)/g, ''); }

/* ============ LaTeX: KaTeX carga diferido; renderizamos cuando esté ============ */
var pending = [];
function MATH(el) {
  if (!el) return el;
  if (window.renderMathInElement) {
    try { window.renderMathInElement(el, { delimiters: [{ left: '\\[', right: '\\]', display: true }, { left: '\\(', right: '\\)', display: false }], throwOnError: false }); } catch (e) { /* nada */ }
  } else pending.push(el);
  return el;
}
function flushMath() { var p = pending; pending = []; p.forEach(MATH); }

/* ============ TABS ============ */
var TABS = ['saber', 'teoria', 'demos', 'ejercicios', 'conicas', 'matrices', 'quizzes', 'finales', 'simulacro'];
var rendered = {}, RENDER = {};
function showTab(id, anchor) {
  if (TABS.indexOf(id) < 0) id = 'saber';
  TABS.forEach(function (t) { var on = t === id; $('#tab-' + t).setAttribute('aria-selected', on ? 'true' : 'false'); $('#' + t).hidden = !on; });
  if (!rendered[id]) { rendered[id] = true; RENDER[id](); MATH($('#' + id)); }
  try { if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id); } catch (e) { /* nada */ }
  if (anchor) { var el = document.getElementById(anchor); if (el) setTimeout(function () { el.scrollIntoView({ behavior: 'smooth' }); if (el.tagName === 'DETAILS') el.open = true; }, 40); }
}
function initTabs() {
  TABS.forEach(function (t) { $('#tab-' + t).addEventListener('click', function () { showTab(t); window.scrollTo(0, 0); }); });
  window.addEventListener('hashchange', function () { showTab(location.hash.replace('#', '')); });
  showTab(location.hash.replace('#', '') || 'saber');
}
/* links internos en cualquier panel: data-tab, data-card, data-demo */
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[data-card]');
  if (a) { e.preventDefault(); showTab('teoria', 'card-' + a.dataset.card); return; }
  a = e.target.closest('a[data-demo]');
  if (a) { e.preventDefault(); showTab('demos', 'demo-' + a.dataset.demo); return; }
  a = e.target.closest('a[data-tab]');
  if (a) { e.preventDefault(); showTab(a.dataset.tab); window.scrollTo(0, 0); }
});

/* ============ FECHA DE LA MESA ============ */
/* Cuando se confirme la fecha: EXAM = '2027-02-18T09:00:00-03:00' y MESA_TXT = 'Mesa de final · jueves 18 de febrero'. */
var EXAM = null;
var MESA_TXT = null;
function countdown() {
  var el = $('#countdown');
  if (MESA_TXT) $('#mesa').textContent = MESA_TXT;
  if (!EXAM) { el.textContent = ''; return; }
  var target = new Date(EXAM).getTime();
  function tick() {
    var d = target - Date.now();
    if (d <= 0) { el.textContent = 'La mesa ya empezó o terminó'; return; }
    var days = Math.floor(d / 864e5), hs = Math.floor(d % 864e5 / 36e5), mi = Math.floor(d % 36e5 / 6e4);
    el.textContent = 'Faltan ' + (days > 0 ? days + ' d ' : '') + hs + ' h ' + mi + ' min';
  }
  tick(); setInterval(tick, 30000);
}

/* ============ utilidades de datos ============ */
var UNAME = {}; DATA.unidades.forEach(function (u) { UNAME[u.id] = u.t; });
var GEN_U = { conicas: 'con', ev: 'ev', pi: 'pi', tl: 'tl', av: 'av' };
function cardTitle(id) { for (var i = 0; i < DATA.teoria.length; i++) if (DATA.teoria[i].id === id) return DATA.teoria[i].t; return id; }
function refChips(ids) { return (ids || []).map(function (id) { return '<a class="pill acc" href="#teoria" data-card="' + id + '">' + esc(cardTitle(id)) + '</a>'; }).join(''); }
function demoIndex(txt) { for (var i = 0; i < DATA.demos.length; i++) if (DATA.demos[i].t.indexOf(txt) >= 0) return i; return -1; }
function tipoById(id) { var r = null; DATA.tipos.forEach(function (u) { u.tipos.forEach(function (t) { if (t.id === id) r = t; }); }); return r; }
function finEx(fid, n) { var f = DATA.finales.filter(function (x) { return x.id === fid; })[0]; if (!f) return null; var e = f.ex.filter(function (x) { return x.n === n; })[0]; return e ? { f: f, e: e } : null; }
function pasosHtml(pasos) { return pasos && pasos.length ? '<ol class="steps">' + pasos.map(function (p) { return '<li><b>' + p[0] + '.</b> ' + p[1] + '</li>'; }).join('') + '</ol>' : ''; }
function demoProof(d) { return '<p class="muted">' + d.h + '</p><ol class="steps">' + d.p.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ol>'; }

/* ============ tarjetas de práctica ============ */
function quizCard(q, num, onAnswer) {
  var multi = q.a.length > 1;
  var card = h('div', { class: 'q-card' });
  var rid = Math.random().toString(36).slice(2, 6);
  var opts = q.o.map(function (o, i) { return '<label class="q-opt"><input type="' + (multi ? 'checkbox' : 'radio') + '" name="q' + num + '-' + rid + '" value="' + i + '"> <span>' + o + '</span></label>'; }).join('');
  card.innerHTML = '<div class="q-num">' + num + '</div><div class="q-body"><div class="eyebrow">' + (q.t || '') + (multi ? ' · elegí ' + q.a.length : '') + '</div><div class="q-q">' + q.q + '</div><div class="q-opts">' + opts + '</div>' +
    '<div class="q-actions"><button class="btn primary q-chk">Corregir</button></div><div class="q-fb" hidden></div></div>';
  var done = false;
  $('.q-chk', card).addEventListener('click', function () {
    if (done) return;
    var sel = $$('input:checked', card).map(function (i) { return parseInt(i.value, 10); });
    if (!sel.length) return;
    done = true;
    var ok = sameSet(sel, q.a);
    $$('.q-opt', card).forEach(function (lab, i) { $('input', lab).disabled = true; if (q.a.indexOf(i) >= 0) lab.classList.add('ok'); else if (sel.indexOf(i) >= 0) lab.classList.add('bad'); });
    var fb = $('.q-fb', card); fb.hidden = false; fb.className = 'q-fb ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = '<b>' + (ok ? 'Correcto.' : 'No es esa.') + '</b> ' + (q.e || ''); MATH(fb); $('.q-chk', card).hidden = true;
    if (onAnswer) onAnswer(ok);
  });
  return MATH(card);
}
function flashCard(q, num, onAnswer) {
  var card = h('div', { class: 'q-card' });
  card.innerHTML = '<div class="q-num">' + num + '</div><div class="q-body"><div class="eyebrow">' + esc(q.t || '') + '</div><div class="q-q enun">' + q.q + '</div>' +
    '<p class="muted">Resolvelo en papel como en el final (con justificación) y después compará.</p>' +
    '<div class="q-actions"><button class="btn primary fc-show">Ver resolución</button></div><div class="fc-ans" hidden><div class="q-fb ans">' + q.a + '</div>' +
    '<div class="actions"><span class="muted">¿Te salió completo y bien justificado?</span><button class="btn fc-ok">Sí, me salió</button><button class="btn fc-bad">Me faltó algo</button></div></div></div>';
  $('.fc-show', card).addEventListener('click', function () { $('.fc-ans', card).hidden = false; this.hidden = true; });
  function grade(ok) { $$('.fc-ans .btn', card).forEach(function (b) { b.disabled = true; }); $('.fc-ans .q-fb', card).className = 'q-fb ans ' + (ok ? 'ok' : 'bad'); if (onAnswer) onAnswer(ok); }
  $('.fc-ok', card).addEventListener('click', function () { grade(true); });
  $('.fc-bad', card).addEventListener('click', function () { grade(false); });
  return MATH(card);
}
function vfQuestion(v) { return { t: 'Verdadero o falso', q: v.q, o: ['Verdadero', 'Falso'], a: [v.a === 'Verdadero' ? 0 : 1], e: v.e }; }
/* una práctica a partir de su especificación (ver content.py) */
function makePractice(spec) {
  var i = spec.indexOf(':'), kind = i < 0 ? spec : spec.slice(0, i), arg = i < 0 ? '' : spec.slice(i + 1);
  if (kind === 'g') { var g = GEN.get(arg); return { flash: true, t: 'Generado con números nuevos · ' + g.t, q: g.q, a: g.a }; }
  if (kind === 'tp') {
    var t = tipoById(arg); if (!t) return makePractice('vf');
    var e = pick(t.ej);
    return { flash: true, t: t.t + ' · ' + e.src, q: e.enun, a: pasosHtml(e.pasos) + (e.res ? '<p class="res"><b>Resultado.</b> ' + e.res + '</p>' : '') };
  }
  if (kind === 'dm') { var k = demoIndex(arg), d = DATA.demos[k < 0 ? rnd(DATA.demos.length) : k]; return { flash: true, t: 'Demostración de memoria · tomada en ' + d.f, q: '<b>' + d.t + '.</b> ' + d.te, a: demoProof(d) }; }
  if (kind === 'vf') return vfQuestion(pick(DATA.vf));
  if (kind === 'fin') { var p = arg.split(':'), x = finEx(p[0], p[1]); if (!x) return makePractice('vf'); return { flash: true, t: 'Final de ' + x.f.nombre + ', ejercicio ' + x.e.n, q: x.e.en, a: '<p>' + x.e.res + '</p>' }; }
  if (kind === 'qz') { var qs = DATA.quiz.filter(function (q) { return q.t === arg; }); if (!qs.length) return vfQuestion(pick(DATA.vf)); return pick(qs); }
  return vfQuestion(pick(DATA.vf));
}

/* ============ QUÉ SABER ============ */
RENDER.saber = function () {
  var P = $('#saber');
  var st = store('saber') || {};
  var all = []; DATA.saber.forEach(function (g) { g.items.forEach(function (it) { it.g = g; all.push(it); }); });
  var byId = {}; all.forEach(function (it) { byId[it.id] = it; });
  var filter = 'todos', counter = 0;
  var TABNAME = { conicas: 'Calculadora de cónicas', matrices: 'Calculadora de matrices', demos: 'Demostraciones' };
  function S(id) { return st[id] || (st[id] = { ok: 0, bad: 0, streak: 0, dom: false }); }
  function status(id) { var s = st[id]; if (!s || (!s.ok && !s.bad && !s.dom)) return ['', 'sin practicar'];
    if (s.dom) return ['ok', 'lo sé']; if (s.streak === 0 && s.bad) return ['alta', 'repasar']; return ['acc', s.ok + ' bien · ' + s.bad + ' mal']; }
  var html = '<section><div><div class="eyebrow">Qué saber</div><h2>Todo lo que hay que saber hacer para el final</h2></div>' +
    '<p class="lead">Cada punto es algo concreto que te pueden pedir, agrupado por unidad y ordenado por lo que más se repite en los 21 finales. Apretá <b>Practicar</b>: te toca un ejercicio generado con números nuevos, uno de la práctica o uno de un final real. Lo resolvés en papel, abrís la resolución paso a paso y marcás si te salió. Con <b>2 bien seguidos</b> el punto queda como sabido (también lo podés tildar a mano). Tu progreso queda guardado en este navegador.</p>' +
    '<div class="tbl"><table><thead><tr><th>Cómo es el final</th><th></th></tr></thead><tbody><tr><td>8 problemas de 10 puntos</td><td>4 prácticos y 4 teóricos (demostraciones, V/F, justificar)</td></tr><tr><td>Para aprobar</td><td><b>50 de 80</b>, con al menos <b>2 teóricos y 2 prácticos</b> bien resueltos</td></tr><tr><td>El molde de 2026</td><td>1 cónica · 2 demostración · 3 proyección · 4 TL · 5 variable · 6 semejanza · 7 diagonalizar · 8 matriz asociada o V/F</td></tr></tbody></table></div>' +
    '<div class="sb-prog" id="sb-prog"></div>' +
    '<div class="actions"><button class="btn primary" id="sb-mix">Práctica mezclada</button><span class="muted">elige al azar entre lo que todavía no sabés, primero lo que marcaste para repasar</span></div><div id="sb-mixbox" class="sb-box" hidden></div>' +
    '<div class="filters" id="sb-fil" role="group" aria-label="Filtrar"><span class="eyebrow">Mostrar</span><button class="chip" data-f="todos" aria-pressed="true">Todos</button><button class="chip" data-f="pend" aria-pressed="false">Lo que no sé</button><button class="chip" data-f="rep" aria-pressed="false">Para repasar</button></div></section>';
  html += DATA.saber.map(function (g, gi) {
    var u = DATA.unidades.filter(function (x) { return x.id === g.id; })[0];
    return '<section class="sb-group" id="sb-' + g.id + '"><div class="sb-ghead"><div><div class="eyebrow">' + (gi + 1) + ' · ' + esc(g.freq) + '</div><h2>' + g.t + '</h2>' + (u ? '<a class="card-link" href="' + u.page + '">Guía larga de la unidad, con gráficos →</a>' : '') + '</div><span class="tag ' + g.prio + '">' + g.prio + '</span><span class="q-score sb-gcount" data-g="' + g.id + '"></span></div><div class="sb-list">' +
      g.items.map(function (it) {
        return '<article class="sb-item" id="sb-i-' + it.id + '" data-id="' + it.id + '"><div class="sb-row"><label class="sb-chk"><input type="checkbox" data-id="' + it.id + '" aria-label="Lo sé"></label><div class="sb-txt"><p>' + it.s + '</p><div class="sb-meta"><span class="pill sb-st"></span>' +
          refChips(it.ref) + (it.tab ? '<a class="pill" href="#' + it.tab + '" data-tab="' + it.tab + '">' + TABNAME[it.tab] + ' →</a>' : '') + '</div></div><button class="btn sb-go" data-id="' + it.id + '">Practicar</button></div><div class="sb-box" hidden></div></article>';
      }).join('') + '</div></section>';
  }).join('');
  P.innerHTML = '<div class="wrap"><main>' + html + '</main></div>';

  function save() { store('saber', st); }
  function record(id, ok) { var s = S(id); if (ok) { s.ok++; s.streak++; if (s.streak >= 2) s.dom = true; } else { s.bad++; s.streak = 0; s.dom = false; } save(); paint(); }
  function paint() {
    var tot = all.length, dom = 0;
    all.forEach(function (it) {
      var el = $('#sb-i-' + it.id), s = st[it.id], d = !!(s && s.dom), sv = status(it.id);
      if (d) dom++;
      el.classList.toggle('done', d); $('.sb-chk input', el).checked = d;
      var pl = $('.sb-st', el); pl.className = 'pill sb-st ' + sv[0]; pl.textContent = sv[1];
      var show = filter === 'todos' || (filter === 'pend' && !d) || (filter === 'rep' && s && !d && s.bad && s.streak === 0);
      el.classList.toggle('hidden-by-filter', !show);
    });
    DATA.saber.forEach(function (g) { var n = g.items.filter(function (it) { return st[it.id] && st[it.id].dom; }).length; $('.sb-gcount[data-g="' + g.id + '"]', P).textContent = n + ' de ' + g.items.length;
      $('#sb-' + g.id).classList.toggle('hidden-by-filter', g.items.every(function (it) { return $('#sb-i-' + it.id).classList.contains('hidden-by-filter'); })); });
    $('#sb-prog').innerHTML = '<div class="sb-bar"><span style="width:' + Math.round(100 * dom / tot) + '%"></span></div><div class="q-score">' + dom + ' de ' + tot + ' puntos sabidos</div>' +
      '<div class="sb-gbars">' + DATA.saber.map(function (g) { var n = g.items.filter(function (it) { return st[it.id] && st[it.id].dom; }).length; return '<a href="#saber" data-jump="sb-' + g.id + '" class="sb-gb"><span>' + g.t + '</span><span class="sb-bar sm"><span style="width:' + Math.round(100 * n / g.items.length) + '%"></span></span><span class="muted">' + n + '/' + g.items.length + '</span></a>'; }).join('') + '</div>';
  }
  function practice(it, box, mix) {
    box.hidden = false; box.innerHTML = '';
    var q = makePractice(pick(it.p)); counter++;
    if (mix) { var head = h('div', { class: 'sb-mixhead' }); head.innerHTML = '<div class="eyebrow">' + esc(it.g.t) + '</div><p><b>' + it.s + '</b></p>'; box.appendChild(MATH(head)); }
    var card = q.flash ? flashCard(q, counter, function (ok) { record(it.id, ok); }) : quizCard(q, counter, function (ok) { record(it.id, ok); });
    box.appendChild(card);
    var act = h('div', { class: 'actions' });
    act.innerHTML = '<button class="btn primary sb-next">' + (mix ? 'Siguiente punto' : 'Otro ejercicio de este punto') + '</button>' + (mix ? '<button class="btn sb-same">Otro de este punto</button>' : '') + '<button class="btn sb-close">Cerrar</button>';
    box.appendChild(act);
    $('.sb-next', act).addEventListener('click', function () { if (mix) mixNext(); else practice(it, box); });
    if (mix) $('.sb-same', act).addEventListener('click', function () { practice(it, box, true); });
    $('.sb-close', act).addEventListener('click', function () { box.hidden = true; box.innerHTML = ''; });
  }
  var lastMix = null;
  function mixNext() {
    var pend = all.filter(function (it) { return !(st[it.id] && st[it.id].dom); });
    if (!pend.length) pend = all;
    var rep = pend.filter(function (it) { var s = st[it.id]; return s && s.bad && s.streak === 0; });
    var pool = rep.length && Math.random() < 0.6 ? rep : pend;
    var alta = pool.filter(function (it) { return it.g.prio === 'alta'; });
    if (alta.length && Math.random() < 0.7) pool = alta;
    if (pool.length > 1) pool = pool.filter(function (it) { return it !== lastMix; });
    var it = pick(pool); lastMix = it;
    practice(it, $('#sb-mixbox'), true);
  }
  P.addEventListener('click', function (e) {
    var b = e.target.closest('.sb-go');
    if (b) { var it = byId[b.dataset.id]; practice(it, $('.sb-box', $('#sb-i-' + it.id))); return; }
    if (e.target.closest('#sb-mix')) { mixNext(); $('#sb-mixbox').scrollIntoView({ behavior: 'smooth', block: 'nearest' }); return; }
    var c = e.target.closest('#sb-fil .chip');
    if (c) { filter = c.dataset.f; $$('#sb-fil .chip', P).forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); }); paint(); return; }
    var j = e.target.closest('a[data-jump]'); if (j) { e.preventDefault(); var el = document.getElementById(j.dataset.jump); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
  });
  P.addEventListener('change', function (e) {
    var t = e.target; if (!t.matches('.sb-chk input')) return;
    var s = S(t.dataset.id); s.dom = t.checked; if (t.checked && s.streak < 2) s.streak = 2; if (!t.checked) s.streak = 0; save(); paint();
  });
  paint();
};

/* ============ TEORÍA ============ */
RENDER.teoria = function () {
  var P = $('#teoria'), unit = 'todas';
  var html = '<section><div><div class="eyebrow">Teoría</div><h2>Lo que tenés que saber de cada unidad</h2></div><p class="lead">Definiciones, fórmulas y recetas, en el orden en que más rinden. Cada unidad tiene además su guía larga con gráficos interactivos (link debajo del título).</p>' +
    '<div class="filters" id="t-fil"><button class="chip" data-u="todas" aria-pressed="true">Todas</button>' + DATA.unidades.map(function (u) { return '<button class="chip" data-u="' + u.id + '" aria-pressed="false">' + u.t + '</button>'; }).join('') + '</div></section>';
  html += DATA.unidades.map(function (u) {
    var cards = DATA.teoria.filter(function (c) { return c.u === u.id; });
    return '<section class="t-unit" data-u="' + u.id + '"><div><div class="eyebrow">' + esc(u.freq) + '</div><h2>' + u.t + '</h2><a class="card-link" href="' + u.page + '">Guía larga de ' + u.t.toLowerCase() + ' →</a></div><div class="concepts">' + cards.map(function (c) {
      return '<article class="concept" id="card-' + c.id + '"><div class="concept-head"><h3>' + c.t + '</h3></div><p class="muted">' + c.s + '</p><div class="body rich">' + c.b + '</div>' +
        (c.err.length ? '<div class="blk"><div class="blk-k">Errores típicos</div><ul>' + c.err.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' : '') + '</article>';
    }).join('') + '</div></section>';
  }).join('');
  P.innerHTML = '<div class="wrap"><main>' + html + '</main></div>';
  P.addEventListener('click', function (e) {
    var c = e.target.closest('#t-fil .chip'); if (!c) return;
    unit = c.dataset.u; $$('#t-fil .chip', P).forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); });
    $$('.t-unit', P).forEach(function (s) { s.classList.toggle('hidden-by-filter', unit !== 'todas' && s.dataset.u !== unit); });
  });
};

/* ============ DEMOSTRACIONES ============ */
RENDER.demos = function () {
  var P = $('#demos'), known = store('demos') || [];
  var html = '<section><div><div class="eyebrow">Teóricos</div><h2>Todas las demostraciones que tomaron</h2></div><p class="lead">La mitad del final son teóricos y hace falta tener <b>al menos 2 bien</b>. Son siempre de este banco cerrado. Para estudiarlas: leé el enunciado, escribila de memoria en papel y recién ahí abrí la demostración. Tildá las que ya te salen solas.</p>' +
    '<div class="actions"><button class="btn primary" id="dm-rand">Una al azar, de memoria</button><span class="q-score" id="dm-count"></span></div><div id="dm-box"></div></section><section class="concepts">';
  html += DATA.demos.map(function (d, i) {
    var k = known.indexOf(i) >= 0;
    return '<article class="concept demo-card' + (k ? ' done' : '') + '" id="demo-' + i + '"><div class="concept-head"><h3>' + d.t + '</h3><span class="pill">' + esc(d.f) + '</span><label class="mark"><input type="checkbox" data-i="' + i + '"' + (k ? ' checked' : '') + '> Me sale sola</label></div>' +
      '<p class="te">' + d.te + '</p><details><summary>Ver demostración</summary>' + demoProof(d) + '</details></article>';
  }).join('') + '</section>';
  P.innerHTML = '<div class="wrap"><main>' + html + '</main></div>';
  function count() { $('#dm-count').textContent = known.length + ' de ' + DATA.demos.length + ' te salen solas'; }
  P.addEventListener('change', function (e) {
    var t = e.target; if (!t.matches('.mark input')) return;
    var i = +t.dataset.i, j = known.indexOf(i);
    if (t.checked && j < 0) known.push(i); if (!t.checked && j >= 0) known.splice(j, 1);
    store('demos', known); t.closest('.concept').classList.toggle('done', t.checked); count();
  });
  var n = 0;
  $('#dm-rand').addEventListener('click', function () {
    var pool = DATA.demos.map(function (_, i) { return i; }).filter(function (i) { return known.indexOf(i) < 0; });
    if (!pool.length) pool = DATA.demos.map(function (_, i) { return i; });
    var d = DATA.demos[pick(pool)], box = $('#dm-box'); box.innerHTML = '';
    box.appendChild(flashCard({ t: 'De memoria · tomada en ' + d.f, q: '<b>' + d.t + '.</b> ' + d.te, a: demoProof(d) }, ++n));
  });
  count();
};

/* ============ EJERCICIOS (16 tipos) ============ */
var TIPO_GEN = { 'conicas-canonica': 'conica', 'conicas-circunferencia': 'circ3', 'ev-subespacio': 'subesp', 'ev-gen': 'pert', 'ev-abstracta': 'abstracta', 'pi-proyeccion': 'proy', 'pi-complemento': 'complemento',
  'tl-lineal': 'lineal', 'tl-nuim': 'nuIm', 'tl-construir': 'construir', 'tl-clasif': 'clasif', 'tl-matriz': 'matriz', 'av-diag': 'diag2', 'av-diag3': 'diag3p', 'av-semejanza': 'semejanza', 'av-autovec': 'autovec' };
RENDER.ejercicios = function () {
  var P = $('#ejercicios'), unit = 'todas', n = 0;
  var html = '<section><div><div class="eyebrow">Práctica por tipo</div><h2>Los 16 tipos de ejercicio que toman</h2></div><p class="lead">Cada tipo tiene la receta, un ejercicio de final resuelto paso a paso, otros para hacer solo (con la respuesta escondida) y un botón para generar uno nuevo con otros números. «Sí o sí» son los que no se pueden recortar.</p>' +
    '<div class="filters" id="e-fil"><button class="chip" data-u="todas" aria-pressed="true">Todas</button>' + DATA.tipos.map(function (u) { return '<button class="chip" data-u="' + u.id + '" aria-pressed="false">' + u.t + '</button>'; }).join('') + '</div></section>';
  html += DATA.tipos.map(function (u) {
    return '<section class="e-unit" data-u="' + u.id + '"><div><h2>' + u.t + '</h2><p class="lead">' + u.intro + '</p></div>' + u.tipos.map(function (t) {
      var mod = t.ej[0], rest = t.ej.slice(1);
      return '<article class="tipo" id="tipo-' + t.id + '"><div class="concept-head"><h3>' + t.t + '</h3><span class="tag ' + (t.prio === 'Sí o sí' ? 'alta' : 'media') + '">' + t.prio + '</span></div><div class="eyebrow">' + esc(t.freq) + '</div>' +
        '<div class="blk"><div class="blk-k">Receta</div><ol class="receta">' + t.receta.map(function (r) { return '<li>' + r + '</li>'; }).join('') + '</ol></div>' +
        '<div class="ej"><div class="eyebrow">Resuelto · ' + esc(mod.src) + '</div><div class="enun">' + mod.enun + '</div><details><summary>Ver resolución paso a paso</summary>' + pasosHtml(mod.pasos) + (mod.res ? '<p class="res"><b>Resultado.</b> ' + mod.res + '</p>' : '') + '</details></div>' +
        rest.map(function (e) { return '<div class="ej"><div class="eyebrow">Para hacer · ' + esc(e.src) + '</div><div class="enun">' + e.enun + '</div><details><summary>Ver respuesta</summary>' + pasosHtml(e.pasos) + '<p class="res">' + e.res + '</p></details></div>'; }).join('') +
        (t.errores.length ? '<div class="blk"><div class="blk-k">Errores típicos</div><ul>' + t.errores.map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul></div>' : '') +
        (TIPO_GEN[t.id] ? '<div class="actions"><button class="btn primary e-gen" data-g="' + TIPO_GEN[t.id] + '">Generar uno nuevo</button></div><div class="e-genbox"></div>' : '') + '</article>';
    }).join('') + '</section>';
  }).join('');
  P.innerHTML = '<div class="wrap"><main>' + html + '</main></div>';
  P.addEventListener('click', function (e) {
    var c = e.target.closest('#e-fil .chip');
    if (c) { unit = c.dataset.u; $$('#e-fil .chip', P).forEach(function (x) { x.setAttribute('aria-pressed', x === c ? 'true' : 'false'); }); $$('.e-unit', P).forEach(function (s) { s.classList.toggle('hidden-by-filter', unit !== 'todas' && s.dataset.u !== unit); }); return; }
    var b = e.target.closest('.e-gen');
    if (b) { var g = GEN.get(b.dataset.g), box = $('.e-genbox', b.closest('.tipo')); box.innerHTML = ''; box.appendChild(flashCard({ t: 'Generado · ' + g.t, q: g.q, a: g.a }, ++n)); }
  });
};

/* ============ CALCULADORA DE CÓNICAS ============ */
var EJ_CON = [['agosto 2026', 4, -9, -8, -36, -68], ['febrero 2026', 16, 9, -64, 54, 1], ['julio 2026', 9, -16, -18, -128, -103], ['septiembre 2026', 5, 3, 30, -6, -27], ['abril 2026', 1, -9, -2, 36, -44], ['noviembre 2024', 4, -3, 8, 12, -20]];
RENDER.conicas = function () {
  var P = $('#conicas'), n = 0;
  P.innerHTML = '<div class="wrap"><main><section><div><div class="eyebrow">Calculadora</div><h2>De la ecuación general a la canónica, con gráfico</h2></div>' +
    '<p class="lead">Cargá los coeficientes de \\(Ax^2 + Cy^2 + Dx + Ey + F = 0\\) (enteros o fracciones como <code>3/4</code>). Te muestra el paso a paso, los elementos y el gráfico con centro, vértices, focos y asíntotas. Usala para <b>corregir</b> lo que hiciste en papel, no para reemplazarlo.</p>' +
    '<div class="calc"><div class="coefs">' + ['A', 'C', 'D', 'E', 'F'].map(function (k, i) { return '<label>' + k + '<input id="cc-' + k + '" inputmode="decimal" value="' + [4, -9, -8, -36, -68][i] + '"></label>'; }).join('') + '</div>' +
    '<div class="actions"><button class="btn primary" id="cc-go">Resolver</button><span class="muted">Ejemplos de finales:</span>' + EJ_CON.map(function (e, i) { return '<button class="chip" data-ex="' + i + '">' + e[0] + '</button>'; }).join('') + '</div>' +
    '<div class="calc-out" id="cc-out"></div></div></section>' +
    '<section><div><div class="eyebrow">Práctica</div><h2>Cónica nueva para hacer en papel</h2></div><div class="actions"><button class="btn primary" data-g="conica">General → canónica</button><button class="btn" data-g="conicaDatos">A partir de datos</button><button class="btn" data-g="circ3">Circunferencia por 3 puntos</button><button class="btn" data-g="rectaCirc">Recta y circunferencia</button></div><div id="cc-gen"></div></section></main></div>';
  function run() {
    var vals = ['A', 'C', 'D', 'E', 'F'].map(function (k) { return A.parse($('#cc-' + k).value); }), out = $('#cc-out');
    if (vals.some(function (v) { return v === null; })) { out.innerHTML = '<p class="err">Revisá los coeficientes: tienen que ser números (enteros, decimales o fracciones).</p>'; return; }
    var r = GEN.fromGeneral.apply(null, vals);
    var eq = A.lin([vals[0], vals[1], vals[2], vals[3], vals[4]], ['x^2', 'y^2', 'x', 'y', '']) + ' = 0';
    if (r.err) { out.innerHTML = '<p>' + m(eq) + '</p><p class="err">' + r.err + '</p>'; MATH(out); return; }
    var body = GEN.conicaRes(r.d, r.g);
    if (r.d.circ) body = body.replace(/es una <b>elipse<\/b>[^.]*\./, 'los coeficientes de \\(x^2\\) e \\(y^2\\) son iguales: es una <b>circunferencia</b> de centro \\(' + A.vec([r.d.h, r.d.k]) + '\\) y radio \\(' + A.sqrtTex(r.d.a2) + '\\).');
    out.innerHTML = '<div class="enun">' + m(eq) + '</div>' + body; MATH(out);
  }
  P.addEventListener('click', function (e) {
    if (e.target.closest('#cc-go')) { run(); return; }
    var c = e.target.closest('[data-ex]');
    if (c) { var ex = EJ_CON[+c.dataset.ex]; ['A', 'C', 'D', 'E', 'F'].forEach(function (k, i) { $('#cc-' + k).value = ex[i + 1]; }); run(); return; }
    var g = e.target.closest('[data-g]');
    if (g) { var x = GEN.get(g.dataset.g), box = $('#cc-gen'); box.innerHTML = ''; box.appendChild(flashCard({ t: 'Generado · ' + x.t, q: x.q, a: x.a }, ++n)); }
  });
  P.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.matches('.coefs input')) run(); });
  run();
};

/* ============ CALCULADORA DE MATRICES ============ */
function parseMatrix(txt) {
  var rows = String(txt).trim().split(/\n+/).map(function (l) { return l.trim().split(/[\s;]+|,\s*/).filter(Boolean).map(A.parse); }).filter(function (r) { return r.length; });
  if (!rows.length || rows.some(function (r) { return r.some(function (x) { return x === null; }) || r.length !== rows[0].length; })) return null;
  return rows;
}
RENDER.matrices = function () {
  var P = $('#matrices');
  P.innerHTML = '<div class="wrap"><main><section><div><div class="eyebrow">Calculadora</div><h2>Matrices: escalonar, núcleo e imagen, autovalores, proyección</h2></div>' +
    '<p class="lead">Escribí la matriz con una fila por renglón y los números separados por espacios (se aceptan fracciones, <code>1/2</code>). Todas las cuentas son exactas. Sirve para controlar tus resultados: en el final hay que mostrar el procedimiento.</p>' +
    '<div class="calc"><label>Matriz<textarea id="mx-in" spellcheck="false">7 1\n3 5</textarea></label>' +
    '<div class="actions"><button class="btn primary" data-op="rref">Escalonar</button><button class="btn" data-op="det">Determinante e inversa</button><button class="btn" data-op="nuim">Núcleo e imagen</button><button class="btn" data-op="eig">Autovalores y diagonalización</button></div>' +
    '<div class="calc-out" id="mx-out"></div></div></section>' +
    '<section><div><div class="eyebrow">Calculadora</div><h2>Proyección ortogonal y Gram-Schmidt</h2></div><div class="calc"><div class="two"><label>Vector \\(v\\)<input id="pj-v" value="1 -1 2"></label><label>Generadores del subespacio (uno por renglón)<textarea id="pj-g" spellcheck="false">2 0 1\n1 3 0</textarea></label></div>' +
    '<div class="actions"><button class="btn primary" id="pj-go">Proyectar</button></div><div class="calc-out" id="pj-out"></div></div></section></main></div>';
  function out(html) { var o = $('#mx-out'); o.innerHTML = html; MATH(o); }
  function op(kind) {
    var M = parseMatrix($('#mx-in').value);
    if (!M) { out('<p class="err">No pude leer la matriz: revisá que todas las filas tengan la misma cantidad de números.</p>'); return; }
    var nr = M.length, nc = M[0].length, R = A.rref(M);
    if (kind === 'rref') {
      out('<p>' + m(A.mat(M) + '\\ \\longrightarrow\\ ' + A.mat(R.R)) + '</p><p>Rango: <b>' + R.piv.length + '</b>. Columnas pivote: ' + R.piv.map(function (c) { return c + 1; }).join(', ') + '.</p>' +
        (R.ops.length ? '<details><summary>Operaciones de fila (' + R.ops.length + ')</summary><ol class="steps">' + R.ops.map(function (o) { return '<li>' + m(o) + '</li>'; }).join('') + '</ol></details>' : ''));
    } else if (kind === 'det') {
      if (nr !== nc) { out('<p class="err">El determinante y la inversa solo existen para matrices cuadradas.</p>'); return; }
      var d = A.det(M), I = A.inv(M);
      out('<p>' + m('\\det ' + A.mat(M) + ' = ' + A.tx(d)) + '</p>' + (I ? '<p>' + m('A^{-1} = ' + A.mat(I)) + '</p>' : '<p>No es inversible (determinante 0): como TL no es mono ni epi.</p>'));
    } else if (kind === 'nuim') {
      var ns = A.nullspace(M), cs = A.colspace(M);
      out('<p>Pensando \\(A\\) como \\(T:\\mathbb{R}^{' + nc + '} \\to \\mathbb{R}^{' + nr + '}\\):</p><ol class="steps"><li>' + m('Nu(T) = ' + (ns.length ? '\\operatorname{gen}' + A.set(ns) : '\\{0\\}')) + ', ' + m('\\dim = ' + ns.length) + '.</li><li>' + m('Im(T) = \\operatorname{gen}' + A.set(cs)) + ' (columnas pivote), ' + m('\\dim = ' + cs.length) + '.</li><li>Teorema de la dimensión: ' + m(ns.length + ' + ' + cs.length + ' = ' + nc) + '.</li><li>' +
        (ns.length === 0 ? 'Es monomorfismo' : 'No es monomorfismo') + '; ' + (cs.length === nr ? 'es epimorfismo' : 'no es epimorfismo') + (ns.length === 0 && cs.length === nr ? '; es isomorfismo.' : '.') + '</li></ol>');
    } else if (kind === 'eig') {
      if (nr !== nc) { out('<p class="err">Los autovalores solo existen para matrices cuadradas.</p>'); return; }
      var e = A.eigen(M), cp = A.charpoly(M), sign = nr % 2 ? cp.map(function (x) { return x.neg(); }) : cp;
      var html = '<p>' + m('\\det(A - \\lambda I) = ' + A.polyTex(sign)) + '</p>';
      if (!e.complete) html += '<p class="err">El polinomio tiene raíces que no son racionales (o complejas). La calculadora solo factoriza raíces racionales: ' + (e.vals.length ? 'encontró ' + e.vals.map(function (x) { return m(A.tx(x.l)); }).join(', ') + '.' : 'no encontró ninguna.') + '</p>';
      html += '<div class="tbl"><table class="mtab"><thead><tr><th>Autovalor</th><th>MA</th><th>MG</th><th>Autoespacio</th></tr></thead><tbody>' + e.vals.map(function (x) { return '<tr><td>' + m(A.tx(x.l)) + '</td><td>' + x.ma + '</td><td>' + x.mg + '</td><td>' + m('\\operatorname{gen}' + A.set(x.vecs)) + '</td></tr>'; }).join('') + '</tbody></table></div>';
      if (e.complete) {
        var isD = e.vals.every(function (x) { return x.mg === x.ma; });
        if (isD) {
          var cols = [], ls = []; e.vals.forEach(function (x) { x.vecs.forEach(function (v) { cols.push(v); ls.push(x.l); }); });
          var Pm = A.T(cols), Dm = ls.map(function (l, i) { return ls.map(function (_, j) { return i === j ? l : A.F(0); }); });
          html += '<p><b>Es diagonalizable</b> (MG = MA para cada autovalor): ' + m('P = ' + A.mat(Pm)) + ', ' + m('D = ' + A.mat(Dm)) + '.</p>';
          var sym = M.every(function (r, i) { return r.every(function (x, j) { return x.eq(M[j][i]); }); });
          if (sym) html += '<p class="muted">Es simétrica: para la diagonalización ortogonal, ortogonalizá (Gram-Schmidt) dentro de cada autoespacio de dimensión ≥ 2 y normalizá las columnas.</p>';
        } else html += '<p><b>No es diagonalizable</b>: algún autovalor tiene MG &lt; MA.</p>';
      }
      out(html);
    }
  }
  P.addEventListener('click', function (e) {
    var b = e.target.closest('[data-op]'); if (b) { op(b.dataset.op); return; }
    if (e.target.closest('#pj-go')) {
      var v = parseMatrix($('#pj-v').value), G = parseMatrix($('#pj-g').value), o = $('#pj-out');
      if (!v || !G || v.length !== 1 || G[0].length !== v[0].length) { o.innerHTML = '<p class="err">Revisá los datos: un vector en un renglón y generadores del mismo tamaño, uno por renglón.</p>'; return; }
      var r = A.proj(v[0], G);
      o.innerHTML = '<ol class="steps"><li>Gram-Schmidt sobre los generadores: ' + r.us.map(function (u, i) { return m('u_' + (i + 1) + ' = ' + A.vec(u)); }).join(', ') + (r.us.length < G.length ? ' (había generadores LD: se descartaron)' : '') + '.</li><li>' +
        m('P(v) = ' + r.us.map(function (u, i) { return '\\frac{' + A.tx(A.dot(v[0], u)) + '}{' + A.tx(A.dot(u, u)) + '}u_' + (i + 1); }).join(' + ') + ' = ' + A.vec(r.p)) + '</li><li>Control: ' + m('v - P(v) = ' + A.vec(A.subv(v[0], r.p))) + ' es ortogonal a cada generador.</li></ol>';
      MATH(o);
    }
  });
  op('eig');
};

/* ============ QUIZZES ============ */
var GENQ = [
  function () { var g = GEN.get('conica'), d = g.d; return { t: 'Generada · cónica', q: 'En ' + m(GEN.canonTex(d)) + ', ¿cuánto vale \\(c^2\\)?', o: shuffle([d.c2.tex(), d.a2.add(d.b2).eq(d.c2) ? d.a2.sub(d.b2).tex() : d.a2.add(d.b2).tex(), d.a2.tex(), d.b2.tex()]).filter(function (x, i, a) { return a.indexOf(x) === i; }).map(m), a: null, e: d.tipo === 'e' ? 'Elipse: \\(c^2 = a^2 - b^2\\).' : 'Hipérbola: \\(c^2 = a^2 + b^2\\).', key: m(d.c2.tex()) }; },
  function () { var n = 2 + rnd(4), mm = 2 + rnd(3), r = 1 + rnd(Math.min(n, mm)); return { t: 'Generada · teorema de la dimensión', q: m('T:\\mathbb{R}^' + n + '\\to\\mathbb{R}^' + mm) + ' tiene rango ' + r + '. ¿Cuánto vale \\(\\dim Nu(T)\\)?', o: shuffle(['0', '1', '2', '3', '4', '5'].filter(function (x) { return +x <= n; })).slice(0, 4).concat([String(n - r)]).filter(function (x, i, a) { return a.indexOf(x) === i; }), a: null, e: m(n + ' - ' + r + ' = ' + (n - r)) + '.', key: String(n - r) }; },
  function () { var a = rnd(9) - 3, b = rnd(9) - 3, c = rnd(7) - 2, M = A.M([[a, rnd(5) - 2], [0, b]]); if (c === 0) c = 2; var d = A.det(M); return { t: 'Generada · semejanza', q: 'Si \\(P\\) es ortogonal y ' + m('A = ' + A.mat(M)) + ', ¿cuánto vale \\(\\det(P^tAP)\\)?', o: shuffle([A.tx(d), A.tx(d.neg()), String(a + b), String(a * b + 1)]).filter(function (x, i, arr) { return arr.indexOf(x) === i; }).map(m), a: null, e: 'Semejante a \\(A\\): mismo determinante, ' + m(A.tx(d)) + '.', key: m(A.tx(d)) }; },
  function () { var l1 = rnd(9) - 4, l2 = rnd(9) - 4, l3 = rnd(9) - 4, M = [[l1, rnd(5) - 2, rnd(5) - 2], [0, l2, rnd(5) - 2], [0, 0, l3]]; var ok = [l1, l2, l3].sort(function (x, y) { return x - y; }).join(', '); return { t: 'Generada · autovalores', q: '¿Cuáles son los autovalores de ' + m(A.mat(A.M(M))) + '?', o: shuffle([ok, [l1 + 1, l2, l3].sort(function (x, y) { return x - y; }).join(', '), [M[0][1], M[0][2], M[1][2]].sort(function (x, y) { return x - y; }).join(', '), [l1, l2, -l3].sort(function (x, y) { return x - y; }).join(', ')]).filter(function (x, i, a) { return a.indexOf(x) === i; }), a: null, e: 'Es triangular: los de la diagonal.', key: ok }; }
];
function genQuestion() { var q = pick(GENQ)(); q.a = [q.o.indexOf(q.key)]; if (q.a[0] < 0) { q.o.push(q.key); q.a = [q.o.length - 1]; } return q; }
RENDER.quizzes = function () {
  var P = $('#quizzes');
  var bank = DATA.quiz.concat(DATA.vf.map(vfQuestion));
  var temas = ['Todas'].concat(bank.map(function (q) { return q.t; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
  var score = { ok: 0, n: 0 }, topic = 'Todas';
  P.innerHTML = '<div class="wrap"><main><section><div><div class="eyebrow">Autoevaluación</div><h2>Preguntas rápidas</h2></div><p class="lead">' + bank.length + ' preguntas conceptuales y de verdadero o falso armadas con lo que se repite en los finales. Sirven para repasar conceptos entre ejercicio y ejercicio.</p>' +
    '<div class="q-head"><div class="filters" id="q-filters">' + temas.map(function (t, i) { return '<button class="chip" data-t="' + t + '" aria-pressed="' + (i === 0) + '">' + t + '</button>'; }).join('') + '</div><div class="q-score" id="q-score">0 de 0</div></div>' +
    '<div class="actions"><button class="btn" id="q-shuf">Mezclar</button><button class="btn" id="q-reset">Reiniciar</button></div><div class="quiz" id="q-list"></div></section>' +
    '<section><div><div class="eyebrow">Sin fin</div><h2>Generador de preguntas</h2></div><p class="lead">Con datos distintos cada vez: \\(c\\) de una cónica, teorema de la dimensión, determinante de \\(P^tAP\\) y autovalores de una triangular.</p><div class="actions"><button class="btn primary" id="gq-new">Pregunta nueva</button><span class="muted" id="gq-sc"></span></div><div id="gq-box" class="quiz"></div></section></main></div>';
  var order = bank.map(function (q, i) { return i; });
  function upd() { $('#q-score').textContent = score.ok + ' de ' + score.n + ' bien'; }
  function draw() {
    var box = $('#q-list'); box.innerHTML = '';
    order.forEach(function (i) { var q = bank[i]; if (topic !== 'Todas' && q.t !== topic) return; box.appendChild(quizCard(q, i + 1, function (ok) { score.n++; if (ok) score.ok++; upd(); })); });
  }
  P.addEventListener('click', function (e) {
    var b = e.target.closest('#q-filters .chip');
    if (b) { topic = b.dataset.t; $$('#q-filters .chip', P).forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); draw(); }
  });
  $('#q-shuf').addEventListener('click', function () { order = shuffle(order); draw(); });
  $('#q-reset').addEventListener('click', function () { score = { ok: 0, n: 0 }; upd(); draw(); });
  var gs = { ok: 0, n: 0 };
  function gnew() { var box = $('#gq-box'); box.innerHTML = ''; box.appendChild(quizCard(genQuestion(), gs.n + 1, function (ok) { gs.n++; if (ok) gs.ok++; $('#gq-sc').textContent = gs.ok + ' de ' + gs.n + ' bien'; })); }
  $('#gq-new').addEventListener('click', gnew); gnew();
  draw(); upd();
};

/* ============ FINALES ============ */
RENDER.finales = function () {
  var P = $('#finales');
  var done = store('fin') || [];
  var temas = {};
  DATA.finales.forEach(function (f) { f.ex.forEach(function (x) { var t = temas[x.tema] = temas[x.tema] || { fin: {}, n: 0 }; t.fin[f.id] = 1; t.n++; }); });
  var rows = Object.keys(temas).map(function (k) { return [k, Object.keys(temas[k].fin).length, temas[k].n]; }).sort(function (a, b) { return b[1] - a[1] || b[2] - a[2]; });
  var total = DATA.finales.reduce(function (s, f) { return s + f.ex.length; }, 0);
  var html = '<section><div><div class="eyebrow">Banco de finales</div><h2>21 finales resueltos</h2></div><p class="lead">' + total + ' ejercicios, de agosto de 2024 a septiembre de 2026 (los más nuevos primero: son los que más se parecen al que vas a rendir). Intentá cada uno en papel antes de abrir la respuesta modelo. Los enunciados están reformulados; las demostraciones completas están en la pestaña Demostraciones.</p>' +
    '<div class="tbl"><table><thead><tr><th>Tema</th><th>En cuántos finales (de ' + DATA.finales.length + ')</th><th>Ejercicios</th></tr></thead><tbody>' + rows.map(function (r) { return '<tr><td>' + DATA.temas[r[0]] + '</td><td><b>' + r[1] + '</b></td><td>' + r[2] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
    '<div class="filters" id="f-fil"><button class="chip" data-f="todos" aria-pressed="true">Todos los finales</button>' + DATA.finales.slice().reverse().map(function (f) { return '<button class="chip" data-f="' + f.id + '" aria-pressed="false">' + f.nombre + '</button>'; }).join('') + '</div>' +
    '<div class="filters" id="f-tema"><button class="chip" data-t="todos" aria-pressed="true">Todos los temas</button>' + rows.map(function (r) { return '<button class="chip" data-t="' + r[0] + '" aria-pressed="false">' + DATA.temas[r[0]] + '</button>'; }).join('') + '</div><div class="q-score" id="f-count"></div></section>';
  html += DATA.finales.slice().reverse().map(function (f) {
    return '<section class="fin" id="' + f.id + '" data-f="' + f.id + '"><div class="tp-intro"><div class="eyebrow">' + esc(f.nota) + '</div><h2>Final de ' + f.nombre + '</h2></div><div class="concepts">' + f.ex.map(function (x) {
      var key = f.id + ':' + x.n, d = done.indexOf(key) >= 0;
      return '<article class="concept' + (d ? ' done' : '') + '" data-t="' + x.tema + '"><div class="concept-head"><div class="eyebrow">Ejercicio ' + x.n + '</div><span class="tag ' + (x.tema === 'DEM' || x.tema === 'VF' ? 'media' : 'alta') + '">' + DATA.temas[x.tema] + '</span><label class="mark"><input type="checkbox" data-k="' + key + '"' + (d ? ' checked' : '') + '> Lo resolví</label></div>' +
        '<div class="body"><div class="enun">' + x.en + '</div><details><summary>Ver respuesta modelo</summary><div class="uc-ex">' + x.res + '</div></details></div></article>';
    }).join('') + '</div></section>';
  }).join('');
  P.innerHTML = '<div class="wrap"><main>' + html + '</main></div>';
  var ff = 'todos', ft = 'todos';
  function count() { $('#f-count').textContent = done.length + ' de ' + total + ' ejercicios resueltos'; }
  function apply() {
    $$('.fin', P).forEach(function (s) { s.classList.toggle('hidden-by-filter', ff !== 'todos' && s.dataset.f !== ff); });
    $$('.fin .concept', P).forEach(function (a) { a.classList.toggle('hidden-by-filter', ft !== 'todos' && a.dataset.t !== ft); });
  }
  P.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    if (b.dataset.f !== undefined) { ff = b.dataset.f; $$('#f-fil .chip', P).forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); }
    else if (b.dataset.t !== undefined) { ft = b.dataset.t; $$('#f-tema .chip', P).forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); }
    apply();
  });
  P.addEventListener('change', function (e) {
    var t = e.target; if (!t.matches('.mark input')) return;
    var k = t.dataset.k, i = done.indexOf(k);
    if (t.checked && i < 0) done.push(k); if (!t.checked && i >= 0) done.splice(i, 1);
    store('fin', done); t.closest('.concept').classList.toggle('done', t.checked); count();
  });
  count();
};

/* ============ SIMULACRO ============ */
/* El molde de 2026: 1 cónica · 2 demostración · 3 proyección · 4 TL · 5 variable · 6 semejanza/demo · 7 diagonalizar · 8 matriz asociada o V/F */
var DEMO_TLEV = ['Nu(T) es subespacio', 'Im(T) es subespacio', 'intersección', 'inyectiva', 'Unicidad', 'S⊥ es subespacio', 'E_λ', 'simétricas'];
var DEMO_AV = ['mismos autovalores', 'mismo determinante', 'λ es autovalor', 'ortogonal vale', 'mismos autovectores', 'ortonormal es LI'];
function simItems() {
  function g(name, teo) { var x = GEN.get(name); return { teo: teo, t: x.t, q: x.q, a: x.a }; }
  function dm(list) { var d = DATA.demos[demoIndex(pick(list))]; return { teo: true, t: 'Demostración', q: '<b>Demostrar:</b> ' + d.te, a: demoProof(d) }; }
  function vf2() { var a = shuffle(DATA.vf).slice(0, 2); return { teo: true, t: 'Verdadero o falso', q: 'Analizar si cada afirmación es verdadera o falsa. Justificar.<br>(a) ' + a[0].q + '<br>(b) ' + a[1].q, a: '<p>(a) <b>' + a[0].a + '</b>: ' + a[0].e + '</p><p>(b) <b>' + a[1].a + '</b>: ' + a[1].e + '</p>' }; }
  return [
    g('conica', false),
    dm(DEMO_TLEV),
    g('proy', false),
    rnd(2) ? g('lineal', true) : g('nuIm', false),
    pick([function () { return g('abstracta', false); }, function () { return g('construir', false); }, function () { return dm(DEMO_AV); }])(),
    rnd(2) ? g('semejanza', true) : g('clasif', false),
    pick([function () { return g('diag2', false); }, function () { return g('diagOrt', false); }, function () { return g('diag3p', false); }])(),
    rnd(3) ? g('matriz', false) : vf2()
  ];
}
RENDER.simulacro = function () {
  var P = $('#simulacro'), timer = null;
  P.innerHTML = '<div class="wrap"><main><section><div><div class="eyebrow">Simulacro</div><h2>Un final nuevo con el molde de 2026</h2></div>' +
    '<p class="lead">8 ejercicios de 10 puntos, con los números cambiados cada vez. Se aprueba con <b>50</b> y al menos <b>2 teóricos y 2 prácticos</b> bien. Hacelo en papel, sin mirar la teoría y con el reloj corriendo; después abrí cada resolución y puntuate con honestidad (10 completo, 5 a medias, 0 mal o en blanco).</p>' +
    '<div class="actions"><button class="btn primary" id="sim-new">Nuevo simulacro</button><button class="btn" id="sim-start">Arrancar reloj (3 h)</button><span class="timer" id="sim-timer"></span></div><div id="sim-verdict"></div></section><div id="sim-box"></div>' +
    '<section><div><div class="eyebrow">Fijos</div><h2>Los dos simulacros de la práctica</h2></div><div class="concepts">' + DATA.simulacros.map(function (s) {
      return '<article class="concept"><div class="concept-head"><h3>' + s.t + '</h3></div>' + s.ej.map(function (e, i) { return '<div class="ej"><div class="eyebrow">Ejercicio ' + (i + 1) + '</div><div class="enun">' + e[0] + '</div><details><summary>Ver respuesta</summary><p>' + e[1] + '</p></details></div>'; }).join('') + '</article>';
    }).join('') + '</div></section></main></div>';
  var items = [], pts = [];
  function verdict() {
    var tot = pts.reduce(function (s, x) { return s + (x || 0); }, 0), teo = 0, pra = 0, answered = pts.filter(function (x) { return x !== null; }).length;
    items.forEach(function (it, i) { if (pts[i] === 10) { if (it.teo) teo++; else pra++; } });
    var ok = tot >= 50 && teo >= 2 && pra >= 2, v = $('#sim-verdict');
    v.className = 'verdict ' + (answered < 8 ? '' : ok ? 'ok' : 'bad');
    v.innerHTML = '<b>' + tot + ' / 80</b> · ' + teo + ' teóricos y ' + pra + ' prácticos completos · ' + (answered < 8 ? 'puntuaste ' + answered + ' de 8' : ok ? '<b>Aprobado.</b>' : '<b>No alcanza</b>: ' + (tot < 50 ? 'faltan ' + (50 - tot) + ' puntos' : '') + (teo < 2 ? (tot < 50 ? '; ' : '') + 'faltan teóricos completos' : '') + (pra < 2 ? '; faltan prácticos completos' : '') + '.');
  }
  function build() {
    items = simItems(); pts = items.map(function () { return null; });
    var box = $('#sim-box'); box.innerHTML = '';
    var sec = h('section', { class: 'concepts' });
    items.forEach(function (it, i) {
      var el = h('article', { class: 'sim-item' });
      el.innerHTML = '<div class="concept-head"><div class="eyebrow">Ejercicio ' + (i + 1) + ' · ' + (it.teo ? 'teórico' : 'práctico') + '</div><span class="pill">' + esc(it.t) + '</span></div><div class="enun">' + it.q + '</div><details><summary>Ver resolución</summary><div class="ans">' + it.a + '</div></details>' +
        '<div class="pts"><span class="muted">Mi puntaje:</span>' + [0, 5, 10].map(function (p) { return '<button class="btn" data-i="' + i + '" data-p="' + p + '" aria-pressed="false">' + p + '</button>'; }).join('') + '</div>';
      sec.appendChild(el);
    });
    box.appendChild(sec); MATH(box); verdict();
  }
  P.addEventListener('click', function (e) {
    var b = e.target.closest('.pts button');
    if (b) { var i = +b.dataset.i; pts[i] = +b.dataset.p; $$('.pts button[data-i="' + i + '"]', P).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); verdict(); return; }
    if (e.target.closest('#sim-new')) { build(); return; }
    if (e.target.closest('#sim-start')) {
      clearInterval(timer); var end = Date.now() + 3 * 3600e3, t = $('#sim-timer');
      timer = setInterval(function () { var d = end - Date.now(); if (d <= 0) { t.textContent = 'Terminó el tiempo'; clearInterval(timer); return; } t.textContent = Math.floor(d / 36e5) + ':' + ('0' + Math.floor(d % 36e5 / 6e4)).slice(-2) + ':' + ('0' + Math.floor(d % 6e4 / 1e3)).slice(-2); }, 1000);
    }
  });
  build();
};

/* ============ INICIO ============ */
document.addEventListener('DOMContentLoaded', function () { countdown(); initTabs(); });
window.addEventListener('load', function () { flushMath(); var p = $('.panel:not([hidden])'); if (p) MATH(p); });
})();
