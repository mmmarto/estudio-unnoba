/* content7.js — "Qué saber": lista de lo que hay que saber para el final, con práctica por punto.
   Grupos ordenados por cuántos de los 4 finales los tomaron. Cada punto tiene:
     id   identificador (se guarda el progreso con él)
     s    lo que hay que saber
     ref  tarjetas de teoría relacionadas (de Teoría o de Más temas)
     des  bloque de la pestaña Desarrollo relacionado (opcional)
     p    formas de practicar; en cada práctica se elige una al azar:
          'card:id'  una pregunta real de esa tarjeta, para responder de memoria y comparar con lo que tiene que aparecer y la respuesta modelo
          'qr:id'    una pregunta del banco de quizzes de esa tarjeta (se corrige sola)
          'des:id'   la sección entera de la pestaña Desarrollo, para escribir en papel
          {q, a}     pregunta para responder de memoria y comparar con la respuesta modelo */
DATA.saber = [
{ id:'memoria', t:'Memoria y caché', prio:'alta', freq:'4 de 4 finales · la sección que nunca falta', items:[
  { id:'m-acceso', s:'Saber los cuatro métodos de acceso a memoria (secuencial, directo, aleatorio y asociativo) con un ejemplo de cada uno.', ref:['acceso'],
    p:['card:acceso', 'qr:acceso', 'qr:acceso'] },
  { id:'m-directo', s:'Saber diferenciar el acceso directo del aleatorio, que es el error que más circula.', ref:['acceso'],
    p:['qr:acceso', { q:'¿En qué se diferencia el acceso directo del acceso aleatorio? Dé un ejemplo de cada uno.', a:'En el <b>directo</b> se salta a una zona cercana al dato (por su dirección) y después se hace una <b>búsqueda secuencial</b> dentro de esa zona, así que el tiempo de acceso <b>varía</b>. Ejemplo: el disco. En el <b>aleatorio</b> cada posición tiene una dirección única y cableada y se llega a ella <b>en un tiempo constante</b>, sin importar lo que se haya accedido antes. Ejemplo: la memoria principal (RAM).' }] },
  { id:'m-cache', s:'Saber qué es la memoria caché, para qué está y dónde se encuentra cada nivel (L1, L2 y L3).', ref:['cache_que'],
    p:['card:cache_que', 'qr:cache_que', 'qr:cache_que'] },
  { id:'m-lectura', s:'Saber qué pasa en una lectura con acierto y con falla de caché (en la falla se trae un bloque entero).', ref:['escritura', 'cache_que'],
    p:['qr:escritura', { q:'¿Cómo es una lectura en la memoria caché? ¿Qué pasa en un acierto y qué pasa en una falla?', a:'La CPU pide una dirección y primero se busca en la caché. <b>Acierto:</b> la palabra está en la caché y se entrega directamente a la CPU, rápido. <b>Falla:</b> no está; se trae de la memoria principal el <b>bloque</b> entero que contiene esa palabra, se guarda en una línea de la caché (si no hay lugar, se reemplaza otra según el algoritmo de reemplazo) y se entrega la palabra a la CPU. Entre la CPU y la caché se mueven palabras; entre la caché y la memoria principal, bloques (por la localidad espacial).' }] },
  { id:'m-politicas', s:'Saber las dos políticas de escritura, inmediata (write-through) y posterior (write-back), con la ventaja y la desventaja de cada una y sin cruzarlas.', ref:['escritura'],
    p:['card:escritura', 'qr:escritura', { q:'¿Cuáles son las políticas de escritura de la memoria caché? Indique ventaja y desventaja de cada una.', a:'<b>Escritura inmediata (write-through):</b> cada escritura se hace en la caché <b>y</b> en la memoria principal a la vez. Ventaja: la memoria principal siempre está actualizada. Desventaja: mucho tráfico en el bus y escrituras lentas.<br><b>Escritura posterior (write-back):</b> se escribe <b>solo en la caché</b> y se marca la línea con un bit de modificado; la memoria principal se actualiza recién cuando esa línea se reemplaza. Ventaja: menos tráfico. Desventaja: durante un tiempo la memoria principal tiene un valor viejo (riesgo de incoherencia, por ejemplo con E/S o con otros procesadores).<br>Ojo: la filmina de multiprocesadores las tiene cruzadas, y no son protocolos de coherencia.' }] },
  { id:'m-principal', s:'Saber las diferencias entre la memoria principal (DRAM) y la caché (SRAM): tecnología, velocidad, costo, tamaño y lugar.', ref:['cache_vs_principal', 'ram_rom'],
    p:['card:cache_vs_principal', 'qr:cache_vs_principal', 'qr:ram_rom'] },
  { id:'m-tipos', s:'Saber los tipos de caché: por nivel, unificada o dividida, lógica o física y por función de mapeo.', ref:['cache_tipos'],
    p:['card:cache_tipos', 'qr:cache_tipos'] },
  { id:'m-reemplazo', s:'Saber los algoritmos de reemplazo (LRU, FIFO, LFU y aleatorio) y en qué se diferencian LRU, FIFO y LFU.', ref:['reemplazo'],
    p:['card:reemplazo', 'qr:reemplazo', 'qr:reemplazo', { q:'Un bloque entró a la caché hace mucho pero se usa todo el tiempo. ¿Lo sacaría FIFO? ¿Y LRU? ¿Y LFU? ¿Por qué?', a:'<b>FIFO sí</b> lo puede sacar, porque solo mira cuándo <b>entró</b>: es el más viejo. <b>LRU no</b>, porque mira cuándo se usó <b>por última vez</b>, y se usó recién. <b>LFU tampoco</b>, porque mira <b>cuántas veces</b> se usó, y se usa mucho. Por eso FIFO es el más simple pero el que peor aprovecha la localidad temporal.' }] },
  { id:'m-localidad', s:'Saber el principio de localidad temporal y espacial, con un ejemplo de cada uno y cómo lo aprovecha la caché.', ref:['localidad'],
    p:['card:localidad', 'qr:localidad', 'qr:localidad'] },
  { id:'m-mapeo', s:'Saber las funciones de mapeo (directo, asociativo y por conjuntos) y qué es el thrashing. Solo apareció en una línea de los finales, pero da puntos en «tipos de caché».', ref:['mapeo'],
    p:['card:mapeo', 'qr:mapeo', 'qr:mapeo'] },
  { id:'m-des', s:'Saber escribir la sección completa de memoria como en el final: qué es la caché, niveles, diferencias con la principal, tipos, lectura y escritura; y métodos de acceso, localidad y reemplazo.', des:'d_cache',
    p:['des:d_cache', 'des:d_acceso'] }
]},
{ id:'coherencia', t:'Coherencia de caché', prio:'alta', freq:'4 de 4 finales · casi siempre pegada a otra pregunta (multiprocesador, memoria o escritura)', items:[
  { id:'co-problema', s:'Saber explicar el problema de coherencia de caché con un ejemplo de dos procesadores.', ref:['coherencia'],
    p:['card:coherencia', 'qr:coherencia', { q:'¿Qué es el problema de coherencia de caché? Explíquelo con un ejemplo.', a:'En un multiprocesador cada procesador tiene su propia caché, así que puede haber <b>varias copias del mismo dato</b> en distintas cachés y en la memoria principal. Si un procesador <b>modifica</b> su copia, las demás quedan <b>desactualizadas</b> y los procesadores tienen una visión inconsistente de la memoria. Ejemplo: P1 y P2 leen X = 5 y lo guardan en sus cachés; P1 escribe X = 8 en la suya; si P2 vuelve a leer X de su caché, obtiene 5, un valor viejo. Con escritura posterior el problema se agrava, porque ni siquiera la memoria principal tiene el valor nuevo.' }] },
  { id:'co-sw-hw', s:'Saber las dos soluciones, por software y por hardware, y la ventaja y desventaja de cada una.', ref:['coherencia'],
    p:['qr:coherencia', { q:'¿Cómo se resuelve el problema de coherencia de caché? Compare la solución por software con la de hardware.', a:'<b>Software:</b> el compilador y el sistema operativo detectan los datos que pueden causar problemas y los marcan como <b>no cacheables</b>. Se decide en tiempo de compilación. Ventaja: no hace falta hardware extra. Desventaja: es <b>conservador</b>, porque deja de cachear datos que no siempre darían problema, y aprovecha mal la caché.<br><b>Hardware:</b> el problema se detecta <b>dinámicamente</b>, en tiempo de ejecución, solo cuando realmente ocurre. Ventajas: es transparente para el programador y más eficiente. Desventaja: necesita hardware adicional. Los protocolos por hardware son los de <b>directorio</b> y los de <b>vigilancia (snoopy)</b>, como MESI.' }] },
  { id:'co-protocolos', s:'Saber que los protocolos de coherencia son directorio y snoopy (vigilancia del bus), y que write-through y write-back no lo son.', ref:['coherencia'],
    p:['qr:coherencia', { q:'¿Qué protocolos de coherencia de caché existen? ¿Write-through y write-back son protocolos de coherencia?', a:'<b>Directorio:</b> un controlador central guarda en un directorio qué caché tiene copia de cada línea y manda las invalidaciones o actualizaciones. Es <b>centralizado</b> y escala mejor a muchos procesadores. <b>Snoopy (vigilancia):</b> cada controlador de caché <b>vigila el bus</b> y reacciona a lo que hacen los demás (invalida o actualiza su copia). Es <b>distribuido</b> y queda bien en un SMP con bus compartido. MESI es el protocolo snoopy de invalidación más conocido.<br><b>No:</b> write-through y write-back son <b>políticas de escritura</b>, no protocolos de coherencia (error que circula en el banco de preguntas).' }] },
  { id:'co-mesi', s:'Saber los cuatro estados de MESI y qué significa cada uno.', ref:['mesi'],
    p:['card:mesi', 'qr:mesi', 'qr:mesi'] },
  { id:'co-trans', s:'Saber las transiciones de MESI: en una falla de lectura la línea queda en E si nadie más la tiene o en S si otra caché la tiene; al escribir queda en M y las demás copias pasan a I.', ref:['mesi'],
    p:['qr:mesi', { q:'Tres procesadores, ninguno tiene el dato X. P1 lee X, después P2 lee X y después P2 escribe X. ¿En qué estado MESI queda X en cada caché después de cada paso?', a:'<b>P1 lee:</b> nadie más lo tiene → en P1 queda <b>E</b> (exclusivo, limpio).<br><b>P2 lee:</b> P1 lo tiene → P1 pasa a <b>S</b> y P2 queda en <b>S</b> (compartido).<br><b>P2 escribe:</b> P2 pasa a <b>M</b> (modificado, solo acá) y la copia de P1 se <b>invalida</b> → P1 en <b>I</b>. P3 nunca lo tuvo (I). La memoria principal queda desactualizada hasta que la línea de P2 se reemplace o alguien la pida.' }] },
  { id:'co-des', s:'Saber escribir la respuesta completa de coherencia: el problema, cómo se resuelve y MESI.', des:'d_coherencia',
    p:['des:d_coherencia'] }
]},
{ id:'es', t:'Entrada / salida y DMA', prio:'alta', freq:'3 de 4 finales · el DMA sale casi siempre', items:[
  { id:'es-func', s:'Saber las cinco funciones del módulo de E/S y por qué hace falta un módulo entre el bus y los periféricos.', ref:['es_funciones'],
    p:['card:es_funciones', 'qr:es_funciones'] },
  { id:'es-tipos', s:'Saber las tres técnicas de E/S (programada, por interrupciones y DMA) con la ventaja o desventaja de cada una.', ref:['es_tipos'],
    p:['card:es_tipos', 'qr:es_tipos', { q:'¿Qué problema tiene la E/S programada que resuelve la E/S por interrupciones? ¿Y qué problema sigue teniendo la de interrupciones que resuelve el DMA?', a:'En la <b>E/S programada</b> la CPU da la orden y se queda <b>esperando y consultando</b> el estado del módulo (polling): pierde mucho tiempo porque los periféricos son lentos. Con <b>interrupciones</b> la CPU sigue con otra cosa y el módulo la <b>interrumpe</b> cuando está listo; pero la CPU todavía tiene que <b>mover cada palabra</b> entre el módulo y la memoria. El <b>DMA</b> resuelve eso: un módulo aparte transfiere el <b>bloque entero</b> entre la memoria y el periférico sin pasar por la CPU, y la interrumpe una sola vez, al final.' }] },
  { id:'es-dma', s:'Saber qué es el DMA y nombrar todas sus partes: registro de direcciones, contador de datos, registro de datos y lógica de control.', ref:['dma'],
    p:['card:dma', 'qr:dma', { q:'Describa las partes que conforman un DMA.', a:'<b>Registro de direcciones:</b> la dirección de memoria donde se lee o escribe; se incrementa en cada palabra. <b>Registro contador de datos:</b> cuántas palabras faltan; se decrementa y al llegar a cero termina la transferencia. <b>Registro de datos:</b> guarda la palabra que se está transfiriendo. <b>Lógica de control:</b> maneja las líneas de pedido y concesión del bus, la señal de lectura o escritura y la de interrupción. Nombrar solo los registros es la respuesta incompleta que circula.' }] },
  { id:'es-dma-func', s:'Saber cómo funciona el DMA: la CPU lo configura, el DMA roba ciclos de bus para transferir y avisa con una interrupción al final. Y que no es una interrupción.', ref:['dma', 'interrupcion'],
    p:['qr:dma', { q:'Explique el funcionamiento del DMA. ¿En qué se diferencia el robo de ciclo de una interrupción?', a:'<b>1.</b> La CPU le pasa al DMA si es lectura o escritura, la dirección del periférico, la dirección inicial de memoria y la cantidad de palabras, y sigue con lo suyo. <b>2.</b> El DMA transfiere el bloque palabra por palabra directamente entre el periférico y la memoria, usando el bus del sistema: para cada palabra <b>roba un ciclo de bus</b>. <b>3.</b> Al terminar, interrumpe a la CPU <b>una sola vez</b>.<br>En el robo de ciclo la CPU solo hace una <b>pausa de un ciclo de bus</b>: no guarda contexto ni ejecuta ninguna rutina. En una interrupción, en cambio, la CPU guarda el contexto (PC y registros) y salta a la rutina de servicio.' }] },
  { id:'es-dma-donde', s:'Saber dónde se encuentra el DMA y a través de qué se comunica con los demás dispositivos.', ref:['dma'],
    p:['qr:dma', { q:'¿Dónde se encuentra el Acceso Directo a Memoria (DMA) y a través de qué se comunica con los demás dispositivos?', a:'El DMA es un <b>módulo adicional conectado al bus del sistema</b>, entre la memoria y los módulos de E/S (puede estar en la placa, en el chipset o integrado en el controlador del periférico). Se comunica con la memoria y la CPU <b>a través del bus del sistema</b> (datos, direcciones y control) y usa las <b>líneas de control</b> para pedir y recibir el bus, indicar lectura o escritura e interrumpir a la CPU. Con los periféricos se comunica directamente o a través de sus módulos de E/S.' }] },
  { id:'es-int', s:'Saber los pasos del procesamiento de una interrupción (sirve para contrastarla con el DMA).', ref:['interrupcion'],
    p:['card:interrupcion', 'qr:interrupcion'] },
  { id:'es-dca', s:'Saber qué es el DCA (acceso directo a caché) y que mejora solo la salida.', ref:['dca'],
    p:['card:dca', 'qr:dca'] },
  { id:'es-des', s:'Saber escribir la sección completa de E/S: funciones, técnicas y DMA.', des:'d_es',
    p:['des:d_es'] }
]},
{ id:'harvard', t:'Harvard y Von Neumann', prio:'alta', freq:'2 de 4 finales · siempre como sección de 3 preguntas', items:[
  { id:'h-dibujo', s:'Saber explicar y dibujar la arquitectura Harvard: dos memorias separadas, instrucciones en ROM o flash y datos en RAM, cada una con su bus.', ref:['harvard'],
    p:['card:harvard', 'qr:harvard', { q:'En la arquitectura Harvard, ¿qué memorias hay, qué guarda cada una, de qué tipo es y cómo se conectan con la CPU?', a:'Hay <b>dos memorias físicamente separadas</b>: la <b>memoria de instrucciones</b>, no volátil (<b>ROM o flash</b>), que guarda el programa, y la <b>memoria de datos</b>, de lectura y escritura (<b>RAM</b>). Cada una se conecta a la CPU (unidad de control, ALU y registros) por <b>su propio bus</b>. No hay una «memoria principal» única: eso es Von Neumann, y la filmina lo copia mal.' }] },
  { id:'h-dif', s:'Saber las diferencias con Von Neumann: memoria, buses y uso (propósito general contra propósito específico).', ref:['vn_vs_harvard'],
    p:['card:vn_vs_harvard', 'qr:vn_vs_harvard'] },
  { id:'h-vent', s:'Saber las ventajas de Harvard en el ciclo de ejecución, y un inconveniente.', ref:['harvard_ventajas'],
    p:['card:harvard_ventajas', 'qr:harvard_ventajas'] },
  { id:'h-vn', s:'Saber las partes de Von Neumann (CPU, memoria y E/S) y cómo se comunican (bus del sistema: datos, direcciones y control).', ref:['vn'],
    p:['card:vn', 'qr:vn'] },
  { id:'h-cuello', s:'Saber qué es el cuello de botella de Von Neumann y por qué Harvard lo reduce.', ref:['vn', 'harvard_ventajas'],
    p:[{ q:'¿Qué es el cuello de botella de Von Neumann? ¿Por qué la arquitectura Harvard lo reduce?', a:'En Von Neumann las instrucciones y los datos están en <b>la misma memoria</b> y viajan por <b>el mismo bus</b>, así que la CPU no puede traer una instrucción y leer o escribir un dato al mismo tiempo: tiene que hacerlo de a uno. Como la CPU es mucho más rápida que la memoria, ese camino único limita el rendimiento. En Harvard hay <b>dos memorias y dos buses</b>, así que la captación de la siguiente instrucción y el acceso a los operandos pueden <b>solaparse</b>: hay más ancho de banda y menos espera.' }, 'qr:harvard_ventajas'] },
  { id:'h-des', s:'Saber escribir la sección completa: modelo y dibujo de Harvard, diferencias con Von Neumann y ventajas en el ciclo.', des:'d_harvard',
    p:['des:d_harvard'] }
]},
{ id:'mp', t:'Multiprocesador y multicomputador', prio:'alta', freq:'2 de 4 finales', items:[
  { id:'mp-que', s:'Saber qué es un multiprocesador simétrico (SMP): características y ventajas.', ref:['mp_que'],
    p:['card:mp_que', 'qr:mp_que'] },
  { id:'mp-mem', s:'Saber cómo acceden a memoria los procesadores (UMA y NUMA) y que la segunda mitad de esa pregunta es la coherencia de caché.', ref:['mp_memoria', 'coherencia'],
    p:['card:mp_memoria', 'qr:mp_memoria', { q:'¿Qué diferencia hay entre UMA y NUMA?', a:'En los dos los procesadores comparten la memoria y tienen un único espacio de direcciones. En <b>UMA</b> (acceso uniforme) todos tardan <b>lo mismo</b> en acceder a cualquier posición de memoria: es el caso del SMP con bus compartido. En <b>NUMA</b> (acceso no uniforme) la memoria está repartida entre los nodos y el tiempo de acceso <b>depende de la región</b>: la memoria local es más rápida que la de otro nodo. Si además mantiene la coherencia entre cachés se llama <b>CC-NUMA</b>.' }] },
  { id:'mp-mc', s:'Saber las diferencias entre multiprocesador y multicomputador (clúster): memoria compartida contra memoria propia de cada nodo y mensajes por red.', ref:['mp_vs_mc'],
    p:['card:mp_vs_mc', 'qr:mp_vs_mc'] },
  { id:'mp-flynn', s:'Saber la taxonomía de Flynn (SISD, SIMD, MISD y MIMD) con un ejemplo de cada una. No salió, pero sirve para ubicar el multiprocesador y la GPU.', ref:['flynn'],
    p:['card:flynn', 'qr:flynn', 'qr:flynn'] },
  { id:'mp-des', s:'Saber escribir la sección completa de multiprocesador: qué es, cómo accede a memoria, el problema de la caché y las diferencias con un multicomputador.', des:'d_mp',
    p:['des:d_mp'] }
]},
{ id:'bus', t:'Bus', prio:'alta', freq:'2 de 4 finales', items:[
  { id:'b-que', s:'Saber qué es un bus y los tres buses: datos, direcciones y control (con ejemplos de señales de control).', ref:['bus_que'],
    p:['card:bus_que', 'qr:bus_que'] },
  { id:'b-ancho', s:'Saber qué es el ancho del bus de direcciones y del de datos, en qué influye cada uno y hacer la cuenta de 2ⁿ.', ref:['bus_ancho'],
    p:['card:bus_ancho', 'qr:bus_ancho', { q:'Un procesador tiene un bus de direcciones de 32 líneas y un bus de datos de 64 bits. ¿Cuánta memoria puede direccionar (si cada dirección es un byte)? ¿En qué influye el ancho del bus de datos?', a:'Con 32 líneas hay <b>2³² = 4.294.967.296</b> direcciones distintas: <b>4 GiB</b> de memoria como máximo. El ancho del bus de <b>direcciones</b> define la <b>capacidad máxima de memoria</b>, no la velocidad. El de <b>datos</b> (64 bits = 8 bytes por acceso) define cuántos bits se mueven en cada transferencia: influye en cuántos accesos hacen falta por instrucción y, por lo tanto, en el <b>rendimiento</b>.' }] },
  { id:'b-p2p', s:'Saber las tres características de la conexión punto a punto (conexiones directas sin arbitraje, protocolo en capas y datos en paquetes) y un ejemplo (PCIe).', ref:['bus_p2p'],
    p:['card:bus_p2p', 'qr:bus_p2p'] },
  { id:'b-des', s:'Saber escribir la sección completa de bus: qué es, los 3 buses, el ancho y la conexión punto a punto.', des:'d_bus',
    p:['des:d_bus'] }
]},
{ id:'gpu', t:'GPU', prio:'alta', freq:'2 de 4 finales · siempre «desarrolle sobre GPU»', items:[
  { id:'g-cpu', s:'Saber las diferencias entre una CPU multiprocesador y una GPU: propósito general contra específico, pocos núcleos potentes contra miles simples, latencia contra rendimiento.', ref:['cpu_gpu'],
    p:['card:cpu_gpu', 'qr:cpu_gpu'] },
  { id:'g-estr', s:'Saber bajar la arquitectura de la GPU por niveles: PCIe, GigaThread, GPC, SM y cores CUDA, más la L2 y los controladores de memoria; y que los hilos van en warps de 32.', ref:['cpu_gpu', 'gpu_extra'],
    p:['qr:gpu_extra', { q:'Desarrolle la arquitectura de una GPU, de lo más general a lo más chico.', a:'La GPU se conecta a la CPU por <b>PCIe</b>. El <b>GigaThread Engine</b> reparte el trabajo (bloques de hilos) entre los <b>GPC</b> (Graphics Processing Clusters). Cada GPC agrupa varios <b>Streaming Multiprocessors (SM)</b>, y cada SM tiene muchos <b>cores CUDA</b> simples (cada uno con una ALU entera y una FPU). Todos los SM comparten la <b>caché L2</b> y los <b>controladores de memoria</b> que van a la memoria de video. Los hilos se ejecutan en grupos de <b>32 (warps)</b>: todos los hilos de un warp ejecutan la misma instrucción sobre datos distintos.' }] },
  { id:'g-sm', s:'Saber qué es un Streaming Multiprocessor y nombrar lo que tiene adentro.', ref:['sm'],
    p:['card:sm', 'qr:sm', 'qr:sm'] },
  { id:'g-uso', s:'Saber por qué las GPU sirven para imágenes, video e inteligencia artificial (y que no son más rápidas para cualquier cosa).', ref:['gpu_uso'],
    p:['card:gpu_uso', 'qr:gpu_uso'] },
  { id:'g-des', s:'Saber escribir la sección completa de GPU: diferencias con la CPU, el SM y para qué sirve.', des:'d_gpu',
    p:['des:d_gpu'] }
]},
{ id:'perf', t:'Performance', prio:'media', freq:'1 de 4 finales · una sección entera', items:[
  { id:'p-tec', s:'Saber las técnicas que usan los fabricantes para mejorar la performance además de sumar transistores: pipeline, predicción de saltos, superescalar, análisis de flujo de datos y ejecución especulativa.', ref:['perf_tecnicas'],
    p:['card:perf_tecnicas', 'qr:perf_tecnicas'] },
  { id:'p-med', s:'Saber las mediciones de performance (tiempo de ejecución, MIPS, MFLOPS y SPEC), por qué no todas son objetivas y que la más objetiva es SPEC.', ref:['perf_medidas'],
    p:['card:perf_medidas', 'qr:perf_medidas', { q:'¿Por qué los MIPS no son una medida objetiva para comparar procesadores? ¿Cuál es la más objetiva?', a:'MIPS = f / (CPI × 10⁶) cuenta <b>millones de instrucciones por segundo</b>, pero no dice cuánto trabajo hace cada instrucción: un procesador con un set de instrucciones más simple (RISC) necesita más instrucciones para el mismo programa y tiene más MIPS sin ser más rápido. Por eso depende del <b>set de instrucciones</b> y del programa. El tiempo real es T = I<sub>c</sub> × CPI × τ. La medida más objetiva, según la filmina, es <b>SPEC</b>: un conjunto estándar de programas de referencia que se ejecutan en cada máquina y se compara el tiempo.' }] },
  { id:'p-des', s:'Saber escribir la sección completa de performance.', des:'d_perf',
    p:['des:d_perf'] }
]},
{ id:'ciclo', t:'Ciclo de instrucción y set de instrucciones', prio:'media', freq:'1 de 4 finales · dentro de la sección de Von Neumann', items:[
  { id:'c-ciclo', s:'Saber las etapas del ciclo de instrucción y el recorrido de la extracción por los registros y los buses (PC → MAR → memoria → MBR → IR).', ref:['ciclo'],
    p:['card:ciclo', 'qr:ciclo', 'qr:ciclo'] },
  { id:'c-regs', s:'Saber qué guarda cada registro: PC, IR, MAR, MBR, acumulador y registro de estado (y no confundir PC con IR).', ref:['ciclo'],
    p:['qr:ciclo', { q:'¿Qué guardan el PC, el IR, el MAR y el MBR? ¿Cuáles intervienen en la extracción de una instrucción y en qué orden?', a:'<b>PC</b> (contador de programa): la dirección de la <b>próxima</b> instrucción. <b>IR</b> (registro de instrucción): la instrucción que se está ejecutando. <b>MAR</b> (registro de dirección de memoria): la dirección que sale al bus de direcciones. <b>MBR</b> (registro de datos de memoria): el dato o la instrucción que entra o sale por el bus de datos.<br>Extracción: <b>MAR ← PC</b>; la unidad de control pide lectura por el bus de control; <b>MBR ← memoria</b> y <b>PC ← PC + 1</b>; <b>IR ← MBR</b>. La filmina del procesador describe mal el IR como «la dirección de la próxima instrucción»: esa es la del PC.' }] },
  { id:'c-isa', s:'Saber qué es el set de instrucciones, qué tiene una instrucción, sus tipos y dónde se encuentra (en el procesador, no en la memoria).', ref:['isa_set'],
    p:['card:isa_set', 'qr:isa_set'] },
  { id:'c-des', s:'Saber escribir la sección completa: Von Neumann, ciclo de instrucción y set de instrucciones.', des:'d_vn_ciclo',
    p:['des:d_vn_ciclo'] }
]},
{ id:'resto', t:'Del material, pero no salió en los finales', prio:'baja', freq:'0 de 4 finales · repasalo solo si te sobra tiempo', items:[
  { id:'x-jer', s:'Saber la jerarquía de memoria y qué cambia al bajar (capacidad, tiempo, costo y frecuencia de acceso).', ref:['jerarquia', 'mem_interna_externa'],
    p:['card:jerarquia', 'qr:jerarquia', 'card:mem_interna_externa'] },
  { id:'x-ram', s:'Saber los tipos de memoria: DRAM, SRAM, SDRAM, DDR, y ROM, PROM, EPROM, EEPROM y flash.', ref:['ram_rom'],
    p:['card:ram_rom', 'qr:ram_rom', 'qr:ram_rom'] },
  { id:'x-cisc', s:'Saber las diferencias entre CISC y RISC (x86 y ARM).', ref:['cisc_risc'],
    p:['card:cisc_risc', 'qr:cisc_risc', 'qr:cisc_risc'] },
  { id:'x-dir', s:'Saber los modos de direccionamiento y little y big endian.', ref:['direccionamiento'],
    p:['card:direccionamiento', 'qr:direccionamiento'] },
  { id:'x-moore', s:'Saber qué dice la ley de Moore y qué consecuencia tiene para la memoria.', ref:['moore'],
    p:['card:moore', 'qr:moore'] },
  { id:'x-busd', s:'Saber los elementos de diseño de un bus: arbitraje centralizado y distribuido, temporización y jerarquía de buses.', ref:['bus_diseno'],
    p:['card:bus_diseno', 'qr:bus_diseno'] },
  { id:'x-hilo', s:'Saber qué son el multihilo, el SMT y el multinúcleo.', ref:['multihilo'],
    p:['card:multihilo', 'qr:multihilo'] },
  { id:'x-gpu', s:'Saber lo extra de GPU: jerarquía de hilos de CUDA, tipos de memoria, GPU integrada o dedicada y pipeline gráfico.', ref:['gpu_extra'],
    p:['card:gpu_extra', 'qr:gpu_extra'] }
]}
];
