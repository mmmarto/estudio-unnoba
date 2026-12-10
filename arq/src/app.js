/* app.js — interfaz de la guía de Arquitectura */
(function () {
'use strict';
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
  try { if (v === undefined) { var r = localStorage.getItem('arq.' + k); return r ? JSON.parse(r) : null; } localStorage.setItem('arq.' + k, JSON.stringify(v)); } catch (e) { return null; }
}
function blk(x) {
  if (!x) return '';
  return /<(ol|ul|div|pre|table|p)[ >]/.test(x) ? '<div class="rich">' + x + '</div>' : '<p>' + x + '</p>';
}
function sameSet(a, b) { return a.length === b.length && a.every(function (x) { return b.indexOf(x) >= 0; }); }
function card(id) { var all = DATA.teoria.concat(DATA.extra || []); for (var i = 0; i < all.length; i++) if (all[i].id === id) return all[i]; return null; }
function isExtra(id) { return (DATA.extra || []).some(function (c) { return c.id === id; }); }
function plain(s) { return String(s).replace(/<[^>]+>/g, ''); }
function cardTitle(id) { var c = card(id); return c ? plain(c.t) : id; }

/* ============ TABS ============ */
var TABS = ['saber', 'teoria', 'desarrollo', 'extra', 'esqueletos', 'quizzes', 'finales', 'simulacro'];
var rendered = {};
var RENDER = {};
function showTab(id, anchor) {
  if (TABS.indexOf(id) < 0) id = 'saber';
  TABS.forEach(function (t) {
    var on = t === id;
    $('#tab-' + t).setAttribute('aria-selected', on ? 'true' : 'false');
    $('#' + t).hidden = !on;
  });
  if (!rendered[id]) { rendered[id] = true; RENDER[id](); }
  try { if (location.hash !== '#' + id) history.replaceState(null, '', '#' + id); } catch (e) { /* nada */ }
  if (anchor) { var el = document.getElementById(anchor); if (el) setTimeout(function () { el.scrollIntoView({ behavior: 'smooth' }); }, 30); }
}
function initTabs() {
  TABS.forEach(function (t) {
    $('#tab-' + t).addEventListener('click', function () { showTab(t); window.scrollTo(0, 0); });
  });
  window.addEventListener('hashchange', function () { showTab(location.hash.replace('#', '')); });
  showTab(location.hash.replace('#', '') || 'saber');
}

/* ============ FECHA DE LA MESA ============ */
/* Cuando se confirme la fecha: EXAM = '2026-12-10T09:00:00-03:00' y MESA_TXT = 'Mesa de final · jueves 10 de diciembre'. */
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

/* ============ TEORÍA ============ */
function cardHtml(c, i) {
  return '<article class="concept" id="c-' + c.id + '" data-prio="' + c.prio + '"><div class="concept-head"><div><div class="eyebrow">' + (i < 9 ? '0' : '') + (i + 1) + ' · ' + esc(c.unit) + (c.uso ? ' · ' + esc(c.uso) : '') + '</div><h3>' + c.t + '</h3></div><span class="tag ' + c.prio + '">' + c.prio + '</span>' +
    '<label class="mark"><input type="checkbox" data-id="' + c.id + '"> Lo domino</label></div>' +
    '<div class="body">' + (c.qs && c.qs.length ? '<div class="blk enunciado"><div class="blk-k">Cómo lo preguntan</div>' + c.qs.map(function (q) { return '<p>' + esc(q) + '</p>'; }).join('') + '</div>' : '') +
    '<div class="dse"><div class="dse-def"><div class="dse-k">Respuesta modelo</div>' + blk(c.def) + '</div><div class="dse-simple"><div class="dse-k">Esqueleto</div>' + blk(c.simple) + '</div>' +
    (c.ej ? '<div class="dse-ex"><div class="dse-k">Ejemplo</div>' + blk(c.ej) + '</div>' : '') + '</div>' +
    (c.warn ? '<div class="warn"><b>Ojo.</b> ' + c.warn + '</div>' : '') + '</div></article>';
}
RENDER.teoria = function () {
  var P = $('#teoria');
  var done = store('done') || [];
  var filter = 'todas';
  var html = '<div class="panel-head"><div class="filters" role="group" aria-label="Filtrar por prioridad"><span class="eyebrow">Mostrar</span>' +
    [['todas', 'Todas'], ['alta', 'Solo alta'], ['alta media', 'Alta + media'], ['pend', 'Sin dominar']].map(function (f, i) { return '<button class="chip" data-f="' + f[0] + '" aria-pressed="' + (i === 0) + '">' + f[1] + '</button>'; }).join('') +
    '</div><div class="jump"><label for="jump-t">Ir a</label><select id="jump-t"><option value="">Elegí un tema…</option>' +
    DATA.teoria.map(function (c, i) { return '<option value="c-' + c.id + '">' + (i < 9 ? '0' : '') + (i + 1) + ' · ' + esc(plain(c.t)) + '</option>'; }).join('') + '</select></div></div>';
  html += '<section id="que-toman"><div><div class="eyebrow">Qué toman</div><h2>Lo que se repite en 4 finales</h2></div><p class="lead">Armado con 4 finales (45 preguntas). Es un examen escrito de desarrollo con secciones temáticas: <b>cada sección vale todo o nada</b>, así que conviene no dejar ningún tema en blanco. El pozo de preguntas es cerrado: casi todo lo que sale ya apareció en alguno de estos finales.</p>' +
    '<div class="tbl"><table><thead><tr><th>Tema</th><th>Qué piden</th><th>Aparece en</th></tr></thead><tbody>' +
    DATA.toman.map(function (t) { return '<tr><td><b>' + t[0] + '</b> <span class="tag ' + t[1] + '">' + t[1] + '</span></td><td>' + t[2] + '</td><td>' + t[3] + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
  html += '<section id="plan"><div><div class="eyebrow">Plan</div><h2>6 sesiones</h2></div><p class="lead">Ordenadas por lo que más se repite. Sin fechas fijas, para que entre en los huecos que te dejen los otros finales.</p><div class="plan">' +
    DATA.plan.map(function (d, i) { return '<div class="day' + (i === DATA.plan.length - 1 ? ' exam' : '') + '"><div class="d">' + d[0] + '<span>' + d[1] + '</span></div><div>' + d[2] + '</div></div>'; }).join('') + '</div></section>';
  html += '<section id="errores"><div><div class="eyebrow">Material con errores</div><h2>Lo que circula mal</h2></div><p class="lead">Algunas filminas y varios finales resueltos tienen errores. Si te toman estos puntos, escribí la columna de la derecha.</p>' +
    '<div class="tbl"><table><thead><tr><th>Dónde</th><th>Qué dice mal</th><th>Lo correcto</th></tr></thead><tbody>' +
    DATA.errores.map(function (r) { return '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
  html += '<div class="concepts" id="cards">' + DATA.teoria.map(cardHtml).join('') + '</div>';
  P.innerHTML = '<div class="wrap"><main>' + html + '</main></div>';

  function apply() {
    $$('.concept', P).forEach(function (a) {
      var id = a.id.slice(2), d = done.indexOf(id) >= 0;
      a.classList.toggle('done', d); $('input', a).checked = d;
      var pr = a.dataset.prio, show = true;
      if (filter === 'alta') show = pr === 'alta';
      else if (filter === 'alta media') show = pr !== 'baja';
      else if (filter === 'pend') show = !d;
      a.classList.toggle('hidden-by-filter', !show);
    });
  }
  P.addEventListener('change', function (e) {
    var t = e.target;
    if (t.matches('.mark input')) {
      var id = t.dataset.id, i = done.indexOf(id);
      if (t.checked && i < 0) done.push(id); if (!t.checked && i >= 0) done.splice(i, 1);
      store('done', done); apply();
    }
    if (t.id === 'jump-t' && t.value) { var el = document.getElementById(t.value); if (el) el.scrollIntoView({ behavior: 'smooth' }); t.value = ''; }
  });
  P.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    filter = b.dataset.f;
    $$('.chip', P).forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
    apply();
  });
  apply();
};
function refChips(ids) {
  if (!ids || !ids.length) return '';
  return '<div class="refs"><span class="muted">Desarrollo completo en la teoría:</span> ' + ids.map(function (id) { return '<a class="pill acc" href="#teoria" data-card="' + id + '">' + esc(cardTitle(id)) + '</a>'; }).join(' ') + '</div>';
}
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[data-card]'); if (!a) return;
  e.preventDefault();
  if (isExtra(a.dataset.card)) { showTab('extra', 'c-' + a.dataset.card); return; }
  var f = $('#teoria .chip[data-f="todas"]');
  if (rendered.teoria && f) f.click();
  showTab('teoria', 'c-' + a.dataset.card);
});

/* ============ DESARROLLO ============ */
function words(html) { return plain(html).split(/\s+/).filter(Boolean).length; }
RENDER.desarrollo = function () {
  var P = $('#desarrollo');
  var done = store('des') || [];
  var units = DATA.desarrollo.map(function (d) { return d.unit; }).filter(function (v, i, a) { return a.indexOf(v) === i; });
  var html = '<section><div><div class="eyebrow">Para desarrollar</div><h2>Respuestas largas, por sección del final</h2></div>' +
    '<p class="lead">Cuando piden «explique» o «desarrolle», la tarjeta de la teoría no alcanza. Acá cada bloque junta las preguntas que en los finales salen en la misma sección (que vale todo o nada) y las responde como texto corrido, del largo que conviene escribir. Primero mirá el guion e intentá escribirla en papel; después abrí la respuesta y compará.</p>' +
    '<div class="filters" id="d-fil"><button class="chip" data-u="todas" aria-pressed="true">Todas</button>' + units.map(function (u) { return '<button class="chip" data-u="' + esc(u) + '" aria-pressed="false">' + esc(u) + '</button>'; }).join('') +
    '<button class="btn" id="d-open">Abrir todas</button></div></section>';
  html += '<div class="concepts">' + DATA.desarrollo.map(function (d) {
    var dn = done.indexOf(d.id) >= 0;
    return '<article class="concept' + (dn ? ' done' : '') + '" id="' + d.id + '" data-u="' + esc(d.unit) + '"><div class="concept-head"><div><div class="eyebrow">' + esc(d.unit) + ' · aparece en ' + esc(d.fin) + ' finales · unas ' + (Math.round(words(d.txt) / 50) * 50) + ' palabras</div><h3>' + d.t + '</h3></div>' +
      '<label class="mark"><input type="checkbox" data-id="' + d.id + '"' + (dn ? ' checked' : '') + '> La escribo sin mirar</label></div>' +
      '<div class="body"><div class="blk enunciado"><div class="blk-k">Cómo lo preguntan</div>' + d.qs.map(function (q) { return '<p>' + esc(q) + '</p>'; }).join('') + '</div>' +
      '<div class="blk"><div class="blk-k">Guion: el orden para escribirla</div><div class="rich"><ol>' + d.guion.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ol></div></div>' +
      '<details><summary>Ver respuesta desarrollada</summary><div class="uc-ex"><div class="rich">' + d.txt + '</div>' + (d.ojo ? '<div class="warn"><b>Ojo.</b> ' + d.ojo + '</div>' : '') + refChips(d.ref) + '</div></details></div></article>';
  }).join('') + '</div>';
  P.innerHTML = '<div class="wrap"><main>' + html + '</main></div>';
  P.addEventListener('click', function (e) {
    var b = e.target.closest('#d-fil .chip');
    if (b) {
      $$('#d-fil .chip', P).forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
      $$('.concept', P).forEach(function (a) { a.classList.toggle('hidden-by-filter', b.dataset.u !== 'todas' && a.dataset.u !== b.dataset.u); });
    }
    if (e.target.id === 'd-open') {
      var ds = $$('details', P), open = ds.some(function (x) { return !x.open; });
      ds.forEach(function (x) { x.open = open; }); e.target.textContent = open ? 'Cerrar todas' : 'Abrir todas';
    }
  });
  P.addEventListener('change', function (e) {
    var t = e.target; if (!t.matches('.mark input')) return;
    var id = t.dataset.id, i = done.indexOf(id);
    if (t.checked && i < 0) done.push(id); if (!t.checked && i >= 0) done.splice(i, 1);
    store('des', done); t.closest('.concept').classList.toggle('done', t.checked);
  });
};

/* ============ MÁS TEMAS ============ */
RENDER.extra = function () {
  var P = $('#extra');
  var done = store('extra') || [];
  P.innerHTML = '<div class="wrap"><main><section><div><div class="eyebrow">Fuera de los 4 finales</div><h2>Temas de las filminas que todavía no tomaron</h2></div>' +
    '<p class="lead">Ninguno apareció en los finales que tenemos, pero están en el material y son los candidatos si cambian las preguntas o si toman multiple choice. Primero asegurá la pestaña Teoría; esto va después. Las preguntas de quiz de estos temas ya están en la pestaña Quizzes.</p></section>' +
    '<div class="concepts">' + DATA.extra.map(cardHtml).join('') + '</div></main></div>';
  function apply() { $$('.concept', P).forEach(function (a) { var d = done.indexOf(a.id.slice(2)) >= 0; a.classList.toggle('done', d); $('input', a).checked = d; }); }
  P.addEventListener('change', function (e) {
    var t = e.target; if (!t.matches('.mark input')) return;
    var id = t.dataset.id, i = done.indexOf(id);
    if (t.checked && i < 0) done.push(id); if (!t.checked && i >= 0) done.splice(i, 1);
    store('extra', done); apply();
  });
  apply();
};

/* ============ ESQUELETOS ============ */
RENDER.esqueletos = function () {
  var P = $('#esqueletos');
  var done = store('esq') || [];
  var list = DATA.teoria.filter(function (c) { return c.prio !== 'baja'; });
  P.innerHTML = '<div class="wrap"><main><section><div><div class="eyebrow">Memorizar</div><h2>Esqueletos: tapá, escribí, destapá</h2></div><p class="lead">Cada tarjeta es una pregunta de final. Leé el enunciado, escribí de memoria los puntos que tiene que tener la respuesta, y recién ahí abrí el esqueleto. Si te faltó algo, volvé a la teoría. Tildá las que ya te salen sin mirar.</p>' +
    '<div class="filters"><button class="chip" data-f="todos" aria-pressed="true">Todas</button><button class="chip" data-f="pend" aria-pressed="false">Sin dominar</button><button class="btn" id="es-shuf">Mezclar</button></div><div class="concepts" id="es-list"></div></section></main></div>';
  var order = list.map(function (c) { return c.id; }), filt = 'todos';
  function draw() {
    var box = $('#es-list', P); box.innerHTML = '';
    order.forEach(function (id) {
      var c = card(id), d = done.indexOf(id) >= 0;
      if (filt === 'pend' && d) return;
      var a = h('article', { class: 'concept' + (d ? ' done' : '') });
      a.innerHTML = '<div class="concept-head"><div><div class="eyebrow">' + esc(c.unit) + ' · ' + esc(c.uso || '') + '</div><h3>' + c.t + '</h3></div><label class="mark"><input type="checkbox" data-id="' + id + '"' + (d ? ' checked' : '') + '> Me sale de memoria</label></div>' +
        '<div class="body"><div class="blk enunciado"><div class="blk-k">Cómo lo preguntan</div>' + (c.qs || []).map(function (q) { return '<p>' + esc(q) + '</p>'; }).join('') + '</div>' +
        '<details><summary>Ver el esqueleto</summary><div class="uc-ex">' + blk(c.simple) + (c.warn ? '<div class="warn"><b>Ojo.</b> ' + c.warn + '</div>' : '') + '</div></details></div>';
      box.appendChild(a);
    });
  }
  P.addEventListener('change', function (e) {
    var t = e.target; if (!t.matches('.mark input')) return;
    var id = t.dataset.id, i = done.indexOf(id);
    if (t.checked && i < 0) done.push(id); if (!t.checked && i >= 0) done.splice(i, 1);
    store('esq', done); t.closest('.concept').classList.toggle('done', t.checked);
  });
  P.addEventListener('click', function (e) {
    var b = e.target.closest('.chip'); if (!b) return;
    filt = b.dataset.f; $$('.chip', P).forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); draw();
  });
  $('#es-shuf', P).addEventListener('click', function () { order = shuffle(order); draw(); });
  draw();
};

