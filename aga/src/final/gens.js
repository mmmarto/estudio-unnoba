/* gens.js — generadores de ejercicios tipo final con datos nuevos. Cada uno devuelve
   { t: título corto, u: unidad, q: enunciado (HTML + LaTeX), a: resolución paso a paso (HTML + LaTeX) }.
   Todas las cuentas salen de lib.js (fracciones exactas); test/gens.test.js las controla. */
var GEN = (function (A) {
'use strict';
var F = A.F, tx = A.tx, mat = A.mat, vec = A.vec, col = A.col;
function rnd(n) { return Math.floor(Math.random() * n); }
function ri(a, b) { return a + rnd(b - a + 1); }
function nz(a, b) { var x; do { x = ri(a, b); } while (x === 0); return x; }
function pick(a) { return a[rnd(a.length)]; }
function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = rnd(i + 1), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function m(s) { return '\\(' + s + '\\)'; }
function D(s) { return '\\[' + s + '\\]'; }
function steps(arr) { return '<ol class="steps">' + arr.map(function (s) { return '<li>' + s + '</li>'; }).join('') + '</ol>'; }
function res(s) { return '<p class="res"><b>Resultado.</b> ' + s + '</p>'; }
/* matriz entera n×n con det ±1 (producto de elementales) */
function unimod(n, lim) {
  lim = lim || 3;
  for (var tries = 0; tries < 200; tries++) {
    var P = A.eye(n);
    for (var k = 0; k < n * 2; k++) {
      var i = rnd(n), j = rnd(n); if (i === j) continue;
      var c = nz(-2, 2);
      P = P.map(function (r, ii) { return ii === i ? r.map(function (x, jj) { return x.add(P[j][jj].mul(c)); }) : r; });
    }
    if (rnd(2)) P = P.map(function (r) { return r.slice(); }).reverse();
    var ok = P.every(function (r) { return r.every(function (x) { return Math.abs(x.val()) <= lim; }); });
    var nzc = P.every(function (r) { return r.some(function (x) { return !x.isZero(); }); });
    if (ok && nzc && !A.eqM(P, A.eye(n))) return P;
  }
  return A.eye(n);
}
function randInt(r, c, lo, hi) { var X = []; for (var i = 0; i < r; i++) { X.push([]); for (var j = 0; j < c; j++) X[i].push(F(ri(lo, hi))); } return X; }
/* expresión T(x,y,z) = (...) a partir de la matriz */
var VARS = { 2: ['x', 'y'], 3: ['x', 'y', 'z'], 4: ['x', 'y', 'z', 'w'] };
function formula(Mx, vars) { vars = vars || VARS[Mx[0].length]; return '(' + Mx.map(function (r) { return A.lin(r, vars); }).join(',\\ ') + ')'; }

/* ================= CÓNICAS ================= */
var SQ = [1, 4, 9, 16, 25, 36];
function conicData(tipo, h, k, p, q) {
  /* elipse: (x-h)^2/p + (y-k)^2/q = 1 ; hipérbola: tipo 'hx' (abre en x) o 'hy' */
  var d = { tipo: tipo, h: F(h), k: F(k), p: F(p), q: F(q) };
  if (tipo === 'e') {
    d.horiz = d.p.val() >= d.q.val(); d.a2 = d.horiz ? d.p : d.q; d.b2 = d.horiz ? d.q : d.p; d.c2 = d.a2.sub(d.b2);
  } else {
    d.horiz = tipo === 'hx'; d.a2 = d.horiz ? d.p : d.q; d.b2 = d.horiz ? d.q : d.p; d.c2 = d.a2.add(d.b2);
  }
  return d;
}
function sq(f) { f = F(f); return A.isSquare(f.n) && A.isSquare(f.d) ? F(Math.round(Math.sqrt(f.n)), Math.round(Math.sqrt(f.d))) : null; }
function rt(f) { f = F(f); return A.isSquare(f.n) && A.isSquare(f.d) ? F(Math.round(Math.sqrt(f.n)), Math.round(Math.sqrt(f.d))).tex() : A.sqrtTex(f); }
function ptAlong(d, dist) { /* puntos centro ± dist sobre el eje focal */
  var h = tx(d.h), k = tx(d.k);
  if (d.horiz) return [m('(' + h + ' + ' + dist + ',\\ ' + k + ')'), m('(' + h + ' - ' + dist + ',\\ ' + k + ')')];
  return [m('(' + h + ',\\ ' + k + ' + ' + dist + ')'), m('(' + h + ',\\ ' + k + ' - ' + dist + ')')];
}
function evalPt(d, dist, horiz) { /* puntos exactos si dist es racional */
  var a = F(dist), H = d.h, K = d.k;
  return horiz ? [vec([H.add(a), K]), vec([H.sub(a), K])] : [vec([H, K.add(a)]), vec([H, K.sub(a)])];
}
function canonTex(d) {
  var X = A.shiftTex('x', d.h), Y = A.shiftTex('y', d.k);
  var xt = '\\frac{' + X + '^2}{' + tx(d.p) + '}', yt = '\\frac{' + Y + '^2}{' + tx(d.q) + '}';
  if (d.tipo === 'e') return xt + ' + ' + yt + ' = 1';
  return d.horiz ? xt + ' - ' + yt + ' = 1' : yt + ' - ' + xt + ' = 1';
}
function elementos(d) {
  var a = rt(d.a2), b = rt(d.b2), c = rt(d.c2), aQ = sq(d.a2), cQ = sq(d.c2), bQ = sq(d.b2);
  var out = [];
  out.push('Centro ' + m(vec([d.h, d.k])) + '.');
  if (d.tipo === 'e') {
    out.push('Eje mayor ' + (d.horiz ? 'horizontal' : 'vertical') + ': ' + m('a^2 = ' + tx(d.a2) + ',\\ a = ' + a) + '; ' + m('b^2 = ' + tx(d.b2) + ',\\ b = ' + b) + '; ' + m('c^2 = a^2 - b^2 = ' + tx(d.c2) + ',\\ c = ' + c) + '.');
  } else {
    out.push('Abre hacia ' + (d.horiz ? 'los costados (eje focal horizontal)' : 'arriba y abajo (eje focal vertical)') + ': ' + m('a^2 = ' + tx(d.a2) + ',\\ a = ' + a) + '; ' + m('b^2 = ' + tx(d.b2) + ',\\ b = ' + b) + '; ' + m('c^2 = a^2 + b^2 = ' + tx(d.c2) + ',\\ c = ' + c) + '.');
  }
  var V = aQ ? evalPt(d, aQ, d.horiz).map(m) : ptAlong(d, a);
  var Fo = d.c2.isZero() ? [m(vec([d.h, d.k]))] : cQ ? evalPt(d, cQ, d.horiz).map(m) : ptAlong(d, c);
  out.push('Vértices ' + V.join(' y ') + '; focos ' + Fo.join(' y ') + '.');
  if (d.tipo === 'e') {
    var CV = bQ ? evalPt(d, bQ, !d.horiz).map(m) : ptAlong({ h: d.h, k: d.k, horiz: !d.horiz }, b);
    out.push('Covértices ' + CV.join(' y ') + '.');
  } else {
    var sl = d.horiz ? '\\frac{' + b + '}{' + a + '}' : '\\frac{' + a + '}{' + b + '}';
    if (aQ && bQ) { sl = (d.horiz ? bQ.div(aQ) : aQ.div(bQ)).tex(); }
    out.push('Asíntotas: ' + m(A.shiftTex('y', d.k) + ' = \\pm ' + sl + '\\,' + A.shiftTex('x', d.h)) + '.');
  }
  return out;
}
/* coeficientes de la ecuación general αx² + βy² + Dx + Ey + F0 = 0, enteros */
function general(d) {
  if (!d.p.isInt() || !d.q.isInt()) return null;
  var L = d.p.n * d.q.n / A.gcd(d.p.n, d.q.n);
  var al = F(L).div(d.p), be = F(L).div(d.q);
  if (d.tipo === 'hx') be = be.neg();
  if (d.tipo === 'hy') al = al.neg();
  var Dx = al.mul(d.h).mul(-2), Ey = be.mul(d.k).mul(-2), F0 = al.mul(d.h).mul(d.h).add(be.mul(d.k).mul(d.k)).sub(L);
  return { al: al, be: be, D: Dx, E: Ey, F0: F0, L: L };
}
function genTex(g) { return A.lin([g.al, g.be, g.D, g.E, g.F0], ['x^2', 'y^2', 'x', 'y', '']) + ' = 0'; }
function conicSvg(d, extra) {
  /* gráfico en un cuadrado; escala automática */
  var a = Math.sqrt(d.a2.val()), b = Math.sqrt(d.b2.val()), c = Math.sqrt(d.c2.val()), h = d.h.val(), k = d.k.val();
  var R = Math.max(a, b, c) * 1.45 + 1, x0 = h - R, x1 = h + R, y0 = k - R, y1 = k + R, W = 320;
  function X(x) { return ((x - x0) / (x1 - x0) * W).toFixed(1); }
  function Y(y) { return ((y1 - y) / (y1 - y0) * W).toFixed(1); }
  var s = '<svg class="plot" viewBox="0 0 ' + W + ' ' + W + '" role="img" aria-label="Gráfico de la cónica">';
  var st = Math.max(1, Math.round((x1 - x0) / 12));
  for (var gx = Math.ceil(x0); gx <= x1; gx += 1) if (gx % st === 0) s += '<line x1="' + X(gx) + '" y1="0" x2="' + X(gx) + '" y2="' + W + '" class="g"/>';
  for (var gy = Math.ceil(y0); gy <= y1; gy += 1) if (gy % st === 0) s += '<line x1="0" y1="' + Y(gy) + '" x2="' + W + '" y2="' + Y(gy) + '" class="g"/>';
  if (x0 < 0 && x1 > 0) s += '<line x1="' + X(0) + '" y1="0" x2="' + X(0) + '" y2="' + W + '" class="ax"/>';
  if (y0 < 0 && y1 > 0) s += '<line x1="0" y1="' + Y(0) + '" x2="' + W + '" y2="' + Y(0) + '" class="ax"/>';
  var pts = [], i, t;
  if (d.tipo === 'e') {
    var ax = d.horiz ? a : b, by = d.horiz ? b : a;
    for (i = 0; i <= 120; i++) { t = i / 120 * 2 * Math.PI; pts.push(X(h + ax * Math.cos(t)) + ',' + Y(k + by * Math.sin(t))); }
    s += '<polyline points="' + pts.join(' ') + '" class="cur"/>';
  } else {
    var sl = d.horiz ? b / a : a / b;
    s += '<line x1="' + X(x0) + '" y1="' + Y(k + sl * (x0 - h)) + '" x2="' + X(x1) + '" y2="' + Y(k + sl * (x1 - h)) + '" class="asy"/>';
    s += '<line x1="' + X(x0) + '" y1="' + Y(k - sl * (x0 - h)) + '" x2="' + X(x1) + '" y2="' + Y(k - sl * (x1 - h)) + '" class="asy"/>';
    [1, -1].forEach(function (sg) {
      pts = [];
      for (i = -60; i <= 60; i++) { t = i / 60 * 2.2; var u = sg * a * Math.cosh(t), v = b * Math.sinh(t); pts.push(d.horiz ? X(h + u) + ',' + Y(k + v) : X(h + v) + ',' + Y(k + u)); }
      s += '<polyline points="' + pts.join(' ') + '" class="cur"/>';
    });
  }
  function dot(x, y, cls, lab) { return '<circle cx="' + X(x) + '" cy="' + Y(y) + '" r="3.6" class="' + cls + '"><title>' + lab + '</title></circle>'; }
  s += dot(h, k, 'pc', 'Centro');
  if (d.horiz) { s += dot(h + a, k, 'pv', 'Vértice') + dot(h - a, k, 'pv', 'Vértice') + dot(h + c, k, 'pf', 'Foco') + dot(h - c, k, 'pf', 'Foco'); }
  else { s += dot(h, k + a, 'pv', 'Vértice') + dot(h, k - a, 'pv', 'Vértice') + dot(h, k + c, 'pf', 'Foco') + dot(h, k - c, 'pf', 'Foco'); }
  if (extra) s += extra(X, Y);
  s += '</svg><div class="legend"><span class="lg pc"></span>centro <span class="lg pv"></span>vértices <span class="lg pf"></span>focos' + (d.tipo === 'e' ? '' : ' <span class="lg asy"></span>asíntotas') + '</div>';
  return s;
}
function conicaRes(d, g) {
  var al = g.al, be = g.be;
  var X = A.shiftTex('x', d.h), Y = A.shiftTex('y', d.k);
  var p1 = 'Agrupo por variable y paso la constante: ' + m(A.lin([al, g.D], ['x^2', 'x']) + (be.val() > 0 ? ' + ' : ' - ') + '(' + A.lin([be.val() > 0 ? be : be.neg(), be.val() > 0 ? g.E : g.E.neg()], ['y^2', 'y']) + ') = ' + tx(g.F0.neg()));
  var cf = function (c) { return c.eq(1) ? '' : c.eq(-1) ? '-' : tx(c); };
  var lhs = cf(al) + X + '^2 ' + (be.val() > 0 ? '+ ' + cf(be).replace(/^$/, '') : '- ' + cf(be.neg())) + Y + '^2';
  var p2 = 'Saco factor común y completo cuadrados (lo que sumo adentro, multiplicado por el factor, lo sumo del otro lado): ' + m(lhs + ' = ' + A.lin([g.F0.neg(), al.mul(d.h).mul(d.h), be.mul(d.k).mul(d.k)], ['', '', '']) + ' = ' + tx(F(g.L)));
  var p3 = 'Divido por ' + m(tx(F(g.L))) + ': ' + D(canonTex(d));
  var tipoTxt = d.tipo === 'e' ? 'Los dos términos suman: es una <b>elipse</b> ' + (d.horiz ? 'horizontal' : 'vertical') + ' (el denominador mayor está bajo la ' + (d.horiz ? 'x' : 'y') + ').' : 'Un término suma y el otro resta: es una <b>hipérbola</b> que abre hacia la variable con signo +, la ' + (d.horiz ? 'x' : 'y') + '.';
  return steps([p1, p2, p3, tipoTxt, elementos(d).join(' ')]) + conicSvg(d);
}
function genConica() {
  var tipo = pick(['e', 'e', 'hx', 'hy']), p, q;
  do { p = pick(SQ.concat([3, 5, 12, 15])); q = pick(SQ.concat([3, 5, 12])); } while (p === q || (tipo === 'e' && Math.abs(p - q) < 2));
  if (tipo !== 'e' && (!A.isSquare(p) || !A.isSquare(q)) && rnd(2)) { p = pick([4, 9, 16]); q = pick([1, 4, 9, 16, 25].filter(function (x) { return x !== p; })); }
  var d = conicData(tipo, ri(-4, 4), ri(-4, 4), p, q), g = general(d);
  return { t: 'Cónica: general → canónica', u: 'conicas', q: 'Dada la cónica de ecuación ' + m(genTex(g)) + ', escribir su forma canónica y graficar señalando los puntos y rectas notables.', a: conicaRes(d, g), d: d, g: g };
}
/* circunferencia por 3 puntos */
var R25 = [[3, 4], [4, 3], [5, 0], [0, 5], [-3, 4], [-4, 3], [-5, 0], [0, -5], [3, -4], [4, -3], [-3, -4], [-4, -3]];
function circGen(h, k, r2) { return A.lin([1, 1, -2 * h, -2 * k, h * h + k * k - r2], ['x^2', 'y^2', 'x', 'y', '']) + ' = 0'; }
function circSvg(h, k, r, extra) {
  var d = { tipo: 'e', h: F(h), k: F(k), a2: F(r * r), b2: F(r * r), c2: F(0), horiz: true };
  return conicSvg(d, extra).replace(/<circle[^>]*class="pv"[^>]*>.*?<\/circle>/g, '').replace(/<circle[^>]*class="pf"[^>]*>.*?<\/circle>/g, '').replace(/ <span class="lg pv"><\/span>vértices <span class="lg pf"><\/span>focos/, '');
}
function genCirc3() {
  var h = ri(-3, 3), k = ri(-3, 3), P;
  do { P = shuffle(R25).slice(0, 3); } while (Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[0][0])) < 1);
  var pts = P.map(function (p) { return [p[0] + h, p[1] + k]; });
  var e1 = [2 * (pts[1][0] - pts[0][0]), 2 * (pts[1][1] - pts[0][1]), pts[1][0] * pts[1][0] + pts[1][1] * pts[1][1] - pts[0][0] * pts[0][0] - pts[0][1] * pts[0][1]];
  var e2 = [2 * (pts[2][0] - pts[1][0]), 2 * (pts[2][1] - pts[1][1]), pts[2][0] * pts[2][0] + pts[2][1] * pts[2][1] - pts[1][0] * pts[1][0] - pts[1][1] * pts[1][1]];
  var a = steps([
    'Planteo ' + m('(x - h)^2 + (y - k)^2 = r^2') + ' con los tres puntos y resto las ecuaciones de a pares (se cancelan ' + m('h^2, k^2, r^2') + '):',
    D(A.lin([e1[0], e1[1]], ['h', 'k']) + ' = ' + e1[2] + ' \\qquad ' + A.lin([e2[0], e2[1]], ['h', 'k']) + ' = ' + e2[2]),
    'Resuelvo el sistema: centro ' + m('C = (' + h + ',\\ ' + k + ')') + '.',
    'Radio con cualquiera de los puntos: ' + m('r^2 = (' + pts[0][0] + ' - (' + h + '))^2 + (' + pts[0][1] + ' - (' + k + '))^2 = 25') + ', ' + m('r = 5') + '.',
    'Ecuación: ' + m(A.shiftTex('x', h) + '^2 + ' + A.shiftTex('y', k) + '^2 = 25') + ', o en forma general ' + m(circGen(h, k, 25)) + '.'
  ]) + circSvg(h, k, 5, function (X, Y) { return pts.map(function (p) { return '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="3.6" class="pv"/>'; }).join(''); });
  return { t: 'Circunferencia por 3 puntos', u: 'conicas', q: 'Determinar la ecuación de la circunferencia que pasa por los puntos ' + pts.map(function (p) { return m('(' + p[0] + ',\\ ' + p[1] + ')'); }).join(', ') + ' y representarla gráficamente.', a: a };
}
/* posición recta - circunferencia */
function genRectaCirc() {
  var h = ri(-3, 3), k = ri(-3, 3), caso = pick(['sec', 'tan', 'ext']), p1 = pick(R25), line, pts = [], a, b, c;
  if (caso === 'sec') {
    var p2; do { p2 = pick(R25); } while ((p2[0] === p1[0] && p2[1] === p1[1]) || (p2[0] === -p1[0] && p2[1] === -p1[1] && rnd(2)));
    a = p2[1] - p1[1]; b = p1[0] - p2[0]; var g = A.gcd(a, b); a /= g; b /= g;
    pts = [[p1[0] + h, p1[1] + k], [p2[0] + h, p2[1] + k]];
    c = -(a * pts[0][0] + b * pts[0][1]);
  } else {
    a = p1[0]; b = p1[1]; var g2 = A.gcd(a, b); a /= g2; b /= g2;
    var T = [p1[0] + h, p1[1] + k];
    c = -(a * T[0] + b * T[1]);
    if (caso === 'tan') pts = [T]; else c -= (a * a + b * b) * pick([1, 2]);
  }
  if (a < 0 || (a === 0 && b < 0)) { a = -a; b = -b; c = -c; }
  var num = Math.abs(a * h + b * k + c), den = a * a + b * b;
  var dist = F(num * num, den);
  var cmp = dist.val() > 25 ? m('d \\gt r') + ': la recta es <b>exterior</b> (no corta).' : dist.eq(25) ? m('d = r') + ': la recta es <b>tangente</b> (un punto).' : m('d \\lt r') + ': la recta es <b>secante</b> (dos puntos).';
  var ans = steps([
    'Centro y radio de ' + m(circGen(h, k, 25)) + ': completando cuadrados, ' + m(A.shiftTex('x', h) + '^2 + ' + A.shiftTex('y', k) + '^2 = 25') + ', centro ' + m('(' + h + ',\\ ' + k + ')') + ', ' + m('r = 5') + '.',
    'Distancia del centro a la recta: ' + m('d = \\frac{|' + a + '\\cdot(' + h + ') + ' + b + '\\cdot(' + k + ') + (' + c + ')|}{\\sqrt{' + a + '^2 + ' + b + '^2}} = \\frac{' + num + '}{\\sqrt{' + den + '}}') + ', o sea ' + m('d^2 = ' + dist.tex()) + ' contra ' + m('r^2 = 25') + '.',
    cmp,
    pts.length ? 'Analíticamente: despejo una variable de la recta, reemplazo en la circunferencia y queda una cuadrática con ' + (pts.length === 2 ? 'dos raíces' : 'una raíz doble') + '. ' + (pts.length === 2 ? 'Puntos: ' : 'Punto de tangencia: ') + pts.map(function (p) { return m('(' + p[0] + ',\\ ' + p[1] + ')'); }).join(' y ') + '.' : 'Analíticamente: al reemplazar la recta en la circunferencia la cuadrática tiene discriminante negativo, no hay puntos en común.'
  ]) + circSvg(h, k, 5, function (X, Y) {
    var x0 = h - 9, x1 = h + 9, s = '';
    if (b !== 0) s = '<line x1="' + X(x0) + '" y1="' + Y((-c - a * x0) / b) + '" x2="' + X(x1) + '" y2="' + Y((-c - a * x1) / b) + '" class="asy"/>';
    else s = '<line x1="' + X(-c / a) + '" y1="0" x2="' + X(-c / a) + '" y2="400" class="asy"/>';
    return s + pts.map(function (p) { return '<circle cx="' + X(p[0]) + '" cy="' + Y(p[1]) + '" r="3.6" class="pf"/>'; }).join('');
  });
  return { t: 'Posición recta–circunferencia', u: 'conicas', q: 'Determinar analítica y gráficamente la posición relativa de la recta ' + m(A.lin([a, b, c], ['x', 'y', '']) + ' = 0') + ' respecto de la circunferencia ' + m(circGen(h, k, 25)) + '.', a: ans };
}
/* cónica a partir de datos */
var PYT = [[3, 4, 5], [4, 3, 5], [6, 8, 10], [5, 12, 13], [8, 6, 10], [12, 5, 13]];
function genConicaDatos() {
  var h = ri(-3, 3), k = ri(-3, 3), tr = pick(PYT), horiz = rnd(2) === 0, q, ans, d;
  if (rnd(2)) {
    var a = tr[0], b = tr[1], c = tr[2];
    d = conicData(horiz ? 'hx' : 'hy', h, k, horiz ? a * a : b * b, horiz ? b * b : a * a);
    var V = horiz ? [h + a, k] : [h, k + a], Fo = horiz ? [h + c, k] : [h, k + c];
    q = 'Encontrar la ecuación general de la hipérbola con centro en ' + m('(' + h + ',\\ ' + k + ')') + ', un foco en ' + m('(' + Fo[0] + ',\\ ' + Fo[1] + ')') + ' y un vértice en ' + m('(' + V[0] + ',\\ ' + V[1] + ')') + '. Representarla gráficamente.';
    ans = steps(['Centro, foco y vértice están sobre una recta ' + (horiz ? 'horizontal' : 'vertical') + ': el eje focal es ' + (horiz ? 'horizontal' : 'vertical') + '.',
      m('a = d(C, V) = ' + a) + ', ' + m('c = d(C, F) = ' + c) + ', y en la hipérbola ' + m('c^2 = a^2 + b^2 \\Rightarrow b^2 = ' + (c * c - a * a)) + '.',
      'Canónica: ' + D(canonTex(d)),
      'Multiplico por el denominador común y desarrollo: ' + m(genTex(general(d))) + '.',
      elementos(d).slice(2).join(' ')]) + conicSvg(d);
  } else {
    var aa = tr[2], bb = pick([tr[0], tr[1]]);
    d = conicData('e', h, k, horiz ? aa * aa : bb * bb, horiz ? bb * bb : aa * aa);
    var cc = Math.sqrt(aa * aa - bb * bb);
    var V2 = horiz ? [h + aa, k] : [h, k + aa], F2 = horiz ? [h - cc, k] : [h, k - cc];
    q = 'Hallar la ecuación general de la elipse con centro ' + m('(' + h + ',\\ ' + k + ')') + ', un vértice en ' + m('(' + V2[0] + ',\\ ' + V2[1] + ')') + ' y un foco en ' + m('(' + F2[0] + ',\\ ' + F2[1] + ')') + '. Dar los otros elementos y graficarla.';
    ans = steps(['El vértice y el foco están sobre una recta ' + (horiz ? 'horizontal' : 'vertical') + ' que pasa por el centro: eje mayor ' + (horiz ? 'horizontal' : 'vertical') + '.',
      m('a = ' + aa) + ', ' + m('c = ' + cc) + ', y en la elipse ' + m('b^2 = a^2 - c^2 = ' + (bb * bb)) + '.',
      'Canónica: ' + D(canonTex(d)),
      'Forma general: ' + m(genTex(general(d))) + '.',
      elementos(d).slice(2).join(' ')]) + conicSvg(d);
  }
  return { t: 'Cónica a partir de datos', u: 'conicas', q: q, a: ans };
}

