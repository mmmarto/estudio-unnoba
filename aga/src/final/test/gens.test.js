/* Corre cada generador N veces: sin excepciones y todo el LaTeX compila con KaTeX. Uso: node test/gens.test.js [N] */
global.AL = require('../lib.js');
const G = require('../gens.js');
let katex; try { katex = require('katex'); } catch (e) { katex = require(process.env.KATEX || '/home/claude/tools/node_modules/katex'); }
const N = +process.argv[2] || 200;
function maths(s) { const out = []; const re = /\\\((.*?)\\\)|\\\[(.*?)\\\]/gs; let m; while ((m = re.exec(s))) out.push(m[1] !== undefined ? m[1] : m[2]); return out; }
let bad = 0, seen = {};
for (const name of Object.keys(G.LIST)) {
  let fails = 0, errs = {};
  for (let i = 0; i < N; i++) {
    let r;
    try { r = G.LIST[name](); } catch (e) { fails++; errs[e.message] = (errs[e.message] || 0) + 1; continue; }
    if (!r || !r.q || !r.a) { fails++; errs['vacío'] = 1; continue; }
    for (const t of maths(r.q + r.a)) {
      try { katex.renderToString(t, { throwOnError: true }); } catch (e) { fails++; const k = e.message.slice(0, 90) + ' :: ' + t.slice(0, 120); errs[k] = (errs[k] || 0) + 1; }
    }
    if (/NaN|undefined|Infinity|\[object/.test(r.q + r.a)) { fails++; const k = 'NaN/undefined: ' + (r.q + r.a).match(/.{0,60}(NaN|undefined|Infinity|\[object).{0,40}/)[0]; errs[k] = (errs[k] || 0) + 1; }
  }
  if (fails) { bad++; console.log('✗', name, fails); Object.entries(errs).slice(0, 4).forEach(([k, v]) => console.log('    ', v, k)); }
  else console.log('✓', name);
}
if (bad) process.exitCode = 1;
/* chequeo numérico: los vértices de la cónica generada cumplen la ecuación general */
{
  const A = global.AL; let bad2 = 0;
  for (let i = 0; i < 400; i++) {
    const r = G.LIST.conica(), d = r.d, g = r.g, a = Math.sqrt(d.a2.val());
    const V = d.horiz ? [d.h.val() + a, d.k.val()] : [d.h.val(), d.k.val() + a];
    const val = g.al.val() * V[0] * V[0] + g.be.val() * V[1] * V[1] + g.D.val() * V[0] + g.E.val() * V[1] + g.F0.val();
    if (Math.abs(val) > 1e-6) { bad2++; if (bad2 < 3) console.log('vértice no cumple', d.tipo, val); }
  }
  console.log(bad2 ? '✗ cónica: vértices' : '✓ cónica: los vértices cumplen la ecuación general');
  if (bad2) process.exitCode = 1;
}
