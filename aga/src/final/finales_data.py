# -*- coding: utf-8 -*-
# Los 21 finales de AGA (agosto 2024 a septiembre 2026), ejercicio por ejercicio, con respuesta modelo.
# Las cuentas están verificadas con sympy (test/verif_finales.py). Los enunciados están reformulados
# a partir de los PDF (no copiados textual) y escritos en LaTeX. Las respuestas no son de la cátedra,
# salvo donde el PDF trae la resolución: ahí se respetó el resultado oficial.
# Temas: CON (cónicas), EV (espacios vectoriales), PI (producto interior), TL, AV (autovalores),
#        DEM (demostración), VF (verdadero o falso)

TEMAS = {'CON': 'Cónicas', 'EV': 'Espacios vectoriales', 'PI': 'Producto interior', 'TL': 'Transformaciones lineales',
         'AV': 'Autovalores', 'DEM': 'Demostración', 'VF': 'Verdadero o falso'}

FINALES = []
def FIN(id, nombre, nota, ex):
    FINALES.append(dict(id=id, nombre=nombre, nota=nota, ex=[dict(n=e[0], tema=e[1], en=e[2], res=e[3]) for e in ex]))

FIN('f2024-08', 'agosto 2024', 'Sin resolución oficial', [
 ('1', 'DEM', r'Dada \(T: V \to W\) lineal, demostrar que \(T\) es monomorfismo \(\iff Nu(T) = \{0_V\}\).',
  r'(⇒) \(T(0) = 0\), y si \(T(v) = 0 = T(0)\), por inyectividad \(v = 0\). (⇐) Si \(T(u) = T(v)\), \(T(u - v) = 0\), entonces \(u - v \in Nu(T) = \{0\}\) y \(u = v\). Ver «T inyectiva ⇔ Nu(T) = {0}» en Demostraciones.'),
 ('2', 'DEM', r'Si \(A, B \in M_n\) son semejantes, demostrar que tienen los mismos autovalores.',
  r'\(B = P^{-1}AP\). \(\det(B - \lambda I) = \det(P^{-1}(A - \lambda I)P) = \det P^{-1}\det(A-\lambda I)\det P = \det(A - \lambda I)\): mismo polinomio característico, mismos autovalores.'),
 ('3', 'VF', r'\(B = \{v_1, v_2, v_3\}\) base de \(S \subset V\) y \(v_4 \notin S\). ¿Cuál es verdadera? a) \(\{v_1, v_2, v_3, 0\}\) es LI. b) \(\{v_1 - v_2, v_2 - v_1, v_3, v_4\}\) es LI. c) \(\{v_1, v_2, v_4\}\) es LI. d) \(\{v_1 + v_2, v_3, 2v_3\}\) es LI.',
  r'<b>c)</b>. a) F: todo conjunto con el \(0\) es LD. b) F: \((v_1 - v_2) + (v_2 - v_1) = 0\). c) V: \(v_1, v_2\) son LI y \(v_4\) no es combinación de ellos (si lo fuera estaría en \(S\)). d) F: \(2v_3 - 2\cdot v_3 = 0\).'),
 ('4', 'VF', r'a) \(A \in M_3\) con \(p(\lambda) = (\lambda + 3)^2(\lambda - 1)\) y autoespacios \(S = \{x - 2z = 0,\ y = 0\}\) y \(T = \operatorname{gen}\{(2, 0, -1)\}\): entonces \(A\) es diagonalizable. b) \(T:\mathbb{R}^3 \to \mathbb{R}^3\) con \(Nu(T) = \{(0, k, -k)\}\) es isomorfismo para todo \(k\).',
  r'a) <b>F</b>: \(S\) es una recta (dos ecuaciones en \(\mathbb{R}^3\)), así que \(MG(-3) = 1 < 2 = MA(-3)\). b) <b>F</b>: \(Nu(T) = \operatorname{gen}\{(0,1,-1)\} \neq \{0\}\), no es inyectiva.'),
 ('5', 'EV', r'Sea \(S = \{A \in M_2 : AB = BA\}\) con \(B = \begin{pmatrix}1&-1\\0&1\end{pmatrix}\). Hallar una base de \(S\) que no contenga a \(B\) y la dimensión de \(S\).',
  r'Con \(A = \begin{pmatrix}a&b\\c&d\end{pmatrix}\): \(AB = \begin{pmatrix}a&b-a\\c&d-c\end{pmatrix}\), \(BA = \begin{pmatrix}a-c&b-d\\c&d\end{pmatrix}\). Igualando: \(c = 0\), \(d = a\). \(S = \left\{\begin{pmatrix}a&b\\0&a\end{pmatrix}\right\}\), base \(\left\{\begin{pmatrix}1&0\\0&1\end{pmatrix}, \begin{pmatrix}0&1\\0&0\end{pmatrix}\right\}\) (no contiene a \(B\)), \(\dim S = 2\).'),
 ('6', 'TL', r'\(T:\mathbb{R}^3 \to \mathbb{R}^3\), \(T(x,y,z) = \begin{pmatrix}1&0&0\\0&a&1\\a&3&4\end{pmatrix}\begin{pmatrix}x\\y\\z\end{pmatrix}\). Hallar los \(a\) para los que \(T\) no es monomorfismo.',
  r'No es mono \(\iff \det = 0\). \(\det = 1\cdot(4a - 3) = 4a - 3 = 0 \iff a = \frac34\).'),
 ('7', 'PI', r'Dada \(A = \begin{pmatrix}-3&0&4\\9&3&-6\\3&0&1\end{pmatrix}\), hallar \(S^\perp\), siendo \(S\) el autoespacio de \(\lambda = 3\).',
  r'\(A - 3I = \begin{pmatrix}-6&0&4\\9&0&-6\\3&0&-2\end{pmatrix}\), rango 1: \(S = \{3x - 2z = 0\} = \operatorname{gen}\{(0,1,0), (2,0,3)\}\). \(S^\perp = \operatorname{gen}\{(3, 0, -2)\}\) (la normal del plano).'),
 ('8', 'TL', r'\(T: P_3 \to M_2\), \(T(ax^3 + bx^2 + cx + d) = \begin{pmatrix}a-d&0\\a-d+c&d\end{pmatrix}\). Bases de \(Nu(T)\) e \(Im(T)\). Clasificar.',
  r'\(Nu\): \(a = d\), \(c = 0\), \(d = 0\), \(b\) libre: \(Nu(T) = \operatorname{gen}\{x^2\}\). \(Im(T) = \operatorname{gen}\left\{\begin{pmatrix}1&0\\1&0\end{pmatrix}, \begin{pmatrix}0&0\\1&0\end{pmatrix}, \begin{pmatrix}0&0\\0&1\end{pmatrix}\right\}\), dimensión 3. \(1 + 3 = 4\). No es mono (núcleo no trivial) ni epi (\(3 < 4\)).'),
])

FIN('f2024-09', 'septiembre 2024', 'Sin resolución oficial', [
 ('1', 'CON', r'Hallar los puntos de intersección de \(x^2 + y^2 + 6x - 40 = 0\) y \(x^2 + y^2 + 6x + 10y - 20 = 0\) y representar.',
  r'Restando: \(10y + 20 = 0\), \(y = -2\). Reemplazando: \(x^2 + 6x - 36 = 0\), \(x = -3 \pm 3\sqrt5\). Puntos \((-3 \pm 3\sqrt5,\ -2)\). Las circunferencias: centro \((-3, 0)\), \(r = 7\) y centro \((-3, -5)\), \(r = 3\sqrt6\).'),
 ('2', 'PI', r'a) Base de \(W^\perp\), con \(W = \{x \in \mathbb{R}^4 : x_1 - x_2 + x_3 + x_4 = 0,\ 2x_1 - x_2 = 0\}\). b) ¿Es ortogonal?',
  r'a) \(W^\perp = \operatorname{gen}\{(1,-1,1,1), (2,-1,0,0)\}\) (los coeficientes de las ecuaciones). b) No: su producto interno es \(2 + 1 = 3 \neq 0\).'),
 ('3', 'TL', r'\(T: P_3 \to \mathbb{R}^3\), \(T(ax^3 + bx^2 + cx + d) = (a + b + c,\ a + b,\ c)\). Dimensión y base de \(Nu\) e \(Im\).',
  r'\(Nu\): \(c = 0\), \(a = -b\), \(d\) libre: \(\operatorname{gen}\{x^3 - x^2, 1\}\), dimensión 2. \(Im(T) = \operatorname{gen}\{(1,1,0), (1,0,1)\}\), dimensión 2.'),
 ('4', 'DEM', r'Demostrar: \(T\) inyectiva \(\iff Nu(T) = \{0_V\}\).', r'Ver «T inyectiva ⇔ Nu(T) = {0}» en Demostraciones.'),
 ('5', 'AV', r'\(A = \begin{pmatrix}r&s&t\\-12&6&16\\0&0&2\end{pmatrix}\) tiene autovectores \((1,2,0)\), \((2,6,0)\), \((-2,-2,-1)\). Hallar \(r, s, t\) y los autovalores.',
  r'Fila 2 con \((1,2,0)\): \(0 = 2\lambda_1\), \(\lambda_1 = 0\). Con \((2,6,0)\): \(12 = 6\lambda_2\), \(\lambda_2 = 2\). Con \((-2,-2,-1)\), fila 3: \(\lambda_3 = 2\). Fila 1: \(r + 2s = 0\), \(2r + 6s = 4\), \(-2r - 2s - t = -4\). \(r = -4\), \(s = 2\), \(t = 8\). Autovalores \(0, 2, 2\).'),
 ('6', 'AV', r'¿Para qué \(a, b\) la matriz \(A = \begin{pmatrix}a&b&0\\0&-1&0\\0&0&1\end{pmatrix}\) NO es diagonalizable?',
  r'Autovalores \(a, -1, 1\). Si \(a = -1\): \(A + I = \begin{pmatrix}0&b&0\\0&0&0\\0&0&2\end{pmatrix}\), con \(b \neq 0\) tiene rango 2 y \(MG(-1) = 1 < 2\). Si \(a = 1\): \(A - I\) tiene rango 1, \(MG = 2\): diagonalizable. <b>No es diagonalizable \(\iff a = -1\) y \(b \neq 0\).</b>'),
 ('7', 'DEM', r'Si una matriz es ortogonal, ¿qué valores puede tomar su determinante? Demostrar.',
  r'\(A^tA = I \Rightarrow \det(A^t)\det A = 1 \Rightarrow (\det A)^2 = 1 \Rightarrow \det A = \pm 1\).'),
 ('8', 'VF', r'a) \(H = \{A \in M_3 : A \text{ triangular}\}\) es subespacio. b) Si \(A \in M_{3\times2}\) es la matriz de una TL con núcleo \(\{0\}\), el rango de \(A\) es 2.',
  r'a) <b>F</b>: superior + inferior no es triangular. b) <b>V</b>: el dominio es \(\mathbb{R}^2\); \(\dim Nu = 0 \Rightarrow \operatorname{rg} = 2 - 0 = 2\).'),
])