/* ================= ESPACIOS VECTORIALES ================= */
function genSubesp() {
  var c = [nz(-4, 4), nz(-4, 4), nz(-4, 4)], kk = nz(-5, 5);
  var T = [
    function () { return { s: 'S = \\{(x, y, z) \\in \\mathbb{R}^3 : ' + A.lin(c, ['x', 'y', 'z']) + ' = 0\\}', ok: true, w: 'Es el conjunto de soluciones de una ecuación lineal homogénea (un plano por el origen). (i) ' + m('(0,0,0)') + ' cumple la ecuación. (ii) Si ' + m('u, v \\in S') + ', ' + m(A.lin(c, ['(u_1+v_1)', '(u_2+v_2)', '(u_3+v_3)'])) + ' es la suma de las dos ecuaciones, que da ' + m('0 + 0 = 0') + '. (iii) Con ' + m('\\alpha u') + ' queda ' + m('\\alpha \\cdot 0 = 0') + '. <b>Es subespacio.</b>' }; },
    function () { return { s: 'S = \\{(x, y, z) \\in \\mathbb{R}^3 : ' + A.lin(c, ['x', 'y', 'z']) + ' = ' + kk + '\\}', ok: false, w: 'El vector nulo no está: ' + m(A.lin(c, ['0', '0', '0']).replace(/0/g, '0') + '= 0 \\neq ' + kk) + '. Un subespacio siempre contiene al ' + m('0') + ', así que <b>no es subespacio</b> (es un plano que no pasa por el origen).' }; },
    function () { var a = nz(1, 4); return { s: 'S = \\{(x, y, z) \\in \\mathbb{R}^3 : ' + a + 'x^2 ' + (c[1] > 0 ? '+ ' : '- ') + Math.abs(c[1]) + 'y - z = 0\\}', ok: false, w: 'Tiene al ' + m('0') + ', pero no es cerrado por el producto: ' + m('u = (1, 0, ' + a + ') \\in S') + ' y ' + m('2u = (2, 0, ' + 2 * a + ')') + ' da ' + m(a + '\\cdot 4 - ' + 2 * a + ' = ' + 2 * a + ' \\neq 0') + '. <b>No es subespacio</b> (el término cuadrático rompe la linealidad).' }; },
    function () { return { s: 'S = \\{(x, y, z) \\in \\mathbb{R}^3 : x \\cdot y = 0\\}', ok: false, w: 'Contraejemplo de la suma: ' + m('(1, 0, 0) \\in S') + ' y ' + m('(0, 1, 0) \\in S') + ', pero ' + m('(1, 1, 0)') + ' cumple ' + m('1 \\cdot 1 = 1 \\neq 0') + '. <b>No es subespacio</b> (es la unión de dos planos).' }; },
    function () { return { s: 'H = \\{A \\in M_{2\\times2} : A = A^t\\}', ok: true, w: '(i) ' + m('0^t = 0') + '. (ii) ' + m('(A+B)^t = A^t + B^t = A + B') + '. (iii) ' + m('(\\alpha A)^t = \\alpha A^t = \\alpha A') + '. <b>Es subespacio</b> (las simétricas), de dimensión 3.' }; },
    function () { return { s: 'H = \\{A \\in M_{2\\times2} : \\det A = 0\\}', ok: false, w: m('\\begin{pmatrix}1&0\\\\0&0\\end{pmatrix}') + ' y ' + m('\\begin{pmatrix}0&0\\\\0&1\\end{pmatrix}') + ' tienen determinante 0, pero su suma es la identidad, con determinante 1. <b>No es subespacio.</b>' }; },
    function () { return { s: 'H = \\{A \\in M_{3\\times3} : A \\text{ es triangular}\\}', ok: false, w: 'Es la unión de las triangulares superiores y las inferiores. La suma de una superior y una inferior en general no es triangular (por ejemplo, con un 1 arriba y otro abajo de la diagonal). <b>No es subespacio.</b>' }; },
    function () { return { s: 'H = \\{A \\in M_{2\\times2} : \\operatorname{tr}(A) = 0\\}', ok: true, w: 'La traza es lineal: ' + m('\\operatorname{tr}(0) = 0') + ', ' + m('\\operatorname{tr}(A+B) = \\operatorname{tr}A + \\operatorname{tr}B = 0') + ', ' + m('\\operatorname{tr}(\\alpha A) = \\alpha \\operatorname{tr} A = 0') + '. <b>Es subespacio</b>, de dimensión 3.' }; },
    function () { return { s: 'S = \\{v \\in \\mathbb{R}^n : T(v) = ' + kk + '\\}\\ \\text{con } T:\\mathbb{R}^n \\to \\mathbb{R} \\text{ lineal}', ok: false, w: 'Toda TL cumple ' + m('T(0) = 0') + ', y para estar en ' + m('S') + ' haría falta ' + m('T(0) = ' + kk) + '. El nulo no está: <b>no es subespacio</b>.' }; }
  ];
  var x = pick(T)();
  return { t: '¿Es subespacio?', u: 'ev', q: 'Decidir si ' + m(x.s) + ' es un subespacio vectorial. Justificar.', a: steps(['Primero miro si está el vector nulo (si no está, ya termina: no es subespacio).', x.w]) + res(x.ok ? 'Sí es subespacio.' : 'No es subespacio.') };
}
function genPert() {
  var v1, v2, s, t, a, b;
  do { v1 = [ri(-3, 3), ri(-3, 3), ri(-3, 3)]; v2 = [ri(-4, 4), ri(-4, 4), ri(-4, 4)]; } while (A.rank(A.M([v1, v2])) < 2 || v1.some(function (x, i) { return x === 0 && v2[i] === 0; }));
  a = nz(-2, 2); b = nz(-2, 2); s = nz(-2, 2); t = nz(-2, 2);
  var v3 = v1.map(function (x, i) { return a * x + b * v2[i]; }), w = v1.map(function (x, i) { return s * x + t * v2[i]; });
  var vs = shuffle([v1, v2, v3]), kval = w[2];
  var Mx = A.T(A.M([vs[0], vs[1], vs[2]]));
  var q = 'Hallar el o los valores de ' + m('k \\in \\mathbb{R}') + ' para los cuales el vector ' + m('w = (' + w[0] + ',\\ ' + w[1] + ',\\ k)') + ' pertenece al subespacio generado por ' + m('v_1 = ' + vec(vs[0])) + ', ' + m('v_2 = ' + vec(vs[1])) + ', ' + m('v_3 = ' + vec(vs[2])) + '.';
  var ans = steps([
    'Miro primero cuánto genera: ' + m('\\det' + mat(Mx) + ' = ' + tx(A.det(Mx))) + ', así que los tres vectores son LD y generan un plano (rango 2).',
    'Tomo dos que sean LI, por ejemplo ' + m(vec(v1)) + ' y ' + m(vec(v2)) + '. ' + m('w') + ' está en el generado si y solo si ' + m('\\{' + vec(v1) + ', ' + vec(v2) + ', w\\}') + ' es LD: ' + m('\\det' + mat(A.T(A.M([v1, v2, [w[0], w[1], 0]]))).replace(/0\\end/, 'k\\end').replace(/& 0 \\\\|0\\end\{pmatrix\}$/, '') + ' = 0') + '.',
    'Desarrollando queda una ecuación lineal en ' + m('k') + ' con solución ' + m('k = ' + kval) + '. Comprobación: ' + m('w = ' + A.lin([s, t], [vec(v1), vec(v2)])) + '.'
  ]) + res(m('k = ' + kval) + '. Para cualquier otro valor, ' + m('w \\notin \\operatorname{gen}\\{v_1, v_2, v_3\\}') + '.');
  return { t: '¿w está en el generado? (con parámetro)', u: 'ev', q: q, a: ans };
}
function genDimParam() {
  var v1, v2;
  do { v1 = [ri(-2, 3), ri(-2, 3), ri(-2, 3)]; v2 = [ri(-3, 3), ri(-3, 3), ri(-3, 3)]; } while (A.rank(A.M([v1, v2])) < 2 || v1.every(function (x) { return x === 0; }));
  var s = nz(-2, 2), t = nz(-2, 2), v3 = v1.map(function (x, i) { return s * x + t * v2[i]; });
  var kval = v3[2], Mk = A.M([v1, v2, [v3[0], v3[1], 0]]), d0 = A.det(Mk), Mk1 = A.M([v1, v2, [v3[0], v3[1], 1]]), slope = A.det(Mk1).sub(d0);
  var detTex = A.lin([slope, d0], ['k', '']);
  var pr = A.gramSchmidt([v1, v2]);
  var q = 'Dado el conjunto ' + m('A = \\{' + vec(v1) + ',\\ ' + vec(v2) + ',\\ (' + v3[0] + ',\\ ' + v3[1] + ',\\ k)\\}') + ', calcular los valores de ' + m('k') + ' para los cuales el subespacio generado por ' + m('A') + ' tiene dimensión 2. Para ese valor, dar una base ortogonal del generado.';
  var ans = steps([
    'La dimensión es 2 cuando los tres vectores son LD (los dos primeros ya son LI): determinante cero.',
    m('\\det = ' + detTex + ' = 0 \\iff k = ' + kval) + '. Para ' + m('k \\neq ' + kval) + ' la dimensión es 3.',
    'Con ' + m('k = ' + kval) + ', una base es ' + m('\\{' + vec(v1) + ', ' + vec(v2) + '\\}') + '. Gram-Schmidt: ' + m('u_1 = ' + vec(pr[0])) + ', ' + m('u_2 = v_2 - \\frac{v_2\\cdot u_1}{u_1 \\cdot u_1}u_1 = ' + vec(pr[1])) + '.',
    'Para que sea ortonormal se divide cada uno por su norma: ' + m('\\|u_1\\|^2 = ' + tx(A.dot(pr[0], pr[0]))) + ', ' + m('\\|u_2\\|^2 = ' + tx(A.dot(pr[1], pr[1]))) + '.'
  ]) + res(m('k = ' + kval) + '; base ortogonal ' + m('\\{' + vec(pr[0]) + ',\\ ' + vec(pr[1]) + '\\}') + '.');
  return { t: 'Dimensión con parámetro + base ortogonal', u: 'ev', q: q, a: ans };
}
function genAbstracta() {
  var Mx, dt;
  var dep = rnd(4) === 0;
  do { Mx = randInt(3, 3, -2, 3); dt = A.det(Mx); } while (dep ? !dt.isZero() || A.rank(Mx) < 2 : (dt.isZero() || Math.abs(dt.val()) > 12));
  var names = ['u', 'v', 'w'];
  var C = [0, 1, 2].map(function (j) { return A.lin([Mx[0][j], Mx[1][j], Mx[2][j]], names); });
  var cc = [nz(-2, 2), ri(-2, 2), nz(-2, 2)].map(function (x) { return F(x); }), x = A.mulv(Mx, cc);
  var q = 'Sabiendo que ' + m('B = \\{u, v, w\\}') + ' es una base del espacio vectorial ' + m('V') + ': (a) decidir si ' + m('C = \\{' + C.join(',\\ ') + '\\}') + ' es una base de ' + m('V') + '.' + (dep ? '' : ' (b) Dado ' + m('x = ' + A.lin(x, names)) + ', hallar ' + m('(x)_C') + '.');
  var ans = [
    'Como ' + m('\\dim V = 3') + ' y ' + m('C') + ' tiene 3 vectores, alcanza con ver si es LI. Planteo ' + m('\\alpha_1 c_1 + \\alpha_2 c_2 + \\alpha_3 c_3 = 0') + ' y agrupo por ' + m('u, v, w') + '; como ' + m('B') + ' es LI, cada coeficiente es 0.',
    'Las coordenadas de los vectores de ' + m('C') + ' en ' + m('B') + ' son las columnas de ' + m(mat(Mx)) + ', con ' + m('\\det = ' + tx(dt)) + '.',
    dt.isZero() ? 'El determinante es 0: el sistema homogéneo tiene soluciones no triviales, ' + m('C') + ' es LD y <b>no es base</b>.' : 'Determinante distinto de 0: solo la solución trivial, ' + m('C') + ' es LI y <b>es base</b>.'
  ];
  if (!dep) ans.push('Para ' + m('(x)_C') + ' resuelvo ' + m(mat(Mx) + col(['k_1', 'k_2', 'k_3'].map(function (s) { return s; })).replace(/\\frac\{[^}]*\}\{[^}]*\}/g, '') + ' = ' + col(x)) + ' (igualo coeficientes de ' + m('u, v, w') + ').');
  var out = steps(ans);
  out = out.replace(/\\begin\{pmatrix\}k_1 \\\\ k_2 \\\\ k_3\\end\{pmatrix\}/, '\\begin{pmatrix}k_1 \\\\ k_2 \\\\ k_3\\end{pmatrix}');
  return { t: 'Base abstracta {u, v, w}', u: 'ev', q: q, a: out + res(dep ? m('C') + ' no es base.' : m('C') + ' es base y ' + m('(x)_C = ' + vec(cc)) + '.') };
}
/* col() recibe Fr; para incógnitas armamos a mano */
var _col = col; col = function (v) { if (typeof v[0] === 'string') return '\\begin{pmatrix}' + v.join(' \\\\ ') + '\\end{pmatrix}'; return _col(v); };

