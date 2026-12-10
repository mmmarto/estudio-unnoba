# -*- coding: utf-8 -*-
# Contenido de la guía del final de AGA (estilo guía de EDD): teoría, demostraciones extra, "Qué saber" y quizzes.
# Lo que ya existía en la práctica (tipos de ejercicio, demostraciones, V/F, simulacros) se importa de ../practica_data.py.

UNIDADES = [
    dict(id='tl', t='Transformaciones lineales', freq='21 de 21 finales · 20 a 30 de los 80 puntos', prio='alta', page='transformaciones-lineales.html'),
    dict(id='av', t='Autovalores y diagonalización', freq='21 de 21 finales · unos 2 ejercicios por final', prio='alta', page='autovalores.html'),
    dict(id='con', t='Cónicas', freq='20 de 21 finales · casi siempre el ejercicio 1', prio='alta', page='conicas.html'),
    dict(id='pi', t='Producto interior', freq='19 de 21 finales · proyección en 7 de 8 de 2026', prio='alta', page='producto-interior.html'),
    dict(id='ev', t='Espacios vectoriales', freq='17 de 21 finales · también dentro de los V/F', prio='media', page='espacios-vectoriales.html'),
]

# ───────────────────────── TEORÍA ─────────────────────────
# Cada tarjeta: id, u (unidad), t (título), s (resumen de una línea), b (cuerpo HTML con LaTeX), err (errores típicos, opcional)
TEORIA = []
def C(id, u, t, s, b, err=None):
    TEORIA.append(dict(id=id, u=u, t=t, s=s, b=b, err=err or []))

C('tl-def', 'tl', 'Qué es una transformación lineal', 'Respeta la suma y el producto por escalar.',
  r'''<p>\(T: V \to W\) es <b>lineal</b> si para todo \(u, v \in V\) y \(\alpha \in \mathbb{R}\):</p>
\[T(u + v) = T(u) + T(v) \qquad T(\alpha v) = \alpha\, T(v)\]
<p><b>Consecuencia que se usa siempre:</b> \(T(0_V) = 0_W\). Si \(T(0) \neq 0\), ya no es lineal (atajo para descartar: \(T(x,y) = (x + 1, y)\)).</p>
<p><b>Cómo se prueba en el final:</b> tomás dos vectores genéricos y un escalar, aplicás la definición de \(T\) y usás propiedades conocidas (distributiva de matrices, derivada de una suma, etc.). Casos de 2026: \(T[p] = p^{\prime}\) en \(P_2\) y \(T(X) = AX\) en \(M_{2\times2}\).</p>
<p><b>Analogía:</b> una TL es una máquina que «respeta las recetas»: si le das la mezcla de dos ingredientes, devuelve la mezcla de los resultados.</p>''',
  ['Probar solo una de las dos propiedades.', 'Escribir \\(T(u+v)\\) y saltar directo al resultado sin mostrar qué propiedad se usa.'])
C('tl-nuim', 'tl', 'Núcleo, imagen y teorema de la dimensión', 'Nu = lo que va al cero; Im = todo lo que sale.',
  r'''<p>\(Nu(T) = \{v \in V : T(v) = 0_W\} \subseteq V\) &nbsp;·&nbsp; \(Im(T) = \{T(v) : v \in V\} \subseteq W\).</p>
\[\dim Nu(T) + \dim Im(T) = \dim V\]
<p><b>Receta para el núcleo:</b> igualá \(T = 0\), resolvé el sistema homogéneo (escalonando) y escribí la solución general separada por variables libres: cada variable libre aporta un vector de la base.</p>
<p><b>Receta para la imagen:</b> aplicá \(T\) a una base del dominio (la canónica); esos vectores generan \(Im(T)\). Sacá los que sobran (los que son combinación de otros): en la matriz son las columnas pivote.</p>
<p><b>Con polinomios o matrices:</b> trabajá con coordenadas en la base canónica (\(ax^2 + bx + c \to (a,b,c)\)) y al final volvé a escribir polinomios o matrices.</p>
<p>\(\dim Nu\) se llama <b>nulidad</b> y \(\dim Im\) <b>rango</b>.</p>''',
  ['Dar la base de Nu como vectores de W (el núcleo vive en el dominio).', 'Olvidar sacar vectores LD de los generadores de la imagen.', 'Con polinomios, poner coordenadas en un orden y leerlas en otro.'])
C('tl-clasif', 'tl', 'Monomorfismo, epimorfismo, isomorfismo', 'Inyectiva ⇔ Nu = {0}; suryectiva ⇔ Im = W.',
  r'''<table><tr><th></th><th>Definición</th><th>Criterio rápido</th></tr>
<tr><td>Mono</td><td>inyectiva</td><td>\(Nu(T) = \{0\}\), o sea \(\dim Nu = 0\)</td></tr>
<tr><td>Epi</td><td>suryectiva</td><td>\(\dim Im(T) = \dim W\)</td></tr>
<tr><td>Iso</td><td>mono y epi</td><td>las dos; si \(\dim V = \dim W\), alcanza con una</td></tr></table>
<p><b>Con la matriz \(A\) (m × n):</b> mono \(\iff \operatorname{rg} A = n\); epi \(\iff \operatorname{rg} A = m\). Si es cuadrada: iso \(\iff \det A \neq 0\).</p>
<p><b>Con parámetro:</b> calculá \(\det A(k)\) (o el rango), buscá los \(k\) que lo anulan y respondé «es iso para \(k \in \mathbb{R} - \{\dots\}\)».</p>
<p><b>Por dimensiones:</b> si \(\dim V \gt \dim W\) no puede ser mono; si \(\dim V \lt \dim W\) no puede ser epi (ej.: \(\mathbb{R}^3 \to M_{2\times2}\) nunca es iso).</p>''',
  ['Decir «es iso» viendo solo que Nu = {0} cuando las dimensiones no coinciden.'])
C('tl-matriz', 'tl', 'Matriz asociada y cambio de base', 'La columna j es la imagen del j-ésimo vector de entrada, en coordenadas de salida.',
  r'''<p>\(A_{BB^{\prime}}\): entra con coordenadas en \(B\), sale con coordenadas en \(B^{\prime}\). Su columna \(j\) es \([T(b_j)]_{B^{\prime}}\).</p>
\[[T(v)]_{B^{\prime}} = A_{BB^{\prime}}\,[v]_B\]
<p><b>Matriz de cambio de base</b> \(C_{BE}\): los vectores de \(B\) puestos en columnas. Pasa de coordenadas en \(B\) a canónicas. \(C_{EB} = C_{BE}^{-1}\).</p>
<table><tr><th>Dato</th><th>Para tener \(A_{EE}\)</th></tr>
<tr><td>\(A_{EB}\) (salida en \(B\))</td><td>\(A_{EE} = C_{BE}\,A_{EB}\) (convertís la salida)</td></tr>
<tr><td>\(A_{BE}\) (entrada en \(B\))</td><td>\(A_{EE} = A_{BE}\,C_{BE}^{-1}\) (convertís la entrada)</td></tr>
<tr><td>\(A_{BB^{\prime}}\)</td><td>\(A_{EE} = C_{B^{\prime}E}\,A_{BB^{\prime}}\,C_{BE}^{-1}\)</td></tr></table>
<p><b>Para decidir si \(v \in Nu(T)\)</b> con una matriz en otras bases: calculá \([v]_B\) y resolvé \(A_{BB^{\prime}}[v]_B = 0\). La base de salida no importa (el 0 tiene coordenadas 0 en cualquier base).</p>
<p><b>Analogía:</b> \(A_{EB}\) es una máquina que habla «idioma B» a la salida: para entenderla traducís su respuesta con \(C_{BE}\).</p>''',
  ['Leer una columna de A_EB como si fuera T(e_j) en canónica.', 'Multiplicar C_BE del lado equivocado.'])