FIN('f2024-11', 'noviembre 2024', 'Sin resolución oficial', [
 ('1', 'CON', r'Forma canónica y gráfico de \(4x^2 - 3y^2 + 8x + 12y - 20 = 0\).',
  r'\(4(x+1)^2 - 3(y-2)^2 = 12\), \(\frac{(x+1)^2}{3} - \frac{(y-2)^2}{4} = 1\). Hipérbola horizontal, centro \((-1, 2)\), \(a = \sqrt3\), \(b = 2\), \(c = \sqrt7\). Vértices \((-1 \pm \sqrt3, 2)\), focos \((-1 \pm \sqrt7, 2)\), asíntotas \(y - 2 = \pm\frac{2}{\sqrt3}(x + 1)\).'),
 ('2', 'DEM', r'\(\lambda\) es autovalor de \(A \iff |A - \lambda I| = 0\).', r'\(\lambda\) autovalor \(\iff \exists v \neq 0: (A - \lambda I)v = 0 \iff\) el sistema homogéneo tiene solución no trivial \(\iff A - \lambda I\) no es inversible \(\iff \det(A - \lambda I) = 0\).'),
 ('3', 'VF', r'\(S, H \subset \mathbb{R}^3\) con bases \(\{u, v\}\) y \(\{w\}\). a) Es posible que \(\operatorname{gen}\{u, v, w\}\) tenga dimensión 2. b) Si \(\{u, v, w\}\) es ortonormal, es posible que tenga dimensión 2.',
  r'a) <b>V</b>: si \(w \in S\) (la recta \(H\) está en el plano \(S\)). b) <b>F</b>: ortonormal ⇒ LI ⇒ dimensión 3.'),
 ('4', 'TL', r'\(T: M_2 \to P_3\), \(T\begin{pmatrix}a&b\\c&d\end{pmatrix} = (a - b)x^3 + (a + c)x^2 + d\). Bases de \(Nu\) e \(Im\).',
  r'\(Nu\): \(b = a\), \(c = -a\), \(d = 0\): \(\operatorname{gen}\left\{\begin{pmatrix}1&1\\-1&0\end{pmatrix}\right\}\). \(Im(T) = \operatorname{gen}\{x^3, x^2, 1\}\) (dimensión 3).'),
 ('5', 'PI', r'\(S = \operatorname{gen}\{(1,2,3), (-1,1,0), (0,2,4)\}\), \(T = \{2x + y = 0,\ x = z\}\). Hallar \(S^\perp \cap T\) e interpretar.',
  r'\(\det\begin{pmatrix}1&2&3\\-1&1&0\\0&2&4\end{pmatrix} = 6 \neq 0\): \(S = \mathbb{R}^3\), así que \(S^\perp = \{0\}\) y \(S^\perp \cap T = \{0\}\): solo el origen.'),
 ('6', 'AV', r'\(A = \begin{pmatrix}k&-1&-1\\-1&k&1\\0&0&3\end{pmatrix}\). a) \(k\) para que tenga exactamente dos autovalores distintos y uno sea 5. b) ¿Es diagonalizable?',
  r'Autovalores: 3 y los del bloque \(\begin{pmatrix}k&-1\\-1&k\end{pmatrix}\): \(k \pm 1\). Con \(k = 4\): \(5, 3, 3\) ✓ (con \(k = 6\) serían 7, 5, 3). b) \(A - 3I = \begin{pmatrix}1&-1&-1\\-1&1&1\\0&0&0\end{pmatrix}\), rango 1, \(MG(3) = 2 = MA\): sí es diagonalizable.'),
 ('7', 'TL', r'\(T:\mathbb{R}^3 \to \mathbb{R}^2\) con \(M_T = \begin{pmatrix}-1&4&a\\2&1-a^2&6\end{pmatrix}\). ¿Para qué \(a\) es epimorfismo?',
  r'Epi \(\iff\) rango 2 \(\iff\) las filas no son proporcionales. Proporcionales: \(2 = -2(-1)\) obliga \(1 - a^2 = -8\) y \(6 = -2a\): \(a = -3\). <b>Epi \(\iff a \neq -3\).</b>'),
 ('8', 'EV', r'¿Es \(S = \{(x,y,z) : 3x^2 - z + y = 0\}\) subespacio de \(\mathbb{R}^3\)?',
  r'No. \((1, 0, 3) \in S\) pero \(2(1,0,3) = (2, 0, 6)\): \(12 - 6 = 6 \neq 0\).'),
])

FIN('f2025-02', 'febrero 2025', 'Sin resolución oficial', [
 ('1', 'CON', r'Posición relativa de la recta \(y + 2x = 3\) y la circunferencia \(x^2 + y^2 - 3x + 4y - 3 = 0\).',
  r'Centro \((\frac32, -2)\), \(r^2 = \frac{37}{4}\). Distancia a \(2x + y - 3 = 0\): \(\frac{|3 - 2 - 3|}{\sqrt5} = \frac{2}{\sqrt5} \lt r\): <b>secante</b>. Reemplazando \(y = 3 - 2x\): \(5x^2 - 23x + 18 = 0\), \(x = 1\) o \(x = \frac{18}{5}\). Puntos \((1, 1)\) y \((\frac{18}{5}, -\frac{21}{5})\).'),
 ('2', 'PI', r'\(S_1 = \{x - y - z = 0,\ 2x - 2y + 3z = 0\}\), \(S_2 = \{x + y - z = 0\}\). a) Base de \(S_1\) e interpretación. b) BON de \(\mathbb{R}^3\) con un vector en \(S_1\) y otro en \(S_2\).',
  r'a) De las dos: \(z = 0\), \(x = y\). \(S_1 = \operatorname{gen}\{(1,1,0)\}\): una recta. b) \(u_1 = \frac{1}{\sqrt2}(1,1,0) \in S_1\); en \(S_2\) y ortogonal a \(u_1\): \(u_2 = \frac{1}{\sqrt2}(1,-1,0)\); \(u_3 = (0,0,1)\).'),
 ('3', 'TL', r'\(T(x,y,z) = (x + y,\ x - y)\). a) Nulidad y rango. b) Dos vectores LI con la misma imagen.',
  r'a) Rango 2 (columnas \((1,1), (1,-1)\) LI), nulidad \(3 - 2 = 1\), \(Nu = \operatorname{gen}\{(0,0,1)\}\). b) \((1,0,0)\) y \((1,0,1)\): difieren en un vector del núcleo.'),
 ('4', 'TL', r'\(T:\mathbb{R}^4 \to \mathbb{R}^3\), \(T(x,y,z,w) = (x, y, -x + y + z)\). a) Matriz en canónicas. b) Si \([v]_B = (2,1,1,1)\) con \(B = \{(1,1,0,0), (0,1,0,0), (0,0,1,0), (1,1,1,1)\}\), hallar \(T(v)\).',
  r'a) \(\begin{pmatrix}1&0&0&0\\0&1&0&0\\-1&1&1&0\end{pmatrix}\). b) \(v = 2(1,1,0,0) + (0,1,0,0) + (0,0,1,0) + (1,1,1,1) = (3,4,2,1)\), \(T(v) = (3, 4, 3)\).'),
 ('5', 'TL', r'Clasificar la TL del ejercicio anterior.', r'Rango 3 = \(\dim\mathbb{R}^3\): epimorfismo. Nulidad \(4 - 3 = 1\): no es mono, no es iso.'),
 ('6', 'AV', r'\(A = \begin{pmatrix}3&0&a\\3&-1&b\\-2&0&c\end{pmatrix}\). Hallar \(a, b, c\) para que \((2,0,-1)\) sea autovector de autovalor \(-1\); luego los demás autovalores y autovectores.',
  r'\(Av = (6 - a, 6 - b, -4 - c) = (-2, 0, 1)\): \(a = 8\), \(b = 6\), \(c = -5\). \(p(\lambda) = -(\lambda + 1)^3\): único autovalor \(-1\) (triple), \(E_{-1} = \operatorname{gen}\{(0,1,0), (-2,0,1)\}\), \(MG = 2 \lt 3\): no es diagonalizable.'),
 ('7', 'AV', r'\(A = \begin{pmatrix}1&-1&0\\-1&2&-1\\0&-1&1\end{pmatrix}\): hallar \(P\) que la diagonalice ortogonalmente.',
  r'\(p(\lambda) = -\lambda(\lambda - 1)(\lambda - 3)\). \(E_3 = \operatorname{gen}\{(1,-2,1)\}\), \(E_1 = \operatorname{gen}\{(1,0,-1)\}\), \(E_0 = \operatorname{gen}\{(1,1,1)\}\) (ya ortogonales). \(P\) con columnas \(\frac{(1,-2,1)}{\sqrt6}, \frac{(1,0,-1)}{\sqrt2}, \frac{(1,1,1)}{\sqrt3}\), \(D = \operatorname{diag}(3, 1, 0)\).'),
 ('8', 'VF', r'a) Las matrices semejantes tienen los mismos autovalores. b) Si \(A\) es semejante a \(B = \begin{pmatrix}-3&2&4\\0&5&4\\0&0&1\end{pmatrix}\), \(\det A = -15\).',
  r'a) <b>V</b> (demostración de semejanza). b) <b>V</b>: \(B\) es triangular, \(\det B = -15\), y semejantes tienen el mismo determinante.'),
])