/* ================= PRODUCTO INTERIOR ================= */
function smallVec(n, lo, hi) { var v; do { v = []; for (var i = 0; i < n; i++) v.push(ri(lo, hi)); } while (v.every(function (x) { return x === 0; })); return v; }
function genProy() {
  for (var tr = 0; tr < 40; tr++) { var r = genProy1(); if (r.P.every(function (x) { return x.d <= 30; })) return r; }
  return r;
}
function genProy1() {
  var tipo = pick(['plano', 'ortw', 'nu1', 'nu2', 'im', 'im', 'gen']), v = smallVec(3, -2, 3), n, q, ans, P, us;
  if (tipo === 'plano' || tipo === 'ortw' || tipo === 'nu1') {
    do { n = smallVec(3, -3, 3); } while (n.filter(function (x) { return x !== 0; }).length < 2 || A.dot(v, n).isZero());
    var vn = A.dot(v, n), nn = A.dot(n, n), pn = A.scv(n, vn.div(nn));
    P = A.subv(v, pn);
    var Sdesc = tipo === 'plano' ? m('S = \\{(x,y,z) \\in \\mathbb{R}^3 : ' + A.lin(n, ['x', 'y', 'z']) + ' = 0\\}') :
      tipo === 'ortw' ? 'el subespacio ' + m('M') + ' de los vectores ortogonales a ' + m('w = ' + vec(n)) : 'el núcleo de ' + m('T(x,y,z) = (' + A.lin(n, ['x', 'y', 'z']) + ',\\ ' + A.lin(n.map(function (x) { return 2 * x; }), ['x', 'y', 'z']) + ')');
    q = 'Calcular la proyección ortogonal de ' + m('v = ' + vec(v)) + ' sobre ' + Sdesc + '.';
    var bS = A.nullspace(A.M([n])), gs = A.gramSchmidt(bS);
    ans = steps([
      (tipo === 'nu1' ? 'La segunda componente es el doble de la primera, así que el núcleo es el plano ' + m(A.lin(n, ['x', 'y', 'z']) + ' = 0') + '. ' : '') + 'Es un plano por el origen con normal ' + m('n = ' + vec(n)) + '.',
      '<b>Camino corto</b> (por descomposición ortogonal): ' + m('P_S(v) = v - \\frac{v\\cdot n}{n\\cdot n}\\,n = ' + vec(v) + ' - \\frac{' + tx(vn) + '}{' + tx(nn) + '}' + vec(n) + ' = ' + vec(P)) + '.',
      '<b>Camino largo</b> (el de la resolución de la cátedra): base del plano ' + m(A.set(bS)) + ', Gram-Schmidt ' + m('u_1 = ' + vec(gs[0]) + ',\\ u_2 = ' + vec(gs[1])) + ' y ' + m('P_S(v) = \\frac{v\\cdot u_1}{u_1\\cdot u_1}u_1 + \\frac{v\\cdot u_2}{u_2\\cdot u_2}u_2') + ', que da lo mismo.',
      'Control: ' + m('v - P_S(v) = ' + vec(pn)) + ' es paralelo a ' + m('n') + ' (ortogonal al plano).'
    ]);
  } else if (tipo === 'nu2') {
    var n1, n2, dd;
    do { n1 = smallVec(3, -2, 2); n2 = smallVec(3, -2, 2); dd = A.intVec(A.cross(n1, n2)); } while (A.rank(A.M([n1, n2])) < 2 || A.dot(v, dd).isZero() || dd.some(function (x) { return Math.abs(x.val()) > 6; }));
    var r = A.proj(v, [dd]); P = r.p;
    q = 'Calcular la proyección ortogonal de ' + m('v = ' + vec(v)) + ' sobre el núcleo de ' + m('T(x,y,z) = ' + formula(A.M([n1, n2]))) + '.';
    ans = steps(['El núcleo es la intersección de dos planos: una recta. Resolviendo el sistema (o con ' + m('n_1 \\times n_2') + '), ' + m('Nu(T) = \\operatorname{gen}\\{d\\}') + ' con ' + m('d = ' + vec(dd)) + '.',
      m('P_{Nu}(v) = \\frac{v\\cdot d}{d\\cdot d}\\,d = \\frac{' + tx(A.dot(v, dd)) + '}{' + tx(A.dot(dd, dd)) + '}' + vec(dd) + ' = ' + vec(P)) + '.']);
  } else {
    var g1, g2;
    do { g1 = smallVec(3, -2, 3); g2 = smallVec(3, -2, 3); } while (A.rank(A.M([g1, g2])) < 2 || A.dot(g1, g2).isZero() && rnd(2));
    var rr = A.proj(v, [g1, g2]); P = rr.p; us = rr.us; var nn2 = A.intVec(A.cross(g1, g2));
    q = tipo === 'im' ? 'Calcular la proyección ortogonal de ' + m('v = ' + vec(v)) + ' sobre la imagen de ' + m('T:\\mathbb{R}^2 \\to \\mathbb{R}^3,\\ T(x,y) = ' + formula(A.T(A.M([g1, g2])), ['x', 'y'])) + '.' :
      'Calcular ' + m('\\operatorname{proy}_M(v)') + ' siendo ' + m('v = ' + vec(v)) + ' y ' + m('M = \\operatorname{gen}\\{' + vec(g1) + ',\\ ' + vec(g2) + '\\}') + '.';
    ans = steps([
      (tipo === 'im' ? 'Separo por variable: ' + m('T(x,y) = x' + vec(g1) + ' + y' + vec(g2)) + '. ' : '') + 'Los generadores ' + m(vec(g1)) + ' y ' + m(vec(g2)) + ' no son proporcionales: son base del plano.',
      A.dot(g1, g2).isZero() ? 'Ya son ortogonales (' + m('v_1 \\cdot v_2 = 0') + '): no hace falta Gram-Schmidt.' : 'Gram-Schmidt: ' + m('u_1 = ' + vec(us[0])) + ', ' + m('u_2 = v_2 - \\frac{v_2\\cdot u_1}{\\|u_1\\|^2}u_1 = ' + vec(us[1])) + '.',
      m('P(v) = \\frac{v\\cdot u_1}{\\|u_1\\|^2}u_1 + \\frac{v\\cdot u_2}{\\|u_2\\|^2}u_2 = ' + A.lin([A.dot(v, us[0]).div(A.dot(us[0], us[0])), A.dot(v, us[1]).div(A.dot(us[1], us[1]))], ['u_1', 'u_2']) + ' = ' + vec(P)) + '.',
      'Control (o camino corto): la normal del plano es ' + m('n = v_1 \\times v_2 \\parallel ' + vec(nn2)) + ' y ' + m('v - P(v)') + ' tiene que ser paralelo a ' + m('n') + '.'
    ]);
  }
  return { t: 'Proyección ortogonal', u: 'pi', q: q, a: ans + res(m('P(v) = ' + vec(P))), P: P };
}
function genComplemento() {
  var tipo = pick(['dos', 'uno', 'r4']), q, ans;
  if (tipo === 'dos') {
    var n1, n2; do { n1 = smallVec(3, -2, 5); n2 = smallVec(3, -2, 3); } while (A.rank(A.M([n1, n2])) < 2 || A.dot(n1, n2).isZero());
    var gs = A.gramSchmidt([n1, n2]);
    q = 'Sea ' + m('S = \\{(x,y,z) \\in \\mathbb{R}^3 : ' + A.lin(n1, ['x', 'y', 'z']) + ' = 0 \\ \\wedge\\ ' + A.lin(n2, ['x', 'y', 'z']) + ' = 0\\}') + '. Hallar una base ortonormal de ' + m('S^\\perp') + '.';
    ans = steps(['Cada ecuación es un plano con su normal: ' + m('n_1 = ' + vec(n1)) + ', ' + m('n_2 = ' + vec(n2)) + '. Todo vector de ' + m('S') + ' es ortogonal a los dos, así que ' + m('S^\\perp = \\operatorname{gen}\\{n_1, n_2\\}') + ' (un plano).',
      'Gram-Schmidt: ' + m('u_1 = n_1 = ' + vec(gs[0])) + ', ' + m('u_2 = n_2 - \\frac{n_2 \\cdot u_1}{\\|u_1\\|^2}u_1 = ' + vec(gs[1])) + ' (se puede multiplicar por un escalar para sacar fracciones).',
      'Normalizo: ' + m('\\|u_1\\| = \\sqrt{' + tx(A.dot(gs[0], gs[0])) + '}') + ', ' + m('\\|u_2\\| = \\sqrt{' + tx(A.dot(gs[1], gs[1])) + '}') + '.']) +
      res('BON de ' + m('S^\\perp') + ': ' + m('\\left\\{\\frac{' + vec(gs[0]) + '}{\\sqrt{' + tx(A.dot(gs[0], gs[0])) + '}},\\ \\frac{' + vec(A.intVec(gs[1])) + '}{\\sqrt{' + tx(A.dot(A.intVec(gs[1]), A.intVec(gs[1]))) + '}}\\right\\}'));
  } else if (tipo === 'uno') {
    var n = smallVec(3, -3, 3), v = smallVec(3, -2, 3);
    q = 'Dado el subespacio ' + m('W \\subset \\mathbb{R}^3') + ' de ecuación ' + m(A.lin(n, ['x', 'y', 'z']) + ' = 0') + ': (a) encontrar una base de ' + m('W^\\perp') + '; (b) calcular la proyección de ' + m('v = ' + vec(v)) + ' sobre ' + m('W') + '.';
    var pn = A.scv(n, A.dot(v, n).div(A.dot(n, n)));
    ans = steps(['Los coeficientes de la ecuación son el vector normal: ' + m('W^\\perp = \\operatorname{gen}\\{' + vec(n) + '\\}') + ' (una recta).',
      m('P_W(v) = v - P_{W^\\perp}(v) = ' + vec(v) + ' - \\frac{' + tx(A.dot(v, n)) + '}{' + tx(A.dot(n, n)) + '}' + vec(n) + ' = ' + vec(A.subv(v, pn)))]) + res('Base de ' + m('W^\\perp') + ': ' + m('\\{' + vec(n) + '\\}') + '; ' + m('P_W(v) = ' + vec(A.subv(v, pn))) + '.');
  } else {
    var r1, r2; do { r1 = smallVec(4, -2, 2); r2 = smallVec(4, -2, 2); } while (A.rank(A.M([r1, r2])) < 2);
    var ns = A.nullspace(A.M([r1, r2]));
    q = 'Hallar una base del complemento ortogonal de ' + m('W = \\{(x_1, x_2, x_3, x_4) \\in \\mathbb{R}^4 : ' + A.lin(r1, ['x_1', 'x_2', 'x_3', 'x_4']) + ' = 0,\\ ' + A.lin(r2, ['x_1', 'x_2', 'x_3', 'x_4']) + ' = 0\\}') + '. ¿Es una base ortogonal?';
    ans = steps(['Las ecuaciones dicen que ' + m('W') + ' es el conjunto de vectores ortogonales a ' + m(vec(r1)) + ' y a ' + m(vec(r2)) + '. Por eso ' + m('W^\\perp = \\operatorname{gen}\\{' + vec(r1) + ', ' + vec(r2) + '\\}') + ' y como son LI son base.',
      'Producto interno entre ellos: ' + m(tx(A.dot(r1, r2))) + (A.dot(r1, r2).isZero() ? ': es base ortogonal.' : ': no son ortogonales, la base no es ortogonal (se puede ortogonalizar con Gram-Schmidt).'),
      'De paso, ' + m('\\dim W = 4 - 2 = 2') + ', con base ' + m(A.set(ns)) + '.']) + res('Base de ' + m('W^\\perp') + ': ' + m('\\{' + vec(r1) + ',\\ ' + vec(r2) + '\\}') + (A.dot(r1, r2).isZero() ? ', ortogonal.' : ', no ortogonal.'));
  }
  return { t: 'Complemento ortogonal', u: 'pi', q: q, a: ans };
}

