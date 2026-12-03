/* content5.js — "Qué saber": lista de lo que hay que saber hacer para el final, con práctica por punto.
   Cada punto tiene:
     id   identificador (se guarda el progreso con él)
     s    lo que hay que saber hacer
     ref  tarjetas de teoría relacionadas
     tab  pestaña con un simulador o material relacionado (opcional)
     p    formas de practicar; en cada práctica se elige una al azar:
          'g:nombre'   pregunta generada con datos nuevos (ver PRACT en app.js)
          'qz:Tema'    pregunta del banco de quizzes de ese tema
          'cs:Título'  caso de "¿qué estructura usaría?"
          'rec:i'      función recursiva i del simulacro (REC_EX)
          {q, a}       pregunta para responder de memoria y comparar con la respuesta modelo */
DATA.saber = [
{ id:'casos', t:'Preguntas de caso: ¿qué estructura usaría?', prio:'alta', freq:'8 de 8 finales · 20 preguntas, un cuarto del examen', items:[
  { id:'cs-elegir', s:'Saber elegir una estructura a partir de las operaciones que piden (buscar, insertar, eliminar, listar ordenado, procesar por orden de llegada) y justificarla con el costo de cada operación.', tab:'casos',
    p:['cs:*', 'cs:*', 'qz:Casos'] },
  { id:'cs-descartar', s:'Saber descartar las otras opciones y explicar por qué no sirven.', tab:'casos',
    p:['g:casoNo', 'g:casoNo'] },
  { id:'cs-pila', s:'Saber reconocer cuándo el problema pide una pila (deshacer, invertir, último en entrar primero en salir) y que deshacer + rehacer se hace con dos pilas.', ref:['pila'],
    p:['cs:Deshacer y rehacer', 'cs:Deshacer en un editor', 'g:undo', 'g:undo', 'g:pila'] },
  { id:'cs-cola', s:'Saber reconocer cuándo el problema pide una cola (mensajes, impresiones o turnos por orden de llegada).', ref:['cola'],
    p:['cs:Cola de impresión', 'cs:Mensajería instantánea', 'g:cola'] },
  { id:'cs-hash-orden', s:'Saber cuándo alcanza con una tabla hash (solo buscar por código) y cuándo no, porque además piden un listado ordenado: AVL si está en memoria, B+ si está en disco.', ref:['hash-ej', 'avl-abb', 'b-var'],
    p:['cs:Inventario por código', 'cs:Catálogo en memoria con listado ordenado', 'cs:El mismo catálogo, pero en disco', 'cs:Gestor de usuarios por DNI'] },
  { id:'cs-disco', s:'Saber distinguir si el problema está en memoria o en disco y qué cambia en la elección (en disco manda la cantidad de accesos: árbol B o B+).', ref:['arbol-b'],
    p:['cs:Base de datos en disco', 'cs:Registros de estudiantes en disco', 'cs:El mismo catálogo, pero en disco'] }
]},
{ id:'complejidad', t:'Complejidad', prio:'alta', freq:'8 de 8 finales · T(n) explícito en 4', items:[
  { id:'x-eficiencia', s:'Saber qué es la eficiencia de un algoritmo y qué es un "paso".', ref:['eficiencia'],
    p:[{ q:'¿Qué se entiende por eficiencia de un algoritmo? ¿Qué es un paso al calcular T(n)?', a:'La eficiencia es la cantidad de recursos (tiempo y memoria) que usa el algoritmo en función del tamaño <i>n</i> de la entrada. El costo temporal se mide con <b>T(n)</b>, la cantidad de pasos, donde un <b>paso</b> es una operación cuyo tiempo no depende de <i>n</i>: una asignación, una comparación, una operación aritmética o el acceso a un elemento.' }] },
  { id:'x-teorico', s:'Saber por qué el análisis teórico es más útil que medir el tiempo en una computadora.', ref:['emp-teo'],
    p:[{ q:'¿Por qué el análisis de complejidad resulta más útil que medir el tiempo de ejecución de un programa en una computadora determinada? (Julio 2026)', a:'Porque el tiempo medido depende de la máquina, del lenguaje, del compilador y de la carga del sistema: el mismo algoritmo da tiempos distintos en otra computadora. El análisis teórico cuenta pasos en función de <i>n</i>, así que <b>no depende del hardware</b>, <b>no hace falta implementar</b> el algoritmo, permite <b>comparar</b> dos algoritmos de forma justa y <b>predecir</b> cómo crece el tiempo cuando <i>n</i> es grande. Lo empírico, en cambio, solo vale para los casos que se probaron.' }] },
  { id:'x-ordenes', s:'Saber qué significan O(1), O(log n), O(n), O(n log n), O(n²) y O(2ⁿ), y ordenarlos de menor a mayor.', ref:['bigo'], tab:'complejidad',
    p:['g:ordenar', 'g:ordenar', 'qz:Complejidad'] },
  { id:'x-constantes', s:'Saber que O(n) le gana a O(n²) solo para n grande, y por qué las constantes se ignoran.', ref:['bigo'],
    p:[{ q:'El algoritmo A es O(n) y el B es O(n²). ¿A siempre es más rápido que B, para cualquier tamaño de entrada? (Agosto 2026)', a:'<b>No.</b> La notación O describe cómo crece el tiempo cuando <i>n</i> es grande e ignora las constantes. Si A hace 1000n pasos y B hace n², con n &lt; 1000 B es más rápido. Lo que se garantiza es que existe un <i>n</i> a partir del cual A es siempre más rápido. Por eso O(n/2), O(n + 4) y O(1000n) son todos O(n): las constantes no cambian la forma en que crece.' }, 'g:ordenar'] },
  { id:'x-simple', s:'Saber calcular T(n) de un bucle simple y de bucles separados (uno después del otro).', tab:'complejidad',
    p:['g:loop:lin sec paso2', 'g:pasos:lin sec paso2'] },
  { id:'x-anidados', s:'Saber calcular T(n) de bucles anidados.', tab:'complejidad',
    p:['g:loop:doble cubo modelo', 'g:pasos:doble modelo'] },
  { id:'x-tri', s:'Saber calcular T(n) cuando el bucle interno depende de i (j ≤ i da 1 + 2 + … + n = n(n+1)/2, que es O(n²)).', tab:'complejidad',
    p:['g:loop:tri tri2', 'g:pasos:tri tri2', 'g:pasos:tri tri2'] },
  { id:'x-log', s:'Saber reconocer un bucle logarítmico: la variable se duplica o se divide a la mitad en cada vuelta.', tab:'complejidad',
    p:['g:loop:log logdiv nlogn', 'g:pasos:log logdiv nlogn'] },
  { id:'x-fib', s:'Saber plantear el T(n) de una función recursiva y llegar al orden. Fibonacci recursivo es O(2ⁿ) y el iterativo O(n) (valía 5 puntos y se sacó 0).', ref:['rec-costo'],
    p:['g:fib', 'g:fib', { q:'Escriba una función que calcule F(n) de Fibonacci y analice su complejidad: T(n), orden y justificación. (Final corregido, 5 pts)', a:'<b>Recursiva:</b><pre><code>func fib(n int) int {\n    if n &lt;= 1 { return n }\n    return fib(n-1) + fib(n-2)\n}</code></pre><b>T(n) = T(n−1) + T(n−2) + c</b>, con T(0) = T(1) = c. Cada llamado genera dos llamados más, así que el árbol de llamadas casi se duplica en cada nivel y tiene unos <i>n</i> niveles: <b>O(2ⁿ)</b>. Recalcula muchas veces los mismos valores.<br><b>Iterativa:</b><pre><code>func fib(n int) int {\n    a, b := 0, 1\n    for i := 0; i &lt; n; i++ { a, b = b, a+b }\n    return a\n}</code></pre>Un ciclo de <i>n</i> vueltas con pasos constantes: <b>T(n) = c·n + d → O(n)</b>. Por eso conviene la iterativa.' }] }
]},
{ id:'recursion', t:'Recursión', prio:'alta', freq:'8 de 8 finales · casi siempre "diseñe una función recursiva que cuente…"', items:[
  { id:'r-base', s:'Saber identificar el caso base y el caso recursivo de una función.', ref:['recursion', 'rec-struct'],
    p:['qz:Recursión', { q:'¿Qué es el caso base y qué es el caso recursivo? ¿Qué pasa si falta el caso base?', a:'El <b>caso base</b> es la situación que se resuelve directamente, sin volver a llamar a la función (en listas y árboles: la estructura vacía). El <b>caso recursivo</b> resuelve el problema llamando a la misma función con un problema más chico (el resto de la lista, cada subárbol) y combinando el resultado. Sin caso base, o si el llamado no achica el problema, la recursión no termina y se desborda la pila de llamadas.' }] },
  { id:'r-lista', s:'Saber escribir funciones recursivas sobre una lista enlazada: contar elementos, contar los pares, sumar.', ref:['rec-struct'],
    p:['rec:0', 'rec:1', 'rec:5'] },
  { id:'r-arbol', s:'Saber escribir funciones recursivas sobre un árbol: contar nodos, contar hojas, calcular la altura.', ref:['rec-struct'],
    p:['rec:2', 'rec:3', 'rec:4'] },
  { id:'r-costo', s:'Saber dar la complejidad de esas funciones (todas visitan cada elemento una vez: O(n)).', ref:['rec-costo'],
    p:['g:recO', 'g:recO'] },
  { id:'r-iter', s:'Saber comparar la versión recursiva con la iterativa.', ref:['abb-busqueda'],
    p:[{ q:'Compare una solución recursiva con una iterativa del mismo problema (por ejemplo, la búsqueda en un ABB).', a:'Las dos tienen el <b>mismo orden de tiempo</b> (en el ABB, O(h): O(log n) si está balanceado y O(n) si degeneró). La <b>recursiva</b> es más corta y sigue la definición recursiva de la estructura, pero cada llamado ocupa lugar en la pila de llamadas: usa O(h) de memoria extra y puede desbordarse si la recursión es muy profunda. La <b>iterativa</b> usa O(1) de memoria extra y no tiene ese riesgo, a cambio de un código algo menos directo.' }] }
]},
{ id:'arboles', t:'ABB y AVL', prio:'alta', freq:'8 de 8 finales · AVL aparece en todos', items:[
  { id:'a-prop', s:'Saber qué propiedad cumple un ABB.', ref:['abb'],
    p:[{ q:'¿Qué propiedad debe cumplir un árbol binario de búsqueda?', a:'Para <b>cada</b> nodo, todas las claves de su subárbol izquierdo son menores que la del nodo y todas las de su subárbol derecho son mayores (no se repiten claves). Por eso el recorrido inorden da las claves ordenadas y buscar cuesta O(h): en cada nodo se descarta un subárbol.' }, 'qz:ABB y AVL'] },
  { id:'a-construir', s:'Saber construir un ABB a partir de una secuencia de números.', tab:'arboles',
    p:['g:abbPadre', 'g:abbPadre'] },
  { id:'a-altura', s:'Saber calcular la altura del árbol y la profundidad de un nodo.', ref:['arboles'], tab:'arboles',
    p:['g:abbAlt', 'g:abbAlt', 'g:nodosmax'] },
  { id:'a-recorridos', s:'Saber hacer los recorridos preorden, inorden y postorden.', ref:['recorridos'], tab:'arboles',
    p:['g:recorrido', 'g:recorrido'] },
  { id:'a-deducir', s:'Saber deducir a qué recorrido corresponde una lista de nodos dada.', ref:['recorridos'],
    p:['g:deducir', 'g:deducir'] },
  { id:'a-aplic', s:'Saber una aplicación de cada recorrido.', ref:['recorridos'],
    p:[{ q:'Dé una aplicación práctica de cada recorrido: preorden, inorden y postorden. (Julio 2026)', a:'<b>Preorden</b> (raíz primero): copiar o guardar el árbol para reconstruirlo igual, porque cada padre aparece antes que sus hijos. <b>Inorden</b>: en un ABB da las claves ordenadas de menor a mayor (listados ordenados). <b>Postorden</b> (raíz al final): liberar o eliminar el árbol, porque se borran los hijos antes que el padre; también evaluar un árbol de expresión, que calcula los operandos antes del operador.' }] },
  { id:'a-busqueda', s:'Saber escribir la búsqueda en un ABB recursiva e iterativa y compararlas (valía 20 puntos en marzo).', ref:['abb-busqueda'],
    p:[{ q:'Escriba la búsqueda de una clave en un ABB en forma recursiva y en forma iterativa, y compárelas. (Septiembre P7 = Marzo P4)', a:'<pre><code>func buscar(a *Nodo, k int) bool {      // recursiva\n    if a == nil { return false }\n    if k == a.dato { return true }\n    if k &lt; a.dato { return buscar(a.izq, k) }\n    return buscar(a.der, k)\n}\n\nfunc buscarIt(a *Nodo, k int) bool {    // iterativa\n    for a != nil {\n        if k == a.dato { return true }\n        if k &lt; a.dato { a = a.izq } else { a = a.der }\n    }\n    return false\n}</code></pre>Las dos recorren un solo camino desde la raíz: <b>O(h)</b>, O(log n) si el árbol está balanceado y O(n) si degeneró en una lista. La recursiva usa O(h) de memoria en la pila de llamadas; la iterativa, O(1).' }] },
  { id:'a-degenera', s:'Saber qué pasa cuando un ABB se desbalancea: degenera en una lista y las operaciones pasan a O(n).', ref:['avl-abb'],
    p:['cs:Vuelos: ABB desbalanceado', 'g:degenera'] },
  { id:'a-avl', s:'Saber qué es un AVL y qué es el factor de balance.', ref:['avl'],
    p:[{ q:'¿Qué es un árbol AVL? ¿Qué es el factor de equilibrio?', a:'Un AVL es un ABB que además está <b>balanceado en altura</b>: en cada nodo, las alturas de los subárboles izquierdo y derecho difieren a lo sumo en 1. El <b>factor de equilibrio</b> de un nodo es esa diferencia (en esta guía, altura derecha − altura izquierda) y en un AVL siempre vale −1, 0 o +1. Si una inserción o eliminación lo lleva a ±2, se corrige con rotaciones. Así la altura queda en O(log n).' }] },
  { id:'a-esavl', s:'Saber decidir si un árbol dibujado es AVL.', ref:['avl'], tab:'arboles',
    p:['g:esavl', 'g:esavl'] },
  { id:'a-rot', s:'Saber insertar en un AVL aplicando las rotaciones simples y dobles.', ref:['avl-rot'], tab:'arboles',
    p:['g:rot', 'g:avlins', 'g:avlins'] },
  { id:'a-comparar', s:'Saber comparar ABB y AVL: propiedad, altura, costo de las operaciones y cuándo conviene cada uno.', ref:['avl-abb'],
    p:[{ q:'Compare un ABB y un AVL: propiedad, altura que pueden alcanzar, costo de buscar, insertar y eliminar, y cuándo conviene cada uno. (Agosto 2026)', a:'<b>Propiedad:</b> el ABB solo exige el orden (izquierda menor, derecha mayor); el AVL exige además que en cada nodo las alturas de los subárboles difieran en 1 como máximo. <b>Altura:</b> el ABB puede llegar a n − 1 (si se insertan las claves ordenadas queda una lista); el AVL queda en O(log n). <b>Costo:</b> en el ABB buscar, insertar y eliminar son O(h), o sea O(n) en el peor caso; en el AVL son O(log n) siempre, más el costo constante de las rotaciones. <b>Cuándo:</b> el ABB alcanza si los datos llegan desordenados y se quiere algo simple; el AVL conviene cuando las búsquedas son frecuentes y se necesita garantizar el peor caso.' }, 'qz:ABB y AVL'] }
]},
{ id:'grafos', t:'Grafos', prio:'alta', freq:'8 de 8 finales · siempre representación + BFS o Dijkstra', items:[
  { id:'g-modelar', s:'Saber modelar un problema real como grafo: qué son los vértices, qué son las aristas y si tienen peso o dirección.', ref:['grafo'],
    p:[{ q:'Una empresa de logística quiere analizar las rutas entre sus centros de distribución. ¿Cómo modelaría el problema? (Agosto 2026)', a:'Como un <b>grafo</b>: cada centro de distribución es un <b>vértice</b> y cada ruta entre dos centros es una <b>arista</b>. Si las rutas se pueden recorrer en los dos sentidos, el grafo es <b>no dirigido</b>; si alguna es de un solo sentido, es dirigido. Si cada ruta tiene una distancia o un costo, el grafo es <b>ponderado</b> y ese valor es el peso de la arista.' }] },
  { id:'g-denso', s:'Saber distinguir un grafo denso de uno disperso.', ref:['grafo-repr'],
    p:['g:denso', 'g:denso'] },
  { id:'g-repr', s:'Saber cuándo conviene matriz de adyacencia y cuándo lista de adyacencia, justificando con memoria y con el costo de "¿son adyacentes?".', ref:['grafo-repr'], tab:'grafos',
    p:['g:matriz', 'cs:Red con miles de nodos y pocas conexiones', { q:'Compare la matriz de adyacencia con la lista de adyacencia: memoria, costo de saber si dos vértices son adyacentes y costo de recorrer los vecinos.', a:'<b>Matriz</b> (n × n): ocupa <b>O(n²)</b> sin importar cuántas aristas haya; saber si u y v son adyacentes es <b>O(1)</b>; recorrer los vecinos de un vértice es O(n). Conviene en grafos <b>densos</b>. <b>Lista</b> (un arreglo de n listas): ocupa <b>O(n + m)</b>; saber si son adyacentes es <b>O(grado(u))</b>; recorrer los vecinos es O(grado). Conviene en grafos <b>dispersos</b>, como una red con miles de nodos y pocas conexiones cada uno.' }] },
  { id:'g-bfs', s:'Saber usar BFS para saber si existe un camino y para encontrar el de menos conexiones.', ref:['bfs-dfs'], tab:'grafos',
    p:['g:bfs', 'g:saltos', 'cs:Camino con menos conexiones'] },
  { id:'g-dijkstra', s:'Saber usar Dijkstra cuando las aristas tienen distancias y se pide el camino más corto.', ref:['dijkstra'], tab:'grafos',
    p:['g:dijkstra', 'g:dijkstra', 'cs:Camino de menor distancia'] },
  { id:'g-dfs', s:'Saber recorrer con DFS y en qué se diferencia de BFS.', ref:['bfs-dfs'], tab:'grafos',
    p:['g:dfs', { q:'¿En qué se diferencian BFS y DFS? ¿Cuál sirve para el camino con menos conexiones?', a:'<b>BFS</b> (en anchura) usa una <b>cola</b>: visita primero todos los vecinos del origen, después los vecinos de esos, y así por niveles. Por eso encuentra el camino con <b>menos aristas</b> en un grafo sin pesos. <b>DFS</b> (en profundidad) usa una <b>pila</b> o recursión: avanza por un camino hasta no poder seguir y retrocede. Sirve para saber si hay camino, detectar ciclos o recorrer todo, pero no da el camino más corto. Los dos cuestan O(n + m) con lista de adyacencia.' }] },
  { id:'g-props', s:'Si sobra tiempo: saber qué es un grafo conexo y uno hamiltoniano (apareció solo 2 veces).', ref:['grafo'], tab:'grafos',
    p:[{ q:'¿Qué es un grafo conexo? ¿Qué es un camino hamiltoniano?', a:'Un grafo no dirigido es <b>conexo</b> si existe un camino entre cualquier par de vértices (en uno dirigido se habla de fuertemente conexo cuando hay camino en los dos sentidos). Un <b>camino hamiltoniano</b> pasa por <b>todos los vértices exactamente una vez</b>; si además vuelve al inicio es un ciclo hamiltoniano. No confundir con euleriano, que pasa por todas las <b>aristas</b> una vez.' }] }
]},
{ id:'hash', t:'Tablas hash', prio:'alta', freq:'7 de 8 finales · colisiones y factor de carga casi siempre', items:[
  { id:'h-funcion', s:'Saber qué es una función hash y calcular la posición de una clave.', ref:['hash'], tab:'hash',
    p:['g:hashpos', 'g:hashpos', 'qz:Hash'] },
  { id:'h-colision', s:'Saber qué es una colisión y por qué se produce.', ref:['colisiones'],
    p:[{ q:'¿Qué es una colisión en una tabla hash y por qué se produce?', a:'Una colisión ocurre cuando <b>dos claves distintas</b> dan la <b>misma posición</b> al aplicarles la función hash. Es inevitable porque hay muchas más claves posibles que posiciones en la tabla: la función no puede asignar una posición distinta a cada clave. Una buena función reparte las claves de forma uniforme para que haya pocas, pero siempre hay que tener una técnica para resolverlas.' }] },
  { id:'h-carga', s:'Saber qué es el factor de carga, cómo afecta al rendimiento y qué se hace si crece mucho (rehashing).', ref:['carga'],
    p:['g:carga', { q:'¿Qué relación hay entre el factor de carga y el rendimiento de una tabla hash? ¿Qué pasa si aumenta mucho? (Agosto 2026)', a:'El factor de carga es <b>α = n / m</b> (elementos guardados sobre tamaño de la tabla). Cuanto más alto, más colisiones y más largas las búsquedas: con encadenamiento cada lista tiene en promedio α elementos; con direccionamiento abierto las secuencias de sondeo se alargan muy rápido cuando α se acerca a 1, y con α = 1 la tabla está llena. Si α crece mucho, las operaciones dejan de ser O(1) y tienden a O(n). Solución: <b>redimensionar</b> (rehashing), crear una tabla más grande, típicamente del doble y de tamaño primo, y reinsertar todas las claves; se suele hacer al superar α ≈ 0,7.' }] },
  { id:'h-tecnicas', s:'Saber las técnicas para resolver colisiones (encadenamiento, sondeo lineal, cuadrático y doble hash) con una ventaja y una desventaja de cada una.', ref:['colisiones'], tab:'hash',
    p:['g:probe', 'g:probe', { q:'Describa sondeo lineal, sondeo cuadrático y doble hash, con una ventaja y una desventaja de cada uno. (Julio 2026)', a:'<b>Sondeo lineal</b>: si la posición h está ocupada, prueba h+1, h+2, … Ventaja: simple y aprovecha la caché. Desventaja: <b>agrupamiento primario</b>, se forman bloques de posiciones ocupadas que alargan las búsquedas.<br><b>Sondeo cuadrático</b>: prueba h+1², h+2², h+3², … Ventaja: reduce el agrupamiento primario. Desventaja: puede no recorrer toda la tabla (conviene tamaño primo y α ≤ 0,5) y tiene agrupamiento secundario.<br><b>Doble hash</b>: prueba h₁(k) + i·h₂(k) con una segunda función. Ventaja: cada clave tiene su propio salto y casi no hay agrupamientos. Desventaja: calcula dos funciones y h₂ nunca puede dar 0.<br><b>Encadenamiento</b>: cada posición guarda una lista de las claves que caen ahí. Ventaja: la tabla nunca se llena y borrar es simple. Desventaja: memoria extra para los punteros.' }] },
  { id:'h-orden', s:'Saber por qué una tabla hash no sirve si se necesita un listado ordenado.', ref:['hash-ej'],
    p:['cs:Catálogo en memoria con listado ordenado', { q:'Un catálogo necesita buscar por código y además obtener un listado ordenado por código. ¿Sirve una tabla hash?', a:'Para buscar sí (O(1) promedio), pero la función hash <b>dispersa</b> las claves a propósito, así que la tabla no guarda ningún orden: para listar habría que copiar todo y ordenar, O(n log n) cada vez. Conviene un <b>AVL</b> si todo está en memoria (buscar, insertar y eliminar en O(log n) y el inorden da el listado ordenado en O(n)) o un <b>B+</b> si está en disco (las hojas enlazadas permiten recorrer en orden).' }] }
]},
{ id:'tad', t:'TAD', prio:'media', freq:'7 de 8 finales', items:[
  { id:'t-que', s:'Saber qué es un TAD.', ref:['tad'],
    p:['qz:TAD y lineales', { q:'¿Qué es un tipo abstracto de datos (TAD)?', a:'Un TAD es un tipo definido por <b>sus valores y las operaciones</b> que se pueden hacer con ellos, independientemente de cómo se implementa. Quien lo usa solo conoce qué hace cada operación (la especificación), no cómo está hecha. Eso permite cambiar la implementación (por ejemplo, de arreglo a nodos) sin cambiar el código que lo usa.' }] },
  { id:'t-espec', s:'Saber qué va en la especificación (operaciones, pre y poscondiciones, axiomas) y qué queda para la implementación.', ref:['tad-espec'],
    p:[{ q:'Se desea implementar el TAD Pila. ¿Qué información debe incluir su especificación y qué aspectos corresponden exclusivamente a la implementación? (Julio 2026)', a:'<b>Especificación</b> (el qué): el nombre del TAD y su parámetro formal, las operaciones con su sintaxis (nombre, tipos de entrada y salida) clasificadas en generadores, observadores y otras, las <b>precondiciones y poscondiciones</b> (por ejemplo, tope requiere que la pila no esté vacía), los <b>axiomas</b> que describen el comportamiento (tope(apilar(p, x)) = x) y la igualdad observacional. <b>Implementación</b> (el cómo): la estructura interna (arreglo o nodos), los algoritmos de cada operación, el manejo de memoria y la complejidad que resulta de esas decisiones.' }] },
  { id:'t-impl', s:'Saber dar dos implementaciones de un TAD (pila, lista) y compararlas.', ref:['lista', 'pila'],
    p:[{ q:'Mencione dos estructuras para implementar el TAD Lista y compárelas en acceso a una posición, inserción y eliminación. (Agosto 2026)', a:'<b>Arreglo</b> (o arreglo dinámico): acceder a la posición i es <b>O(1)</b>; insertar o eliminar en el medio es <b>O(n)</b> porque hay que correr los elementos; al final es O(1) (amortizado si se redimensiona). <b>Lista enlazada</b> (nodos): acceder a la posición i es <b>O(n)</b> porque hay que recorrer desde el inicio; insertar o eliminar es <b>O(1) una vez que se tiene el nodo</b>, pero llegar a él cuesta O(n); en el inicio es O(1). El arreglo conviene si se accede mucho por posición; la lista, si se inserta y elimina mucho y el tamaño varía.' }] }
]},
{ id:'lineales', t:'Pila, cola y lista', prio:'media', freq:'7 de 8 finales · la base ya la manejás', items:[
  { id:'l-arreglo-nodos', s:'Saber comparar la implementación con arreglo y con nodos: memoria, tamaño fijo y costo de las operaciones.', ref:['pila'],
    p:[{ q:'Ventajas y desventajas de implementar una pila con arreglo frente a una pila con nodos. (Final corregido)', a:'<b>Arreglo:</b> memoria contigua y sin punteros extra, implementación simple, tamaño con el índice del tope en O(1); pero el <b>tamaño es fijo</b>, se puede llenar (o hay que redimensionar copiando todo) y si se reserva de más se desperdicia memoria. <b>Nodos:</b> crece y se achica sin límite, usa la memoria justa para los elementos que hay; pero cada elemento ocupa un puntero extra, la memoria no es contigua y hay que manejar punteros. En los dos casos apilar, desapilar y tope son <b>O(1)</b>.' }, 'g:pila'] },
  { id:'l-casos', s:'Saber un caso en el que conviene cada implementación.', ref:['pila'],
    p:[{ q:'Dé un caso en el que convenga la pila con arreglo y otro en el que convenga la pila con nodos. Justifique.', a:'<b>Arreglo:</b> cuando se conoce de antemano el máximo de elementos, por ejemplo un historial de deshacer limitado a las últimas 50 acciones, o la evaluación de una expresión de largo conocido: no se desperdicia memoria y es más simple y rápido. <b>Nodos:</b> cuando no se sabe cuántos elementos va a haber y puede crecer mucho, por ejemplo una pila de pedidos o un deshacer sin límite: no se llena nunca y ocupa solo lo necesario.' }] },
  { id:'l-acceso', s:'Saber comparar arreglo y lista enlazada para acceder a una posición (O(1) contra O(n)) y para insertar o eliminar en el medio.', ref:['lista'],
    p:['g:acceso', 'g:acceso'] },
  { id:'l-longitud', s:'Saber qué hace falta para que longitud sea O(1): guardar un contador.', ref:['pila', 'cola'],
    p:[{ q:'¿Qué condición hace falta para que la operación longitud de una pila o una cola sea de orden constante?', a:'Guardar un <b>contador</b> con la cantidad de elementos dentro de la estructura, que se incrementa al apilar o encolar y se decrementa al desapilar o desencolar. Así longitud solo devuelve ese valor: O(1). Si no se guarda, hay que recorrer todos los nodos contando: O(n). (Con arreglo, el índice del tope ya cumple esa función.)' }, 'g:cola'] }
]},
{ id:'arbolb', t:'Árboles B y B+', prio:'media', freq:'5 de 8 finales · casi siempre "¿por qué para disco?"', items:[
  { id:'b-disco', s:'Saber por qué B y B+ se usan para datos en disco: poca altura, pocos accesos a disco.', ref:['arbol-b'],
    p:['cs:Base de datos en disco', { q:'Justifique por qué los árboles B son más eficientes que un ABB para almacenar datos en disco.', a:'En disco, lo que cuesta es cada <b>acceso</b> (miles de veces más lento que la memoria). Un nodo de un árbol B ocupa un bloque de disco y guarda <b>muchas claves</b>, así que el árbol es muy ancho y muy <b>bajo</b>: con millones de registros tiene 3 o 4 niveles, o sea 3 o 4 lecturas por búsqueda. Un ABB guarda una clave por nodo: aun balanceado tiene unos log₂ n niveles (unos 20 con un millón) y si se desbalancea puede tener n. Además el B se mantiene <b>siempre balanceado</b> (todas las hojas al mismo nivel) con divisiones y fusiones locales.' }] },
  { id:'b-orden', s:'Saber qué significa orden m y cuál es la cantidad mínima y máxima de claves e hijos por nodo.', ref:['arbol-b'],
    p:['g:bm', 'g:bm', 'g:bm'] },
  { id:'b-ops', s:'Saber qué es la división (split) al insertar y qué son el préstamo y la fusión al eliminar.', ref:['arbol-b'],
    p:[{ q:'¿Qué ocurre en un árbol B al insertar en un nodo lleno y al eliminar de un nodo que queda por debajo del mínimo? (Final corregido)', a:'<b>Inserción:</b> siempre se inserta en una hoja, en orden. Si el nodo pasa a tener m claves (una más que el máximo), se <b>divide</b>: la clave del medio <b>sube al padre</b> y las demás quedan repartidas en dos nodos. Si el padre también se llena, se divide a su vez, y si se divide la raíz, el árbol crece un nivel hacia arriba.<br><b>Eliminación:</b> si la clave está en un nodo interno se reemplaza por su predecesor o sucesor y se borra de la hoja. Si el nodo queda con menos del mínimo (⌈m/2⌉ − 1), se <b>pide prestada</b> una clave a un hermano que tenga de sobra (pasando por el padre); si ningún hermano puede prestar, se <b>fusiona</b> con un hermano bajando la clave separadora del padre. Si la raíz queda vacía, el árbol pierde un nivel.' }] },
  { id:'b-mas', s:'Saber en qué se diferencia el B+: los datos solo en las hojas y las hojas enlazadas, que permiten recorrer en orden.', ref:['b-var'],
    p:['qz:Árbol B', { q:'¿En qué se diferencia un árbol B+ de un árbol B y por qué se prefiere en bases de datos?', a:'En el <b>B+</b> todos los datos (o los punteros a los registros) están en las <b>hojas</b>; los nodos internos solo tienen copias de claves que guían la búsqueda, así que entran más claves por nodo y el árbol es más bajo. Además las <b>hojas están enlazadas</b> en orden, lo que permite recorrer todo ordenado o hacer búsquedas por rango sin volver a subir por el árbol. Por eso es la estructura típica de los índices de bases de datos y de sistemas de archivos.' }] }
]}
];