FIN('f2025-03', 'marzo 2025', 'Sin resolución oficial', [
 ('1', 'CON', r'Identificar \(9y^2 - 4x^2 + 24x + 18y - 63 = 0\), ecuación canónica, un punto y gráfico.',
  r'\(9(y+1)^2 - 4(x-3)^2 = 36\), \(\frac{(y+1)^2}{4} - \frac{(x-3)^2}{9} = 1\). Hipérbola vertical, centro \((3,-1)\), \(a = 2\), \(b = 3\), \(c = \sqrt{13}\). Un punto: el vértice \((3, 1)\).'),
 ('2', 'EV', r'\(A = \left\{\begin{pmatrix}1&2&0\\3&0&0\end{pmatrix}, \begin{pmatrix}2&0&0\\4&0&0\end{pmatrix}, \begin{pmatrix}0&1&0\\0&0&0\end{pmatrix}\right\}\). a) ¿LI o LD? b) Subespacio generado.',
  r'a) LI: las coordenadas \((1,2,0,3,0,0), (2,0,0,4,0,0), (0,1,0,0,0,0)\) tienen rango 3. b) Tres matrices LI dentro de las de la forma \(\begin{pmatrix}a&b&0\\c&0&0\end{pmatrix}\) (dimensión 3): generan exactamente ese subespacio.'),
 ('3', 'DEM', r'\(\{u, v\}\) BON de \(\mathbb{R}^2\): demostrar \(\|u - v\| = \sqrt2\).', r'\(\|u - v\|^2 = \langle u,u\rangle - 2\langle u,v\rangle + \langle v,v\rangle = 1 - 0 + 1 = 2\).'),
 ('4', 'TL', r'\(T(x,y,z) = (-2x + 4y + 2z,\ x + ky + kz,\ -x + 2y + z)\). a) Probar que \(\operatorname{rg} T = 2\) para todo \(k\). b) Bases de \(Nu\) e \(Im\) para \(k = -2\).',
  r'a) Fila 1 = 2·fila 3, así que el rango es a lo sumo 2; filas 2 y 3 no son proporcionales para ningún \(k\) (haría falta \(k = -2\) y \(k = -1\) a la vez). b) \(Nu = \operatorname{gen}\{(2,1,0)\}\); \(Im = \operatorname{gen}\{(-2,1,-1), (2,-2,1)\}\).'),
 ('5', 'DEM', r'Valores posibles del determinante de una matriz ortogonal. Demostrar.', r'\(\pm 1\): \(\det(A^tA) = (\det A)^2 = \det I = 1\).'),
 ('6', 'AV', r'\(A = \begin{pmatrix}k&-1&3\\0&2&0\\0&1&-1\end{pmatrix}\): ¿para qué \(k\) es diagonalizable?',
  r'Autovalores \(k, 2, -1\). \(k = 2\): \(A - 2I\) rango 1, \(MG = 2\): sí. \(k = -1\): \(A + I\) rango 2, \(MG = 1\): no. <b>Diagonalizable \(\iff k \neq -1\).</b>'),
 ('7', 'AV', r'\(A = \begin{pmatrix}1&-1&0\\-1&2&-1\\0&-1&1\end{pmatrix}\): ¿hay base de autovectores? ¿Es ortogonal?',
  r'Sí: es simétrica (o: tiene 3 autovalores distintos 0, 1, 3). Los autovectores \((1,1,1), (1,0,-1), (1,-2,1)\) son ortogonales: simétrica con autovalores distintos.'),
 ('8', 'VF', r'a) Un conjunto de un solo vector de \(\mathbb{R}^3\) puede ser LI o LD. b) Si \(T:\mathbb{R}^4 \to \mathbb{R}^3\) tiene imagen con base canónica, \(T\) es inyectiva.',
  r'a) <b>V</b>: \(\{v\}\) es LI si \(v \neq 0\), LD si \(v = 0\). b) <b>F</b>: \(\dim Nu = 4 - 3 = 1\).'),
])

FIN('f2025-04', 'abril 2025', 'Con resolución parcial en el PDF', [
 ('1', 'DEM', r'\(S, T\) subespacios de \(V\): demostrar que \(S \cap T\) es subespacio.', r'\(0 \in S\) y \(0 \in T\). Si \(u, v \in S \cap T\), \(u + v\) está en los dos. Igual con \(\alpha u\). Ver Demostraciones.'),
 ('2', 'DEM', r'Si \(B = \{v_1, \dots, v_n\}\) es base, cada \(v \in V\) se escribe de forma única como combinación de \(B\).',
  r'Existe porque \(B\) genera. Si \(v = \sum a_iv_i = \sum b_iv_i\), restando \(\sum(a_i - b_i)v_i = 0\) y por LI \(a_i = b_i\).'),
 ('3', 'DEM', r'Semejantes tienen el mismo determinante.', r'\(\det(P^{-1}AP) = \det P^{-1}\det A\det P = \det A\).'),
 ('4', 'EV', r'\(p_1 = x^3 + 2x - 1\), \(p_2 = x^2 + x + 3\), \(p_3 = 2x^3 + x^2 + 5x + 1\), \(S = \operatorname{gen}\{p_1, p_2, p_3\}\). a) ¿LI? \(\dim S\). b) ¿\(p = 2x^3 - x^2 + 3 \in S\)?',
  r'a) \(p_3 = 2p_1 + p_2\): LD, \(\dim S = 2\). b) El sistema \(\alpha p_1 + \beta p_2 = p\) es incompatible: \(p \notin S\).'),
 ('5', 'TL', r'¿Para qué \(\alpha\) es epimorfismo \(T(x,y,z) = (-\alpha x + 2y - z,\ (3\alpha - 1)y + 5z,\ (\alpha + 2)y + 2z)\)?',
  r'\(\det = -\alpha(\alpha - 12)\). Epi \(\iff \alpha \notin \{0, 12\}\).'),
 ('6', 'CON', r'Forma canónica y gráfico de \(9x^2 - 36x + 4y^2 + 24y + 36 = 0\).',
  r'\(9(x-2)^2 + 4(y+3)^2 = 36\), \(\frac{(x-2)^2}{4} + \frac{(y+3)^2}{9} = 1\). Elipse vertical, centro \((2,-3)\), \(a = 3\), \(b = 2\), \(c = \sqrt5\). Vértices \((2, 0), (2, -6)\); focos \((2, -3 \pm \sqrt5)\).'),
 ('7', 'PI', r'\(\operatorname{proy}_M(v)\) con \(v = (1, 2, -1)\) y \(M\) los vectores ortogonales a \(w = (1, -3, 0)\).',
  r'\(v - \frac{v\cdot w}{w\cdot w}w = (1,2,-1) + \frac{5}{10}(1,-3,0) = \left(\frac32, \frac12, -1\right)\).'),
 ('8', 'AV', r'¿Para qué \(\alpha\) no es diagonalizable \(A = \begin{pmatrix}-2&0&0\\-3&4&-4\\0&0&\alpha\end{pmatrix}\)?',
  r'Autovalores \(-2, 4, \alpha\). \(\alpha = -2\): \(A + 2I\) rango 1, \(MG = 2\): sí. \(\alpha = 4\): \(A - 4I\) rango 2, \(MG = 1\): no. <b>No diagonalizable \(\iff \alpha = 4\).</b>'),
])