/* ================= TRANSFORMACIONES LINEALES ================= */
function rankMatrix(r, c, rk) { var X; do { X = A.mul(randInt(r, rk, -2, 2), randInt(rk, c, -2, 2)); } while (A.rank(X) !== rk || X.some(function (row) { return row.every(function (x) { return x.isZero(); }); }) || X.some(function (row) { return row.some(function (x) { return Math.abs(x.val()) > 6; }); })); return X; }
function clasifTxt(n, mm, rk) {
  var nul = n - rk, mono = nul === 0, epi = rk === mm;
  return m('\\dim Nu(T) = ' + nul) + (mono ? ': es monomorfismo' : ': no es monomorfismo') + '; ' + m('\\dim Im(T) = ' + rk) + (epi ? ': es epimorfismo' : ' &lt; ' + mm + ' = \\dim W: no es epimorfismo') + (mono && epi ? '. <b>Es isomorfismo.</b>' : '. <b>No es isomorfismo.</b>');
}
var DOMS = {
  R3: { n: 3, name: '\\mathbb{R}^3', arg: '(x,y,z)', vars: ['x', 'y', 'z'], show: function (v) { return vec(v); } },
  R4: { n: 4, name: '\\mathbb{R}^4', arg: '(x,y,z,w)', vars: ['x', 'y', 'z', 'w'], show: function (v) { return vec(v); } },
  P2: { n: 3, name: 'P_2', arg: '(ax^2 + bx + c)', vars: ['a', 'b', 'c'], show: function (v) { return A.lin(v, ['x^2', 'x', '']); } },
  P3: { n: 4, name: 'P_3', arg: '(ax^3 + bx^2 + cx + d)', vars: ['a', 'b', 'c', 'd'], show: function (v) { return A.lin(v, ['x^3', 'x^2', 'x', '']); } },
  M2: { n: 4, name: 'M_{2\\times2}', arg: '\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}', vars: ['a', 'b', 'c', 'd'], show: function (v) { return '\\begin{pmatrix}' + tx(v[0]) + ' & ' + tx(v[1]) + ' \\\\ ' + tx(v[2]) + ' & ' + tx(v[3]) + '\\end{pmatrix}'; } }
};
var CODS = {
  R2: { n: 2, name: '\\mathbb{R}^2', fmt: function (rows, vars) { return '(' + rows.map(function (r) { return A.lin(r, vars); }).join(',\\ ') + ')'; }, show: vec },
  R3: { n: 3, name: '\\mathbb{R}^3', fmt: function (rows, vars) { return '(' + rows.map(function (r) { return A.lin(r, vars); }).join(',\\ ') + ')'; }, show: vec },
  M2: { n: 4, name: 'M_{2\\times2}', fmt: function (rows, vars) { var L = rows.map(function (r) { return A.lin(r, vars); }); return '\\begin{pmatrix}' + L[0] + ' & ' + L[1] + ' \\\\ ' + L[2] + ' & ' + L[3] + '\\end{pmatrix}'; }, show: DOMS.M2.show },
  P2: { n: 3, name: 'P_2', fmt: function (rows, vars) { var L = rows.map(function (r) { return A.lin(r, vars); }); return '(' + L[0] + ')x^2 + (' + L[1] + ')x + (' + L[2] + ')'; }, show: DOMS.P2.show }
};
function genNuIm() {
  var combos = [['R3', 'R3'], ['R3', 'R2'], ['P2', 'R3'], ['P3', 'R3'], ['P3', 'M2'], ['M2', 'P2'], ['R4', 'R3'], ['P2', 'R2']];
  var cb = pick(combos), Dm = DOMS[cb[0]], Cd = CODS[cb[1]], rk = Math.max(1, Math.min(Dm.n, Cd.n) - (rnd(3) ? 1 : 0));
  if (rk === Dm.n && rk === Cd.n) rk--;
  var Mx = rankMatrix(Cd.n, Dm.n, rk), ns = A.nullspace(Mx), cs = A.colspace(Mx);
  var q = 'Sea ' + m('T : ' + Dm.name + ' \\to ' + Cd.name) + ' la transformación lineal ' + m('T' + Dm.arg + ' = ' + Cd.fmt(Mx, Dm.vars)) + '. Hallar una base y la dimensión del núcleo y de la imagen. Clasificar ' + m('T') + '.';
  var R = A.rref(Mx);
  var ans = steps([
    'Núcleo: igualo ' + m('T = 0') + ', o sea el sistema homogéneo con matriz ' + m(mat(Mx)) + '. Escalonando: ' + m(mat(R.R)) + '.',
    'Variables libres: ' + (Dm.n - rk) + '. ' + (ns.length ? m('Nu(T) = \\operatorname{gen}\\left\\{' + ns.map(Dm.show).join(',\\ ') + '\\right\\}') : m('Nu(T) = \\{0\\}')) + ', ' + m('\\dim Nu(T) = ' + ns.length) + '.',
    'Imagen: las imágenes de la base canónica del dominio son las columnas de la matriz; me quedo con las columnas pivote (LI): ' + m('Im(T) = \\operatorname{gen}\\left\\{' + cs.map(Cd.show).join(',\\ ') + '\\right\\}') + ', ' + m('\\dim Im(T) = ' + rk) + '.',
    'Teorema de la dimensión: ' + m(ns.length + ' + ' + rk + ' = ' + Dm.n + ' = \\dim ' + Dm.name) + '. ✓',
    clasifTxt(Dm.n, Cd.n, rk)
  ]);
  return { t: 'Núcleo e imagen', u: 'tl', q: q, a: ans };
}
function genClasifParam() {
  /* det(k) = s(k - r1)(k - r2) con forma [[p(k), *, *],[0, a1 k + b1, c1],[0, a2 k + b2, c2]] permutada */
  var r1 = ri(-4, 6), r2, s = pick([1, -1, 2]), a1 = nz(-2, 2), a2 = ri(-1, 1), c1 = nz(-3, 3), c2 = pick([1, -1]), b2 = ri(-3, 3), b1;
  do { r2 = ri(-4, 6); } while (r2 === r1);
  b1 = (c1 * (a2 * r2 + b2)) / c2 - a1 * r2;
  if (c2 * a1 - c1 * a2 === 0) return genClasifParam();
  var Mk = function (k) { return A.M([[s * (k - r1), ri(-2, 2), ri(-2, 2)], [0, a1 * k + b1, c1], [0, a2 * k + b2, c2]]); };
  var rows = [[[s, -s * r1], [0, 0], [0, 0]], [[0, 0], [a1, b1], [0, c1]], [[0, 0], [a2, b2], [0, c2]]];
  var e01 = ri(-2, 2), e02 = ri(-2, 2); rows[0][1] = [0, e01]; rows[0][2] = [0, e02];
  var perm = shuffle([0, 1, 2]);
  var colP = shuffle([0, 1, 2]);
  var R = perm.map(function (i) { return colP.map(function (j) { return rows[i][j]; }); });
  var vars = ['x', 'y', 'z'];
  function term(ab, v) { var a = ab[0], b = ab[1]; if (a === 0) return b === 0 ? null : [b, v]; if (b === 0) return [(a === 1 ? '' : a === -1 ? '-' : a) + 'k', v]; return ['(' + A.lin([a, b], ['k', '']) + ')', v]; }
  var comps = R.map(function (row) {
    var s2 = ''; row.forEach(function (ab, j) { var t = term(ab, vars[j]); if (!t) return; if (typeof t[0] === 'number') { s2 += (s2 ? (t[0] > 0 ? ' + ' : ' - ') : (t[0] < 0 ? '-' : '')) + (Math.abs(t[0]) === 1 ? '' : Math.abs(t[0])) + t[1]; } else { s2 += (s2 ? ' + ' : '') + t[0] + t[1]; } }); return s2 || '0';
  });
  var verb = pick(['un isomorfismo', 'un monomorfismo', 'un epimorfismo']);
  var lo = Math.min(r1, r2), hi = Math.max(r1, r2);
  var q = 'Encontrar los valores de ' + m('k \\in \\mathbb{R}') + ' para los cuales ' + m('T : \\mathbb{R}^3 \\to \\mathbb{R}^3,\\ T(x,y,z) = (' + comps.join(',\\ ') + ')') + ' es ' + verb + '.';
  var Mtex = '\\begin{pmatrix}' + R.map(function (row) { return row.map(function (ab) { return ab[0] === 0 ? String(ab[1]) : A.lin([ab[0], ab[1]], ['k', '']); }).join(' & '); }).join(' \\\\ ') + '\\end{pmatrix}';
  var rk1 = A.rank(Mk(r1)), rk2 = A.rank(Mk(r2));
  var ans = steps([
    'Como ' + m('T : \\mathbb{R}^3 \\to \\mathbb{R}^3') + ' (misma dimensión), mono ⇔ epi ⇔ iso ⇔ la matriz asociada es inversible ⇔ ' + m('\\det \\neq 0') + '.',
    'Matriz en la base canónica: ' + m('A = ' + Mtex) + '.',
    'Desarrollo por la fila o columna con dos ceros: ' + m('\\det A = ' + (s === 1 ? '' : s === -1 ? '-' : s) + A.shiftTex('k', r1) + '\\cdot(' + A.lin([c2 * a1 - c1 * a2, c2 * b1 - c1 * b2], ['k', '']) + ')') + ' (el signo puede cambiar según la permutación de filas, las raíces no).',
    m('\\det A = 0 \\iff k = ' + lo + ' \\ \\text{o}\\ k = ' + hi) + '. Para esos valores el rango baja a ' + rk1 + (rk1 !== rk2 ? ' y ' + rk2 : '') + ' y hay núcleo no trivial.'
  ]) + res(m('T') + ' es ' + verb + ' para ' + m('k \\in \\mathbb{R} - \\{' + lo + ',\\ ' + hi + '\\}') + '.');
  return { t: 'Clasificar con parámetro', u: 'tl', q: q, a: ans };
}
function genMatrizAsoc() {
  var tipo = pick(['EB', 'EB', 'BE', 'BB3']), q, ans;
  if (tipo === 'EB' || tipo === 'BE') {
    var Bm; do { Bm = randInt(2, 2, -3, 3); } while (A.det(Bm).isZero() || Math.abs(A.det(Bm).val()) > 3);
    var Ax = randInt(2, 2, -2, 4), b1 = [Bm[0][0], Bm[1][0]], b2 = [Bm[0][1], Bm[1][1]], v = [nz(-3, 3), nz(-3, 3)].map(function (x) { return F(x); });
    if (tipo === 'EB') {
      var AEE = A.mul(Bm, Ax), Tv = A.mulv(AEE, v);
      q = 'Sea ' + m('T:\\mathbb{R}^2 \\to \\mathbb{R}^2') + ' lineal cuya matriz respecto de la base canónica ' + m('E') + ' (entrada) y la base ' + m('B = \\{' + vec(b1) + ',\\ ' + vec(b2) + '\\}') + ' (salida) es ' + m('A_{EB} = ' + mat(Ax)) + '. (a) Hallar ' + m('A_{EE}') + '. (b) Calcular ' + m('T' + vec(v)) + '.';
      ans = steps(['La columna ' + m('j') + ' de ' + m('A_{EB}') + ' es ' + m('[T(e_j)]_B') + ': coordenadas en ' + m('B') + ', no el vector.',
        m('T(1,0) = ' + tx(Ax[0][0]) + vec(b1) + ' + ' + tx(Ax[1][0]) + vec(b2) + ' = ' + vec([AEE[0][0], AEE[1][0]])) + ', ' + m('T(0,1) = ' + tx(Ax[0][1]) + vec(b1) + ' + ' + tx(Ax[1][1]) + vec(b2) + ' = ' + vec([AEE[0][1], AEE[1][1]])) + '.',
        'Esos vectores son las columnas de ' + m('A_{EE}') + '. Equivale a ' + m('A_{EE} = C_{BE}\\,A_{EB}') + ' con ' + m('C_{BE} = ' + mat(Bm)) + ' (los vectores de ' + m('B') + ' en columnas).',
        m('T' + vec(v) + ' = A_{EE}' + col(v) + ' = ' + col(Tv))]) + res(m('A_{EE} = ' + mat(AEE)) + ', ' + m('T' + vec(v) + ' = ' + vec(Tv)) + '.');
    } else {
      var Binv = A.inv(Bm), AEE2 = A.mul(Ax, Binv), Tv2 = A.mulv(AEE2, v);
      q = 'Sea ' + m('T:\\mathbb{R}^2 \\to \\mathbb{R}^2') + ' lineal cuya matriz respecto de la base ' + m('B = \\{' + vec(b1) + ',\\ ' + vec(b2) + '\\}') + ' (entrada) y la canónica ' + m('E') + ' (salida) es ' + m('A_{BE} = ' + mat(Ax)) + '. Hallar ' + m('A_{EE}') + ' y calcular ' + m('T' + vec(v)) + '.';
      ans = steps(['Ahora la entrada está en ' + m('B') + ': las columnas de ' + m('A_{BE}') + ' son ' + m('T(b_1)') + ' y ' + m('T(b_2)') + ' ya en canónica. ' + m('T' + vec(b1) + ' = ' + vec([Ax[0][0], Ax[1][0]])) + ', ' + m('T' + vec(b2) + ' = ' + vec([Ax[0][1], Ax[1][1]])) + '.',
        'Para la entrada canónica hay que pasar primero de ' + m('E') + ' a ' + m('B') + ': ' + m('A_{EE} = A_{BE}\\,C_{EB}') + ' con ' + m('C_{EB} = C_{BE}^{-1} = ' + mat(Bm) + '^{-1} = ' + mat(Binv)) + '.',
        m('A_{EE} = ' + mat(Ax) + mat(Binv) + ' = ' + mat(AEE2)) + '.',
        m('T' + vec(v) + ' = A_{EE}' + col(v) + ' = ' + col(Tv2))]) + res(m('A_{EE} = ' + mat(AEE2)) + ', ' + m('T' + vec(v) + ' = ' + vec(Tv2)) + '.');
    }
  } else {
    /* R3 -> R2, A_BB', v en Nu con parámetro k */
    var B3 = unimod(3, 2), Ab, nsv, v0;
    do { Ab = randInt(2, 3, -2, 3); nsv = A.nullspace(Ab); } while (A.rank(Ab) < 2 || nsv[0].some(function (x) { return Math.abs(x.val()) > 4; }));
    var Bp; do { Bp = randInt(2, 2, -2, 2); } while (A.det(Bp).isZero());
    v0 = A.mulv(B3, nsv[0]);
    var kv = nz(-3, 3), pos = pick([0, 1, 2]).valueOf(), cf = nz(-2, 2);
    var off = v0[pos].sub(F(cf * kv));
    var vtxt = v0.map(function (x, i) { return i === pos ? A.lin([cf, off], ['k', '']) : tx(x); });
    q = 'Sea ' + m('T:\\mathbb{R}^3 \\to \\mathbb{R}^2') + ' lineal con matriz ' + m('A_{BB\'} = ' + mat(Ab)) + ' respecto de ' + m('B = \\{' + [0, 1, 2].map(function (j) { return vec([B3[0][j], B3[1][j], B3[2][j]]); }).join(',\\ ') + '\\}') + ' y ' + m('B\' = \\{' + [0, 1].map(function (j) { return vec([Bp[0][j], Bp[1][j]]); }).join(',\\ ') + '\\}') + '. Hallar ' + m('k \\in \\mathbb{R}') + ' tal que ' + m('(' + vtxt.join(',\\ ') + ') \\in Nu(T)') + '.';
    ans = steps([m('v \\in Nu(T) \\iff A_{BB\'}[v]_B = 0') + ' (las coordenadas de ' + m('0') + ' en cualquier base son 0, así que ' + m('B\'') + ' no influye).',
      'Los ' + m('[v]_B') + ' con ' + m('A_{BB\'}[v]_B = 0') + ' son los múltiplos de ' + m(vec(nsv[0])) + ' (núcleo de la matriz). Pasando a canónica: ' + m('v = t\\,(' + [0, 1, 2].map(function (j) { return vec([B3[0][j], B3[1][j], B3[2][j]]); }).join(' , ') + ')' + col(nsv[0]) + ' = t' + vec(v0)) + '.',
      'Igualo con el vector dado: las componentes sin ' + m('k') + ' fijan ' + m('t = 1') + ', y la otra da ' + m(A.lin([cf, off], ['k', '']) + ' = ' + tx(v0[pos])) + '.']) + res(m('k = ' + kv) + '.');
  }
  return { t: 'Matriz asociada en otras bases', u: 'tl', q: q, a: ans };
}
function genConstruir() {
  var tipo = pick(['dos', 'nu', 'nuim', 'tres']), q, ans;
  if (tipo === 'dos' || tipo === 'tres') {
    var n = tipo === 'dos' ? 2 : 3, mm = tipo === 'dos' ? 3 : 3, V = unimod(n, 2), W = randInt(mm, n, -3, 3), Mx = A.mul(W, A.inv(V));
    var vs = [], ws = []; for (var j = 0; j < n; j++) { vs.push(V.map(function (r) { return r[j]; })); ws.push(W.map(function (r) { return r[j]; })); }
    q = 'Hallar la expresión analítica de la transformación lineal ' + m('T:\\mathbb{R}^' + n + ' \\to \\mathbb{R}^' + mm) + ' tal que ' + vs.map(function (v, i) { return m('T' + vec(v) + ' = ' + vec(ws[i])); }).join(', ') + '.';
    ans = steps(['Los vectores dados son una base de ' + m('\\mathbb{R}^' + n) + ' (' + m('\\det = ' + tx(A.det(V))) + '): por el teorema fundamental, ' + m('T') + ' queda determinada.',
      'Escribo un vector genérico como combinación de la base y aplico linealidad, o en matrices: ' + m('A\\,C = W') + ' con ' + m('C = ' + mat(V)) + ' (dados en columnas) y ' + m('W = ' + mat(W)) + ' (imágenes en columnas).',
      m('A = W\\,C^{-1} = ' + mat(W) + mat(A.inv(V)) + ' = ' + mat(Mx))]) + res(m('T' + (n === 2 ? '(x,y)' : '(x,y,z)') + ' = ' + formula(Mx)) + '.');
  } else if (tipo === 'nu') {
    var nn = smallVec(3, -3, 3), bN = A.nullspace(A.M([nn])), e = [0, 0, 0]; e[A.dot([1, 0, 0], nn).isZero() ? (A.dot([0, 1, 0], nn).isZero() ? 2 : 1) : 0] = 1;
    q = 'Definir una transformación lineal ' + m('T:\\mathbb{R}^3 \\to \\mathbb{R}^3') + ' cuyo núcleo sea ' + m('Nu(T) = \\{(x,y,z) : ' + A.lin(nn, ['x', 'y', 'z']) + ' = 0\\}') + ' y hallar su expresión analítica.';
    ans = steps(['Base del núcleo (despejando): ' + m(A.set(bN)) + '. La completo a una base de ' + m('\\mathbb{R}^3') + ' con un vector que no cumpla la ecuación, por ejemplo ' + m(vec(e)) + '.',
      'Defino ' + m('T') + ' en esa base: los del núcleo van al ' + m('0') + ' y el tercero a algo no nulo, por ejemplo ' + m('(1, 0, 0)') + '.',
      'Escribiendo ' + m('(x,y,z)') + ' en esa base, el coeficiente del tercer vector resulta ser ' + m('\\frac{' + A.lin(nn, ['x', 'y', 'z']) + '}{' + tx(A.dot(e, nn)) + '}') + '.',
      'Verificación: ' + m('T(x,y,z) = 0 \\iff ' + A.lin(nn, ['x', 'y', 'z']) + ' = 0') + '. No es la única: cualquier ' + m('T(x,y,z) = (' + A.lin(nn, ['x', 'y', 'z']) + ')\\,w') + ' con ' + m('w \\neq 0') + ' sirve.']) + res('Una posible: ' + m('T(x,y,z) = (' + A.lin(nn, ['x', 'y', 'z']) + ',\\ 0,\\ 0)') + '.');
  } else {
    var u = smallVec(2, -3, 3), w = smallVec(2, -3, 3);
    q = 'Definir una transformación lineal ' + m('T:\\mathbb{R}^2 \\to \\mathbb{R}^2') + ' tal que ' + m('Nu(T) = \\operatorname{gen}\\{' + vec(u) + '\\}') + ' e ' + m('Im(T) = \\operatorname{gen}\\{' + vec(w) + '\\}') + '. Justificar.';
    var l = [u[1], -u[0]];
    ans = steps(['Por el teorema de la dimensión ' + m('1 + 1 = 2') + ': es compatible.',
      'Base adaptada: ' + m('b_1 = ' + vec(u)) + ' (núcleo) y otro LI, por ejemplo ' + m('b_2 = ' + vec(u[0] === 0 ? [1, 0] : [0, 1])) + '. Defino ' + m('T(b_1) = 0') + ', ' + m('T(b_2) = ' + vec(w)) + '.',
      'Atajo: una funcional que se anula en ' + m(vec(u)) + ' es ' + m('\\ell(x,y) = ' + A.lin(l, ['x', 'y'])) + ', y entonces ' + m('T(x,y) = \\ell(x,y)\\,' + vec(w)) + ' tiene ese núcleo y esa imagen.']) +
      res('Una posible: ' + m('T(x,y) = (' + A.lin(l.map(function (x) { return x * w[0]; }), ['x', 'y']) + ',\\ ' + A.lin(l.map(function (x) { return x * w[1]; }), ['x', 'y']) + ')') + '.');
  }
  return { t: 'Construir una TL', u: 'tl', q: q, a: ans };
}
function genLineal() {
  var tipo = pick(['AX', 'deriv', 'nolin', 'R3']), q, ans;
  if (tipo === 'AX') {
    var Am; do { Am = randInt(2, 2, -3, 3); } while (Am.every(function (r) { return r.every(function (x) { return x.isZero(); }); }));
    var dt = A.det(Am);
    q = 'Dada ' + m('T : M_{2\\times2} \\to M_{2\\times2},\\ T(X) = A\\cdot X') + ' con ' + m('A = ' + mat(Am)) + ': (a) demostrar que es una transformación lineal; (b) decidir si es un isomorfismo.';
    ans = steps(['(a) ' + m('T(X + Y) = A(X+Y) = AX + AY = T(X) + T(Y)') + ' (distributiva) y ' + m('T(\\alpha X) = A(\\alpha X) = \\alpha AX = \\alpha T(X)') + '. Es lineal.',
      '(b) ' + m('Nu(T) = \\{X : AX = 0\\}') + '. ' + m('\\det A = ' + tx(dt)) + '. ' + (dt.isZero() ? 'Como ' + m('A') + ' no es inversible, hay ' + m('X \\neq 0') + ' con ' + m('AX = 0') + ' (por ejemplo, con las columnas en el núcleo de ' + m('A') + '): no es mono, no es iso.' : 'Como ' + m('A') + ' es inversible, ' + m('AX = 0 \\Rightarrow X = A^{-1}0 = 0') + ': ' + m('Nu(T) = \\{0\\}') + ', es mono, y como ' + m('\\dim M_{2\\times2} = 4') + ' en ambos lados, también epi.')]) + res(dt.isZero() ? 'Lineal; no es isomorfismo.' : 'Lineal; es isomorfismo.');
  } else if (tipo === 'deriv') {
    var dom = pick(['P_2', 'P_3']), asked = pick(['monomorfismo', 'epimorfismo', 'isomorfismo']);
    q = 'Dada ' + m('T : ' + dom + ' \\to ' + dom + ',\\ T[p(x)] = p\'(x)') + ': (a) demostrar que es lineal; (b) decidir si es un ' + asked + '.';
    ans = steps(['(a) ' + m('(p + q)\' = p\' + q\'') + ' y ' + m('(\\alpha p)\' = \\alpha p\'') + ': es lineal.',
      '(b) ' + m('Nu(T) = \\{p : p\' = 0\\} = ') + ' las constantes, ' + m('\\dim Nu(T) = 1') + ': no es mono. Por el teorema de la dimensión ' + m('\\dim Im(T) = ' + (dom === 'P_2' ? 2 : 3) + ' \\lt ' + (dom === 'P_2' ? 3 : 4)) + ' (la derivada baja el grado): tampoco es epi.']) + res('Lineal; no es ' + asked + '.');
  } else if (tipo === 'nolin') {
    var c = nz(-4, 4);
    q = 'Decidir si ' + m('T:\\mathbb{R}^2 \\to \\mathbb{R}^2,\\ T(x,y) = (' + A.lin([1, 0, c], ['x', 'y', '']) + ',\\ ' + A.lin([0, 2], ['x', 'y']) + ')') + ' es una transformación lineal.';
    ans = steps(['Prueba rápida: toda TL cumple ' + m('T(0) = 0') + '.', m('T(0,0) = (' + c + ', 0) \\neq (0,0)') + ': no es lineal.']) + res('No es lineal.');
  } else {
    var Mx; do { Mx = randInt(3, 3, -2, 3); } while (false);
    var d3 = A.det(Mx);
    q = 'Decidir si ' + m('T:\\mathbb{R}^3 \\to \\mathbb{R}^3,\\ T(x,y,z) = ' + formula(Mx)) + ' es un isomorfismo.';
    ans = steps(['Cada componente es una combinación lineal de ' + m('x, y, z') + ': es lineal, con matriz ' + m(mat(Mx)) + '.',
      m('\\det = ' + tx(d3)) + (d3.isZero() ? ': no es inversible, el núcleo no es trivial.' : ': es inversible, ' + m('Nu(T) = \\{0\\}') + ' y por dimensiones también es epi.')]) + res(d3.isZero() ? 'No es isomorfismo.' : 'Es isomorfismo.');
  }
  return { t: 'Probar que es TL y clasificar', u: 'tl', q: q, a: ans };
}