/* ============ QUIZZES ============ */
function quizCard(q, num, onAnswer) {
  var multi = q.a.length > 1;
  var cd = h('div', { class: 'q-card' });
  var rid = Math.random().toString(36).slice(2, 6);
  var opts = q.o.map(function (o, i) { return '<label class="q-opt"><input type="' + (multi ? 'checkbox' : 'radio') + '" name="q' + num + '-' + rid + '" value="' + i + '"> <span>' + o + '</span></label>'; }).join('');
  cd.innerHTML = '<div class="q-num">' + num + '</div><div class="q-body"><div class="eyebrow">' + (q.t || '') + (multi ? ' · elegí ' + q.a.length : '') + '</div><div class="q-q">' + q.q + '</div><div class="q-opts">' + opts + '</div>' +
    '<div class="q-actions"><button class="btn primary q-chk">Corregir</button></div><div class="q-fb" hidden></div></div>';
  var done = false;
  $('.q-chk', cd).addEventListener('click', function () {
    if (done) return;
    var sel = $$('input:checked', cd).map(function (i) { return parseInt(i.value, 10); });
    if (!sel.length) return;
    done = true;
    var ok = sameSet(sel, q.a);
    $$('.q-opt', cd).forEach(function (lab, i) {
      $('input', lab).disabled = true;
      if (q.a.indexOf(i) >= 0) lab.classList.add('ok'); else if (sel.indexOf(i) >= 0) lab.classList.add('bad');
    });
    var fb = $('.q-fb', cd); fb.hidden = false; fb.className = 'q-fb ' + (ok ? 'ok' : 'bad');
    fb.innerHTML = '<b>' + (ok ? 'Correcto.' : 'No es esa.') + '</b> ' + (q.e || '') + (q.r ? refChips([q.r]) : ''); $('.q-chk', cd).hidden = true;
    if (onAnswer) onAnswer(ok);
  });
  return cd;
}
RENDER.quizzes = function () {
  var P = $('#quizzes');
  var temas = ['Todas'].concat(DATA.quiz.map(function (q) { return q.t; }).filter(function (v, i, a) { return a.indexOf(v) === i; }));
  var score = { ok: 0, n: 0 }, topic = 'Todas';
  P.innerHTML = '<div class="wrap"><main><section><div><div class="eyebrow">Autoevaluación</div><h2>Preguntas tipo final</h2></div><p class="lead">' + DATA.quiz.length + ' preguntas armadas con lo que se repite en los finales. Elegí la opción (o las opciones, si la pregunta lo dice) y apretá Corregir.</p>' +
    '<div class="q-head"><div class="filters" id="q-filters">' + temas.map(function (t, i) { return '<button class="chip" data-t="' + t + '" aria-pressed="' + (i === 0) + '">' + t + '</button>'; }).join('') + '</div><div class="q-score" id="q-score">0 de 0</div></div>' +
    '<div class="actions"><button class="btn" id="q-shuf">Mezclar</button><button class="btn" id="q-reset">Reiniciar</button></div><div class="quiz" id="q-list"></div></section>' +
    '</main></div>';
  var order = DATA.quiz.map(function (q, i) { return i; });
  function upd() { $('#q-score').textContent = score.ok + ' de ' + score.n + ' bien'; }
  function draw() {
    var box = $('#q-list'); box.innerHTML = '';
    order.forEach(function (i) { var q = DATA.quiz[i]; if (topic !== 'Todas' && q.t !== topic) return; box.appendChild(quizCard(q, i + 1, function (ok) { score.n++; if (ok) score.ok++; upd(); })); });
  }
  P.addEventListener('click', function (e) {
    var b = e.target.closest('#q-filters .chip');
    if (b) { topic = b.dataset.t; $$('#q-filters .chip', P).forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); }); draw(); }
  });
  $('#q-shuf').addEventListener('click', function () { order = shuffle(order); draw(); });
  $('#q-reset').addEventListener('click', function () { score = { ok: 0, n: 0 }; upd(); draw(); });
  draw(); upd();
};

