"""Arma aga/final.html juntando los archivos de esta carpeta. Uso: python3 aga/src/final/build.py

- content.py: teoría, demostraciones extra, "Qué saber" y quizzes
- finales_data.py: los 21 finales con respuesta modelo
- ../practica_data.py: tipos de ejercicio, demostraciones, V/F y simulacros (los mismos de practica.html)
- lib.js (fracciones y matrices), gens.js (generadores), app.js (interfaz), style.css, template.html
Si está node con katex instalado, valida que todo el LaTeX compile (python3 build.py --check).
"""
import json, os, re, subprocess, sys
D = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, D); sys.path.insert(0, os.path.dirname(D))
import content, finales_data, practica_data as P

r = lambda n: open(os.path.join(D, n), encoding='utf-8').read()

def tipos():
    out = []
    for u in P.UNIDADES:
        out.append(dict(id=u['id'], t=u['titulo'], intro=u['intro'], tipos=[dict(
            id=u['id'] + '-' + t['id'], t=t['titulo'], freq=t['freq'], prio=t['prio'], receta=t['receta'], errores=t['errores'],
            ej=[dict(src=e['src'], enun=e['enun'], pasos=e.get('pasos', []), res=e.get('res', ''), modelo=(i == 0)) for i, e in enumerate([t['resuelto']] + t['practica'])]
        ) for t in u['tipos']]))
    return out

data = dict(
    unidades=content.UNIDADES, teoria=content.TEORIA, saber=content.SABER, quiz=content.QUIZ,
    demos=P.DEMOS + content.DEMOS_EXTRA, vf=[dict(q=v[0], a=v[1], e=v[2]) for v in P.VF],
    tipos=tipos(), simulacros=P.SIMULACROS, mapa=P.MAPA,
    temas=finales_data.TEMAS, finales=finales_data.FINALES,
)
js = 'var DATA = ' + json.dumps(data, ensure_ascii=False) + ';'
js = js.replace('</', '<\\/')

out = (r('template.html')
       .replace('/*CSS*/', r('style.css'))
       .replace('/*LIB*/', r('lib.js') + '\n' + r('gens.js'))
       .replace('/*DATA*/', js)
       .replace('/*APP*/', r('app.js')))
dest = os.path.join(os.path.dirname(os.path.dirname(D)), 'final.html')
open(dest, 'w', encoding='utf-8').write(out)
print('aga/final.html', len(out), 'bytes')

if '--check' in sys.argv:
    # extrae todo el LaTeX de DATA y lo compila con katex (node)
    texts = []
    def walk(x):
        if isinstance(x, str): texts.extend(m.group(1) or m.group(2) for m in re.finditer(r'\\\((.*?)\\\)|\\\[(.*?)\\\]', x, re.S))
        elif isinstance(x, dict): [walk(v) for v in x.values()]
        elif isinstance(x, list): [walk(v) for v in x]
    walk(data)
    tmp = os.path.join(D, 'test', '_tex.json'); json.dump(texts, open(tmp, 'w'))
    res = subprocess.run(['node', os.path.join(D, 'test', 'tex_check.js'), tmp], capture_output=True, text=True)
    print(res.stdout.strip() or res.stderr.strip())
    os.remove(tmp)
    sys.exit(res.returncode)