C('tl-construir', 'tl', 'Teorema fundamental: construir una TL', 'Una TL queda determinada por las imágenes de una base.',
  r'''<p>Si \(\{v_1, \dots, v_n\}\) es base de \(V\) y elegís \(w_1, \dots, w_n \in W\) cualesquiera, existe una única TL con \(T(v_i) = w_i\).</p>
<p><b>Receta:</b> escribí un vector genérico como combinación de la base, \((x,y) = \alpha v_1 + \beta v_2\), despejá \(\alpha, \beta\) en función de \(x, y\), y \(T(x,y) = \alpha w_1 + \beta w_2\). En matrices: \(A = W\,C^{-1}\) (imágenes en columnas por la inversa de los datos en columnas).</p>
<p><b>Con condiciones sobre Nu e Im:</b> armá una base del dominio que empiece por una base del núcleo (esos van al 0) y mandá el resto a una base de la imagen. Chequeá antes el teorema de la dimensión: si no cierra, no existe.</p>
<p>La respuesta casi nunca es única: decilo («una posible»).</p>''')

C('av-def', 'av', 'Autovalores, autovectores y polinomio característico', 'Av = λv con v ≠ 0.',
  r'''<p>\(\lambda\) es <b>autovalor</b> de \(A\) si existe \(v \neq 0\) con \(Av = \lambda v\); \(v\) es un <b>autovector</b>.</p>
\[\lambda \text{ autovalor} \iff \det(A - \lambda I) = 0\]
<p>\(p(\lambda) = \det(A - \lambda I)\) es el <b>polinomio característico</b>. El <b>autoespacio</b> \(E_\lambda = Nu(A - \lambda I)\) son los autovectores más el 0.</p>
<p><b>Atajos:</b> si \(A\) es triangular (o triangular por bloques), los autovalores son los de la diagonal. La traza es la suma de los autovalores y el determinante su producto (sirve para controlar).</p>
<p><b>Analogía:</b> los autovectores son las direcciones que la matriz no tuerce: solo las estira (o da vuelta) por el factor \(\lambda\).</p>''',
  ['Tomar v = 0 como autovector.', 'Resolver (A − λI)v = 0 con un λ que no es raíz: solo da v = 0.'])
C('av-diag', 'av', 'Diagonalizable: multiplicidades', 'Diagonalizable ⇔ MG = MA para cada autovalor.',
  r'''<p>\(A\) es <b>diagonalizable</b> si \(A = PDP^{-1}\) con \(D\) diagonal: los autovalores van en \(D\) y los autovectores en las columnas de \(P\), <b>en el mismo orden</b>.</p>
<p><b>MA</b> (multiplicidad algebraica): veces que \(\lambda\) es raíz de \(p\). <b>MG</b> (geométrica): \(\dim E_\lambda = n - \operatorname{rg}(A - \lambda I)\). Siempre \(1 \le MG \le MA\).</p>
\[A \text{ diagonalizable} \iff MG(\lambda) = MA(\lambda)\ \text{para todo}\ \lambda\]
<p><b>Atajo:</b> \(n\) autovalores distintos ⇒ diagonalizable. Solo hay que mirar los autovalores repetidos.</p>
<p><b>Con parámetro:</b> los únicos \(k\) peligrosos son los que hacen coincidir dos autovalores. Para cada uno calculá \(\operatorname{rg}(A - \lambda I)\).</p>''',
  ['Concluir «no diagonalizable» solo porque hay un autovalor repetido.', 'Poner los autovectores en P en otro orden que los autovalores en D.'])
C('av-sim', 'av', 'Simétricas y diagonalización ortogonal', 'Simétrica ⇒ autovalores reales y autovectores ortogonales.',
  r'''<p>Si \(A = A^t\): siempre es diagonalizable, y autovectores de autovalores distintos son <b>ortogonales</b>. Se puede elegir \(P\) <b>ortogonal</b> (\(P^{-1} = P^t\)):</p>
\[P^tAP = D\]
<p><b>Receta:</b> autovalores → autovectores → si un autoespacio tiene dimensión 2, Gram-Schmidt adentro de ese autoespacio → normalizar todos → columnas de \(P\).</p>
<p><b>Matriz ortogonal:</b> \(P^tP = I\); sus columnas son una BON; \(\det P = \pm 1\).</p>''',
  ['Olvidar normalizar (P no queda ortogonal).', 'Hacer Gram-Schmidt mezclando autovectores de autovalores distintos (no hace falta: ya son ortogonales).'])
C('av-sem', 'av', 'Matrices semejantes', 'B = P⁻¹AP: mismo polinomio, mismos autovalores, mismo det.',
  r'''<p>\(A\) y \(B\) son <b>semejantes</b> si \(B = P^{-1}AP\) con \(P\) inversible.</p>
<p>Comparten: polinomio característico, autovalores, determinante, traza, rango. <b>No</b> comparten (en general) los autovectores: si \(Av = \lambda v\), el autovector de \(B\) es \(P^{-1}v\).</p>
<p><b>El ejercicio de 2026:</b> «calcular \(\det(P^tAP)\) o los autovalores de \(P^tAP\) con \(P\) ortogonal». Clave: \(P^t = P^{-1}\), entonces es semejante a \(A\) y la respuesta sale de \(A\). Con la inversa: \(\det(B^{-1}) = 1/\det B\).</p>''')
C('av-construir', 'av', 'Matriz a partir de autovectores', 'A = P D P⁻¹ con los datos.',
  r'''<p>Si te dan autovectores \(v_i\) y sus autovalores \(\lambda_i\) (una base), la matriz es \(A = PDP^{-1}\) con \(P = (v_1 \cdots v_n)\) y \(D = \operatorname{diag}(\lambda_1, \dots, \lambda_n)\). Respecto de esa base, la matriz es directamente \(A_B = D\).</p>
<p><b>Movimientos:</b> \(T(v) = v\) y \(T(w) = -w\) con \(w \perp v\) es la <b>reflexión</b> respecto de la recta \(\operatorname{gen}\{v\}\). Con \(T(w) = 0\) es la <b>proyección</b> sobre esa recta. Con \(T(v) = 2v\) es un estiramiento en esa dirección.</p>''')

