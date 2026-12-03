# -*- coding: utf-8 -*-
import html, sys
import os; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from practica_data import UNIDADES, DEMOS, VF, MAPA, SIMULACROS

def esc(s):  # el contenido ya trae HTML y LaTeX; solo se usa para atributos
    return html.escape(s, quote=True)

out = []
w = out.append

total_tipos = sum(len(u['tipos']) for u in UNIDADES)

w('''<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>Práctica para el final · AGA (UNNOBA)</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=IBM+Plex+Sans:wght@400;500;600&family=IBM+Plex+Mono:wght@400;500&display=swap" rel="stylesheet">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script>
<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
<style>
:root{color-scheme:dark;--bg:#000;--surface:#0E1014;--surface2:#151922;--ink:#E9ECF2;--muted:#9BA3B4;--line:#262B36;
  --accent:#8FA3FF;--accent-soft:#151B33;--hot:#FF9466;--hot-soft:#2A1710;--ok:#5CD398;--ok-soft:#10261B;--warn:#EDBE58;
  --sans:"IBM Plex Sans",system-ui,-apple-system,"Segoe UI",sans-serif;--mono:"IBM Plex Mono",ui-monospace,monospace;--display:Archivo,"Helvetica Neue",sans-serif}
*{box-sizing:border-box}
html{scroll-behavior:smooth;scroll-padding-top:64px}
body{margin:0;background:var(--bg);color:var(--ink);font:17px/1.75 var(--sans)}
a{color:var(--accent)}
.wrap{max-width:860px;margin:0 auto;padding:0 18px 100px}
nav.top{position:sticky;top:0;z-index:10;background:rgba(0,0,0,.92);backdrop-filter:blur(6px);border-bottom:1px solid var(--line)}
nav.top .in{max-width:860px;margin:0 auto;padding:8px 18px;display:flex;gap:6px;overflow-x:auto;white-space:nowrap;align-items:center}
nav.top a{font:500 13px var(--sans);color:var(--muted);text-decoration:none;padding:5px 10px;border-radius:999px;border:1px solid transparent}
nav.top a:hover{color:var(--ink);border-color:var(--line)}
nav.top a.home{color:var(--accent)}
header.cover{padding:48px 0 12px}
.eyebrow{font:500 12px var(--mono);letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}
h1{font:800 clamp(2rem,5vw,3rem)/1.1 var(--display);margin:8px 0 14px}
h2{font:800 1.7rem/1.2 var(--display);margin:64px 0 8px;padding-top:8px}
h3{font:600 1.15rem/1.35 var(--sans);margin:0}
h4{font:600 .8rem var(--mono);letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin:28px 0 10px}
p{margin:0 0 18px}
.lead{color:var(--muted);max-width:66ch}
.progress{margin:22px 0 8px;background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 18px}
.progress .bar{height:8px;background:var(--surface2);border-radius:999px;overflow:hidden;margin-top:8px}
.progress .fill{height:100%;background:var(--ok);width:0;transition:width .3s}
.progress span{font-size:.95rem;color:var(--muted)}
.howto{display:grid;gap:10px;margin:18px 0;padding:0;list-style:none;counter-reset:s}
.howto li{background:var(--surface);border:1px solid var(--line);border-radius:10px;padding:12px 16px 12px 52px;position:relative;margin:0}
.howto li::before{counter-increment:s;content:counter(s);position:absolute;left:16px;top:12px;width:24px;height:24px;border-radius:50%;background:var(--accent);color:#0b1220;font:600 13px/24px var(--mono);text-align:center}
.tablewrap{overflow-x:auto;border:1px solid var(--line);border-radius:10px;margin:14px 0 22px}
table{border-collapse:collapse;width:100%;font-size:.95rem;line-height:1.5}
th,td{text-align:left;vertical-align:top;padding:11px 14px;border-bottom:1px solid var(--line)}
th{background:var(--surface2);font-weight:600} tr:last-child td{border-bottom:0}
td.n{font:600 1.1rem var(--display);color:var(--accent);width:2.5em}
.unit-intro{color:var(--muted);margin-bottom:22px}
.tipo{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:22px 24px;margin:22px 0 28px}
.tipo.done{border-color:var(--ok)}
.tipo-head{display:flex;gap:12px;align-items:flex-start;justify-content:space-between;flex-wrap:wrap}
.tags{display:flex;gap:8px;flex-wrap:wrap;margin:8px 0 0}
.tag{font:500 12px var(--mono);padding:2px 9px;border-radius:999px;border:1px solid var(--line);color:var(--muted)}
.tag.si{color:var(--hot);border-color:var(--hot)}
.tag.imp{color:var(--warn);border-color:var(--warn)}
label.domino{display:flex;gap:8px;align-items:center;font-size:.9rem;color:var(--muted);cursor:pointer;white-space:nowrap;padding:4px 10px;border:1px solid var(--line);border-radius:999px}
label.domino input{accent-color:var(--ok);width:16px;height:16px}
.tipo.done label.domino{color:var(--ok);border-color:var(--ok)}
ol.receta{margin:0;padding-left:1.4em}
ol.receta li{margin:0 0 10px;padding-left:4px}
.ex{background:var(--bg);border:1px solid var(--line);border-left:3px solid var(--accent);border-radius:10px;padding:18px 20px;margin:12px 0}
.ex .src{font:500 12px var(--mono);color:var(--muted);margin-bottom:6px}
.ex .enun{margin:0 0 14px}
.step{display:none;border-top:1px dashed var(--line);padding:14px 0 4px}
.step.show{display:block}
.step b.stt{display:block;font:600 .95rem var(--sans);color:var(--accent);margin-bottom:6px}
.step .katex-display{margin:.6em 0}
.btns{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}
button{font:500 14px var(--sans);padding:7px 14px;border-radius:8px;border:1px solid var(--line);background:var(--surface2);color:var(--ink);cursor:pointer}
button:hover{border-color:var(--accent)}
button.pri{background:var(--accent);border-color:var(--accent);color:#0b1220}
button:disabled{opacity:.4;cursor:default}
.resfinal{display:none;margin-top:12px;background:var(--ok-soft);border:1px solid var(--ok);border-radius:8px;padding:12px 14px}
.resfinal.show{display:block}
.resfinal::before{content:"Resultado";display:block;font:600 12px var(--mono);color:var(--ok);text-transform:uppercase;letter-spacing:.06em;margin-bottom:4px}
ul.prac{list-style:none;margin:0;padding:0;display:grid;gap:10px}
ul.prac li{background:var(--bg);border:1px solid var(--line);border-radius:10px;padding:14px 16px;margin:0}
ul.prac .src{font:500 12px var(--mono);color:var(--muted)}
details{margin-top:8px}
details summary{cursor:pointer;color:var(--accent);font-weight:500;font-size:.95rem}
details[open] summary{margin-bottom:8px}
details .ans{background:var(--ok-soft);border-left:3px solid var(--ok);padding:10px 14px;border-radius:0 8px 8px 0}
.errores{background:var(--hot-soft);border-left:3px solid var(--hot);border-radius:0 10px 10px 0;padding:12px 18px;margin-top:20px}
.errores b{color:var(--hot);font-size:.9rem}
.errores ul{margin:6px 0 0;padding-left:1.2em} .errores li{margin:0 0 6px}
.demo{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:16px 20px;margin:12px 0}
.demo .meta{font:500 12px var(--mono);color:var(--muted)}
.demo .ht{margin:8px 0 0;font-size:.95rem;color:var(--muted)}
.demo ol{margin:0;padding-left:1.3em} .demo li{margin:0 0 8px}
.vf{background:var(--surface);border:1px solid var(--line);border-radius:12px;padding:14px 18px;margin:10px 0}
.sim{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:22px 24px;margin:22px 0}
.timer{display:flex;gap:10px;align-items:center;flex-wrap:wrap;margin:10px 0 18px}
.timer .t{font:500 1.6rem var(--mono);min-width:6.5ch}
ol.simlist{padding-left:1.3em;margin:0} ol.simlist>li{margin:0 0 18px;padding-left:4px}
.note{border-left:3px solid var(--accent);padding:4px 0 4px 16px;color:var(--muted)}
.katex{font-size:1.05em}
footer{margin-top:60px;padding-top:16px;border-top:1px solid var(--line);color:var(--muted);font-size:.9rem}
@media (max-width:600px){.tipo{padding:18px 16px}.ex{padding:14px}}
</style>
</head>
<body>
''')