FIN('f2025-05', 'mayo 2025', 'Con resolución oficial', [
 ('1', 'CON', r'Ecuación general de la hipérbola con centro \((2,3)\), foco \((7,3)\) y vértice \((5,3)\). Gráfico.',
  r'Horizontal, \(a = 3\), \(c = 5\), \(b = 4\). \(\frac{(x-2)^2}{9} - \frac{(y-3)^2}{16} = 1\), general \(16x^2 - 64x - 9y^2 + 54y - 161 = 0\).'),
 ('2', 'EV', r'\(A = \{(1,2,2), (2,1,1), (3,3,k)\}\): \(k\) para que \(\dim\operatorname{gen}A = 2\); base ortonormal del generado.',
  r'\(\det = -3k + 9 = 0 \iff k = 3\). Gram-Schmidt sobre \((1,2,2), (2,1,1)\): \(\left\{\frac13(1,2,2),\ \frac{1}{3\sqrt2}(4,-1,-1)\right\}\).'),
 ('3', 'TL', r'\(T: P_3 \to \mathbb{R}^3\), \(T(ax^3 + bx^2 + cx + d) = (a + b - d,\ a,\ b - d)\). Bases y dimensiones de \(Nu\) e \(Im\).',
  r'\(Nu\): \(a = 0\), \(b = d\): \(\operatorname{gen}\{x^2 + 1, x\}\), dimensión 2. \(Im = \operatorname{gen}\{(1,1,0), (1,0,1)\}\), dimensión 2.'),
 ('4', 'TL', r'Expresión de \(T:\mathbb{R}^3 \to \mathbb{R}^3\) con \(T(1,0,0) = (2,1,0)\), \(T(0,1,2) = (0,-1,3)\), \(T(1,0,-1) = (2,1,-1)\).',
  r'\(T(0,0,1) = T(1,0,0) - T(1,0,-1) = (0,0,1)\); \(T(0,1,0) = T(0,1,2) - 2T(0,0,1) = (0,-1,1)\). \(T(x,y,z) = (2x,\ x - y,\ y + z)\).'),
 ('5', 'AV', r'\(A = \begin{pmatrix}3&-1&0\\-1&3&0\\-1&1&k\end{pmatrix}\): ¿para qué \(k\) es diagonalizable?',
  r'\(p(\lambda) = (k - \lambda)(\lambda^2 - 6\lambda + 8)\): autovalores \(k, 2, 4\). \(k = 2\): \(MG(2) = 2\), sí. \(k = 4\): \(MG(4) = 1\), no. <b>Diagonalizable \(\iff k \neq 4\).</b>'),
 ('6', 'DEM', r'Todo conjunto ortonormal es LI.', r'Si \(\sum a_iv_i = 0\), hago producto interno con \(v_j\): \(a_j\langle v_j, v_j\rangle = a_j = 0\).'),
 ('7', 'DEM', r'\(T\) inyectiva \(\iff Nu(T) = \{0_V\}\).', r'Ver Demostraciones.'),
 ('8', 'VF', r'a) \(S = \{(x,y) : x^2 + y^2 \le 1\}\) es subespacio. b) \(w = (2,14,-34,7) \in \operatorname{gen}\{(1,4,-5,2), (1,2,3,1)\}\).',
  r'a) <b>F</b>: \((1,0) \in S\) pero \(2(1,0) \notin S\). b) <b>V</b>: \(w = 5(1,4,-5,2) - 3(1,2,3,1)\).'),
])

FIN('f2025-06', 'junio 2025', 'Con resolución parcial en el PDF', [
 ('1', 'DEM', r'\(S^\perp = \{v : \langle v, s\rangle = 0\ \forall s \in S\}\) es subespacio de \(V\).',
  r'\(\langle 0, s\rangle = 0\). Si \(u, v \in S^\perp\): \(\langle u + v, s\rangle = 0 + 0\) y \(\langle \alpha u, s\rangle = \alpha\cdot 0\).'),
 ('2', 'DEM', r'\(A\) y \(A^t\) tienen los mismos autovalores. ¿Y los mismos autovectores?',
  r'\(\det(A^t - \lambda I) = \det((A - \lambda I)^t) = \det(A - \lambda I)\). Autovectores no: \(A = \begin{pmatrix}1&1\\0&2\end{pmatrix}\) tiene \((1,1)\) para \(\lambda = 2\); \(A^t\) tiene \((0,1)\).'),
 ('3', 'VF', r'\(B = \{u, v, w\}\) base de \(V\). a) \(\{u + 2v + 3w,\ v - w,\ 5w\}\) es base. b) \(\operatorname{gen}\{u + 2v + 3w,\ u - w,\ -2v - 4w,\ 2u - 2w\} = V\).',
  r'a) <b>V</b>: la matriz de coordenadas es triangular con diagonal \(1, 1, 5\). b) <b>F</b>: la matriz de coordenadas tiene rango 2.'),
 ('4', 'EV', r'\(p_1 = x^3 + 2x - 1\), \(p_2 = x^2 + x + 3\), \(p_3 = x^3 + 2x + 2\): proponer \(p_4\) para que sean base de \(P_3\).',
  r'Los tres son LI (rango 3). Sirve \(p_4 = x^3\): el determinante de las cuatro coordenadas vale \(6 \neq 0\). (Ojo: \(p_4 = 1\) no sirve, da 0.)'),
 ('5', 'TL', r'\(T:\mathbb{R}^3 \to \mathbb{R}^2\) con matriz \(\begin{pmatrix}1&2&-1\\2&3&5\end{pmatrix}\): ¿epimorfismo?', r'Rango 2 (filas no proporcionales) = \(\dim\mathbb{R}^2\): sí.'),
 ('6', 'CON', r'Forma canónica y gráfico de \(9x^2 - 16y^2 - 18x - 64y = 199\).',
  r'\(\frac{(x-1)^2}{16} - \frac{(y+2)^2}{9} = 1\). Centro \((1,-2)\), \(a = 4\), \(b = 3\), \(c = 5\). Vértices \((5,-2), (-3,-2)\); focos \((6,-2), (-4,-2)\); asíntotas \(y + 2 = \pm\frac34(x - 1)\).'),
 ('7', 'PI', r'\(\operatorname{proy}_M(v)\) con \(v = (1,1,1)\) y \(M = \operatorname{gen}\{(1,2,3), (1,0,-1)\}\).',
  r'\((1,1,1) = \frac12(1,2,3) + \frac12(1,0,-1) \in M\): la proyección es el mismo \(v = (1,1,1)\). (Con Gram-Schmidt sale igual.)'),
 ('8', 'AV', r'Hallar \(A \in \mathbb{R}^{2\times2}\) con autovectores \((1,3)\) y \((-3,1)\) de autovalores 20 y \(-10\). Autoespacios, multiplicidades, ¿diagonalizable?',
  r'\(A = PDP^{-1} = \begin{pmatrix}-7&9\\9&17\end{pmatrix}\). \(E_{20} = \operatorname{gen}\{(1,3)\}\), \(E_{-10} = \operatorname{gen}\{(-3,1)\}\), \(MA = MG = 1\): diagonalizable.'),
])

FIN('f2025-07', 'julio 2025', 'Con resolución oficial', [
 ('1', 'CON', r'Elipse con centro \((-1,0)\), focos sobre el eje \(x\), un vértice \((5,0)\), que pasa por \((2,-3)\). Ecuación general, focos, gráfico.',
  r'\(a = 6\); con el punto: \(\frac{9}{36} + \frac{9}{b^2} = 1\), \(b^2 = 12\). \(\frac{(x+1)^2}{36} + \frac{y^2}{12} = 1\), general \(x^2 + 3y^2 + 2x - 35 = 0\). \(c = 2\sqrt6\), focos \((-1 \pm 2\sqrt6, 0)\).'),
 ('2', 'TL', r'\(T: P_3 \to \mathbb{R}^4\), \(T(ax^3 + bx^2 + cx + d) = (a+b+c+d,\ a+b+c,\ a+b,\ c)\). a) ¿Iso? b) Base de \(Im\).',
  r'a) \(Nu = \operatorname{gen}\{x^3 - x^2\}\): no es iso. b) \(\{(1,1,1,0), (1,1,0,1), (1,0,0,0)\}\).'),
 ('3', 'VF', r'a) \(S = \operatorname{gen}\{v_1, v_2, v_1 + v_2\} \subset \mathbb{R}^4 \Rightarrow \dim S \le 2\). b) Con \(B = \{(2,0,0), (-1,1,0), (1,1,1)\}\), si \((a,-1,b)_B = (-1,-3,2)\) entonces \(a = 2\), \(b = 3\).',
  r'a) <b>V</b>: \(v_1 + v_2\) sobra. b) <b>F</b>: \(-1(2,0,0) - 3(-1,1,0) + 2(1,1,1) = (3,-1,2)\): \(a = 3\), \(b = 2\).'),
 ('4', 'DEM', r'Unicidad de la escritura en una base.', r'Ver Demostraciones («unicidad de coordenadas»).'),
 ('5', 'DEM', r'El núcleo de una TL es subespacio del dominio.', r'Ver Demostraciones.'),
 ('6', 'AV', r'\(T:\mathbb{R}^3 \to \mathbb{R}^3\) con autovalores \(-1\) (doble) y 2; autoespacios \(S = \operatorname{gen}\{(1,0,-1), (-2,1,0), (-1,k,-k)\}\), \(W = \{x - z = 0, y = 0\}\). \(k\) para que sea diagonalizable.',
  r'Hace falta \(\dim S = 2\): \((-1,k,-k) = a(1,0,-1) + b(-2,1,0)\) da \(a = b = k\) y \(-k = -1\): <b>\(k = 1\)</b>. \(W = \operatorname{gen}\{(1,0,1)\}\).'),
 ('7', 'AV', r'Matriz en canónicas de la TL del ítem anterior con \(k = 1\).',
  r'\(P = \begin{pmatrix}1&-2&1\\0&1&0\\-1&0&1\end{pmatrix}\), \(D = \operatorname{diag}(-1,-1,2)\): \(A = PDP^{-1} = \begin{pmatrix}\frac12&3&\frac32\\0&-1&0\\\frac32&3&\frac12\end{pmatrix}\).'),
 ('8', 'AV', r'\(A = \begin{pmatrix}5&0&0\\0&-1&b\\3&0&a\end{pmatrix}\): ¿para qué \(a, b\) NO es diagonalizable?',
  r'Autovalores \(5, -1, a\). \(a = 5\): \(MG(5) = 1\), no (para todo \(b\)). \(a = -1\): \(MG(-1) = 1\) si \(b \neq 0\), no; con \(b = 0\) sí. <b>No diagonalizable \(\iff a = 5\), o \(a = -1\) y \(b \neq 0\).</b>'),
])

