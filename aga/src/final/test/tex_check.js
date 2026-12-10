/* Compila con KaTeX cada fórmula de la lista (JSON) y muestra las que fallan. */
let katex; try { katex = require('katex'); } catch (e) { katex = require(process.env.KATEX || '/home/claude/tools/node_modules/katex'); }
const list = JSON.parse(require('fs').readFileSync(process.argv[2], 'utf8'));
let bad = 0;
for (const t of list) { try { katex.renderToString(t, { throwOnError: true }); } catch (e) { bad++; if (bad <= 25) console.log('✗', e.message.slice(0, 100), '::', t.slice(0, 140)); } }
console.log(bad ? bad + ' de ' + list.length + ' fórmulas con error' : '✓ ' + list.length + ' fórmulas compilan');
process.exit(bad ? 1 : 0);