# nav
w('<nav class="top"><div class="in"><a class="home" href="./">← AGA</a><a href="#como">Cómo usar</a><a href="#mapa">El final tipo</a>')
for u in UNIDADES:
    w(f'<a href="#{u["id"]}">{u["titulo"]}</a>')
w('<a href="#demos">Demostraciones</a><a href="#vf">V/F</a><a href="#simulacros">Simulacros</a></div></nav>')

w('<div class="wrap">')
w('''<header class="cover"><div class="eyebrow">Álgebra y Geometría Analítica · UNNOBA · Final</div>
<h1>Práctica para el final</h1>
<p class="lead">Todos los tipos de ejercicio que tomaron, con la receta para resolverlos, un ejercicio de final resuelto paso a paso y otros para hacer solo. Al final, las demostraciones, los verdadero o falso y dos simulacros completos. Los ejercicios marcados «Variante» son nuevos, armados con la misma forma; todas las cuentas están verificadas.</p></header>''')
w(f'<div class="progress"><span id="progtxt">0 de {total_tipos} tipos marcados como «Lo domino»</span><div class="bar"><div class="fill" id="progfill"></div></div></div>')

w('''<h2 id="como">Cómo usar esta página</h2>
<ol class="howto">
<li><strong>Leé la receta</strong> del tipo de ejercicio. Son los pasos que tenés que hacer siempre, en ese orden.</li>
<li><strong>Hacé el ejercicio resuelto en papel antes de mirar.</strong> Si te trabás, tocá «Siguiente paso» y destapá un solo paso. Seguí solo.</li>
<li><strong>Hacé los de práctica</strong> sin mirar y recién después comparás con «Ver resultado».</li>
<li><strong>Marcá «Lo domino»</strong> cuando te salgan dos seguidos bien y sin mirar. Queda guardado en este navegador.</li>
<li><strong>Una demostración por día</strong>, escrita de memoria. Hacen falta al menos 2 teóricos bien para aprobar.</li>
<li><strong>Cuando tengas todo marcado</strong>, hacé un simulacro con el cronómetro y corregilo con los resultados.</li>
</ol>''')