FIN('f2025-08', 'agosto 2025', 'Con resolución parcial en el PDF', [
 ('1', 'CON', r'Forma canónica y gráfico de \(16x^2 + 9y^2 - 64x + 36y = 44\).',
  r'\(16(x-2)^2 + 9(y+2)^2 = 144\), \(\frac{(x-2)^2}{9} + \frac{(y+2)^2}{16} = 1\). Elipse vertical, centro \((2,-2)\), \(a = 4\), \(b = 3\), \(c = \sqrt7\). Vértices \((2,2), (2,-6)\).'),
 ('2', 'DEM', r'\(Im(T)\) es subespacio de \(W\).', r'Ver Demostraciones.'),
 ('3', 'DEM', r'\(E_\lambda = \{v : Av = \lambda v\}\) es subespacio de \(\mathbb{R}^n\).',
  r'\(E_\lambda = Nu(A - \lambda I)\): \(A0 = \lambda 0\); si \(Au = \lambda u\), \(Av = \lambda v\), entonces \(A(u+v) = \lambda(u+v)\) y \(A(\alpha u) = \lambda(\alpha u)\).'),
 ('4', 'EV', r'\(B = \{u, v, w\}\) base: ¿es base \(\{2u - v + w,\ u + 3v,\ -v + 2w\}\)?', r'Coordenadas en columnas, \(\det = 13 \neq 0\): sí.'),
 ('5', 'TL', r'Definir \(T: M_2 \to \mathbb{R}\) epimorfismo cuyo núcleo contenga a las simétricas. ¿Es única?',
  r'\(\dim Nu = 4 - 1 = 3 = \dim\{\text{simétricas}\}\): \(Nu\) = simétricas. Una: \(T\begin{pmatrix}a&b\\c&d\end{pmatrix} = b - c\). No es única (sirve \(k(b - c)\), \(k \neq 0\)).'),
 ('6', 'AV', r'\(A = \begin{pmatrix}k-3&0&1\\0&1&0\\2&1&0\end{pmatrix}\). a) \(k\) para que \((1,0,1)\) sea autovector. b) ¿Diagonalizable? Diagonalizar.',
  r'a) \(Av = (k-2, 0, 2) = \lambda(1,0,1)\): \(\lambda = 2\), <b>\(k = 4\)</b>. b) Autovalores \(2, 1, -1\) distintos: sí. \(P\) con \((1,0,1), (-1,2,0), (-1,0,2)\) en columnas, \(D = \operatorname{diag}(2, 1, -1)\).'),
 ('7', 'PI', r'\(\operatorname{proy}_M(v)\), \(v = (0,0,2)\), \(M = \{x : \langle x, (-1,2,1)\rangle = 0\}\).', r'\(v - \frac{2}{6}(-1,2,1) = \left(\frac13, -\frac23, \frac53\right)\).'),
 ('8', 'TL', r'\(A_{EB} = \begin{pmatrix}2&1\\-1&3\end{pmatrix}\), \(B = \{(1,2), (1,1)\}\). a) \(A_{EE}\) y \(T(-2,4)\). b) Clasificar.',
  r'a) \(A_{EE} = C_{BE}A_{EB} = \begin{pmatrix}1&1\\2&1\end{pmatrix}\begin{pmatrix}2&1\\-1&3\end{pmatrix} = \begin{pmatrix}1&4\\3&5\end{pmatrix}\), \(T(-2,4) = (14, 14)\). b) \(\det = -7 \neq 0\): isomorfismo.'),
])

FIN('f2025-09', 'septiembre 2025', 'Con resolución oficial', [
 ('1', 'CON', r'Hipérbola con centro \((0,-1)\), vértice \((0,2)\), que pasa por \((3,4)\): ecuación general y asíntotas.',
  r'Vertical, \(a = 3\). \(\frac{25}{9} - \frac{9}{b^2} = 1\), \(b^2 = \frac{81}{16}\). \(-16x^2 + 9y^2 + 18y - 72 = 0\). Asíntotas \(y + 1 = \pm\frac43 x\).'),
 ('2', 'EV', r'\(S = \{x_1 = x_2\} \subset \mathbb{R}^4\), \(T = \operatorname{gen}\{(1,1,2,1), (2,3,-1,1)\}\): dimensión y base de \(S\), \(T\), \(S \cap T\).',
  r'\(S\): base \(\{(1,1,0,0), (0,0,1,0), (0,0,0,1)\}\), dim 3. \(T\): dim 2. \(S \cap T\): \(\alpha + 2\beta = \alpha + 3\beta \Rightarrow \beta = 0\): \(\operatorname{gen}\{(1,1,2,1)\}\), dim 1.'),
 ('3', 'TL', r'\(A_{BE} = \begin{pmatrix}k&-1&0\\3&-3k&1\\0&0&2\end{pmatrix}\), \(B = \{(2,0,0), (0,-1,0), (0,0,1)\}\). a) \(k\) con \(\dim Nu = 1\). b) Con \(k = -1\), ¿\((2,-2,0) \in Nu\)?',
  r'a) \(\det = 6(1 - k^2) = 0\): <b>\(k = \pm 1\)</b> (rango 2). b) \([(2,-2,0)]_B = (1, 2, 0)\), \(A(1,2,0) = (-3, 9, 0) \neq 0\): no.'),
 ('4', 'DEM', r'Con \(\dim V = \dim W\): \(T\) mono \(\iff T\) epi.',
  r'Teorema de la dimensión: \(\dim Nu + \dim Im = \dim V = \dim W\). Mono \(\iff \dim Nu = 0 \iff \dim Im = \dim W \iff\) epi.'),
 ('5', 'VF', r'a) \(S \cup T\) es subespacio si \(S, T\) lo son. b) Si \([v]_{B_1} = [v]_{B_2}\) entonces \(B_1 = B_2\).',
  r'a) <b>F</b>: dos rectas distintas; la suma de un vector de cada una sale de la unión. b) <b>F</b>: con \(v = 0\) las coordenadas son iguales en cualquier base.'),
 ('6', 'AV', r'\(T(X) = AX\), \(A = \begin{pmatrix}k&k+6&0\\0&0&k-2\\1&k+2&0\end{pmatrix}\). a) \(k\) para que no sea inyectiva. b) Con \(k = 2\), \(P\) y \(D\).',
  r'a) \(\det = -(k-2)^2(k+3)\): <b>\(k = 2\) o \(k = -3\)</b>. b) Autovalores 0 (doble, \(MG = 2\)) y 2: \(P = \begin{pmatrix}-4&0&2\\1&0&0\\0&1&1\end{pmatrix}\), \(D = \operatorname{diag}(0,0,2)\).'),
 ('7', 'AV', r'\(A \in \mathbb{R}^{3\times3}\): \(\{(1,0,1), (0,0,1)\}\) es base de las soluciones de \(AX = 0\) y 1 es autovalor. ¿Diagonalizable?',
  r'Las soluciones de \(AX = 0\) son \(E_0\): \(MG(0) = 2\). Con 1 también autovalor, \(MA(0) = 2\), \(MA(1) = 1 = MG(1)\). Sí.'),
 ('8', 'PI', r'Proyección de \(v = (2,0,4)\) sobre el espacio columna de \(A = \begin{pmatrix}1&1\\-1&1\\2&1\end{pmatrix}\).',
  r'Gram-Schmidt: \(u_1 = (1,-1,2)\), \(u_2 = (\frac23, \frac43, \frac13)\). \(P(v) = \left(\frac{17}{7}, -\frac17, \frac{26}{7}\right)\).'),
])