/* ================= AUTOVALORES ================= */
function diag2Data() {
  var P, l1, l2; do { P = unimod(2, 3); } while (P[0][0].isZero() && P[1][0].isZero());
  do { l1 = ri(-5, 8); l2 = ri(-5, 8); } while (l1 === l2);
  var Dg = A.M([[l1, 0], [0, l2]]), Am = A.mul(A.mul(P, Dg), A.inv(P));
  return { A: Am, P: P, D: Dg, l: [l1, l2] };
}
function genDiag2() {
  var d = diag2Data(), e = A.eigen(d.A), cp = A.charpoly(d.A);
  var P = A.T(e.vals.map(function (x) { return x.vecs[0]; })), Dg = A.M([[e.vals[0].l, 0], [0, e.vals[1].l]]);
  var ans = steps([
    'Polinomio característico: ' + m('\\det(A - \\lambda I) = ' + A.polyTex(cp)) + '.',
    'Autovalores: ' + e.vals.map(function (x) { return m('\\lambda = ' + tx(x.l)); }).join(' y ') + ' (distintos: ya sé que es diagonalizable).',
    'Autovectores, resolviendo ' + m('(A - \\lambda I)v = 0') + ': ' + e.vals.map(function (x) { return m('\\lambda = ' + tx(x.l) + ':\\ v = ' + vec(x.vecs[0])); }).join('; ') + '.',
    m('P = ' + mat(P)) + ' (autovectores en columnas, en el mismo orden que en ' + m('D') + '), ' + m('D = ' + mat(Dg)) + ', ' + m('P^{-1} = ' + mat(A.inv(P))) + '.'
  ]) + res(m('A = P D P^{-1}') + ' con esas matrices. Control: ' + m('AP = PD') + '.');
  return { t: 'Diagonalizar 2×2', u: 'av', q: 'Dada la matriz ' + m('A = ' + mat(d.A)) + ', exhibir una diagonalización. Detallar los cálculos.', a: ans };
}
var PQ = [[1, 2], [2, 1], [1, 1], [1, 3], [3, 1], [1, -2], [2, -1], [1, -1]];
function genDiagOrt2() {
  var pq = pick(PQ), p = pq[0], qq = pq[1], N = p * p + qq * qq, l2 = ri(-6, 6), l1 = l2 + N * pick([1, 2, 3, -1]);
  var a11 = l2 + (l1 - l2) * p * p / N, a12 = (l1 - l2) * p * qq / N, a22 = l2 + (l1 - l2) * qq * qq / N;
  var Am = A.M([[a11, a12], [a12, a22]]), cp = A.charpoly(Am);
  var v1 = [p, qq], v2 = [-qq, p];
  var ans = steps([
    m('A') + ' es simétrica: se diagonaliza con una matriz ortogonal ' + m('P') + ' (' + m('P^{-1} = P^t') + ').',
    m('\\det(A - \\lambda I) = ' + A.polyTex(cp)) + ', autovalores ' + m('\\lambda_1 = ' + l1) + ' y ' + m('\\lambda_2 = ' + l2) + '.',
    'Autovectores: ' + m('\\lambda_1:\\ ' + vec(A.intVec(v1.map(function (x) { return F(x); })))) + ', ' + m('\\lambda_2:\\ ' + vec(A.intVec(v2.map(function (x) { return F(x); })))) + '. Son ortogonales (simétrica con autovalores distintos).',
    'Normalizo (norma ' + m('\\sqrt{' + N + '}') + '): ' + m('P = \\frac{1}{\\sqrt{' + N + '}}' + mat([[p, -qq], [qq, p]])) + ', ' + m('D = ' + mat([[l1, 0], [0, l2]])) + '.'
  ]) + res(m('P^t A P = D') + '.');
  return { t: 'Diagonalización ortogonal 2×2', u: 'av', q: 'Dada la matriz simétrica ' + m('A = ' + mat(Am)) + ', exhibir una diagonalización ortogonal. Detallar los cálculos.', a: ans };
}
function genDiag3Param() {
  var a, c, b = nz(-3, 3), d = ri(-3, 3), form = rnd(2);
  do { a = ri(-3, 5); c = ri(-3, 5); } while (a === c);
  /* forma: [[a,0,0],[b,c,d],[0,0,k]]  o  [[c,0,b],[0,a,0],[0,0,k]] variantes */
  function Mk(k) { return form ? A.M([[a, 0, 0], [b, c, d], [0, 0, k]]) : A.M([[c, d, b], [0, a, 0], [0, 0, k]]); }
  var texM = form ? '\\begin{pmatrix} ' + a + ' & 0 & 0 \\\\ ' + b + ' & ' + c + ' & ' + d + ' \\\\ 0 & 0 & k \\end{pmatrix}' : '\\begin{pmatrix} ' + c + ' & ' + d + ' & ' + b + ' \\\\ 0 & ' + a + ' & 0 \\\\ 0 & 0 & k \\end{pmatrix}';
  var res1 = [a, c].map(function (k) {
    var e = A.eigen(Mk(k)), bad = e.vals.filter(function (x) { return x.mg < x.ma; });
    return { k: k, diag: !bad.length, e: e };
  });
  var noDiag = res1.filter(function (r) { return !r.diag; }).map(function (r) { return r.k; });
  var ans = steps([
    'Desarrollando ' + m('\\det(A - \\lambda I)') + ' por la ' + (form ? 'primera fila y la última columna' : 'primera columna y la última fila') + ' (tienen ceros), queda el producto de los elementos de la diagonal: ' + m('(' + a + ' - \\lambda)(' + c + ' - \\lambda)(k - \\lambda)') + '. Autovalores: ' + m(a + ',\\ ' + c + ',\\ k') + '.',
    'Si ' + m('k \\neq ' + a) + ' y ' + m('k \\neq ' + c) + ', hay tres autovalores distintos: es diagonalizable.',
    res1.map(function (r) {
      var rep = r.e.vals.filter(function (x) { return x.ma === 2; })[0];
      return 'Si ' + m('k = ' + r.k) + ': ' + m('\\lambda = ' + r.k) + ' es doble (MA = 2) y ' + m('\\operatorname{rg}' + A.shiftTex('A', r.k).replace(/\)$/, 'I)') + ' = ' + (3 - rep.mg)) + ', así que MG = ' + rep.mg + (r.diag ? ' = MA: <b>es diagonalizable</b>.' : ' &lt; MA: <b>no es diagonalizable</b>.');
    }).join('<br>')
  ]) + res(noDiag.length ? 'No es diagonalizable para ' + m('k \\in \\{' + noDiag.join(',\\ ') + '\\}') + '; para el resto de los ' + m('k') + ' sí.' : 'Es diagonalizable para todo ' + m('k') + '.');
  return { t: '¿Diagonalizable? 3×3 con parámetro', u: 'av', q: 'Encontrar, si existen, los ' + m('k \\in \\mathbb{R}') + ' para los cuales no es diagonalizable la matriz ' + m('A = ' + texM) + '.', a: ans };
}
function genDiag3() {
  var P = unimod(3, 2), J, diag = rnd(3) > 0, l1 = ri(-2, 4), l2;
  do { l2 = ri(-2, 4); } while (l2 === l1);
  J = diag ? A.M([[l1, 0, 0], [0, l1, 0], [0, 0, l2]]) : A.M([[l1, 1, 0], [0, l1, 0], [0, 0, l2]]);
  var Am = A.mul(A.mul(P, J), A.inv(P));
  if (Am.some(function (r) { return r.some(function (x) { return Math.abs(x.val()) > 9; }); })) return genDiag3();
  var e = A.eigen(Am), cp = A.charpoly(Am);
  var rows = e.vals.map(function (x) { return m('\\lambda = ' + tx(x.l)) + ': MA = ' + x.ma + ', ' + m('E_{' + tx(x.l) + '} = \\operatorname{gen}' + A.set(x.vecs)) + ', MG = ' + x.mg; });
  var isD = e.vals.every(function (x) { return x.mg === x.ma; });
  var Pm = isD ? A.T([].concat.apply([], e.vals.map(function (x) { return x.vecs; }))) : null;
  var Dm = isD ? A.M([0, 1, 2].map(function (i) { var ls = [].concat.apply([], e.vals.map(function (x) { return x.vecs.map(function () { return x.l; }); })); return [0, 1, 2].map(function (j) { return i === j ? ls[i] : F(0); }); })) : null;
  var ans = steps([
    m('\\det(A - \\lambda I) = ' + A.polyTex(cp.map(function (x) { return x.neg(); }))) + ' (con el signo de la cátedra, ' + m('(-1)^3') + ' por el polinomio mónico).',
    rows.join('<br>'),
    isD ? 'Para cada autovalor MG = MA: <b>es diagonalizable</b>. ' + m('P = ' + mat(Pm)) + ', ' + m('D = ' + mat(Dm)) + '.' : 'El autovalor doble tiene MG = 1 < 2: no hay 3 autovectores LI, <b>no es diagonalizable</b>.'
  ]);
  return { t: 'Diagonalizar 3×3', u: 'av', q: 'Averiguar si la matriz ' + m('A = ' + mat(Am)) + ' es diagonalizable. En caso afirmativo, encontrar ' + m('P') + ' y ' + m('D') + ' con ' + m('A = PDP^{-1}') + '.', a: ans + res(isD ? 'Diagonalizable.' : 'No diagonalizable.') };
}
function genSemejanza() {
  var d = diag2Data(), tipo = pick(['det', 'aut', 'detInv']), Am = d.A, dt = A.det(Am), e = A.eigen(Am);
  if (dt.isZero() && tipo === 'detInv') tipo = 'det';
  var expr = tipo === 'detInv' ? '(P^t A P)^{-1}' : 'P^t A P';
  var q = (tipo === 'aut' ? 'Calcular los autovalores' : 'Calcular el determinante') + ' de la matriz ' + m('B = ' + expr) + ' sabiendo que ' + m('A = ' + mat(Am)) + ' y que ' + m('P') + ' es una matriz ortogonal. Justificar detalladamente.';
  var ans = steps([
    m('P') + ' ortogonal ⇒ ' + m('P^t = P^{-1}') + ', así que ' + m('P^tAP = P^{-1}AP') + ' es <b>semejante</b> a ' + m('A') + '.',
    tipo === 'aut' ? 'Semejantes tienen el mismo polinomio característico: ' + m('\\det(P^{-1}AP - \\lambda I) = \\det(P^{-1}(A - \\lambda I)P) = \\det(A - \\lambda I)') + '. Calculo los de ' + m('A') + ': ' + m(A.polyTex(A.charpoly(Am))) + ', raíces ' + e.vals.map(function (x) { return m(tx(x.l)); }).join(' y ') + '.' :
      m('\\det(P^{-1}AP) = \\det(P^{-1})\\det A \\det P = \\det A = ' + tx(dt)) + (tipo === 'detInv' ? '. Y ' + m('\\det(B) = \\det\\big((P^tAP)^{-1}\\big) = \\frac{1}{\\det(P^tAP)} = ' + F(1).div(dt).tex()) : '') + '.'
  ]) + res(tipo === 'aut' ? 'Autovalores de ' + m('B') + ': ' + e.vals.map(function (x) { return m(tx(x.l)); }).join(' y ') + '.' : m('\\det B = ' + (tipo === 'detInv' ? F(1).div(dt).tex() : tx(dt))) + '.');
  if (dt.isZero() && tipo === 'detInv') return genSemejanza();
  return { t: 'Semejanza y matrices ortogonales', u: 'av', q: q, a: ans };
}
function genReflexion() {
  var pq = pick(PQ), p = pq[0], qq = pq[1], tipo = pick(['refl', 'gen']), v = [p, qq], w = [-qq, p];
  if (tipo === 'refl') {
    var s = pick([1, 2, 3]);
    var N = p * p + qq * qq, Ae = A.M([[F(p * p - qq * qq, N), F(2 * p * qq, N)], [F(2 * p * qq, N), F(qq * qq - p * p, N)]]);
    var q = 'Sea ' + m('T:\\mathbb{R}^2 \\to \\mathbb{R}^2') + ' lineal con ' + m('T' + vec(v.map(function (x) { return x * s; })) + ' = ' + vec(v.map(function (x) { return x * s; }))) + ' y ' + m('T' + vec(w) + ' = ' + vec(w.map(function (x) { return -x; }))) + '. ¿Qué clase de movimiento es? Exhibir ' + m('A_B') + ' respecto de una base de autovectores y ' + m('A_E') + '.';
    var ans = steps(['Los datos dicen que ' + m(vec(v)) + ' es autovector de autovalor 1 (queda fijo) y ' + m(vec(w)) + ' de autovalor −1 (se da vuelta). Además son ortogonales.',
      'Es la <b>reflexión</b> respecto de la recta ' + m('\\operatorname{gen}\\{' + vec(v) + '\\}') + ' (' + m(qq === 0 ? 'y = 0' : p === 0 ? 'x = 0' : 'y = ' + F(qq, p).tex() + 'x') + ').',
      m('B = \\{' + vec(v) + ',\\ ' + vec(w) + '\\}') + ', ' + m('A_B = ' + mat([[1, 0], [0, -1]])) + '.',
      m('A_E = P\\,A_B\\,P^{-1}') + ' con ' + m('P = ' + mat([[p, -qq], [qq, p]])) + ': ' + m('A_E = ' + mat(Ae)) + '.']) + res('Reflexión; ' + m('A_E = ' + mat(Ae)) + '.');
    return { t: 'Matriz a partir de autovectores', u: 'av', q: q, a: ans };
  }
  var P = unimod(2, 3), l1 = nz(-6, 8), l2; do { l2 = nz(-6, 8); } while (l2 === l1);
  var Am = A.mul(A.mul(P, A.M([[l1, 0], [0, l2]])), A.inv(P)), v1 = [P[0][0], P[1][0]], v2 = [P[0][1], P[1][1]];
  var q2 = 'Encontrar una matriz ' + m('A \\in \\mathbb{R}^{2\\times2}') + ' tal que ' + m('v_1 = ' + col(v1)) + ' y ' + m('v_2 = ' + col(v2)) + ' sean autovectores con autovalores ' + m('\\lambda_1 = ' + l1) + ' y ' + m('\\lambda_2 = ' + l2) + '. Describir los autoespacios y decidir si es diagonalizable.';
  var ans2 = steps([m('A = PDP^{-1}') + ' con ' + m('P = ' + mat(P)) + ' (autovectores en columnas) y ' + m('D = ' + mat([[l1, 0], [0, l2]])) + '.',
    m('P^{-1} = ' + mat(A.inv(P))) + ', ' + m('A = ' + mat(Am)) + '.',
    'Autoespacios ' + m('E_{' + l1 + '} = \\operatorname{gen}\\{' + vec(v1) + '\\}') + ', ' + m('E_{' + l2 + '} = \\operatorname{gen}\\{' + vec(v2) + '\\}') + '; MA = MG = 1 para cada uno: es diagonalizable (por construcción).']) + res(m('A = ' + mat(Am)) + '.');
  return { t: 'Matriz a partir de autovectores', u: 'av', q: q2, a: ans2 };
}
function genAutovecParam() {
  var v = pick([[1, 0, 1], [1, -1, 0], [1, 1, 0], [0, 1, 1], [1, 0, -1], [1, 2, 0]]), lam = ri(-2, 4), Am, tries = 0;
  do {
    Am = randInt(3, 3, -2, 3).map(function (r) { return r.map(function (x) { return x.val(); }); });
    for (var i = 0; i < 3; i++) {
      var j = v.findIndex(function (x) { return x !== 0; }); var cur = 0; for (var c = 0; c < 3; c++) cur += Am[i][c] * v[c];
      Am[i][j] += (lam * v[i] - cur) / v[j];
    }
    tries++;
  } while ((Am.some(function (r) { return r.some(function (x) { return !Number.isInteger(x) || Math.abs(x) > 6; }); })) && tries < 100);
  var jj = v.findIndex(function (x) { return x !== 0; }), off = nz(-3, 3), kval = Am[0][jj] - off;
  var tex = '\\begin{pmatrix}' + Am.map(function (r, i) { return r.map(function (x, j) { return i === 0 && j === jj ? A.lin([1, off], ['k', '']) : String(x); }).join(' & '); }).join(' \\\\ ') + '\\end{pmatrix}';
  var e = A.eigen(A.M(Am)), isD = e.complete && e.vals.every(function (x) { return x.mg === x.ma; });
  var ans = steps(['Planteo ' + m('Av = \\lambda v') + ' con ' + m('v = ' + vec(v)) + ': cada fila da una ecuación.',
    'Las filas sin ' + m('k') + ' dan ' + m('\\lambda = ' + lam) + '; la fila con ' + m('k') + ' queda lineal en ' + m('k') + ' y da ' + m('k = ' + kval) + '.',
    e.complete ? 'Con ese ' + m('k') + ', autovalores ' + e.vals.map(function (x) { return m(tx(x.l)) + (x.ma > 1 ? ' (doble, MG = ' + x.mg + ')' : ''); }).join(', ') + ': ' + (isD ? 'es diagonalizable.' : 'no es diagonalizable.') : 'Con ese ' + m('k') + ' el polinomio característico tiene raíces no racionales; para diagonalizar alcanza con ver que sean distintas.'
  ]) + res(m('k = ' + kval) + ', ' + m('\\lambda = ' + lam) + '.');
  return { t: 'Autovector con parámetro', u: 'av', q: 'Dada ' + m('A = ' + tex) + ', hallar ' + m('k') + ' para que ' + m(col(v.map(function (x) { return F(x); }))) + ' sea autovector de ' + m('A') + ' y dar su autovalor. Estudiar si ' + m('A') + ' es diagonalizable para ese ' + m('k') + '.', a: ans };
}