C('con-reconocer', 'con', 'Reconocer la cónica', 'Por los signos de x² e y².',
  r'''<table><tr><th>Coeficientes de \(x^2\) e \(y^2\)</th><th>Cónica</th></tr>
<tr><td>mismo signo e iguales</td><td>circunferencia</td></tr>
<tr><td>mismo signo y distintos</td><td>elipse</td></tr>
<tr><td>signos opuestos</td><td>hipérbola</td></tr>
<tr><td>falta uno</td><td>parábola (no apareció en finales)</td></tr></table>
<p>Ojo: después de completar cuadrados el lado derecho tiene que quedar positivo en la elipse (si da 0 es un punto, si da negativo no hay gráfico).</p>''')
C('con-completar', 'con', 'Completar cuadrados', 'x² + bx = (x + b/2)² − (b/2)².',
  r'''\[x^2 + bx = \left(x + \tfrac b2\right)^2 - \left(\tfrac b2\right)^2\]
<p><b>Paso a paso:</b> agrupá por variable → sacá factor común el coeficiente de \(x^2\) (y el de \(y^2\)) → completá adentro de cada paréntesis → lo que agregaste adentro, <b>multiplicado por el factor común</b>, se suma del otro lado → dividí para que quede \(= 1\).</p>
<p><b>Ejemplo:</b> \(4x^2 - 8x = 4(x^2 - 2x) = 4[(x-1)^2 - 1] = 4(x-1)^2 - 4\).</p>''',
  ['Sumar del otro lado lo que se agregó adentro sin multiplicar por el factor común.', 'Equivocar el signo del centro: (x + 3)² es centro en x = −3.'])
C('con-elipse', 'con', 'Elipse: elementos', 'Denominador mayor = a²; c² = a² − b².',
  r'''\[\frac{(x-h)^2}{a^2} + \frac{(y-k)^2}{b^2} = 1 \quad (a \gt b,\ \text{horizontal})\]
<p>Centro \((h,k)\). El eje mayor va hacia la variable con el denominador más grande. \(c^2 = a^2 - b^2\).</p>
<p><b>Horizontal:</b> vértices \((h \pm a, k)\), covértices \((h, k \pm b)\), focos \((h \pm c, k)\). <b>Vertical:</b> cambian los papeles de \(x\) e \(y\).</p>
<p>Para el gráfico marcá centro, 4 vértices y 2 focos, y escribí sus coordenadas.</p>''')
C('con-hiperbola', 'con', 'Hipérbola: elementos y asíntotas', 'a² bajo el término positivo; c² = a² + b².',
  r'''\[\frac{(x-h)^2}{a^2} - \frac{(y-k)^2}{b^2} = 1 \quad (\text{abre hacia los costados})\]
<p>Abre hacia la variable que tiene el signo \(+\). \(a^2\) es el denominador positivo (puede ser menor que \(b^2\)). \(c^2 = a^2 + b^2\).</p>
<p><b>Horizontal:</b> vértices \((h \pm a, k)\), focos \((h \pm c, k)\), asíntotas \(y - k = \pm\frac ba(x - h)\). <b>Vertical:</b> vértices \((h, k \pm a)\), focos \((h, k \pm c)\), asíntotas \(y - k = \pm\frac ab(x - h)\).</p>
<p>Las asíntotas son «rectas notables»: el enunciado las pide cuando dice «puntos y rectas notables».</p>''',
  ['Usar c² = a² − b² (eso es la elipse).', 'Poner la pendiente b/a en una hipérbola vertical.'])
C('con-circ', 'con', 'Circunferencia: por 3 puntos y contra una recta', 'Centro y radio; distancia del centro a la recta.',
  r'''<p>\((x - h)^2 + (y - k)^2 = r^2\). En forma general \(x^2 + y^2 + Dx + Ey + F = 0\) con \(h = -D/2\), \(k = -E/2\).</p>
<p><b>Por 3 puntos:</b> planteá la ecuación con cada punto y restá de a pares: se cancelan \(h^2, k^2, r^2\) y queda un sistema lineal en \(h, k\).</p>
<p><b>Recta y circunferencia:</b> \(d = \frac{|ah + bk + c|}{\sqrt{a^2 + b^2}}\). \(d \lt r\) secante, \(d = r\) tangente, \(d \gt r\) exterior. Para los puntos: despejá una variable de la recta y reemplazá.</p>
<p><b>Dos cónicas:</b> restá las ecuaciones para eliminar un término y reemplazá.</p>''')

C('pi-def', 'pi', 'Producto interno, norma y ortogonalidad', '⟨u,v⟩ = 0 ⇔ ortogonales.',
  r'''<p>En \(\mathbb{R}^n\): \(\langle u, v\rangle = u_1v_1 + \dots + u_nv_n\). \(\|v\| = \sqrt{\langle v, v\rangle}\).</p>
<p>\(u \perp v \iff \langle u, v\rangle = 0\). Un conjunto es <b>ortogonal</b> si sus vectores son ortogonales de a pares; <b>ortonormal</b> si además tienen norma 1.</p>
<p><b>Propiedades útiles:</b> \(\|u \pm v\|^2 = \|u\|^2 \pm 2\langle u, v\rangle + \|v\|^2\) (sale en demostraciones cortas). Todo conjunto ortogonal de vectores no nulos es LI.</p>''')
C('pi-gs', 'pi', 'Gram-Schmidt', 'Resta la sombra sobre los anteriores.',
  r'''\[u_1 = v_1 \qquad u_2 = v_2 - \frac{\langle v_2, u_1\rangle}{\langle u_1, u_1\rangle}u_1 \qquad u_3 = v_3 - \frac{\langle v_3, u_1\rangle}{\|u_1\|^2}u_1 - \frac{\langle v_3, u_2\rangle}{\|u_2\|^2}u_2\]
<p>Da una base <b>ortogonal</b> del mismo subespacio. Para que sea <b>ortonormal</b> dividí cada \(u_i\) por su norma.</p>
<p><b>Truco:</b> podés multiplicar un \(u_i\) por un número para sacar fracciones antes de seguir (sigue siendo ortogonal).</p>''',
  ['Restar la proyección sobre v₁ en lugar de sobre u₁ en el tercer paso.'])