FIN('f2025-11', 'noviembre 2025', 'Con resolución oficial', [
 ('1', 'CON', r'Forma canónica y gráfico de \(4x^2 - y^2 - 16x - 2y + 11 = 0\).',
  r'\((x-2)^2 - \frac{(y+1)^2}{4} = 1\). Hipérbola horizontal, centro \((2,-1)\), \(a = 1\), \(b = 2\), \(c = \sqrt5\). Asíntotas \(y + 1 = \pm 2(x - 2)\).'),
 ('2', 'DEM', r'\(Nu(T)\) es subespacio (el enunciado dice «de \(W\)»: es de \(V\)).', r'Ver Demostraciones. Conviene aclarar en la hoja que \(Nu(T) \subseteq V\).'),
 ('3', 'DEM', r'Con \(\{u_1, u_2\}\) base ortogonal de \(S\), probar que \(T(v) = \frac{\langle v,u_1\rangle}{\langle u_1,u_1\rangle}u_1 + \frac{\langle v,u_2\rangle}{\langle u_2,u_2\rangle}u_2\) es lineal.',
  r'El producto interno es lineal en la primera variable: \(\langle v + w, u_i\rangle = \langle v,u_i\rangle + \langle w,u_i\rangle\) y \(\langle\alpha v, u_i\rangle = \alpha\langle v, u_i\rangle\). Separando, \(T(v + w) = T(v) + T(w)\) y \(T(\alpha v) = \alpha T(v)\).'),
 ('4', 'AV', r'Autovalores de \(B = P^{-1}AP\) con \(A = \begin{pmatrix}0&1\\2&1\end{pmatrix}\).', r'Semejantes: los de \(A\). \(\lambda^2 - \lambda - 2 = 0\): \(2\) y \(-1\).'),
 ('5', 'TL', r'Definir \(T:\mathbb{R}^2 \to \mathbb{R}^2\) con \(Nu = \operatorname{gen}\{(1,1)\}\) e \(Im = \operatorname{gen}\{(1,-1)\}\).',
  r'Por ejemplo la proyección sobre \(\operatorname{gen}\{(1,-1)\}\): \(T(x,y) = \left(\frac{x - y}{2}, \frac{y - x}{2}\right)\).'),
 ('6', 'AV', r'Base de autovectores y diagonalización de \(A = \begin{pmatrix}1&4&-3\\8&5&-6\\3&3&-3\end{pmatrix}\).',
  r'\(p(\lambda) = -\lambda(\lambda-6)(\lambda+3)\). \(E_{-3} = \operatorname{gen}\{(-1,1,0)\}\), \(E_0 = \operatorname{gen}\{(1,2,3)\}\), \(E_6 = \operatorname{gen}\{(1,2,1)\}\). \(P\) con esas columnas, \(D = \operatorname{diag}(-3, 0, 6)\).'),
 ('7', 'TL', r'¿Es isomorfismo \(T:\mathbb{R}^3 \to M_{2\times2}\), \(T(x_1,x_2,x_3) = \begin{pmatrix}x_1 - x_2&x_3 - x_2\\2x_1 + x_2&x_2 + 2x_3\end{pmatrix}\)?',
  r'No: \(\dim\mathbb{R}^3 = 3 \neq 4 = \dim M_{2\times2}\), no puede ser epi.'),
 ('8', 'TL', r'\(A_{BE} = \begin{pmatrix}9&3\\12&0\end{pmatrix}\), \(B = \{(-2,3), (-1,3)\}\). Hallar \(A_{EE}\) y \(T(-1,1)\).',
  r'\(A_{EE} = A_{BE}C_{BE}^{-1} = \begin{pmatrix}-6&-1\\-12&-4\end{pmatrix}\), \(T(-1,1) = (5, 8)\).'),
])

FIN('f2025-12', 'diciembre 2025', 'Con resolución oficial', [
 ('1', 'CON', r'Posición de la recta \(x - 2y + 2 = 0\) respecto de \(2x^2 + 2y^2 + 3x - 2 = 0\).',
  r'\((x + \frac34)^2 + y^2 = \frac{25}{16}\). Reemplazando \(y = \frac{x+2}{2}\): \(5x(x+2) = 0\). Secante en \((0,1)\) y \((-2,0)\).'),
 ('2', 'PI', r'Dimensión de \(\operatorname{gen}\{(1,1,2), (1,-1,0), (1,1,a)\}\) según \(a\); con dimensión 2, proyección de \((3,1,5)\).',
  r'\(\det = 4 - 2a\): dimensión 2 si \(a = 2\), 3 si no. Con \(a = 2\) los dos primeros son ortogonales: \(P = \left(\frac{10}{3}, \frac43, \frac{14}{3}\right)\).'),
 ('3', 'DEM', r'Las simétricas de orden 3 son subespacio de \(M_3\).', r'\(0^t = 0\); \((A + B)^t = A + B\); \((kA)^t = kA\).'),
 ('4', 'TL', r'\(T: P_3 \to M_2\), \(T(ax^3 + bx^2 + cx + d) = \begin{pmatrix}a - b&b - a\\c&2c\end{pmatrix}\). Núcleo e imagen.',
  r'\(Nu = \operatorname{gen}\{x^3 + x^2, 1\}\); \(Im = \operatorname{gen}\left\{\begin{pmatrix}1&-1\\0&0\end{pmatrix}, \begin{pmatrix}0&0\\1&2\end{pmatrix}\right\}\).'),
 ('5', 'TL', r'\(T(x,y,z) = (2x - y,\ z - 4y)\): matriz respecto de \(B_1 = \{(1,-1,1), (1,0,1), (-1,1,0)\}\) y \(B_2 = \{(1,-1), (1,1)\}\); imagen de \((2,-3,-1)\).',
  r'Columnas: \([T(b_j)]_{B_2}\). \(A = \begin{pmatrix}-1&\frac12&\frac12\\4&\frac32&-\frac72\end{pmatrix}\). \(T(2,-3,-1) = -2(1,-1) + 9(1,1) = (7, 11)\).'),
 ('6', 'AV', r'¿Es diagonalizable \(A = \begin{pmatrix}4&0&0\\-1&2&-4\\0&-1&2\end{pmatrix}\)?',
  r'\(p(\lambda) = -\lambda(\lambda - 4)^2\). \(A - 4I\) tiene rango 2: \(MG(4) = 1 \lt 2\). No es diagonalizable.'),
 ('7', 'AV', r'\(B \in M_3\) simétrica con \(\lambda = 1\), \(S(1) = \operatorname{gen}\{(1,0,-1)\}\), y \(\lambda = 0\), \(S(0) = \{x - z = 0\}\). Hallar \(B\).',
  r'\(B = \frac{uu^t}{u^tu}\) con \(u = (1,0,-1)\): \(B = \frac12\begin{pmatrix}1&0&-1\\0&0&0\\-1&0&1\end{pmatrix}\).'),
 ('8', 'DEM', r'\(\lambda\) autovalor \(\iff |A - \lambda I| = 0\).', r'Ver Demostraciones.'),
])

FIN('f2026-02', 'febrero 2026', 'Con resolución oficial', [
 ('1', 'CON', r'Forma canónica y gráfico de \(16x^2 + 9y^2 - 64x + 54y + 1 = 0\).',
  r'\(\frac{(x-2)^2}{9} + \frac{(y+3)^2}{16} = 1\). Elipse vertical, centro \((2,-3)\), \(a = 4\), \(b = 3\), \(c = \sqrt7\). Vértices \((2,1), (2,-7)\).'),
 ('2', 'DEM', r'\(Im(T)\) es subespacio de \(W\).', r'Ver Demostraciones.'),
 ('3', 'PI', r'Proyección de \(v = (2,-1,1)\) sobre el núcleo de \(T(x,y,z) = (-2x + 3y - 2z,\ y)\).',
  r'\(Nu = \operatorname{gen}\{(1,0,-1)\}\). \(P = \frac{1}{2}(1,0,-1) = \left(\frac12, 0, -\frac12\right)\).'),
 ('4', 'TL', r'\(T: P_2 \to P_2\), \(T[p] = p^{\prime}\). a) Lineal. b) ¿Monomorfismo?', r'a) Derivada de suma y de múltiplo. b) \(Nu\) = constantes: no.'),
 ('5', 'DEM', r'Semejantes tienen el mismo determinante.', r'Ver Demostraciones.'),
 ('6', 'AV', r'Autovalores de \(B = P^tAP\), \(A = \begin{pmatrix}1&2\\12&-1\end{pmatrix}\), \(P\) ortogonal.', r'\(P^t = P^{-1}\): semejantes. \(\lambda^2 - 25 = 0\): \(\pm 5\).'),
 ('7', 'AV', r'Diagonalización ortogonal de \(A = \begin{pmatrix}-2&6\\6&7\end{pmatrix}\).',
  r'\(\lambda^2 - 5\lambda - 50\): \(10\) y \(-5\). \(P = \frac{1}{\sqrt5}\begin{pmatrix}1&-2\\2&1\end{pmatrix}\), \(D = \operatorname{diag}(10, -5)\).'),
 ('8', 'TL', r'\(A_{EB} = \begin{pmatrix}3&1\\4&0\end{pmatrix}\), \(B = \{(-2,-1), (3,3)\}\). a) \([T(2,-3)]_E\). b) \(A_{EE}\).',
  r'b) \(A_{EE} = C_{BE}A_{EB} = \begin{pmatrix}6&-2\\9&-1\end{pmatrix}\). a) \(T(2,-3) = (18, 21)\).'),
])