/* de Ax² + Cy² + Dx + Ey + F = 0 a datos de la cónica (para la calculadora) */
function fromGeneral(Ac, Cc, Dc, Ec, Fc) {
  Ac = F(Ac); Cc = F(Cc); Dc = F(Dc); Ec = F(Ec); Fc = F(Fc);
  if (Ac.isZero() || Cc.isZero()) return { err: 'Falta el término en x² o en y²: es una parábola (o degenerada). La calculadora trabaja elipses, circunferencias e hipérbolas, que son las que toman.' };
  var h = Dc.div(Ac.mul(-2)), k = Ec.div(Cc.mul(-2)), R = Ac.mul(h).mul(h).add(Cc.mul(k).mul(k)).sub(Fc);
  var g = { al: Ac, be: Cc, D: Dc, E: Ec, F0: Fc, L: R };
  if (R.isZero()) return { err: 'Al completar cuadrados el lado derecho da 0: es degenerada (un punto si tiene la forma de elipse, dos rectas si es hipérbola).', g: g, h: h, k: k };
  var same = Ac.val() * Cc.val() > 0, d;
  if (same) {
    if (R.val() * Ac.val() < 0) return { err: 'Al completar cuadrados queda una suma de cuadrados igual a un número negativo: no hay puntos reales (conjunto vacío).', g: g, h: h, k: k };
    d = conicData('e', h, k, R.div(Ac), R.div(Cc));
  } else {
    d = R.div(Ac).val() > 0 ? conicData('hx', h, k, R.div(Ac), R.div(Cc).neg()) : conicData('hy', h, k, R.div(Ac).neg(), R.div(Cc));
  }
  d.circ = same && Ac.eq(Cc);
  return { d: d, g: g };
}