C('pi-compl', 'pi', 'Complemento ortogonal', 'S⊥: todos los vectores ortogonales a S.',
  r'''<p>\(S^\perp = \{v : \langle v, s\rangle = 0\ \forall s \in S\}\). Es subespacio y \(\dim S + \dim S^\perp = n\).</p>
<p><b>Si \(S\) viene con ecuaciones</b> (\(ax + by + cz = 0\)): los coeficientes son vectores normales y generan \(S^\perp\). Plano → \(S^\perp\) es la recta de la normal; recta (dos ecuaciones) → \(S^\perp\) es el plano generado por las dos normales.</p>
<p><b>Si \(S\) viene con generadores:</b> \(S^\perp\) son las soluciones de \(\langle v, g_i\rangle = 0\) para cada generador (sistema homogéneo).</p>''')
C('pi-proy', 'pi', 'Proyección ortogonal', 'Con base ortogonal, suma de sombras; con un plano, v menos la sombra en la normal.',
  r'''<p>Si \(\{u_1, \dots, u_k\}\) es base <b>ortogonal</b> de \(S\):</p>
\[P_S(v) = \frac{\langle v, u_1\rangle}{\|u_1\|^2}u_1 + \dots + \frac{\langle v, u_k\rangle}{\|u_k\|^2}u_k\]
<p>Si la base no es ortogonal, primero Gram-Schmidt. <b>Atajo para un plano de \(\mathbb{R}^3\)</b> con normal \(n\):</p>
\[P_S(v) = v - \frac{\langle v, n\rangle}{\langle n, n\rangle}\,n\]
<p>En 2026 el subespacio casi siempre es el \(Nu\) o la \(Im\) de una TL: primero hallás una base (ver TL) y después proyectás. Control: \(v - P_S(v)\) tiene que ser ortogonal a \(S\).</p>''',
  ['Usar la fórmula con una base que no es ortogonal.', 'Confundir proyectar sobre S con proyectar sobre S⊥.'])

C('ev-sub', 'ev', '¿Es subespacio?', 'Contiene al 0, cerrado por suma y por escalar.',
  r'''<p>\(S \subseteq V\) es subespacio si: (i) \(0 \in S\); (ii) \(u, v \in S \Rightarrow u + v \in S\); (iii) \(v \in S,\ \alpha \in \mathbb{R} \Rightarrow \alpha v \in S\).</p>
<p><b>Para decir que SÍ:</b> probá las tres en general. <b>Para decir que NO:</b> alcanza un contraejemplo concreto con números.</p>
<p><b>Pistas rápidas:</b> ecuaciones lineales homogéneas → sí. Término independiente distinto de 0 → no (el 0 no está). Cuadrados, productos, \(\le\), «es triangular», \(\det = 0\), uniones → casi siempre no.</p>''')
C('ev-li', 'ev', 'LI, generadores y ¿w ∈ gen{…}?', 'LI: la única combinación nula es la trivial.',
  r'''<p>\(\{v_1, \dots, v_k\}\) es <b>LI</b> si \(a_1v_1 + \dots + a_kv_k = 0 \Rightarrow a_i = 0\). En \(\mathbb{R}^n\) con \(n\) vectores: LI \(\iff \det \neq 0\). Con menos vectores: escalonar y ver el rango.</p>
<p><b>¿\(w \in \operatorname{gen}\{v_i\}\)?</b> Planteá \(w = \sum a_iv_i\): compatible → sí. Con parámetro: el sistema es compatible \(\iff \operatorname{rg}(A) = \operatorname{rg}(A|w)\).</p>
<p><b>Base abstracta \(\{u, v, w\}\):</b> pasá cada vector a coordenadas en esa base y trabajá con números (la base es LI, así que cada coeficiente se iguala a 0).</p>''')
C('ev-base', 'ev', 'Base, dimensión y coordenadas', 'Base: LI y genera; coordenadas únicas.',
  r'''<p><b>Base:</b> conjunto LI que genera. <b>Dimensión:</b> cantidad de vectores de una base. \(\dim\mathbb{R}^n = n\), \(\dim P_n = n + 1\), \(\dim M_{m\times n} = mn\).</p>
<p>Si \(\dim V = n\), \(n\) vectores LI ya son base (no hace falta probar que generan).</p>
<p><b>Base de un subespacio dado por condiciones:</b> despejá variables y separá por las libres. Ej.: \(\{A \in M_2 : a_{21} = 0, a_{22} = a_{11}\}\) → \(\begin{pmatrix}a&b\\0&a\end{pmatrix} = a\begin{pmatrix}1&0\\0&1\end{pmatrix} + b\begin{pmatrix}0&1\\0&0\end{pmatrix}\).</p>
<p><b>Coordenadas</b> \([v]_B\): los coeficientes de \(v\) en la base \(B\), en orden. Son únicas.</p>''')