w('<h2 id="mapa">El final tipo</h2><p class="lead">Los 8 finales de 2026 repiten casi la misma estructura: 8 problemas de 10 puntos, se aprueba con 50 y al menos 2 teóricos y 2 prácticos bien. Esto es lo que cayó en cada lugar.</p>')
w('<div class="tablewrap"><table><thead><tr><th>#</th><th>Tema</th><th>Lo que tomaron</th></tr></thead><tbody>')
for n, tema, que, link in MAPA:
    w(f'<tr><td class="n">{n}</td><td><a href="#{link}">{tema}</a></td><td>{que}</td></tr>')
w('</tbody></table></div>')

exid = 0
for u in UNIDADES:
    w(f'<h2 id="{u["id"]}">{u["titulo"]}</h2><p class="unit-intro">{u["intro"]}</p>')
    for t in u['tipos']:
        tid = f'{u["id"]}-{t["id"]}'
        prio = 'si' if t['prio'] == 'Sí o sí' else 'imp'
        w(f'<section class="tipo" id="{tid}" data-tipo="{tid}"><div class="tipo-head"><div><h3>{t["titulo"]}</h3>'
          f'<div class="tags"><span class="tag {prio}">{t["prio"]}</span><span class="tag">{t["freq"]}</span></div></div>'
          f'<label class="domino"><input type="checkbox" data-k="{tid}"> Lo domino</label></div>')
        w('<h4>Receta</h4><ol class="receta">' + ''.join(f'<li>{r}</li>' for r in t['receta']) + '</ol>')
        r = t['resuelto']; exid += 1
        w(f'<h4>Resuelto paso a paso</h4><div class="ex" data-ex="{exid}"><div class="src">{r["src"]}</div><p class="enun">{r["enun"]}</p>')
        for i, (tt, body) in enumerate(r['pasos']):
            w(f'<div class="step"><b class="stt">Paso {i+1}. {tt}</b>{body}</div>')
        w(f'<div class="resfinal">{r["res"]}</div>'
          f'<div class="btns"><button class="pri next">Siguiente paso (1 de {len(r["pasos"])})</button><button class="all">Mostrar todo</button><button class="reset">Tapar</button></div></div>')
        w('<h4>Para practicar solo</h4><ul class="prac">')
        for p in t['practica']:
            w(f'<li><div class="src">{p["src"]}</div><div>{p["enun"]}</div><details><summary>Ver resultado</summary><div class="ans">{p["res"]}</div></details></li>')
        w('</ul>')
        if t['errores']:
            w('<div class="errores"><b>Dónde se pierden puntos</b><ul>' + ''.join(f'<li>{e}</li>' for e in t['errores']) + '</ul></div>')
        w('</section>')

w('<h2 id="demos">Demostraciones</h2><p class="lead">Son la mitad del examen (4 de los 8 problemas son teóricos) y siempre salen de esta lista. Escribí hipótesis, tesis y cada paso con su justificación. Escribila de memoria y recién después abrí la demostración para comparar.</p>')
for d in DEMOS:
    w(f'<div class="demo"><h3>{d["t"]}</h3><div class="meta">{d["f"]}</div>')
    if d['h']:
        w(f'<p class="ht"><strong>Hipótesis:</strong> {d["h"]} <strong>Tesis:</strong> {d["te"]}</p>')
    else:
        w(f'<p class="ht">{d["te"]}</p>')
    w('<details><summary>Ver demostración</summary><ol>' + ''.join(f'<li>{x}</li>' for x in d['p']) + '</ol></details></div>')

