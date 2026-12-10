/* lib.js — aritmética exacta (fracciones), matrices y formato LaTeX para la guía de AGA */
var AL = (function () {
'use strict';
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }

/* ---------- fracciones ---------- */
function F(n, d) {
  if (n instanceof Fr) return n;
  if (d === undefined) d = 1;
  return new Fr(n, d);
}
function Fr(n, d) {
  if (d === 0) throw new Error('división por cero');
  if (d < 0) { n = -n; d = -d; }
  var g = gcd(n, d) || 1;
  this.n = n / g; this.d = d / g;
}
Fr.prototype.add = function (o) { o = F(o); return new Fr(this.n * o.d + o.n * this.d, this.d * o.d); };
Fr.prototype.sub = function (o) { o = F(o); return new Fr(this.n * o.d - o.n * this.d, this.d * o.d); };
Fr.prototype.mul = function (o) { o = F(o); return new Fr(this.n * o.n, this.d * o.d); };
Fr.prototype.div = function (o) { o = F(o); return new Fr(this.n * o.d, this.d * o.n); };
Fr.prototype.neg = function () { return new Fr(-this.n, this.d); };
Fr.prototype.isZero = function () { return this.n === 0; };
Fr.prototype.eq = function (o) { o = F(o); return this.n === o.n && this.d === o.d; };
Fr.prototype.val = function () { return this.n / this.d; };
Fr.prototype.isInt = function () { return this.d === 1; };
Fr.prototype.tex = function () {
  if (this.d === 1) return String(this.n);
  return (this.n < 0 ? '-' : '') + '\\frac{' + Math.abs(this.n) + '}{' + this.d + '}';
};
Fr.prototype.txt = function () { return this.d === 1 ? String(this.n) : this.n + '/' + this.d; };

/* parsea "3", "-2/5", "1.5" */
function parse(s) {
  s = String(s).trim().replace(',', '.').replace('−', '-');
  if (s === '') return null;
  if (/^-?\d+\/\d+$/.test(s)) { var p = s.split('/'); return F(+p[0], +p[1]); }
  if (/^-?\d+(\.\d+)?$/.test(s)) {
    var k = (s.split('.')[1] || '').length, m = Math.pow(10, k);
    return F(Math.round(parseFloat(s) * m), m);
  }
  return null;
}

/* ---------- matrices (arrays de arrays de Fr) ---------- */
function M(a) { return a.map(function (r) { return r.map(function (x) { return F(x); }); }); }
function clone(A) { return A.map(function (r) { return r.slice(); }); }
function T(A) { return A[0].map(function (_, j) { return A.map(function (r) { return r[j]; }); }); }
function mul(A, B) {
  return A.map(function (r) { return B[0].map(function (_, j) { var s = F(0); for (var k = 0; k < r.length; k++) s = s.add(r[k].mul(B[k][j])); return s; }); });
}
function mulv(A, v) { return A.map(function (r) { var s = F(0); for (var k = 0; k < r.length; k++) s = s.add(r[k].mul(v[k])); return s; }); }
function eye(n) { var I = []; for (var i = 0; i < n; i++) { I.push([]); for (var j = 0; j < n; j++) I[i].push(F(i === j ? 1 : 0)); } return I; }
function sub(A, B) { return A.map(function (r, i) { return r.map(function (x, j) { return x.sub(B[i][j]); }); }); }
function scal(A, k) { return A.map(function (r) { return r.map(function (x) { return x.mul(k); }); }); }
function eqM(A, B) { return A.every(function (r, i) { return r.every(function (x, j) { return x.eq(B[i][j]); }); }); }

/* forma escalonada reducida; devuelve {R, piv, ops} (ops: pasos en texto LaTeX) */
function rref(A0) {
  var A = clone(A0), m = A.length, n = A[0].length, piv = [], r = 0, ops = [];
  for (var c = 0; c < n && r < m; c++) {
    var p = -1;
    for (var i = r; i < m; i++) if (!A[i][c].isZero()) { p = i; break; }
    if (p < 0) continue;
    if (p !== r) { var t = A[p]; A[p] = A[r]; A[r] = t; ops.push('F_{' + (r + 1) + '} \\leftrightarrow F_{' + (p + 1) + '}'); }
    var pv = A[r][c];
    if (!pv.eq(1)) { A[r] = A[r].map(function (x) { return x.div(pv); }); ops.push('F_{' + (r + 1) + '} \\to ' + coefTex(F(1).div(pv)) + 'F_{' + (r + 1) + '}'); }
    for (i = 0; i < m; i++) {
      if (i === r || A[i][c].isZero()) continue;
      var f = A[i][c];
      A[i] = A[i].map(function (x, j) { return x.sub(f.mul(A[r][j])); });
      ops.push('F_{' + (i + 1) + '} \\to F_{' + (i + 1) + '} ' + (f.val() > 0 ? '- ' + coefTex(f) : '+ ' + coefTex(f.neg())) + 'F_{' + (r + 1) + '}');
    }
    piv.push(c); r++;
  }
  return { R: A, piv: piv, ops: ops };
}
function coefTex(f) { return f.eq(1) ? '' : (f.d === 1 ? String(f.n) : f.tex()) + '\\,'; }
function rank(A) { return rref(A).piv.length; }
function det(A) {
  var n = A.length, B = clone(A), d = F(1);
  for (var c = 0; c < n; c++) {
    var p = -1;
    for (var i = c; i < n; i++) if (!B[i][c].isZero()) { p = i; break; }
    if (p < 0) return F(0);
    if (p !== c) { var t = B[p]; B[p] = B[c]; B[c] = t; d = d.neg(); }
    d = d.mul(B[c][c]);
    for (i = c + 1; i < n; i++) {
      var f = B[i][c].div(B[c][c]);
      for (var j = c; j < n; j++) B[i][j] = B[i][j].sub(f.mul(B[c][j]));
    }
  }
  return d;
}
function inv(A) {
  var n = A.length, Aug = A.map(function (r, i) { return r.concat(eye(n)[i]); }), R = rref(Aug);
  if (R.piv.length < n || R.piv[n - 1] !== n - 1) return null;
  return R.R.map(function (r) { return r.slice(n); });
}
/* base del núcleo (vectores columna como arrays), escalada a enteros */
function nullspace(A) {
  var R = rref(A), n = A[0].length, free = [], out = [];
  for (var j = 0; j < n; j++) if (R.piv.indexOf(j) < 0) free.push(j);
  free.forEach(function (f) {
    var v = []; for (var j = 0; j < n; j++) v.push(F(0));
    v[f] = F(1);
    R.piv.forEach(function (pc, i) { v[pc] = R.R[i][f].neg(); });
    out.push(intVec(v));
  });
  return out;
}
/* columnas pivote de A (base de la imagen) */
function colspace(A) { var R = rref(A); return R.piv.map(function (c) { return A.map(function (r) { return r[c]; }); }); }
function intVec(v) {
  var L = v.reduce(function (l, x) { return l * x.d / gcd(l, x.d); }, 1);
  var w = v.map(function (x) { return x.mul(L); });
  var g = w.reduce(function (g, x) { return gcd(g, x.n); }, 0) || 1;
  w = w.map(function (x) { return x.div(g); });
  var first = w.filter(function (x) { return !x.isZero(); })[0];
  if (first && first.val() < 0) w = w.map(function (x) { return x.neg(); });
  return w;
}
function dot(u, v) { var s = F(0); for (var i = 0; i < u.length; i++) s = s.add(F(u[i]).mul(F(v[i]))); return s; }
function addv(u, v) { return u.map(function (x, i) { return F(x).add(F(v[i])); }); }
function subv(u, v) { return u.map(function (x, i) { return F(x).sub(F(v[i])); }); }
function scv(u, k) { return u.map(function (x) { return F(x).mul(k); }); }
function cross(u, v) { u = u.map(function (x) { return F(x); }); v = v.map(function (x) { return F(x); }); return [u[1].mul(v[2]).sub(u[2].mul(v[1])), u[2].mul(v[0]).sub(u[0].mul(v[2])), u[0].mul(v[1]).sub(u[1].mul(v[0]))]; }
/* Gram-Schmidt sin normalizar */
function gramSchmidt(vs) {
  var us = [];
  vs.forEach(function (v) {
    var u = v.map(function (x) { return F(x); });
    us.forEach(function (w) { u = subv(u, scv(w, dot(v, w).div(dot(w, w)))); });
    if (u.some(function (x) { return !x.isZero(); })) us.push(u);
  });
  return us;
}
/* proyección de v sobre gen(vs) (vs cualquiera, se ortogonaliza) */
function proj(v, vs) {
  var us = gramSchmidt(vs), p = v.map(function () { return F(0); });
  us.forEach(function (u) { p = addv(p, scv(u, dot(v, u).div(dot(u, u)))); });
  return { p: p, us: us };
}

/* polinomio característico (coeficientes, grado n, mayor primero) por Faddeev-LeVerrier */
function charpoly(A) {
  var n = A.length, Mk = clone(A).map(function (r) { return r.map(function () { return F(0); }); }), c = [F(1)], AM;
  for (var k = 1; k <= n; k++) {
    var AMk = mul(A, Mk), Mn = AMk.map(function (r, i) { return r.map(function (x, j) { return x.add(i === j ? c[k - 1] : F(0)); }); });
    AM = mul(A, Mn);
    var tr = F(0); for (var i = 0; i < n; i++) tr = tr.add(AM[i][i]);
    c.push(tr.div(-k));
    Mk = Mn;
  }
  /* det(λI - A) = λ^n + c1 λ^{n-1} + ... ; el de la cátedra es det(A - λI) = (-1)^n de eso */
  return c;
}
/* raíces racionales de un polinomio de coeficientes Fr (mayor primero), con multiplicidad */
function ratRoots(c) {
  var L = c.reduce(function (l, x) { return l * x.d / gcd(l, x.d); }, 1);
  var p = c.map(function (x) { return x.mul(L).n; }), roots = [];
  function evalP(p, r) { var s = F(0); p.forEach(function (a) { s = s.mul(r).add(F(a)); }); return s; }
  function divide(p, r) { var q = [], acc = F(0); p.forEach(function (a, i) { acc = acc.mul(r).add(F(a)); if (i < p.length - 1) q.push(acc); }); return q.map(function (x) { return x; }); }
  var guard = 0;
  while (p.length > 1 && guard++ < 10) {
    var lead = Math.abs(typeof p[0] === 'number' ? p[0] : p[0].n), last = p[p.length - 1];
    last = typeof last === 'number' ? last : last.n;
    if (last === 0) { roots.push(F(0)); p = p.slice(0, -1); continue; }
    var found = null;
    var dl = divisors(Math.abs(last)), dd = divisors(lead);
    outer: for (var i = 0; i < dl.length; i++) for (var j = 0; j < dd.length; j++) for (var s = -1; s <= 1; s += 2) {
      var r = F(s * dl[i], dd[j]); if (evalP(p, r).isZero()) { found = r; break outer; }
    }
    if (!found) break;
    roots.push(found);
    var q = divide(p, found);
    var Lq = q.reduce(function (l, x) { return l * F(x).d / gcd(l, F(x).d); }, 1);
    p = q.map(function (x) { return F(x).mul(Lq).n; });
  }
  return { roots: roots, rest: p };
}
function divisors(n) { var d = []; for (var i = 1; i <= n; i++) if (n % i === 0) d.push(i); return d.length ? d : [1]; }
/* autovalores racionales con multiplicidades algebraica y geométrica */
function eigen(A) {
  var cp = charpoly(A), rr = ratRoots(cp), n = A.length, map = {};
  rr.roots.forEach(function (r) { var k = r.txt(); map[k] = map[k] || { l: r, ma: 0 }; map[k].ma++; });
  var out = Object.keys(map).map(function (k) {
    var l = map[k].l, B = sub(A, scal(eye(n), l)), ns = nullspace(B);
    return { l: l, ma: map[k].ma, mg: ns.length, vecs: ns };
  }).sort(function (a, b) { return b.l.val() - a.l.val(); });
  return { vals: out, cp: cp, complete: rr.rest.length <= 1 };
}

/* ---------- formato LaTeX ---------- */
function tx(x) { return F(x).tex(); }
function mat(A, br) { br = br || 'pmatrix'; return '\\begin{' + br + '}' + A.map(function (r) { return r.map(tx).join(' & '); }).join(' \\\\ ') + '\\end{' + br + '}'; }
function col(v) { return '\\begin{pmatrix}' + v.map(tx).join(' \\\\ ') + '\\end{pmatrix}'; }
function vec(v) { return '(' + v.map(tx).join(',\\ ') + ')'; }
function set(vs) { return '\\left\\{' + vs.map(vec).join(',\\ ') + '\\right\\}'; }
/* término "+ 3x", "- x", "+ \frac12 y" para escribir combinaciones lineales */
function lin(coefs, vars, keepZero) {
  var s = '';
  coefs.forEach(function (c, i) {
    c = F(c); if (c.isZero()) return;
    var a = c.val() < 0 ? c.neg() : c, sign = c.val() < 0 ? ' - ' : (s ? ' + ' : '');
    if (!s && c.val() < 0) sign = '-';
    var num = vars[i] === '' ? a.tex() : (a.eq(1) ? '' : a.tex());
    s += sign + num + vars[i];
  });
  return s || (keepZero === false ? '' : '0');
}
/* polinomio en λ a partir de coeficientes (mayor primero) */
function polyTex(c, v) {
  v = v || '\\lambda'; var n = c.length - 1;
  return lin(c, c.map(function (_, i) { var e = n - i; return e === 0 ? '' : e === 1 ? v : v + '^{' + e + '}'; }));
}
/* (x - h) con signo correcto: shiftTex('x', 2) = "(x - 2)", shiftTex('x', -3) = "(x + 3)", 0 -> x */
function shiftTex(v, h) { h = F(h); if (h.isZero()) return v; return '(' + v + (h.val() > 0 ? ' - ' + h.tex() : ' + ' + h.neg().tex()) + ')'; }
function sqrtTex(n) {
  /* raíz de un entero positivo, simplificada */
  n = F(n);
  if (!n.isInt()) { var a = sqrtTex(n.n), b = sqrtTex(n.d); return a === b ? '1' : '\\frac{' + a + '}{' + b + '}'; }
  var k = n.n, out = 1, inside = k;
  for (var f = 2; f * f <= inside; f++) while (inside % (f * f) === 0) { out *= f; inside /= f * f; }
  if (inside === 1) return String(out);
  return (out === 1 ? '' : out) + '\\sqrt{' + inside + '}';
}
function isSquare(n) { var r = Math.round(Math.sqrt(n)); return r * r === n; }

return { gcd: gcd, F: F, Fr: Fr, parse: parse, M: M, clone: clone, T: T, mul: mul, mulv: mulv, eye: eye, sub: sub, scal: scal, eqM: eqM,
  rref: rref, rank: rank, det: det, inv: inv, nullspace: nullspace, colspace: colspace, intVec: intVec, dot: dot, addv: addv, subv: subv, scv: scv, cross: cross,
  gramSchmidt: gramSchmidt, proj: proj, charpoly: charpoly, ratRoots: ratRoots, eigen: eigen,
  tx: tx, mat: mat, col: col, vec: vec, set: set, lin: lin, polyTex: polyTex, shiftTex: shiftTex, sqrtTex: sqrtTex, isSquare: isSquare };
})();
if (typeof module !== 'undefined') module.exports = AL;