DEMOS_EXTRA = [
    dict(t='Unicidad de las coordenadas en una base', f='abr 2025 · jul 2025', h=r'\(B = \{v_1, \dots, v_n\}\) base de \(V\).', te=r'Todo \(v \in V\) se escribe de una única forma como combinación lineal de \(B\).',
         p=[r'Existencia: \(B\) genera \(V\), así que \(v = a_1v_1 + \dots + a_nv_n\) para algunos escalares.',
            r'Unicidad: supongamos \(v = a_1v_1 + \dots + a_nv_n = b_1v_1 + \dots + b_nv_n\).',
            r'Restando: \((a_1 - b_1)v_1 + \dots + (a_n - b_n)v_n = 0\).',
            r'Como \(B\) es LI, todos los coeficientes son 0: \(a_i = b_i\) para todo \(i\). ∎']),
    dict(t='S⊥ es subespacio', f='jun 2025', h=r'\(V\) con producto interno, \(S \subseteq V\).', te=r'\(S^\perp = \{v \in V : \langle v, s\rangle = 0\ \forall s \in S\}\) es subespacio de \(V\).',
         p=[r'(i) \(\langle 0, s\rangle = 0\) para todo \(s\): \(0 \in S^\perp\).',
            r'(ii) Si \(u, v \in S^\perp\): \(\langle u + v, s\rangle = \langle u, s\rangle + \langle v, s\rangle = 0 + 0 = 0\). Entonces \(u + v \in S^\perp\).',
            r'(iii) Si \(v \in S^\perp\), \(\alpha \in \mathbb{R}\): \(\langle \alpha v, s\rangle = \alpha\langle v, s\rangle = 0\). Entonces \(\alpha v \in S^\perp\). ∎']),
    dict(t='El autoespacio E_λ es subespacio', f='ago 2025', h=r'\(A \in M_n\), \(\lambda \in \mathbb{R}\).', te=r'\(E_\lambda = \{v \in \mathbb{R}^n : Av = \lambda v\}\) es subespacio de \(\mathbb{R}^n\).',
         p=[r'(i) \(A0 = 0 = \lambda 0\): \(0 \in E_\lambda\).',
            r'(ii) Si \(Au = \lambda u\) y \(Av = \lambda v\): \(A(u + v) = Au + Av = \lambda u + \lambda v = \lambda(u + v)\).',
            r'(iii) \(A(\alpha u) = \alpha Au = \alpha\lambda u = \lambda(\alpha u)\). ∎ (Otra forma: \(E_\lambda = Nu(A - \lambda I)\), y el núcleo de una matriz es subespacio.)']),
    dict(t='‖u − v‖ = √2 si {u, v} es base ortonormal', f='mar 2025', h=r'\(\{u, v\}\) BON de \(\mathbb{R}^2\).', te=r'\(\|u - v\| = \sqrt2\).',
         p=[r'\(\|u - v\|^2 = \langle u - v, u - v\rangle = \langle u, u\rangle - 2\langle u, v\rangle + \langle v, v\rangle\).',
            r'Ortonormal: \(\langle u, u\rangle = \langle v, v\rangle = 1\) y \(\langle u, v\rangle = 0\).',
            r'Queda \(\|u - v\|^2 = 1 - 0 + 1 = 2\), y como la norma es no negativa, \(\|u - v\| = \sqrt2\). ∎']),
    dict(t='A y Aᵗ tienen los mismos autovalores', f='jun 2025', h=r'\(A \in M_n\).', te=r'\(A\) y \(A^t\) tienen el mismo polinomio característico (no necesariamente los mismos autovectores).',
         p=[r'\(\det(A^t - \lambda I) = \det\big((A - \lambda I)^t\big)\) porque \(I^t = I\).',
            r'\(\det(M^t) = \det M\): queda \(\det(A - \lambda I)\). Mismo polinomio, mismos autovalores.',
            r'Autovectores: no. \(A = \begin{pmatrix}1&1\\0&2\end{pmatrix}\) tiene \((1,1)\) para \(\lambda = 2\); \(A^t\) tiene \((0,1)\). ∎']),
    dict(t='Si dim V = dim W: mono ⇔ epi', f='sep 2025', h=r'\(T : V \to W\) lineal, \(\dim V = \dim W = n\).', te=r'\(T\) es monomorfismo \(\iff T\) es epimorfismo.',
         p=[r'Teorema de la dimensión: \(\dim Nu(T) + \dim Im(T) = n\).',
            r'(⇒) Mono: \(\dim Nu = 0\), entonces \(\dim Im = n = \dim W\) e \(Im(T) = W\) (subespacio de igual dimensión): epi.',
            r'(⇐) Epi: \(\dim Im = n\), entonces \(\dim Nu = 0\), \(Nu = \{0\}\): mono. ∎']),
    dict(t='La proyección ortogonal es una TL', f='nov 2025', h=r'\(\{u_1, u_2\}\) base ortogonal de \(S\).', te=r'\(T(v) = \frac{\langle v, u_1\rangle}{\langle u_1, u_1\rangle}u_1 + \frac{\langle v, u_2\rangle}{\langle u_2, u_2\rangle}u_2\) es lineal.',
         p=[r'Suma: \(\langle v + w, u_i\rangle = \langle v, u_i\rangle + \langle w, u_i\rangle\). Reemplazando y separando, \(T(v + w) = T(v) + T(w)\).',
            r'Escalar: \(\langle \alpha v, u_i\rangle = \alpha\langle v, u_i\rangle\), así que \(T(\alpha v) = \alpha T(v)\). ∎']),
    dict(t='Las matrices simétricas son un subespacio', f='dic 2025 · sep 2026', h=r'\(S = \{A \in M_n : A^t = A\}\).', te=r'\(S\) es subespacio de \(M_n\).',
         p=[r'(i) \(0^t = 0\).', r'(ii) \((A + B)^t = A^t + B^t = A + B\).', r'(iii) \((\alpha A)^t = \alpha A^t = \alpha A\). ∎']),
]