/* ============ FINALES ============ */
function answerHtml(ids) {
  return ids.map(function (id) {
    var c = card(id); if (!c) return '';
    return '<div class="ans"><h4>' + c.t + '</h4>' + blk(c.def) + (c.ej && c.id !== 'harvard' && c.id !== 'vn' ? '' : (c.ej ? c.ej : '')) + (c.warn ? '<div class="warn"><b>Ojo.</b> ' + c.warn + '</div>' : '') + '</div>';
  }).join('');
}
RENDER.finales = function () {
  var P = $('#finales');
  var done = store('fin') || [];
  var uni = {};
  DATA.finales.forEach(function (f) { f.secciones.forEach(function (s) { s.ex.forEach(function (x) { var u = card(x.ref[0]).unit, t = uni[u] = uni[u] || { fin: {}, n: 0 }; t.fin[f.id] = 1; t.n++; }); }); });
  var rows = Object.keys(uni).map(function (k) { return [k, Object.keys(uni[k].fin).length, uni[k].n]; }).sort(function (a, b) { return b[1] - a[1] || b[2] - a[2]; });
  var total = DATA.finales.reduce(function (s, f) { return s + f.secciones.reduce(function (z, x) { return z + x.ex.length; }, 0); }, 0);
  var html = '<section><div><div class="eyebrow">Banco de finales</div><h2>4 finales</h2></div><p class="lead">' + total + ' preguntas en ' + DATA.finales.length + ' finales. Las que se repiten comparten la respuesta modelo, que es la tarjeta de la teoría. Intentá cada una en papel antes de abrir la respuesta. Las respuestas son mías, no de la cátedra.</p>' +
    '<div class="tbl"><table><thead><tr><th>Tema</th><th>En cuántos finales (de ' + DATA.finales.length + ')</th><th>Preguntas</th></tr></thead><tbody>' + rows.map(function (r) { return '<tr><td>' + esc(r[0]) + '</td><td><b>' + r[1] + '</b></td><td>' + r[2] + '</td></tr>'; }).join('') + '</tbody></table></div>' +
    '<div class="filters" id="f-fil"><button class="chip" data-f="todos" aria-pressed="true">Todos los finales</button>' + DATA.finales.map(function (f) { return '<button class="chip" data-f="' + f.id + '" aria-pressed="false">' + f.nombre + '</button>'; }).join('') + '</div></section>';
  html += DATA.finales.map(function (f) {
    return '<section class="fin" id="' + f.id + '" data-f="' + f.id + '"><div class="tp-intro"><div class="eyebrow">' + esc(f.nota) + '</div><h2>' + f.nombre + '</h2></div>' + f.secciones.map(function (s) {
      return '<h3>' + esc(s.t) + (s.pts ? ' <span class="tag media">' + esc(s.pts) + '</span>' : '') + '</h3><div class="concepts">' + s.ex.map(function (x) {
        var key = f.id + ':' + s.t + ':' + x.n, d = done.indexOf(key) >= 0;
        return '<article class="concept' + (d ? ' done' : '') + '"><div class="concept-head"><div><div class="eyebrow">Pregunta ' + x.n + '</div></div><label class="mark"><input type="checkbox" data-k="' + esc(key) + '"' + (d ? ' checked' : '') + '> La resolví</label></div>' +
          '<div class="body"><div class="blk enunciado"><div class="blk-k">Enunciado</div><p>' + x.en + '</p>' + (x.aviso ? '<p class="muted">' + x.aviso + '</p>' : '') + '</div><details><summary>Ver respuesta modelo</summary><div class="uc-ex">' + answerHtml(x.ref) + refChips(x.ref) + '</div></details></div></article>';
      }).join('') + '</div>';
    }).join('') + '</section>';
  }).join('');
  P.innerHTML = '<div class="wrap"><main>' + html + '</main></div>';
  var ff = 'todos';
  P.addEventListener('click', function (e) {
    var b = e.target.closest('#f-fil .chip'); if (!b) return;
    ff = b.dataset.f; $$('#f-fil .chip', P).forEach(function (c) { c.setAttribute('aria-pressed', c === b ? 'true' : 'false'); });
    $$('.fin', P).forEach(function (s) { s.classList.toggle('hidden-by-filter', ff !== 'todos' && s.dataset.f !== ff); });
  });
  P.addEventListener('change', function (e) {
    var t = e.target; if (!t.matches('.mark input')) return;
    var k = t.dataset.k, i = done.indexOf(k);
    if (t.checked && i < 0) done.push(k); if (!t.checked && i >= 0) done.splice(i, 1);
    store('fin', done); t.closest('.concept').classList.toggle('done', t.checked);
  });
};