FIN('f2026-03', 'marzo 2026', 'Con resolución oficial', [
 ('1', 'CON', r'Intersección de \((x+1)^2 + (y-3)^2 = 4\) y \(x^2 + 4y^2 + 2x - 24y + 21 = 0\).',
  r'La elipse es \(\frac{(x+1)^2}{16} + \frac{(y-3)^2}{4} = 1\). Restando: \(3(y-3)^2 = 12\), \(y = 5\) o \(y = 1\), y \(x = -1\). Puntos \((-1,5)\) y \((-1,1)\).'),
 ('2', 'PI', r'\(W = \{x + y - 2z = 0\}\), \(v = (1,0,1)\). a) Base de \(W^\perp\). b) Proyección de \(v\) sobre \(W\).',
  r'a) \(\{(1,1,-2)\}\). b) \(v - \frac{-1}{6}(1,1,-2) = \left(\frac76, \frac16, \frac23\right)\).'),
 ('3', 'TL', r'\(T:\mathbb{R}^2 \to \mathbb{R}^3\) con \(T(1,-1) = (3,-7,6)\) y \(T(2,1) = (3,-5,-3)\). Expresión analítica.',
  r'\(T(1,0) = (2,-4,1)\), \(T(0,1) = (-1,3,-5)\). \(T(x,y) = (2x - y,\ -4x + 3y,\ x - 5y)\).'),
 ('4', 'TL', r'¿Es isomorfismo \(T: P_2 \to \mathbb{R}^3\), \(T(ax^2 + bx + c) = (a + 2b + 2c,\ 2b - a,\ 2b + c)\)?', r'\(\det\begin{pmatrix}1&2&2\\-1&2&0\\0&2&1\end{pmatrix} = 0\): no.'),
 ('5', 'AV', r'\(A = \begin{pmatrix}-1&0&0\\2&2&0\\0&k&k-2\end{pmatrix}\): para los \(k\) sin inversa, ¿es diagonalizable? \(P\) y \(D\).',
  r'\(\det = -2(k-2) = 0\): \(k = 2\). Autovalores \(-1, 2, 0\) distintos: sí. \(P = \begin{pmatrix}-3&0&0\\2&1&0\\-4&1&1\end{pmatrix}\), \(D = \operatorname{diag}(-1,2,0)\).'),
 ('6', 'AV', r'\(B\) simétrica con autovalores 1, \(-1\), 2; \(S(1) = \operatorname{gen}\{(0,0,1)\}\), \(S(-1) = \operatorname{gen}\{(1,1,0)\}\). Base de \(S(2)\).',
  r'Simétrica: autovectores de autovalores distintos son ortogonales. \(S(2) = \operatorname{gen}\{(1,-1,0)\}\).'),
 ('7', 'VF', r'a) \(\{1 - 2x,\ 3x^2,\ 2x + x^2\}\) genera \(P_2\). b) \(A \in M_{3\times2}\) de una TL con núcleo \(\{0\}\) tiene rango 2.',
  r'a) <b>V</b>: \(\det \neq 0\) (vale \(-6\)). b) <b>V</b>.'),
 ('8', 'DEM', r'Todo conjunto ortonormal es LI.', r'Ver Demostraciones.'),
])

FIN('f2026-04', 'abril 2026', 'Con resolución oficial', [
 ('1', 'CON', r'Forma canónica y gráfico de \(x^2 - 9y^2 - 2x + 36y - 44 = 0\).',
  r'\(\frac{(x-1)^2}{9} - (y-2)^2 = 1\). Centro \((1,2)\), \(a = 3\), \(b = 1\), \(c = \sqrt{10}\). Vértices \((4,2), (-2,2)\); asíntotas \(y - 2 = \pm\frac13(x - 1)\).'),
 ('2', 'DEM', r'\(Nu(T)\) es subespacio de \(V\).', r'Ver Demostraciones.'),
 ('3', 'PI', r'Proyección de \(v = (-1,2,1)\) sobre la imagen de \(T(x,y) = (-2x + 3y,\ y,\ x)\).', r'\(P = \left(-\frac{9}{14}, \frac{13}{14}, \frac{12}{7}\right)\).'),
 ('4', 'TL', r'\(T(X) = AX\) en \(M_{2\times2}\) con \(A = \begin{pmatrix}2&1\\-1&0\end{pmatrix}\). a) Lineal. b) ¿Iso?', r'b) \(\det A = 1 \neq 0\): \(AX = 0 \Rightarrow X = 0\). Sí.'),
 ('5', 'DEM', r'Semejantes tienen los mismos autovalores.', r'Ver Demostraciones.'),
 ('6', 'AV', r'\(\det(P^tAP)\), \(A = \operatorname{diag}(2,3)\), \(P\) ortogonal.', r'\(\det A = 6\).'),
 ('7', 'AV', r'Diagonalización ortogonal de \(A = \begin{pmatrix}-11&8\\8&1\end{pmatrix}\).', r'Autovalores 5 y \(-15\). \(P = \frac{1}{\sqrt5}\begin{pmatrix}1&-2\\2&1\end{pmatrix}\), \(D = \operatorname{diag}(5,-15)\).'),
 ('8', 'TL', r'\(A_{E_3B} = \begin{pmatrix}2&-1&-3\\3&1&1\end{pmatrix}\), \(B = \{(1,-2), (2,0)\}\). a) \(A_{E_3E_2}\). b) \(T(1,2,-1)\).',
  r'a) \(C_{BE}A = \begin{pmatrix}8&1&-1\\-4&2&6\end{pmatrix}\). b) \((11, -6)\).'),
])

FIN('f2026-05', 'mayo 2026', 'Con resolución oficial', [
 ('1', 'CON', r'Circunferencia por \((2,5)\), \((3,-2)\), \((-4,-3)\).', r'Centro \((-1,1)\), \(r = 5\): \((x+1)^2 + (y-1)^2 = 25\).'),
 ('2', 'DEM', r'La intersección de dos subespacios es subespacio.', r'Ver Demostraciones.'),
 ('3', 'EV', r'\(\{u, v, w\}\) LI: ¿\(\{u - 2v + w,\ u + v,\ u - v\}\) es LI?', r'El sistema da \(c_1 = 0\) (coeficiente de \(w\)), y después \(c_2 = c_3 = 0\): LI.'),
 ('4', 'EV', r'\(S = \operatorname{gen}\{1 + x^2,\ 1 - x + x^2,\ 1 + x + x^2\}\). a) Ecuación. b) Dimensión y base. c) Un vector de \(S\).',
  r'\(1 + x + x^2 = 2(1 + x^2) - (1 - x + x^2)\). a) \(S = \{a + bx + cx^2 : a = c\}\). b) dim 2, base \(\{1 + x^2, x\}\). c) \(1 + x^2\).'),
 ('5', 'TL', r'\(A_{BE} = \begin{pmatrix}\alpha&-1&0\\3&-3\alpha&1\\0&0&2\end{pmatrix}\), \(B = \{(2,0,0), (0,-1,0), (0,0,1)\}\). a) \(\alpha\) con \(\dim Nu = 1\). b) \(\alpha = -1\): ¿\((-4,-2,0) \in Nu\)?',
  r'a) \(\alpha = \pm 1\). b) \([v]_B = (-2, 2, 0)\), \(A(-2,2,0) = (0,0,0)\): sí.'),
 ('6', 'DEM', r'Valores posibles del determinante de una matriz ortogonal.', r'\(\pm 1\). Ver Demostraciones.'),
 ('7', 'VF', r'a) \(T:\mathbb{R}^4 \to \mathbb{R}^3\) con imagen \(\mathbb{R}^3\) es inyectiva. b) \(\lambda\) autovalor ⇒ \((A - \lambda I)X = 0\) solo tiene la trivial.',
  r'a) <b>F</b>: \(\dim Nu = 1\). b) <b>F</b>: es al revés, tiene soluciones no triviales (los autovectores).'),
 ('8', 'AV', r'\(A = \begin{pmatrix}1&-1&-1\\-1&1&-1\\2&2&k\end{pmatrix}\). a) \((1,-1,0)\) es autovector de 2. b) ¿Diagonalizable con \(k = 4\)?',
  r'a) \(Av = (2,-2,0) = 2v\). b) \(p(\lambda) = -(\lambda - 2)^3\), \(MG(2) = 2 \lt 3\): no.'),
])

FIN('f2026-06', 'junio 2026', 'Con resolución oficial', [
 ('1', 'CON', r'Forma canónica y gráfico de \(25x^2 + 9y^2 - 100x + 36y - 89 = 0\).',
  r'\(\frac{(x-2)^2}{9} + \frac{(y+2)^2}{25} = 1\). Elipse vertical, centro \((2,-2)\), \(a = 5\), \(b = 3\), \(c = 4\). Vértices \((2,3), (2,-7)\), focos \((2,2), (2,-6)\).'),
 ('2', 'DEM', r'\(Im(T)\) es subespacio de \(W\).', r'Ver Demostraciones.'),
 ('3', 'PI', r'Proyección de \(v = (-1,2,1)\) sobre el núcleo de \(T(x,y,z) = (x - 2y + z,\ 2x - 4y + 2z)\).', r'\(Nu = \{x - 2y + z = 0\}\). \(P = \left(-\frac13, \frac23, \frac53\right)\).'),
 ('4', 'TL', r'\(T[p] = p^{\prime}\) en \(P_2\). a) Lineal. b) ¿Iso?', r'b) No: el núcleo son las constantes.'),
 ('5', 'VF', r'Semejantes tienen los mismos autovectores.', r'<b>F</b>. Ver «V/F: semejantes tienen los mismos autovectores» en Demostraciones.'),
 ('6', 'AV', r'\(\det\big((P^tAP)^{-1}\big)\), \(A = \begin{pmatrix}4&-1\\1&3\end{pmatrix}\), \(P\) ortogonal.', r'\(\det A = 13\): \(\frac{1}{13}\).'),
 ('7', 'AV', r'Diagonalización de \(A = \begin{pmatrix}-1&8\\4&3\end{pmatrix}\).', r'Autovalores 7 y \(-5\); \(P = \begin{pmatrix}1&-2\\1&1\end{pmatrix}\), \(D = \operatorname{diag}(7,-5)\).'),
 ('8', 'AV', r'\(T(1,3) = (2,6)\), \(T(-3,1) = (3,-1)\). a) \(A_B\) en base de autovectores. b) \(A_E\).',
  r'a) \(B = \{(1,3), (-3,1)\}\), \(A_B = \operatorname{diag}(2,-1)\). b) \(A_E = PA_BP^{-1} = \begin{pmatrix}-\frac{7}{10}&\frac{9}{10}\\\frac{9}{10}&\frac{17}{10}\end{pmatrix}\).'),
])