var LIST = {
  conica: genConica, circ3: genCirc3, rectaCirc: genRectaCirc, conicaDatos: genConicaDatos,
  subesp: genSubesp, pert: genPert, dimParam: genDimParam, abstracta: genAbstracta,
  proy: genProy, complemento: genComplemento,
  nuIm: genNuIm, clasif: genClasifParam, matriz: genMatrizAsoc, construir: genConstruir, lineal: genLineal,
  diag2: genDiag2, diagOrt: genDiagOrt2, diag3p: genDiag3Param, diag3: genDiag3, semejanza: genSemejanza, autovec: genReflexion, autovecParam: genAutovecParam
};
function safe(name) {
  for (var i = 0; i < 6; i++) { try { var r = LIST[name](); if (r) { r.gen = name; return r; } } catch (e) { if (typeof console !== 'undefined' && i === 5) console.warn(name, e); } }
  return { t: 'No se pudo generar', u: '', q: 'Probá de nuevo.', a: '' };
}
return { LIST: LIST, get: safe, fromGeneral: fromGeneral, conicData: conicData, general: general, genTex: genTex, canonTex: canonTex, elementos: elementos, conicSvg: conicSvg, conicaRes: conicaRes, circSvg: circSvg, unimod: unimod };
})(AL);
if (typeof module !== 'undefined') module.exports = GEN;