# ───────────────────────── QUÉ SABER ─────────────────────────
# Formas de practicar (en cada práctica se elige una al azar):
#   'g:nombre'        ejercicio generado con números nuevos (gens.js)
#   'tp:unidad-tipo'  ejercicio de la práctica (resuelto o para hacer), con pasos
#   'dm:texto'        demostración cuyo título contiene ese texto
#   'vf'              un verdadero o falso del banco
#   'fin:id:n'        ejercicio n de un final real
#   'qz:tema'         pregunta del banco de quizzes de ese tema
SABER = [
 dict(id='tl', t='Transformaciones lineales', prio='alta', freq='21 de 21 finales · 20 a 30 de los 80 puntos', items=[
   dict(id='tl-matriz', s=r'Pasar de \(A_{EB}\) o \(A_{BE}\) a \(A_{EE}\) y calcular \(T(v)\). Es el ejercicio que más se repite (7 de 8 finales de 2026).', ref=['tl-matriz'], tab='matrices',
        p=['g:matriz', 'g:matriz', 'tp:tl-matriz', 'fin:f2026-08:8', 'fin:f2025-11:8']),
   dict(id='tl-nuv', s=r'Decidir si un vector (con parámetro) está en el núcleo cuando la matriz está en otras bases.', ref=['tl-matriz'],
        p=['fin:f2026-09:6', 'fin:f2026-05:5', 'fin:f2025-09:3', 'g:matriz']),
   dict(id='tl-clasif', s=r'Clasificar en mono, epi o iso, también con parámetro (determinante o rango).', ref=['tl-clasif'],
        p=['g:clasif', 'g:clasif', 'tp:tl-clasif', 'fin:f2024-11:7', 'fin:f2026-07:6']),
   dict(id='tl-nuim', s=r'Hallar bases y dimensión de \(Nu(T)\) e \(Im(T)\) en \(\mathbb{R}^n\), \(P_n\) y \(M_{2\times2}\), y verificar con el teorema de la dimensión.', ref=['tl-nuim'], tab='matrices',
        p=['g:nuIm', 'g:nuIm', 'tp:tl-nuim', 'fin:f2026-07:4']),
   dict(id='tl-lineal', s=r'Probar que una función es TL (\(p\mapsto p^{\prime}\), \(X \mapsto AX\)) y descartar las que no lo son con \(T(0) \neq 0\).', ref=['tl-def'],
        p=['g:lineal', 'g:lineal', 'tp:tl-lineal']),
   dict(id='tl-construir', s=r'Construir una TL a partir de las imágenes de una base, o con \(Nu\) e \(Im\) dados.', ref=['tl-construir'],
        p=['g:construir', 'g:construir', 'tp:tl-construir', 'fin:f2025-08:5']),
   dict(id='tl-dem', s=r'Demostrar de memoria: \(Nu(T)\) e \(Im(T)\) son subespacios; \(T\) inyectiva \(\iff Nu(T) = \{0\}\); con dimensiones iguales, mono \(\iff\) epi.', ref=['tl-nuim', 'tl-clasif'], tab='demos',
        p=['dm:Nu(T) es subespacio', 'dm:Im(T) es subespacio', 'dm:inyectiva', 'dm:mono ⇔ epi']),
 ]),
 dict(id='av', t='Autovalores y diagonalización', prio='alta', freq='21 de 21 finales · unos 2 de los 8 ejercicios', items=[
   dict(id='av-diag2', s=r'Diagonalizar una 2×2: polinomio característico, autovalores, autovectores, \(P\), \(D\) y \(P^{-1}\).', ref=['av-def', 'av-diag'], tab='matrices',
        p=['g:diag2', 'g:diag2', 'tp:av-diag']),
   dict(id='av-ort', s=r'Diagonalización ortogonal de una simétrica (2×2 y 3×3): normalizar y, si hay un autovalor doble, Gram-Schmidt adentro de su autoespacio.', ref=['av-sim', 'pi-gs'],
        p=['g:diagOrt', 'g:diagOrt', 'fin:f2026-09:7', 'fin:f2025-02:7']),
   dict(id='av-param', s=r'¿Para qué \(k\) es (o no es) diagonalizable una 3×3? Comparar MA y MG en los \(k\) donde se repite un autovalor.', ref=['av-diag'],
        p=['g:diag3p', 'g:diag3p', 'tp:av-diag3', 'fin:f2025-07:8', 'fin:f2024-09:6']),
   dict(id='av-diag3', s=r'Decidir si una 3×3 es diagonalizable y dar \(P\) y \(D\).', ref=['av-diag'], tab='matrices',
        p=['g:diag3', 'g:diag3', 'fin:f2025-11:6', 'fin:f2025-12:6']),
   dict(id='av-sem', s=r'Calcular \(\det\) o los autovalores de \(P^tAP\) (o su inversa) con \(P\) ortogonal, justificando con semejanza.', ref=['av-sem'],
        p=['g:semejanza', 'g:semejanza', 'tp:av-semejanza']),
   dict(id='av-construir', s=r'Armar la matriz a partir de autovectores y autovalores; reconocer una reflexión.', ref=['av-construir'],
        p=['g:autovec', 'g:autovec', 'tp:av-autovec', 'fin:f2025-12:7']),
   dict(id='av-k', s=r'Hallar \(k\) para que un vector dado sea autovector (o para que \(\lambda\) sea autovalor).', ref=['av-def'],
        p=['g:autovecParam', 'fin:f2025-08:6', 'fin:f2025-02:6', 'fin:f2024-09:5']),
   dict(id='av-dem', s=r'Demostrar: semejantes tienen los mismos autovalores y el mismo determinante; \(\lambda\) autovalor \(\iff \det(A - \lambda I) = 0\); \(\det\) de una ortogonal es \(\pm1\); semejantes no comparten autovectores.', ref=['av-sem'], tab='demos',
        p=['dm:mismos autovalores', 'dm:mismo determinante', 'dm:λ es autovalor', 'dm:ortogonal vale', 'dm:mismos autovectores']),
 ]),
 dict(id='con', t='Cónicas', prio='alta', freq='20 de 21 finales · 10 puntos casi seguros', items=[
   dict(id='con-canon', s=r'Pasar de la ecuación general a la canónica completando cuadrados, reconocer la cónica y dar centro, vértices, focos y asíntotas.', ref=['con-reconocer', 'con-completar', 'con-elipse', 'con-hiperbola'], tab='conicas',
        p=['g:conica', 'g:conica', 'g:conica', 'tp:conicas-canonica']),
   dict(id='con-graf', s=r'Graficar marcando los puntos y rectas notables con sus coordenadas.', ref=['con-elipse', 'con-hiperbola'], tab='conicas',
        p=['g:conica']),
   dict(id='con-datos', s=r'Armar la ecuación (general y canónica) a partir de centro, vértice, foco o un punto.', ref=['con-elipse', 'con-hiperbola'],
        p=['g:conicaDatos', 'g:conicaDatos', 'fin:f2025-09:1', 'fin:f2025-07:1']),
   dict(id='con-circ', s=r'Circunferencia por 3 puntos; posición de una recta respecto de una circunferencia; intersección de dos cónicas.', ref=['con-circ'],
        p=['g:circ3', 'g:rectaCirc', 'g:rectaCirc', 'tp:conicas-circunferencia', 'fin:f2026-03:1']),
 ]),
 dict(id='pi', t='Producto interior', prio='alta', freq='19 de 21 finales · proyección en 7 de 8 de 2026', items=[
   dict(id='pi-proy', s=r'Proyectar un vector sobre un subespacio dado por una ecuación, por generadores, o como núcleo o imagen de una TL.', ref=['pi-proy', 'pi-gs'], tab='matrices',
        p=['g:proy', 'g:proy', 'g:proy', 'tp:pi-proyeccion']),
   dict(id='pi-compl', s=r'Hallar una base (o una BON) del complemento ortogonal, leyendo los vectores normales.', ref=['pi-compl'],
        p=['g:complemento', 'g:complemento', 'tp:pi-complemento', 'fin:f2024-08:7']),
   dict(id='pi-gs', s=r'Aplicar Gram-Schmidt y normalizar para obtener una BON.', ref=['pi-gs'],
        p=['g:dimParam', 'fin:f2025-05:2', 'fin:f2025-02:2']),
   dict(id='pi-dem', s=r'Demostrar: ortonormal ⇒ LI; \(S^\perp\) es subespacio; la proyección es lineal; \(\|u - v\| = \sqrt2\) en una BON.', ref=['pi-def'], tab='demos',
        p=['dm:ortonormal es LI', 'dm:S⊥ es subespacio', 'dm:proyección ortogonal es una TL', 'dm:√2']),
 ]),
 dict(id='ev', t='Espacios vectoriales', prio='media', freq='17 de 21 finales · también dentro de los V/F', items=[
   dict(id='ev-sub', s=r'Decidir si un conjunto es subespacio: probar las tres condiciones o dar un contraejemplo concreto.', ref=['ev-sub'],
        p=['g:subesp', 'g:subesp', 'g:subesp', 'tp:ev-subespacio']),
   dict(id='ev-gen', s=r'Decidir si un vector está en un generado (con parámetro) y la dimensión de un generado según un parámetro.', ref=['ev-li'],
        p=['g:pert', 'g:dimParam', 'tp:ev-gen', 'fin:f2026-09:3']),
   dict(id='ev-abs', s=r'Con una base abstracta \(\{u, v, w\}\): decidir si otro conjunto es base y hallar coordenadas.', ref=['ev-li', 'ev-base'],
        p=['g:abstracta', 'g:abstracta', 'tp:ev-abstracta']),
   dict(id='ev-base', s=r'Base y dimensión de un subespacio de \(P_n\) o \(M_{2\times2}\) dado por condiciones o generadores.', ref=['ev-base'],
        p=['fin:f2024-08:5', 'fin:f2026-05:4', 'fin:f2025-04:4', 'fin:f2025-09:2']),
   dict(id='ev-dem', s=r'Demostrar: la intersección de subespacios es subespacio; unicidad de las coordenadas; \(E_\lambda\) y las simétricas son subespacios.', ref=['ev-sub', 'ev-base'], tab='demos',
        p=['dm:intersección', 'dm:Unicidad', 'dm:E_λ', 'dm:simétricas']),
 ]),
 dict(id='vf', t='Verdadero o falso', prio='media', freq='Ejercicio 7 u 8 en 12 de 21 finales', items=[
   dict(id='vf-todo', s=r'Justificar un V/F: si es verdadero, con una demostración corta; si es falso, con un contraejemplo concreto.', ref=['ev-sub', 'tl-clasif', 'av-diag'],
        p=['vf', 'vf', 'vf', 'qz:Verdadero o falso']),
 ]),
]