w('<h2 id="vf">Verdadero o falso</h2><p class="lead">Aparecen como ejercicio 7 u 8 con dos afirmaciones. La justificación vale más que la respuesta: si es verdadero, una demostración corta; si es falso, un contraejemplo o el teorema que lo contradice.</p>')
for a, v, j in VF:
    w(f'<div class="vf">{a}<details><summary>Ver respuesta</summary><div class="ans"><strong>{v}.</strong> {j}</div></details></div>')

w('<h2 id="simulacros">Simulacros</h2><p class="lead">Dos finales completos con la estructura de 2026, todos los ejercicios nuevos (no están en ningún final anterior). Poné el cronómetro, resolvé en papel con todo justificado y recién al terminar abrí los resultados.</p>')
for si, s in enumerate(SIMULACROS):
    w(f'<section class="sim" data-sim="{si}"><h3>{s["t"]}</h3><div class="timer"><span class="t">00:00:00</span><button class="pri start">Empezar</button><button class="stop">Pausar</button><button class="treset">Reiniciar</button></div><ol class="simlist">')
    for e, rr in s['ej']:
        w(f'<li>{e}<details><summary>Ver resultado</summary><div class="ans">{rr}</div></details></li>')
    w('</ol></section>')

w('<footer>Práctica para el final de AGA. Enunciados de los finales de 2024 a 2026 (algunos reformulados) y variantes nuevas; todas las cuentas verificadas. <a href="./">Volver a AGA</a></footer>')
w('</div>')

w('''<script>
document.addEventListener("DOMContentLoaded", function () {
  if (window.renderMathInElement) {
    renderMathInElement(document.body, {delimiters:[{left:"\\\\[",right:"\\\\]",display:true},{left:"\\\\(",right:"\\\\)",display:false}], throwOnError:false});
  }
  // pasos
  document.querySelectorAll(".ex").forEach(function (ex) {
    var steps = ex.querySelectorAll(".step"), res = ex.querySelector(".resfinal"), next = ex.querySelector(".next"), n = 0;
    function upd() {
      steps.forEach(function (s, i) { s.classList.toggle("show", i < n); });
      res.classList.toggle("show", n >= steps.length);
      if (n >= steps.length) { next.textContent = "Listo"; next.disabled = true; }
      else { next.textContent = "Siguiente paso (" + (n + 1) + " de " + steps.length + ")"; next.disabled = false; }
    }
    next.onclick = function () { n++; upd(); };
    ex.querySelector(".all").onclick = function () { n = steps.length; upd(); };
    ex.querySelector(".reset").onclick = function () { n = 0; upd(); };
    upd();
  });
  // progreso
  var KEY = "aga-practica-domino", st = {};
  try { st = JSON.parse(localStorage.getItem(KEY) || "{}"); } catch (e) {}
  var boxes = document.querySelectorAll("label.domino input");
  function prog() {
    var c = 0;
    boxes.forEach(function (b) { var on = !!st[b.dataset.k]; b.checked = on; b.closest(".tipo").classList.toggle("done", on); if (on) c++; });
    document.getElementById("progtxt").textContent = c + " de " + boxes.length + " tipos marcados como «Lo domino»";
    document.getElementById("progfill").style.width = (100 * c / boxes.length) + "%";
  }
  boxes.forEach(function (b) { b.onchange = function () { st[b.dataset.k] = b.checked; try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} prog(); }; });
  prog();
  // cronómetros
  document.querySelectorAll(".sim").forEach(function (s) {
    var t = s.querySelector(".t"), acc = 0, t0 = null, iv = null;
    function fmt(ms) { var x = Math.floor(ms / 1000), h = Math.floor(x / 3600), m = Math.floor(x / 60) % 60, se = x % 60; return [h, m, se].map(function (v) { return String(v).padStart(2, "0"); }).join(":"); }
    function tick() { t.textContent = fmt(acc + (t0 ? Date.now() - t0 : 0)); }
    s.querySelector(".start").onclick = function () { if (!t0) { t0 = Date.now(); iv = setInterval(tick, 500); } };
    s.querySelector(".stop").onclick = function () { if (t0) { acc += Date.now() - t0; t0 = null; clearInterval(iv); tick(); } };
    s.querySelector(".treset").onclick = function () { acc = 0; t0 = null; clearInterval(iv); tick(); };
  });
});
</script>
</body>
</html>''')

open(os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', 'practica.html'), 'w', encoding='utf-8').write('\n'.join(out))
print('ok', total_tipos, 'tipos', exid, 'resueltos')