/* ============ SIMULACRO ============ */
/* Examen de 4 secciones de 2,5 pts, cada sección es un tema y vale todo o nada. Se arma con secciones de los finales reales. */
RENDER.simulacro = function () {
  var P = $('#simulacro');
  P.innerHTML = '<div class="wrap"><main><section><div><div class="eyebrow">Simulacro</div><h2>Un final armado con secciones de los finales reales</h2></div><p class="lead">4 secciones de 2,5 puntos, de temas distintos. En el examen cada sección vale <b>todo o nada</b>, así que acá también: una sección suma sus 2,5 puntos solo si tildás todos los puntos que tenía que tener la respuesta. Escribilas en papel, unos 10 minutos por sección, sin mirar la teoría.</p>' +
    '<div class="actions"><button class="btn primary" id="sim-new">Nuevo simulacro</button><button class="btn" id="sim-t">Iniciar cronómetro (40 min)</button><span class="timer" id="sim-clock">40:00</span><span class="q-score" id="sim-total"></span></div></section><div id="sim-box"></div></main></div>';
  var timer = null, left = 2400;
  function clock() { var m = Math.floor(left / 60), s = left % 60; $('#sim-clock').textContent = (m < 10 ? '0' : '') + m + ':' + (s < 10 ? '0' : '') + s; }
  function stop() { if (timer) { clearInterval(timer); timer = null; } $('#sim-t').textContent = 'Iniciar cronómetro (40 min)'; }
  $('#sim-t').addEventListener('click', function () {
    if (timer) { stop(); return; }
    left = 2400; clock(); $('#sim-t').textContent = 'Detener cronómetro';
    timer = setInterval(function () { left--; clock(); if (left <= 0) { stop(); $('#sim-clock').textContent = '¡Tiempo!'; } }, 1000);
  });
  function build() {
    stop(); left = 2400; clock();
    var box = $('#sim-box'); box.innerHTML = '';
    var pool = [];
    DATA.finales.forEach(function (f) { f.secciones.forEach(function (s) { if (s.ex.length >= 2) pool.push({ f: f, s: s, u: card(s.ex[0].ref[0]).unit }); }); });
    var chosen = [], used = {};
    shuffle(pool).forEach(function (c) { if (chosen.length < 4 && !used[c.u]) { used[c.u] = 1; chosen.push(c); } });
    var got = [0, 0, 0, 0];
    function total() { var g = got.reduce(function (a, b) { return a + b; }, 0); $('#sim-total').textContent = 'Puntaje: ' + g + ' de 10'; }
    chosen.forEach(function (c, ci) {
      var items = []; c.s.ex.forEach(function (x) { x.ref.forEach(function (id) { card(id).items.forEach(function (it) { items.push({ id: id, t: it }); }); }); });
      var sec = h('section', { class: 'sec-card' });
      sec.innerHTML = '<div><div class="eyebrow">Sección ' + (ci + 1) + ' · 2,5 pts · ' + esc(c.f.nombre) + '</div><h3>' + esc(c.s.t) + '</h3></div>' +
        c.s.ex.map(function (x) { return '<p><b>' + (ci + 1) + '.' + String.fromCharCode(97 + c.s.ex.indexOf(x)) + '</b> ' + x.en + '</p>'; }).join('') +
        '<textarea class="ta" rows="5" placeholder="Escribilo en papel o acá"></textarea><details><summary>Ver respuesta modelo</summary><div class="uc-ex">' + answerHtml(c.s.ex.reduce(function (a, x) { return a.concat(x.ref); }, []).filter(function (v, i, a) { return a.indexOf(v) === i; })) + '</div></details>' +
        '<div><div class="eyebrow">Tildá lo que escribiste (todo o nada)</div><ul class="checklist">' + items.map(function (it) { return '<li><label><input type="checkbox"> ' + it.t + '</label></li>'; }).join('') + '</ul></div><div class="q-fb" data-fb hidden></div>';
      box.appendChild(sec);
      sec.addEventListener('change', function () {
        var cs = $$('.checklist input', sec), all = cs.every(function (x) { return x.checked; });
        got[ci] = all ? 2.5 : 0; total();
        var fb = $('[data-fb]', sec); fb.hidden = false; fb.className = 'q-fb ' + (all ? 'ok' : 'bad');
        fb.textContent = all ? 'Sección completa: suma 2,5.' : 'Faltan ' + cs.filter(function (x) { return !x.checked; }).length + ' puntos: la sección no suma.';
      });
    });
    total();
  }
  $('#sim-new').addEventListener('click', build); build();
};