FIN('f2026-07', 'julio 2026', 'Con resolución oficial', [
 ('1', 'CON', r'Forma canónica y gráfico de \(9x^2 - 18x - 16y^2 - 128y - 103 = 0\).',
  r'\(\frac{(y+4)^2}{9} - \frac{(x-1)^2}{16} = 1\). Hipérbola vertical, centro \((1,-4)\), \(a = 3\), \(b = 4\), \(c = 5\). Vértices \((1,-1), (1,-7)\), focos \((1,1), (1,-9)\), asíntotas \(y + 4 = \pm\frac34(x - 1)\).'),
 ('2', 'DEM', r'\(Nu(T)\) es subespacio de \(V\).', r'Ver Demostraciones.'),
 ('3', 'PI', r'\(S = \{x + 5y - 2z = 0,\ 2x + y - z = 0\}\). BON de \(S^\perp\).',
  r'\(S^\perp = \operatorname{gen}\{(1,5,-2), (2,1,-1)\}\). Gram-Schmidt: \((1,5,-2)\), \((17,-5,-4)\). BON \(\left\{\frac{(1,5,-2)}{\sqrt{30}}, \frac{(17,-5,-4)}{\sqrt{330}}\right\}\).'),
 ('4', 'TL', r'\(T: P_3 \to M_2\), \(T(ax^3 + bx^2 + cx + d) = \begin{pmatrix}b+c+d&b+c+d\\c+d&d\end{pmatrix}\). Bases de \(Nu\) e \(Im\).',
  r'\(Nu = \operatorname{gen}\{x^3\}\). \(Im = \operatorname{gen}\left\{\begin{pmatrix}1&1\\0&0\end{pmatrix}, \begin{pmatrix}1&1\\1&0\end{pmatrix}, \begin{pmatrix}1&1\\1&1\end{pmatrix}\right\}\).'),
 ('5', 'TL', r'\(T:\mathbb{R}^2 \to \mathbb{R}^3\) con \((0,-3) \in Nu\) e \(Im = \{x - 2y = 0,\ y + z = 0\}\).', r'\(Im = \operatorname{gen}\{(2,1,-1)\}\). \(T(x,y) = x(2,1,-1) = (2x, x, -x)\).'),
 ('6', 'TL', r'\(A_{EE^{\prime}} = \begin{pmatrix}1&-1\\k&-2\\-3&3\end{pmatrix}\): \(k\) para que \(T\) sea monomorfismo.', r'Mono \(\iff\) rango 2 \(\iff\) columnas no proporcionales: falla solo con \(k = 2\). <b>\(k \neq 2\)</b>.'),
 ('7', 'AV', r'\(A = \begin{pmatrix}k&-1&0\\-k&2&-k\\0&-1&k\end{pmatrix}\): ¿diagonalizable para \(k = 0\) y \(k = 1\)?', r'\(k = 0\): autovalores 0 (doble, \(MG = 2\)) y 2: sí. \(k = 1\): 0, 1, 3 distintos: sí.'),
 ('8', 'VF', r'a) \(S = \{x = z,\ y = t\}\), \(T = \operatorname{gen}\{(1,0,1,0), (0,0,0,1)\}\): \(\dim(S \cap T) = 2\). b) \(A\) inversible ⇒ 0 es autovalor.',
  r'a) <b>F</b>: \((a,0,a,b) \in S \Rightarrow b = 0\), dimensión 1. b) <b>F</b>: es al revés, inversible ⇒ 0 no es autovalor.'),
])

FIN('f2026-08', 'agosto 2026', 'Con resolución oficial', [
 ('1', 'CON', r'Forma canónica y gráfico de \(4x^2 - 9y^2 - 8x - 36y - 68 = 0\).',
  r'\(4(x-1)^2 - 9(y+2)^2 = 36\), \(\frac{(x-1)^2}{9} - \frac{(y+2)^2}{4} = 1\). Centro \((1,-2)\), \(a = 3\), \(b = 2\), \(c = \sqrt{13}\). Vértices \((4,-2), (-2,-2)\), asíntotas \(y + 2 = \pm\frac23(x - 1)\).'),
 ('2', 'EV', r'\(T:\mathbb{R}^n \to \mathbb{R}\) lineal: ¿\(S = \{v : T(v) = 1\}\) es subespacio?', r'No: \(T(0) = 0 \neq 1\), el nulo no está.'),
 ('3', 'PI', r'Proyección de \(v = (1,-1,2)\) sobre la imagen de \(T(x,y) = (2x + y,\ 3y,\ x)\).', r'\(P = \left(\frac{35}{23}, -\frac{27}{23}, \frac{22}{23}\right)\).'),
 ('4', 'TL', r'Definir \(T:\mathbb{R}^3 \to \mathbb{R}^3\) con \(Nu = \{x - 2y + z = 0\}\).', r'Una posible: \(T(x,y,z) = (x - 2y + z,\ 0,\ 0)\).'),
 ('5', 'EV', r'\(B = \{u,v,w\}\) base. a) \(C = \{2u - v + w,\ v + w,\ u - v + 3w\}\) es base. b) \((x)_C\) con \(x = 4u - 4v + 6w\).', r'a) Solo la trivial: LI, base. b) \((x)_C = (1, -1, 2)\).'),
 ('6', 'DEM', r'Semejantes tienen los mismos autovalores.', r'Ver Demostraciones.'),
 ('7', 'AV', r'Diagonalizar \(A = \begin{pmatrix}7&1\\3&5\end{pmatrix}\).', r'\(\lambda^2 - 12\lambda + 32\): 8 y 4. \(P = \begin{pmatrix}1&1\\1&-3\end{pmatrix}\), \(D = \operatorname{diag}(8,4)\).'),
 ('8', 'TL', r'8.1: \(A_{EB} = \begin{pmatrix}3&1\\1&0\end{pmatrix}\), \(B = \{(1,-1), (2,3)\}\): \(A_{EE}\). 8.2: \(T(1,2) = (1,2)\), \(T(-2,1) = (2,-1)\): ¿qué movimiento es? \(A_B\).',
  r'8.1: \(A_{EE} = \begin{pmatrix}5&1\\0&-1\end{pmatrix}\). 8.2: reflexión respecto de \(y = 2x\); \(A_B = \operatorname{diag}(1,-1)\).'),
])

FIN('f2026-09', 'septiembre 2026', 'Con resolución oficial', [
 ('1', 'CON', r'\(5x^2 + 3y^2 + 30x - 6y - 27 = 0\): forma canónica, gráfico y un punto.',
  r'\(\frac{(x+3)^2}{15} + \frac{(y-1)^2}{25} = 1\). Elipse vertical, centro \((-3,1)\), \(a = 5\), \(b = \sqrt{15}\), \(c = \sqrt{10}\). Un punto: \((-3, 6)\).'),
 ('2', 'EV', r'En \(M_{3\times3}\): a) triangulares; b) simétricas. ¿Son subespacios?', r'a) No (superior + inferior). b) Sí.'),
 ('3', 'EV', r'\(k\) para que \(w = (-4,3,k) \in \operatorname{gen}\{(1,-1,2), (5,-4,-7), (-3,1,0)\}\).', r'\(\det = -28 \neq 0\): los tres generan \(\mathbb{R}^3\). <b>Para todo \(k\).</b>'),
 ('4', 'DEM', r'Ortonormal ⇒ LI.', r'Ver Demostraciones.'),
 ('5', 'TL', r'\(T: P_2 \to \mathbb{R}^2\), \(T(ax^2 + bx + c) = (a - c,\ b - c)\). Bases de \(Nu\) e \(Im\).', r'\(Nu = \operatorname{gen}\{x^2 + x + 1\}\); \(Im = \mathbb{R}^2\), base canónica.'),
 ('6', 'TL', r'\(A_{BB^{\prime}} = \begin{pmatrix}-1&1&1\\0&2&0\end{pmatrix}\), \(B = \{(-1,2,0), (1,0,1), (0,1,0)\}\), \(B^{\prime} = \{(-1,1), (2,-1)\}\). \(k\) con \((1, 2k+1, 0) \in Nu\).',
  r'\([v]_B = (-1, 0, 2k + 3)\); \(A[v]_B = (2k + 4, 0) = 0\): <b>\(k = -2\)</b>.'),
 ('7', 'AV', r'\(A = \begin{pmatrix}0&1&1\\1&0&1\\1&1&0\end{pmatrix}\): autovalores y diagonalización ortogonal.',
  r'\(-(\lambda+1)^2(\lambda - 2)\). \(E_{-1}\): Gram-Schmidt a \((-1,1,0), (-1,-1,2)\). \(E_2 = \operatorname{gen}\{(1,1,1)\}\). \(D = \operatorname{diag}(-1,-1,2)\).'),
 ('8', 'VF', r'a) \(3 + x + 2x^2 \in \operatorname{gen}\{1 + x^2, 1 - x + x^2, 1 + x + x^2\}\). b) \(\dim Nu(T) > 1 \Rightarrow T\) isomorfismo.', r'a) <b>F</b>: el generado es \(\{a = c\}\) y \(3 \neq 2\). b) <b>F</b>.'),
])