# ───────────────────────── QUIZZES ─────────────────────────
# t: tema, q: pregunta, o: opciones, a: índices correctos, e: explicación
QUIZ = []
def Q(t, q, o, a, e): QUIZ.append(dict(t=t, q=q, o=o, a=a if isinstance(a, list) else [a], e=e))

Q('Transformaciones lineales', r'\(T:\mathbb{R}^4 \to \mathbb{R}^3\) es epimorfismo. ¿Cuánto vale \(\dim Nu(T)\)?', ['0', '1', '3', 'No se puede saber'], 1, r'Epi: \(\dim Im = 3\). Teorema de la dimensión: \(4 - 3 = 1\).')
Q('Transformaciones lineales', r'¿Puede ser isomorfismo una TL \(T:\mathbb{R}^3 \to M_{2\times2}\)?', ['Sí, si Nu(T) = {0}', 'Sí, si es epi', 'No, nunca', 'Depende de la matriz'], 2, r'\(\dim\mathbb{R}^3 = 3 \neq 4\): la imagen tiene a lo sumo dimensión 3, no puede ser epi.')
Q('Transformaciones lineales', r'La columna 1 de \(A_{EB}\) es \((3, 1)\) y \(B = \{(1,-1), (2,3)\}\). ¿Cuánto vale \(T(1,0)\)?', [r'\((3, 1)\)', r'\((5, 0)\)', r'\((1, -1)\)', r'\((3, -3)\)'], 1, r'La columna son coordenadas en \(B\): \(3(1,-1) + 1(2,3) = (5, 0)\).')
Q('Transformaciones lineales', r'¿Cuál de estas NO es lineal?', [r'\(T(x,y) = (2x, x - y)\)', r'\(T(x,y) = (x + 1, y)\)', r'\(T(p) = p^{\prime}\)', r'\(T(X) = AX\)'], 1, r'\(T(0,0) = (1, 0) \neq (0,0)\).')
Q('Transformaciones lineales', r'\(T(x,y,z) = (x + y, x - y)\). ¿Base del núcleo?', [r'\(\{(0,0,1)\}\)', r'\(\{(1,-1,0)\}\)', r'\(\{(1,1,0), (1,-1,0)\}\)', r'\(\{0\}\)'], 0, r'\(x + y = 0\) y \(x - y = 0\) dan \(x = y = 0\), \(z\) libre.')
Q('Transformaciones lineales', r'\(T: P_2 \to P_2\), \(T(p) = p^{\prime}\). ¿Qué es?', ['Isomorfismo', 'Mono pero no epi', 'Epi pero no mono', 'Ni mono ni epi'], 3, r'El núcleo son las constantes (no es mono) y la imagen son los polinomios de grado ≤ 1 (dimensión 2 < 3, no es epi).')
Q('Transformaciones lineales', r'Para decidir si \(v \in Nu(T)\) teniendo \(A_{BB^{\prime}}\), ¿qué hacés?', [r'\(A_{BB^{\prime}}v = 0\) con \(v\) en canónicas', r'\(A_{BB^{\prime}}[v]_B = 0\)', r'\(A_{BB^{\prime}}[v]_{B^{\prime}} = 0\)', r'Calcular \(\det A_{BB^{\prime}}\)'], 1, r'La matriz recibe coordenadas en \(B\). El 0 tiene coordenadas 0 en cualquier base, así que \(B^{\prime}\) no importa.')
Q('Transformaciones lineales', r'\(A_{EE} = ?\) si conocés \(A_{BE}\) (entrada en \(B\), salida canónica).', [r'\(C_{BE}A_{BE}\)', r'\(A_{BE}C_{BE}\)', r'\(A_{BE}C_{BE}^{-1}\)', r'\(C_{BE}^{-1}A_{BE}\)'], 2, r'Primero traducís la entrada canónica a \(B\) con \(C_{EB} = C_{BE}^{-1}\) y después aplicás \(A_{BE}\).')
Q('Transformaciones lineales', r'Una TL \(T:\mathbb{R}^2 \to \mathbb{R}^3\) con \(Nu = \operatorname{gen}\{(1,1)\}\). ¿\(\dim Im\)?', ['0', '1', '2', '3'], 1, r'\(2 - 1 = 1\).')
Q('Autovalores', r'\(A\) es 3×3 con autovalores 2, 2, 5 y \(\operatorname{rg}(A - 2I) = 2\). ¿Es diagonalizable?', ['Sí', 'No', 'Depende de 5'], 1, r'\(MG(2) = 3 - 2 = 1 < 2 = MA(2)\).')
Q('Autovalores', r'Si \(A\) 3×3 tiene autovalores 1, 4, −2, ¿es diagonalizable?', ['Sí, siempre', 'Solo si es simétrica', 'No se puede saber'], 0, r'Tres autovalores distintos ⇒ tres autovectores LI.')
Q('Autovalores', r'\(P\) ortogonal y \(\det A = 6\). ¿\(\det(P^tAP)\)?', ['6', '−6', '36', '1/6'], 0, r'\(P^t = P^{-1}\): semejante a \(A\).')
Q('Autovalores', r'Matrices semejantes comparten…', ['autovalores y autovectores', 'autovalores pero no necesariamente autovectores', 'autovectores pero no autovalores', 'solo el rango'], 1, r'Si \(B = P^{-1}AP\), el autovector de \(B\) es \(P^{-1}v\).')
Q('Autovalores', r'Una matriz \(A\) es inversible. ¿Puede tener a 0 como autovalor?', ['Sí', 'No'], 1, r'0 autovalor \(\iff \det(A - 0I) = \det A = 0\).')
Q('Autovalores', r'¿Qué valores puede tener el determinante de una matriz ortogonal?', ['Solo 1', '1 o −1', 'Cualquier no nulo', '0 o 1'], 1, r'\((\det P)^2 = \det(P^tP) = 1\).')
Q('Autovalores', r'En una diagonalización ortogonal, ¿qué hacés si un autovalor tiene autoespacio de dimensión 2?', ['Nada, ya son ortogonales', 'Gram-Schmidt adentro de ese autoespacio y normalizar', 'Gram-Schmidt con todos los autovectores', 'La matriz no es diagonalizable'], 1, r'Autovectores de autovalores distintos ya son ortogonales; dentro de un mismo autoespacio hay que ortogonalizar.')
Q('Autovalores', r'\(A = \begin{pmatrix}2&1\\0&2\end{pmatrix}\). ¿Es diagonalizable?', ['Sí', 'No'], 1, r'\(\lambda = 2\) doble, \(A - 2I = \begin{pmatrix}0&1\\0&0\end{pmatrix}\) rango 1, \(MG = 1\).')
Q('Autovalores', r'\(T(v) = v\) y \(T(w) = -w\) con \(w \perp v\) en \(\mathbb{R}^2\). ¿Qué es \(T\)?', ['Rotación', 'Reflexión respecto de gen{v}', 'Proyección sobre gen{v}', 'Homotecia'], 1, r'Deja fija la recta de \(v\) y da vuelta la dirección perpendicular.')
Q('Cónicas', r'\(\frac{(y-1)^2}{4} - \frac{(x+2)^2}{9} = 1\). ¿Hacia dónde abre y cuánto vale \(c\)?', [r'Arriba y abajo, \(c = \sqrt{13}\)', r'Costados, \(c = \sqrt{13}\)', r'Arriba y abajo, \(c = \sqrt5\)', r'Costados, \(c = \sqrt5\)'], 0, r'Abre hacia la variable con +; \(c^2 = a^2 + b^2 = 4 + 9\).')
Q('Cónicas', r'\(\frac{(x-3)^2}{16} + \frac{(y+1)^2}{25} = 1\). ¿Focos?', [r'\((3 \pm 3, -1)\)', r'\((3, -1 \pm 3)\)', r'\((3, -1 \pm \sqrt{41})\)', r'\((3 \pm 4, -1)\)'], 1, r'Vertical (25 > 16), \(c^2 = 25 - 16 = 9\).')
Q('Cónicas', r'¿Qué cónica es \(4x^2 - 9y^2 + \dots = 0\)?', ['Elipse', 'Hipérbola', 'Circunferencia', 'Parábola'], 1, r'Signos opuestos.')
Q('Cónicas', r'Al completar \(9(y^2 + 4y)\), ¿qué se suma del otro lado?', ['4', '36', '2', '18'], 1, r'\(y^2 + 4y = (y+2)^2 - 4\); multiplicado por 9: \(-36\) a la izquierda, o sea \(+36\) del otro lado.')
Q('Cónicas', r'Asíntotas de \(\frac{(x-1)^2}{9} - \frac{(y+2)^2}{4} = 1\)', [r'\(y + 2 = \pm\frac23(x-1)\)', r'\(y + 2 = \pm\frac32(x-1)\)', r'\(y - 2 = \pm\frac23(x+1)\)', r'\(y = \pm\frac23 x\)'], 0, r'Horizontal: pendiente \(\pm b/a\).')
Q('Cónicas', r'Centro \((0,0)\), radio 5 y la recta \(3x + 4y = 25\). Posición:', ['Secante', 'Tangente', 'Exterior'], 1, r'\(d = 25/5 = 5 = r\).')
Q('Producto interior', r'Proyección de \(v = (1,2,3)\) sobre el plano \(z = 0\):', [r'\((1,2,0)\)', r'\((0,0,3)\)', r'\((1,2,3)\)', r'\((0,0,0)\)'], 0, r'Normal \((0,0,1)\): \(v - 3(0,0,1)\).')
Q('Producto interior', r'\(S = \{x + y - 2z = 0\}\). ¿\(S^\perp\)?', [r'\(\operatorname{gen}\{(1,1,-2)\}\)', r'\(\operatorname{gen}\{(1,-1,0), (2,0,1)\}\)', r'\(\{0\}\)', r'\(\mathbb{R}^3\)'], 0, r'Los coeficientes forman la normal.')
Q('Producto interior', r'¿Se puede usar la fórmula \(\sum \frac{\langle v, u_i\rangle}{\|u_i\|^2}u_i\) con cualquier base?', ['Sí', 'Solo con base ortogonal', 'Solo con base ortonormal'], 1, r'Con base ortogonal (ortonormal es un caso particular). Si no, Gram-Schmidt.')
Q('Producto interior', r'Todo conjunto ortonormal es…', ['LD', 'LI', 'base de todo el espacio', 'generador'], 1, r'Producto interno con cada \(v_j\) despeja \(a_j = 0\).')
Q('Producto interior', r'\(\dim S = 2\) en \(\mathbb{R}^4\). ¿\(\dim S^\perp\)?', ['1', '2', '3', '4'], 1, r'\(\dim S + \dim S^\perp = 4\).')
Q('Espacios vectoriales', r'¿Cuál es subespacio de \(\mathbb{R}^3\)?', [r'\(\{x + y = 1\}\)', r'\(\{x^2 = y\}\)', r'\(\{x - 2y + z = 0\}\)', r'\(\{xy = 0\}\)'], 2, r'Ecuación lineal homogénea.')
Q('Espacios vectoriales', r'\(\dim P_3\) y \(\dim M_{2\times3}\):', ['3 y 5', '4 y 6', '4 y 5', '3 y 6'], 1, r'\(P_n\) tiene dimensión \(n+1\); \(M_{m\times n}\), \(mn\).')
Q('Espacios vectoriales', r'\(\{u, v, w\}\) base. ¿Es base \(\{u + v, v + w, u - w\}\)?', ['Sí', 'No'], 1, r'\((u + v) - (v + w) = u - w\): LD.')
Q('Espacios vectoriales', r'La unión de dos subespacios…', ['siempre es subespacio', 'en general no es subespacio', 'nunca es subespacio'], 1, r'Lo es solo si uno contiene al otro.')
Q('Espacios vectoriales', r'Tres vectores de \(\mathbb{R}^3\) con \(\det = 0\) generan…', [r'\(\mathbb{R}^3\)', 'un subespacio de dimensión ≤ 2', 'siempre un plano'], 1, r'Son LD: dimensión 2, 1 o 0.')
Q('Demostraciones', r'Para demostrar que \(Nu(T)\) es subespacio, ¿qué propiedad de \(T\) se usa para ver que \(0 \in Nu(T)\)?', [r'\(T\) es inyectiva', r'\(T(0) = 0\), que sale de la linealidad', r'\(\dim Nu = 0\)', r'\(T\) es epi'], 1, r'\(T(0) = T(0\cdot 0) = 0\cdot T(0) = 0\).')
Q('Demostraciones', r'En «semejantes tienen el mismo polinomio característico», el paso clave es…', [r'\(\det(AB) = \det A\det B\) y \(\det P^{-1}\det P = 1\)', r'\(A = A^t\)', r'Gram-Schmidt', r'\(P\) es ortogonal'], 0, r'\(\det(P^{-1}(A - \lambda I)P) = \det(A - \lambda I)\).')
Q('Demostraciones', r'Para probar «ortonormal ⇒ LI» se hace producto interno de la combinación nula con…', ['la suma de todos los vectores', r'cada \(v_j\)', 'el vector nulo', r'\(v_1\) solamente'], 1, r'\(\langle \sum a_iv_i, v_j\rangle = a_j = 0\).')