/* ============ QUÉ SABER: lista de lo que hay que saber, con práctica por punto ============ */
function desItem(id) { for (var i = 0; i < DATA.desarrollo.length; i++) if (DATA.desarrollo[i].id === id) return DATA.desarrollo[i]; return null; }
/* una práctica concreta a partir de su especificación (ver content7.js) */
function makePractice(spec) {
  if (typeof spec === 'object') return { flash: true, t: 'De memoria', q: spec.q, a: spec.a };
  var i = spec.indexOf(':'), kind = spec.slice(0, i), arg = spec.slice(i + 1);
  if (kind === 'qr') { var qs = DATA.quiz.filter(function (x) { return x.r === arg; }); if (qs.length) return pick(qs); kind = 'card'; }
  if (kind === 'card') { var c = card(arg), real = (c.qs || []).filter(function (x) { return x.charAt(0) !== '('; });
    var q = real.length ? esc(pick(real)) : 'Explicá: ' + c.t + '.';
    return { flash: true, t: 'Pregunta de final · ' + c.unit + (isExtra(arg) ? ' · Más temas' : ''), q: q,
      a: (c.items && c.items.length ? '<p><b>Tiene que aparecer:</b></p><ul class="checklist">' + c.items.map(function (x) { return '<li><label><input type="checkbox"> ' + x + '</label></li>'; }).join('') + '</ul>' : '') +
        '<details><summary>Ver respuesta modelo</summary><div class="rich">' + blk(c.def) + '</div></details>' + (c.warn ? '<div class="warn"><b>Ojo.</b> ' + c.warn + '</div>' : '') + refChips([arg]) }; }
  if (kind === 'des') { var d = desItem(arg);
    return { flash: true, t: 'Sección entera · escribila en papel', q: d.qs.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') + '<p class="muted">Son unas ' + (Math.round(words(d.txt) / 50) * 50) + ' palabras. Guion: ' + d.guion.length + ' partes. Escribila completa antes de mirar.</p>',
      a: '<p><b>Guion:</b></p><div class="rich"><ol>' + d.guion.map(function (g) { return '<li>' + g + '</li>'; }).join('') + '</ol></div><details><summary>Ver respuesta desarrollada</summary><div class="rich">' + d.txt + '</div></details>' + (d.ojo ? '<div class="warn"><b>Ojo.</b> ' + d.ojo + '</div>' : '') }; }
  return makePractice('card:' + DATA.teoria[0].id);
}
function flashCard(q, num, onAnswer) {
  var cd = h('div', { class: 'q-card' });
  cd.innerHTML = '<div class="q-num">' + num + '</div><div class="q-body"><div class="eyebrow">' + esc(q.t || '') + '</div><div class="q-q">' + q.q + '</div>' +
    '<textarea class="ta" rows="5" placeholder="Escribí tu respuesta como en el final (opcional, se borra al cambiar de pregunta)"></textarea>' +
    '<div class="q-actions"><button class="btn primary fc-show">Ver respuesta</button></div><div class="fc-ans" hidden><div class="q-fb">' + q.a + '</div>' +
    '<div class="actions"><span class="muted">¿Tu respuesta tenía todo lo importante?</span><button class="btn fc-ok">Sí, la sabía</button><button class="btn fc-bad">Me faltó algo</button></div></div></div>';
  $('.fc-show', cd).addEventListener('click', function () { $('.fc-ans', cd).hidden = false; this.hidden = true; });
  function grade(ok) { $$('.fc-ans .actions .btn', cd).forEach(function (b) { b.disabled = true; }); $('.fc-ans .q-fb', cd).className = 'q-fb ' + (ok ? 'ok' : 'bad'); if (onAnswer) onAnswer(ok); }
  $('.fc-ok', cd).addEventListener('click', function () { grade(true); });
  $('.fc-bad', cd).addEventListener('click', function () { grade(false); });
  return cd;
}
RENDER.saber = function () {
  var P = $('#saber');
  var st = store('saber') || {};
  var all = []; DATA.saber.forEach(function (g) { g.items.forEach(function (it) { it.g = g; all.push(it); }); });
  var byId = {}; all.forEach(function (it) { byId[it.id] = it; });
  var filter = 'todos', counter = 0;
  function S(id) { return st[id] || (st[id] = { ok: 0, bad: 0, streak: 0, dom: false }); }
  function status(id) { var s = st[id]; if (!s || (!s.ok && !s.bad && !s.dom)) return ['', 'sin practicar'];
    if (s.dom) return ['ok', 'lo sé'];
    if (s.streak === 0 && s.bad) return ['alta', 'repasar'];
    return ['acc', s.ok + ' bien · ' + s.bad + ' mal']; }
  var html = '<section><div><div class="eyebrow">Qué saber</div><h2>Todo lo que hay que saber para el final</h2></div>' +
    '<p class="lead">Cada punto es algo concreto que te pueden preguntar, ordenado por lo que más se repite en los 4 finales. Apretá <b>Practicar</b> para que te tome ese punto: a veces sale una pregunta real de final para responder de memoria (después tildás lo que tenía que aparecer y comparás con la respuesta modelo) y a veces una de opción múltiple que se corrige sola. Con <b>2 bien seguidas</b> el punto se marca como sabido (también lo podés tildar a mano). Tu progreso queda guardado en este navegador.</p>' +
    '<div class="sb-prog" id="sb-prog"></div>' +
    '<div class="actions"><button class="btn primary" id="sb-mix">Práctica mezclada</button><span class="muted">elige al azar entre lo que todavía no sabés, primero lo que marcaste para repasar</span></div><div id="sb-mixbox"></div>' +
    '<div class="filters" id="sb-fil" role="group" aria-label="Filtrar"><span class="eyebrow">Mostrar</span><button class="chip" data-f="todos" aria-pressed="true">Todos</button><button class="chip" data-f="pend" aria-pressed="false">Lo que no sé</button><button class="chip" data-f="rep" aria-pressed="false">Para repasar</button></div></section>';
  html += DATA.saber.map(function (g, gi) {
    return '<section class="sb-group" id="sb-' + g.id + '"><div class="sb-ghead"><div><div class="eyebrow">' + (gi + 1) + ' · ' + esc(g.freq) + '</div><h2>' + g.t + '</h2></div><span class="tag ' + g.prio + '">' + g.prio + '</span><span class="q-score sb-gcount" data-g="' + g.id + '"></span></div><div class="sb-list">' +
      g.items.map(function (it) {
        return '<article class="sb-item" id="sb-i-' + it.id + '" data-id="' + it.id + '"><div class="sb-row"><label class="sb-chk"><input type="checkbox" data-id="' + it.id + '" aria-label="Lo sé"></label><div class="sb-txt"><p>' + it.s + '</p><div class="sb-meta"><span class="pill sb-st"></span>' +
          (it.ref || []).map(function (id) { return '<a class="pill acc" href="#teoria" data-card="' + id + '">' + esc(cardTitle(id)) + '</a>'; }).join('') +
          (it.des ? '<a class="pill" href="#desarrollo" data-des="' + it.des + '">Desarrollo →</a>' : '') + '</div></div><button class="btn sb-go" data-id="' + it.id + '">Practicar</button></div><div class="sb-box" hidden></div></article>';
      }).join('') + '</div></section>';
  }).join('');
  P.innerHTML = '<div class="wrap"><main>' + html + '</main></div>';

  function save() { store('saber', st); }
  function record(id, ok) { var s = S(id); if (ok) { s.ok++; s.streak++; if (s.streak >= 2) s.dom = true; } else { s.bad++; s.streak = 0; s.dom = false; } save(); paint(); }
  function done(id) { return !!(st[id] && st[id].dom); }
  function paint() {
    var tot = all.length, dom = 0;
    all.forEach(function (it) {
      var el = $('#sb-i-' + it.id), s = st[it.id], d = done(it.id), sv = status(it.id);
      if (d) dom++;
      el.classList.toggle('done', d); $('.sb-chk input', el).checked = d;
      var pl = $('.sb-st', el); pl.className = 'pill sb-st ' + sv[0]; pl.textContent = sv[1];
      var show = filter === 'todos' || (filter === 'pend' && !d) || (filter === 'rep' && s && !d && s.bad && s.streak === 0);
      el.classList.toggle('hidden-by-filter', !show);
    });
    DATA.saber.forEach(function (g) { var n = g.items.filter(function (it) { return done(it.id); }).length; $('.sb-gcount[data-g="' + g.id + '"]', P).textContent = n + ' de ' + g.items.length;
      $('#sb-' + g.id).classList.toggle('hidden-by-filter', g.items.every(function (it) { return $('#sb-i-' + it.id).classList.contains('hidden-by-filter'); })); });
    $('#sb-prog').innerHTML = '<div class="sb-bar"><span style="width:' + Math.round(100 * dom / tot) + '%"></span></div><div class="q-score">' + dom + ' de ' + tot + ' puntos sabidos</div>' +
      '<div class="sb-gbars">' + DATA.saber.map(function (g) { var n = g.items.filter(function (it) { return done(it.id); }).length; return '<a href="#saber" data-jump="sb-' + g.id + '" class="sb-gb"><span>' + g.t + '</span><span class="sb-bar sm"><span style="width:' + Math.round(100 * n / g.items.length) + '%"></span></span><span class="muted">' + n + '/' + g.items.length + '</span></a>'; }).join('') + '</div>';
  }
  function practice(it, box, mix) {
    box.hidden = false; box.innerHTML = '';
    var q = makePractice(pick(it.p)); counter++;
    if (mix) { var head = h('div', { class: 'sb-mixhead' }); head.innerHTML = '<div class="eyebrow">' + esc(it.g.t) + '</div><p><b>' + it.s + '</b></p>'; box.appendChild(head); }
    var cb = function (ok) { record(it.id, ok); };
    box.appendChild(q.flash ? flashCard(q, counter, cb) : quizCard(q, counter, cb));
    var act = h('div', { class: 'actions' });
    act.innerHTML = '<button class="btn primary sb-next">' + (mix ? 'Siguiente punto' : 'Otra pregunta de este punto') + '</button>' + (mix ? '<button class="btn sb-same">Otra de este punto</button>' : '') + '<button class="btn sb-close">Cerrar</button>';
    box.appendChild(act);
    $('.sb-next', act).addEventListener('click', function () { if (mix) mixNext(); else practice(it, box); });
    if (mix) $('.sb-same', act).addEventListener('click', function () { practice(it, box, true); });
    $('.sb-close', act).addEventListener('click', function () { box.hidden = true; box.innerHTML = ''; });
  }
  var lastMix = null;
  function mixNext() {
    var pend = all.filter(function (it) { return !done(it.id); });
    if (!pend.length) pend = all;
    var rep = pend.filter(function (it) { var s = st[it.id]; return s && s.bad && s.streak === 0; });
    var pool = rep.length && Math.random() < 0.6 ? rep : pend;
    var alta = pool.filter(function (it) { return it.g.prio === 'alta'; });
    if (alta.length && Math.random() < 0.75) pool = alta;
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
    var d = e.target.closest('a[data-des]'); if (d) { e.preventDefault(); showTab('desarrollo', d.dataset.des); return; }
    var j = e.target.closest('a[data-jump]'); if (j) { e.preventDefault(); var el = document.getElementById(j.dataset.jump); if (el) el.scrollIntoView({ behavior: 'smooth' }); }
  });
  P.addEventListener('change', function (e) {
    var t = e.target; if (!t.matches('.sb-chk input')) return;
    var s = S(t.dataset.id); s.dom = t.checked; if (t.checked && s.streak < 2) s.streak = 2; if (!t.checked) s.streak = 0; save(); paint();
  });
  paint();
};

/* ============ INICIO ============ */
document.addEventListener('DOMContentLoaded', function () {
  countdown();
  initTabs();
});
})();
