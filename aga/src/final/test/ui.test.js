/* Prueba la interfaz en jsdom: pestañas, práctica de cada punto, calculadoras, simulacro. Uso: node test/ui.test.js */
const path = require('path'), fs = require('fs');
let JSDOM; try { JSDOM = require('jsdom').JSDOM; } catch (e) { JSDOM = require('/home/claude/tools/node_modules/jsdom').JSDOM; }
const html = fs.readFileSync(path.join(__dirname, '../../../final.html'), 'utf8').replace(/<script defer src[^>]*><\/script>/g, '').replace(/<link[^>]*>/g, '');
const errors = [];
const dom = new JSDOM(html, { runScripts: 'dangerously', url: 'https://x.test/aga/final.html', beforeParse(w) { w.console.error = (...a) => errors.push(a.join(' ')); w.onerror = (m) => errors.push(String(m)); w.scrollTo = () => {}; w.Element.prototype.scrollIntoView = () => {}; } });
const w = dom.window, d = w.document;
w.document.dispatchEvent(new w.Event('DOMContentLoaded'));
const tabs = ['saber', 'teoria', 'demos', 'ejercicios', 'conicas', 'matrices', 'quizzes', 'finales', 'simulacro'];
let clicks = 0;
function click(el) { el.dispatchEvent(new w.MouseEvent('click', { bubbles: true })); clicks++; }
for (const t of tabs) { click(d.getElementById('tab-' + t)); if (!d.getElementById(t).innerHTML.trim()) errors.push('pestaña vacía: ' + t); }
click(d.getElementById('tab-saber'));
const items = [...d.querySelectorAll('.sb-go')];
let shown = 0;
for (const b of items) for (let k = 0; k < 8; k++) {
  click(b); const box = b.closest('.sb-item').querySelector('.sb-box');
  const txt = box.textContent;
  if (/undefined|NaN|\[object|No se pudo generar/.test(txt)) errors.push('práctica rara en ' + b.dataset.id + ': ' + txt.slice(0, 120));
  const show = box.querySelector('.fc-show'); if (show) { click(show); click(box.querySelector('.fc-ok')); }
  else { const opt = box.querySelector('.q-opt input'); if (opt) { opt.checked = true; click(box.querySelector('.q-chk')); } }
  shown++;
}
click(d.getElementById('sb-mix'));
// calculadoras
click(d.getElementById('tab-conicas'));
d.querySelectorAll('#conicas [data-ex]').forEach(b => { click(b); if (!/canónica|Divido/.test(d.getElementById('cc-out').textContent)) errors.push('cónica sin resultado'); });
d.querySelectorAll('#conicas [data-g]').forEach(b => click(b));
click(d.getElementById('tab-matrices'));
for (const mtx of ['7 1\n3 5', '4 0 0\n-1 2 -4\n0 -1 2', '1 -2 1\n2 -4 2', '1/2 1\n3 x']) { d.getElementById('mx-in').value = mtx; d.querySelectorAll('[data-op]').forEach(b => click(b)); }
click(d.getElementById('pj-go'));
if (!/35\/23|\\frac\{35\}\{23\}/.test(d.getElementById('pj-out').innerHTML)) errors.push('proyección de ejemplo no da 35/23');
click(d.getElementById('tab-ejercicios')); d.querySelectorAll('.e-gen').forEach(b => click(b));
click(d.getElementById('tab-quizzes')); for (let i = 0; i < 30; i++) click(d.getElementById('gq-new'));
click(d.getElementById('tab-demos')); click(d.getElementById('dm-rand'));
click(d.getElementById('tab-simulacro')); for (let i = 0; i < 15; i++) click(d.getElementById('sim-new'));
d.querySelectorAll('.pts button[data-p="10"]').forEach(b => click(b));
const v = d.getElementById('sim-verdict').textContent;
if (!/80/.test(v)) errors.push('simulacro sin veredicto');
click(d.getElementById('tab-finales')); d.querySelectorAll('#f-tema .chip').forEach(b => click(b));
const all = [...d.querySelectorAll('.panel')].map(p => p.textContent).join(' ');
if (/undefined|NaN|\[object Object\]/.test(all)) errors.push('texto raro en la página: ' + all.match(/.{0,60}(undefined|NaN|\[object Object\]).{0,30}/)[0]);
console.log('clicks', clicks, '· prácticas', shown, '· veredicto:', v.slice(0, 60));
console.log(errors.length ? '✗ ' + errors.length + ' errores\n' + [...new Set(errors)].slice(0, 15).join('\n') : '✓ sin errores');
process.exit(errors.length ? 1 : 0);
