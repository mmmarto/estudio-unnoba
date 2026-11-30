/* content6.js — temas que están en las filminas pero no aparecieron en los 4 finales.
   Mismo formato que DATA.teoria. Al final, preguntas de quiz de estos temas (se agregan a DATA.quiz). */
DATA.extra = [

{ id:'flynn', unit:'Multiprocesadores', prio:'media', t:'Taxonomía de Flynn: SISD, SIMD, MISD y MIMD', uso:'T7 · no apareció',
  qs:['¿Cómo clasifica Flynn a los sistemas? Explique cada categoría.', '¿En qué categoría entran los SMP, los clústers y las GPU?'],
  def:'<p>La clasificación de Flynn sigue siendo la forma más común de clasificar los sistemas multiprocesadores. Mira cuántos <b>flujos de instrucciones</b> y cuántos <b>flujos de datos</b> hay:</p>' + UL([
    '<b>SISD</b> (una instrucción, un dato): un solo procesador ejecuta un único flujo de instrucciones sobre datos guardados en una sola memoria. Es la <b>arquitectura Von Neumann</b> clásica, un uniprocesador.',
    '<b>SIMD</b> (una instrucción, múltiples datos): una unidad de control y muchos elementos de procesamiento, cada uno con su memoria de datos: la <b>misma instrucción</b> se ejecuta sobre <b>distintos datos</b> en distintos procesadores. Ejemplos: procesadores vectoriales, las instrucciones multimedia (MMX) y las <b>GPU</b>.',
    '<b>MISD</b> (múltiples instrucciones, un dato): una secuencia de datos pasa por varios procesadores, cada uno con una secuencia de instrucciones distinta. <b>No se aplica comercialmente.</b>',
    '<b>MIMD</b> (múltiples instrucciones, múltiples datos): varios procesadores ejecutan a la vez <b>distintas secuencias de instrucciones sobre distintos datos</b>. Pueden tener <b>memoria compartida</b> (SMP, NUMA) o <b>memoria distribuida</b> (clústers).']),
  simple:'<ul><li>Se cuentan flujos de <b>instrucciones</b> × flujos de <b>datos</b></li><li>SISD = Von Neumann, uniprocesador</li><li>SIMD = misma instrucción, muchos datos → GPU, vectoriales</li><li>MISD = no se usa comercialmente</li><li>MIMD = SMP, NUMA (compartida) y clúster (distribuida)</li></ul>',
  ej:'<p>Aplicar el mismo filtro a todos los píxeles de una imagen es SIMD. Cuatro núcleos de una CPU corriendo cuatro programas distintos es MIMD.</p>',
  warn:'La única que "no existe" en la práctica es MISD. Los SMP, los clústers y los NUMA son todos MIMD.',
  items:['Clasifica por flujos de instrucciones y de datos','SISD: Von Neumann','SIMD: misma instrucción sobre muchos datos (GPU)','MISD: no comercial','MIMD: SMP, NUMA y clúster'] },

{ id:'mapeo', unit:'Memoria y caché', prio:'media', t:'Funciones de mapeo de la caché: directo, asociativo y por conjuntos', uso:'T4 · solo una línea en los finales',
  qs:['¿Qué funciones de mapeo existen para la memoria caché? Explique ventajas y desventajas.', '¿Qué es el thrashing?'],
  def:'<p>Hay menos líneas de caché que bloques de memoria principal, así que se necesita un algoritmo que decida <b>en qué línea va cada bloque</b>. Cada línea guarda un bloque y una <b>etiqueta (tag)</b> que identifica qué bloque de la memoria principal tiene.</p>' + UL([
    '<b>Mapeo directo</b>: la técnica más simple. Cada bloque de la memoria principal va a <b>una sola línea posible</b>, que sale de una porción de su dirección (el número de línea). Hace falta la etiqueta para distinguirlo de los otros bloques que caen en la misma línea. Desventaja: la ubicación es fija. Si el programa usa repetidamente dos bloques que caen en la misma línea, se reemplazan uno al otro continuamente y la tasa de aciertos baja: eso se llama <b>thrashing</b>.',
    '<b>Mapeo asociativo</b>: cada bloque puede ir a <b>cualquier línea</b>. La dirección se interpreta solo como etiqueta y palabra. Hay flexibilidad para elegir qué bloque reemplazar, pero para saber si un bloque está en la caché hay que <b>comparar simultáneamente la etiqueta de todas las líneas</b>: circuitos más complejos y caros.',
    '<b>Mapeo asociativo por conjuntos</b>: la caché se divide en conjuntos de varias líneas. Cada bloque va a <b>un conjunto fijo</b> (como en el directo) pero dentro del conjunto puede ocupar <b>cualquier línea</b> (como en el asociativo). Toma los puntos fuertes de los dos y reduce sus desventajas.']) +
    '<p>En el mapeo directo no hace falta algoritmo de reemplazo (no hay elección); en los asociativos sí (LRU, FIFO, LFU, aleatorio).</p>',
  simple:'<ul><li>Problema: menos líneas que bloques</li><li>Directo: una línea fija por bloque → simple, pero <b>thrashing</b></li><li>Asociativo: cualquier línea → flexible, pero hay que comparar todas las etiquetas</li><li>Por conjuntos: conjunto fijo, línea libre dentro → lo mejor de los dos</li><li>Reemplazo solo en los asociativos</li></ul>',
  ej:'<p>Una caché de 4 líneas con mapeo directo: los bloques 0, 4, 8, 12… van todos a la línea 0. Un bucle que alterna entre el bloque 0 y el 4 falla en cada acceso, aunque las otras tres líneas estén vacías.</p>',
  warn:'Thrashing no es "la caché llena": es que dos bloques muy usados compiten por la misma línea en el mapeo directo.',
  items:['Hace falta porque hay menos líneas que bloques','Directo: una línea fija, thrashing','Asociativo: cualquier línea, comparar todas las etiquetas','Por conjuntos: combina los dos'] },

{ id:'jerarquia', unit:'Memoria y caché', prio:'media', t:'Jerarquía de memoria y características de diseño de la caché', uso:'T4 · repartido en otras tarjetas',
  qs:['Explique la jerarquía de memorias.', '¿Cuáles son los elementos de diseño de una memoria caché?', '¿Cómo se clasifican las memorias?'],
  def:'<p>Las memorias se clasifican por: <b>localización</b> (interna o externa), <b>capacidad</b>, <b>unidad de transferencia</b>, <b>método de acceso</b> (secuencial, directo, aleatorio, asociativo), <b>performance</b> (tiempo de acceso, tiempo de ciclo, velocidad de transferencia), <b>tipo físico</b> (semiconductor, magnético, óptico) y <b>características físicas</b> (volátil o no, consumo).</p>' +
    '<p><b>Jerarquía</b>: tres características definen el diseño de un sistema de memoria: capacidad, tiempo de acceso y costo. Menor tiempo de acceso implica mayor costo por bit; mayor capacidad, menor costo por bit y mayor tiempo de acceso. Por eso se arma una pirámide: <b>registros → caché → memoria principal → disco → almacenamiento fuera de línea (cinta)</b>. Al bajar: disminuye el costo por bit, aumenta la capacidad, aumenta el tiempo de acceso y <b>disminuye la frecuencia de acceso</b> del procesador (gracias a la localidad).</p>' +
    '<p><b>Elementos de diseño de la caché</b>:</p>' + UL([
    '<b>Direcciones</b>: lógicas (virtuales, antes de la MMU, más rápida) o físicas.',
    '<b>Tamaño</b>: chica para que el costo medio se acerque al de la principal, grande para que el tiempo medio se acerque al de la caché. Más grande también es más lenta (más compuertas) y ocupa más chip. No hay un tamaño óptimo único.',
    '<b>Función de mapeo</b>: directo, asociativo, por conjuntos.',
    '<b>Algoritmo de reemplazo</b>: LRU, FIFO, LFU, aleatorio.',
    '<b>Política de escritura</b>: inmediata o posterior.',
    '<b>Tamaño de línea</b>: más grande aprovecha la localidad espacial hasta un punto; después entran menos bloques y bajan los aciertos.',
    '<b>Número de niveles</b> (L1, L2, L3) y <b>unificada o dividida</b>.']),
  simple:'<ul><li>Capacidad, tiempo de acceso y costo: no se puede todo</li><li>Registros → caché → principal → disco → cinta</li><li>Al bajar: + capacidad, + tiempo, − costo por bit, − frecuencia de acceso</li><li>Diseño de caché: direcciones, tamaño, mapeo, reemplazo, escritura, línea, niveles</li></ul>',
  ej:'',
  warn:'Al bajar en la jerarquía la frecuencia de acceso del procesador disminuye, no aumenta.',
  items:['Capacidad, tiempo de acceso y costo','Pirámide de registros a cinta','Qué cambia al bajar','Elementos de diseño de la caché'] },

{ id:'ram_rom', unit:'Memoria y caché', prio:'baja', t:'Tipos de memoria: SRAM, DRAM, SDRAM, DDR, ROM y flash', uso:'T4 · no apareció',
  qs:['¿Qué diferencias hay entre la DRAM y la SRAM?', '¿Qué tipos de memoria ROM existen?'],
  def:'<div class="tbl"><table><thead><tr><th></th><th>DRAM (dinámica)</th><th>SRAM (estática)</th></tr></thead><tbody>' +
    '<tr><td>Cómo guarda el bit</td><td>Carga en un capacitor</td><td>Flip-flop (compuertas lógicas)</td></tr>' +
    '<tr><td>Refresco</td><td>Necesita refresco periódico</td><td>No: conserva el dato mientras tenga energía</td></tr>' +
    '<tr><td>Construcción</td><td>Simple, más chica, más densa</td><td>Compleja, más grande</td></tr>' +
    '<tr><td>Costo y velocidad</td><td>Más barata y más lenta</td><td>Más cara y más rápida</td></tr>' +
    '<tr><td>Uso</td><td><b>Memoria principal</b></td><td><b>Caché</b></td></tr></tbody></table></div>' +
    '<p>Mejoras de la DRAM: <b>SDRAM</b> (síncrona: intercambia datos sincronizada con el reloj, sin estados de espera, con varios bancos internos) y <b>DDR</b> (doble tasa de datos: transfiere en el flanco ascendente y en el descendente del reloj y usa un buffer de prebúsqueda; DDR2 y DDR3 multiplican por 4 y 8).</p>' +
    '<p><b>ROM</b> (solo lectura, no volátil): <b>PROM</b> (se programa quemando fusibles), <b>EPROM</b> (se borra con luz ultravioleta), <b>EEPROM</b> (se borra eléctricamente, por byte, más lenta) y <b>flash</b> (se borra por bloques en una sola acción). La flash <b>NOR</b> lee por byte y se usa en sistemas embebidos; la <b>NAND</b> lee por bloques, escribe más rápido y se usa en pendrives, tarjetas y SSD.</p>',
  simple:'<ul><li>DRAM: capacitor, refresco, barata, lenta → principal</li><li>SRAM: flip-flop, sin refresco, cara, rápida → caché</li><li>SDRAM: síncrona con el reloj · DDR: dos transferencias por ciclo</li><li>ROM → PROM (fusibles) → EPROM (UV) → EEPROM (eléctrica) → flash (por bloques)</li></ul>',
  ej:'',
  warn:'La caché es SRAM y la principal DRAM: no al revés.',
  items:['DRAM con refresco, para la principal','SRAM sin refresco, para la caché','SDRAM y DDR','Tipos de ROM y flash'] },

{ id:'moore', unit:'Von Neumann y Harvard', prio:'baja', t:'Ley de Moore', uso:'T1 · no apareció',
  qs:['¿Qué establece la ley de Moore?'],
  def:'<p>La ley de Moore describe la velocidad de evolución de las computadoras. La filmina la enuncia de dos formas:</p>' + UL([
    'La <b>velocidad del procesador</b> o el poder de procesamiento total de las computadoras <b>se duplica cada doce meses</b>.',
    'En electrónica: el <b>número de transistores por chip se duplica</b> (cada año) mientras el <b>costo del chip se mantiene</b>; resumido, <b>cada 18 meses se duplica la potencia de cálculo sin modificar el costo</b>.']) +
    '<p>Consecuencias en la performance: aumenta la velocidad del procesador y la capacidad de la memoria, pero <b>la velocidad de la memoria siempre corre por detrás</b> de la del procesador. Esa brecha es la que justifica la caché y la jerarquía de memoria.</p>',
  simple:'<ul><li>Transistores por chip se duplican con el mismo costo</li><li>Potencia de cálculo × 2 cada 12 a 18 meses</li><li>La memoria crece más lento que el procesador → caché</li></ul>',
  ej:'',
  warn:'La filmina da dos plazos (12 y 18 meses). Si te lo preguntan, mencioná que es la duplicación de transistores o de potencia sin aumentar el costo; el plazo es lo de menos.',
  items:['Duplicación de transistores o de potencia','Sin aumentar el costo','La memoria queda por detrás'] },

{ id:'direccionamiento', unit:'ISA', prio:'baja', t:'Modos de direccionamiento y little / big endian', uso:'T3 · no apareció',
  qs:['¿Qué modos de direccionamiento existen?', '¿Qué es little endian y big endian?'],
  def:'<p>Los <b>modos de direccionamiento</b> indican cómo se obtiene el operando de una instrucción. Los más comunes:</p>' + UL([
    '<b>Inmediato</b>: el operando está en la propia instrucción.',
    '<b>Directo</b>: la instrucción tiene la dirección de memoria del operando.',
    '<b>Indirecto</b>: la instrucción tiene la dirección de una posición que contiene la dirección del operando (un acceso más).',
    '<b>Por registro</b>: el operando está en un registro.',
    '<b>Por desplazamiento</b>: dirección = registro base + desplazamiento.',
    '<b>Pila</b>: el operando está en el tope de la pila.']) +
    '<p>En <b>x86</b> la dirección se forma como <b>segmento + desplazamiento</b> (seis registros de segmento, más registros base e índice). <b>ARM</b> tiene un conjunto simple: solo LOAD y STORE acceden a memoria, de forma indirecta con registro base + desplazamiento.</p>' +
    '<p><b>Endianness</b> es el orden en que se guardan los datos de varios bytes. <b>Little endian</b>: en la dirección menor va el byte <b>menos significativo</b> (Intel, CISC). <b>Big endian</b>: en la dirección menor va el byte <b>más significativo</b> (Motorola, RISC, redes). ARM puede configurarse en los dos.</p>',
  simple:'<ul><li>Inmediato, directo, indirecto, registro, desplazamiento, pila</li><li>x86: segmento + desplazamiento · ARM: LOAD / STORE con base + desplazamiento</li><li>Little: byte menos significativo primero (Intel)</li><li>Big: byte más significativo primero (Motorola, redes)</li></ul>',
  ej:'<p>0x1234 en dos bytes. Little endian: M[0] = 0x34, M[1] = 0x12. Big endian: M[0] = 0x12, M[1] = 0x34.</p>',
  warn:'',
  items:['Seis modos de direccionamiento','x86 segmento + desplazamiento, ARM load / store','Little y big endian con ejemplo'] },

{ id:'cisc_risc', unit:'ISA', prio:'baja', t:'CISC vs RISC desarrollado (x86 vs ARM)', uso:'T3 · reemplaza a la tarjeta corta',
  qs:['¿Qué diferencias hay entre CISC y RISC?', '¿Qué relación hay entre la arquitectura de la computadora y la del set de instrucciones?'],
  def:'<div class="tbl"><table><thead><tr><th></th><th>CISC (x86)</th><th>RISC (ARM)</th></tr></thead><tbody>' +
    '<tr><td>Set</td><td>Muchas instrucciones complejas; evolucionó agregando instrucciones sin quitar ninguna, por compatibilidad</td><td>Pocas instrucciones simples</td></tr>' +
    '<tr><td>Longitud</td><td>Variable</td><td>Fija</td></tr>' +
    '<tr><td>Acceso a memoria</td><td>Las instrucciones pueden operar directo en memoria</td><td>Solo LOAD y STORE; el resto opera sobre registros</td></tr>' +
    '<tr><td>Ciclos</td><td>Varios por instrucción</td><td>Uno por instrucción</td></tr>' +
    '<tr><td>Compilador y programa</td><td>Menos trabajo para el compilador, programa más corto</td><td>Más instrucciones y más memoria, más trabajo para el compilador</td></tr>' +
    '<tr><td>Hardware</td><td>Más transistores</td><td>Menos transistores: más barato y de menor consumo</td></tr>' +
    '<tr><td>Uso</td><td>PC de escritorio y servidores</td><td>Celulares, embebidos, Raspberry Pi, IoT</td></tr></tbody></table></div>' +
    '<p>Ejemplo: <code>a = a * b</code>. En x86 alcanza con <code>MOV</code> y <code>MULT</code> sobre memoria. En ARM: <code>LOAD</code>, <code>LOAD</code>, <code>PROD</code>, <code>STORE</code>. Parece menos eficiente, pero cada instrucción tarda un ciclo y el tiempo total es muy parecido.</p>' +
    '<p><b>Conclusión de la filmina</b>: no se pueden comparar bien porque no hay máquinas RISC y CISC equivalentes en costo, tecnología, compilador y sistema operativo, ni un benchmark definitivo. La controversia disminuyó porque las tecnologías <b>convergieron</b>: los RISC se volvieron más complejos y los CISC adoptaron ideas RISC (más registros, más pipeline).</p>' +
    '<p>No confundir: <b>Von Neumann / Harvard</b> es la arquitectura de <b>la computadora</b>; <b>CISC / RISC</b> es la del <b>set de instrucciones del procesador</b>. Cualquier combinación es posible: un Core i9 es Von Neumann y CISC; un Arduino UNO es Harvard y RISC; una Raspberry Pi o un iPhone son Von Neumann y RISC.</p>',
  simple:'<ul><li>CISC: muchas instrucciones, longitud variable, operan en memoria</li><li>RISC: pocas, longitud fija, solo LOAD / STORE a memoria, un ciclo</li><li>Hoy convergen</li><li>Von Neumann / Harvard ≠ CISC / RISC</li></ul>',
  ej:'',
  warn:'No digas que RISC es siempre más rápido: la filmina concluye que no se pueden comparar de forma definitiva.',
  items:['Cantidad y complejidad de instrucciones','Longitud variable contra fija','Load / store','Convergencia','Arquitectura de computadora contra ISA'] },

{ id:'bus_diseno', unit:'Bus', prio:'baja', t:'Diseño del bus: arbitraje, temporización, jerarquía y puentes', uso:'T5 · no apareció',
  qs:['¿Cuáles son los elementos de diseño de un bus?', '¿Qué es el arbitraje del bus? ¿Qué tipos hay?'],
  def:'<p><b>Elementos de diseño</b>: tipo (dedicado / decodificado o multiplexado), método de arbitraje (centralizado o distribuido), temporización (síncrona o asíncrona), ancho (de direcciones y de datos) y tipo de transferencia (lectura, escritura, lectura-modificación-escritura, lectura después de escritura).</p>' +
    '<p><b>Arbitraje</b>: como el bus es compartido, hay que decidir quién lo usa en cada momento.</p>' + UL([
    '<b>Centralizado</b>: un <b>árbitro</b> recibe los pedidos por una línea compartida y concede el bus. La concesión pasa en serie por los dispositivos (daisy chain): el más cercano eléctricamente tiene más prioridad. Variante con varias líneas de pedido de distinta prioridad; el extremo es una línea por dispositivo (más caro, menos escalable).',
    '<b>Descentralizado (distribuido)</b>: cada dispositivo activa su pedido, verifica si el bus está ocupado y, si está libre, avisa al siguiente de la cadena, activa la línea de ocupado y transmite. Funciona con pocos equipos (hasta unos 8) y muy rápidos.']) +
    '<p><b>Jerarquía de buses</b>: un bus único se vuelve cuello de botella (muchos dispositivos aumentan el retardo de propagación y la demanda se acerca a su capacidad). Por eso se usan varios buses organizados jerárquicamente, unidos por <b>puentes (bridges)</b>, que separan las transferencias y adaptan velocidades. Otros buses: internos (PCI, SCSI, ISA, IDE, SATA) y externos (USB, FireWire, Ethernet).</p>',
  simple:'<ul><li>Diseño: tipo, arbitraje, temporización, ancho, transferencia</li><li>Arbitraje centralizado: árbitro, prioridad por cercanía</li><li>Distribuido: cada uno verifica y toma el bus</li><li>Jerarquía de buses + bridges</li></ul>',
  ej:'',
  warn:'',
  items:['Elementos de diseño','Arbitraje centralizado y distribuido','Jerarquía de buses y puentes'] },

{ id:'interrupcion', unit:'Entrada / Salida', prio:'baja', t:'Procesamiento de una interrupción', uso:'T6 · parte de E/S',
  qs:['Explique cómo se procesa una interrupción.'],
  def:'<p>Cuando un dispositivo de E/S termina una operación:</p><p><b>Hardware</b></p><ol><li>El dispositivo emite una señal de interrupción al procesador.</li><li>El procesador termina la instrucción actual antes de responder.</li><li>Comprueba que hay una interrupción y envía una señal de confirmación al dispositivo.</li><li>Guarda la información necesaria para reanudar el programa en el punto de interrupción.</li><li>Carga el PC con la dirección de la rutina de servicio de esa interrupción.</li></ol><p><b>Software</b></p><ol start="6"><li>El PC y los registros se guardan en la <b>pila</b> (el estado actual).</li><li>La rutina de interrupción procesa el pedido (puede enviar comandos o reconocimientos al dispositivo).</li><li>Al terminar, se recuperan los registros de la pila.</li><li>Se restaura el PC y sigue el programa interrumpido.</li></ol>',
  simple:'<ul><li>Señal → termina la instrucción → confirma</li><li>Guarda contexto (PC y registros en la pila)</li><li>PC ← rutina de servicio</li><li>Atiende → restaura → sigue</li></ul>',
  ej:'',
  warn:'Esto es lo que el DMA evita palabra por palabra: en el DMA la CPU no guarda contexto durante la transferencia.',
  items:['Pasos de hardware','Guardar contexto en la pila','Rutina de servicio','Restaurar y seguir'] },

{ id:'multihilo', unit:'Multiprocesadores', prio:'baja', t:'Multihilo, SMT y multinúcleo', uso:'T7 · no apareció',
  qs:['¿Qué es el multihilo? Defina proceso e hilo.'],
  def:'<p>El <b>multihilo</b> permite un alto grado de paralelismo a nivel de instrucciones sin aumentar mucho la complejidad ni el consumo: el flujo de instrucciones se divide en flujos más chicos, los <b>hilos</b>, que pueden ejecutarse en paralelo.</p>' + UL([
    '<b>Proceso</b>: una instancia de un programa en ejecución. Tiene recursos propios (memoria, E/S, archivos).',
    '<b>Conmutación de procesos</b>: cambiar el procesador de un proceso a otro guardando todos sus datos de control y registros. Es costosa.',
    '<b>Hilo</b>: una unidad de trabajo dentro de un proceso, con su propio contexto (PC, puntero de pila) y su pila. Se ejecuta secuencialmente y es interrumpible.',
    '<b>Conmutación de hilos</b>: cambiar entre hilos del mismo proceso. Mucho menos costosa.']) +
    '<p>Alternativas: superescalar, multihilo intercalado o bloqueado, VLIW, <b>multihilo simultáneo (SMT)</b>, que emite en el mismo ciclo instrucciones de varios hilos para llenar todas las unidades (lo usa el Intel Core i7), y <b>chip multiprocesador (multinúcleo)</b>, varios núcleos en un chip, cada uno con sus hilos.</p>',
  simple:'<ul><li>Hilo = unidad de trabajo dentro de un proceso</li><li>Cambiar de hilo es mucho más barato que cambiar de proceso</li><li>SMT: varios hilos en el mismo ciclo (Core i7)</li><li>Multinúcleo: varios núcleos en un chip</li></ul>',
  ej:'',
  warn:'',
  items:['Proceso y conmutación de procesos','Hilo y conmutación de hilos','SMT','Multinúcleo'] },

{ id:'gpu_extra', unit:'GPU', prio:'baja', t:'GPU: CUDA, memoria, integrada vs dedicada y pipeline gráfico', uso:'T8 · complementa las tarjetas de GPU',
  qs:['¿Cómo se organiza la memoria de una GPU?', 'Explique el pipeline gráfico.'],
  def:'<p><b>CUDA</b> es la arquitectura de hardware y software para ejecutar programas en GPU Nvidia. Un <b>hilo</b> ejecuta una instancia de un <b>kernel</b> (tiene su id, su PC, registros y memoria privada). Un <b>bloque</b> es un conjunto de hilos concurrentes que cooperan, se sincronizan y comparten memoria. Una <b>grilla</b> es un arreglo de bloques que ejecutan el mismo kernel. Mapeo: la GPU ejecuta grillas, cada SM ejecuta bloques en grupos de 32 hilos llamados <b>warps</b>, y cada core ejecuta hilos.</p>' +
    '<p><b>Memoria</b>: tiene mayor ancho de banda que la principal y se organiza en <b>local, global, constante y de textura</b>, con distintos tamaños, tiempos y modos de acceso. A diferencia de la principal, <b>la administra el programador</b>, incluida la coherencia de las cachés internas. La CPU y la GPU se comunican por <b>PCI Express</b>.</p>' +
    '<p><b>Integrada vs dedicada</b>: la integrada está en el mismo chip que la CPU y comparte su memoria; la dedicada es una placa aparte con su propia memoria, conectada por PCIe.</p>' +
    '<p><b>Pipeline gráfico</b>: renderizar es proyectar una escena 3D en una imagen 2D. La entrada son vértices agrupados en primitivas (polígonos, líneas, puntos) que pasan por: (1) <b>transformación de vértices</b> (posición, rotación); (2) <b>acoplamiento de primitivas y rasterización</b> (qué píxeles toca cada primitiva → fragmentos); (3) <b>texturas y coloreado</b> (interpolación y color final de cada fragmento); (4) <b>operaciones raster</b> (tests que fijan el valor final de cada píxel). Son las mismas operaciones sobre muchos datos: ideal para la GPU.</p>',
  simple:'<ul><li>Hilo → warp (32) → bloque → grilla</li><li>Memoria local, global, constante y de textura, manejada por el programador</li><li>Integrada (comparte memoria) vs dedicada (PCIe)</li><li>Pipeline: vértices → rasterización → texturas / color → raster</li></ul>',
  ej:'',
  warn:'',
  items:['Jerarquía de hilos de CUDA','Tipos de memoria, administrada por el programador','Integrada vs dedicada','Etapas del pipeline gráfico'] }
];

DATA.quiz = DATA.quiz.concat([
 { t:'Multiprocesadores', r:'flynn', q:'Según Flynn, una GPU que aplica la misma instrucción a muchos píxeles a la vez es…', o:['SISD', 'SIMD', 'MISD', 'MIMD'], a:[1], e:'Una instrucción, múltiples datos.' },
 { t:'Multiprocesadores', r:'flynn', q:'¿Qué categoría de Flynn no se aplica comercialmente?', o:['SISD', 'SIMD', 'MISD', 'MIMD'], a:[2], e:'MISD: un flujo de datos pasa por varios procesadores con instrucciones distintas. No se usa comercialmente.' },
 { t:'Multiprocesadores', r:'flynn', q:'Los SMP, los clústers y los sistemas NUMA entran en la categoría…', o:['SISD', 'SIMD', 'MISD', 'MIMD'], a:[3], e:'Varios procesadores ejecutan distintas instrucciones sobre distintos datos.' },
 { t:'Memoria', r:'mapeo', q:'En el mapeo <b>directo</b>, cada bloque de la memoria principal…', o:['Puede ir a cualquier línea', 'Va a una sola línea posible', 'Va a cualquier línea de un conjunto', 'No se guarda en caché'], a:[1], e:'Una porción de la dirección define la única línea posible.' },
 { t:'Memoria', r:'mapeo', q:'El <b>thrashing</b> en una caché de mapeo directo ocurre cuando…', o:['La caché se llena', 'Dos bloques muy usados caen en la misma línea y se reemplazan continuamente', 'Se usa escritura inmediata', 'El bloque es demasiado chico'], a:[1], e:'Se intercambian una y otra vez y la tasa de aciertos baja.' },
 { t:'Memoria', r:'mapeo', q:'¿En qué función de mapeo hay que comparar a la vez la etiqueta de todas las líneas?', o:['Directo', 'Asociativo', 'Por conjuntos', 'En ninguna'], a:[1], e:'Como el bloque puede estar en cualquier línea, se comparan todas las etiquetas simultáneamente.' },
 { t:'Memoria', r:'jerarquia', q:'Al <b>descender</b> en la jerarquía de memoria…', o:['Aumenta el costo por bit', 'Disminuye la capacidad', 'Aumenta el tiempo de acceso', 'Aumenta la frecuencia de acceso del procesador'], a:[2], e:'Baja el costo por bit, sube la capacidad, sube el tiempo de acceso y baja la frecuencia de acceso.' },
 { t:'Memoria', r:'ram_rom', q:'¿Qué memoria necesita refresco periódico y se usa como memoria principal?', o:['SRAM', 'DRAM', 'EPROM', 'Flash NOR'], a:[1], e:'La DRAM guarda los bits como carga en capacitores, que hay que refrescar.' },
 { t:'Memoria', r:'ram_rom', q:'La DDR logra el doble de tasa de datos porque…', o:['Usa capacitores más grandes', 'Transfiere en el flanco ascendente y en el descendente del reloj', 'No necesita refresco', 'Es SRAM'], a:[1], e:'Dos transferencias por ciclo de reloj.' },
 { t:'Memoria', r:'ram_rom', q:'Los SSD y los pendrives usan…', o:['Flash NOR', 'Flash NAND', 'EPROM', 'SRAM'], a:[1], e:'NAND: lectura por bloques y escritura rápida, adecuada para memoria externa.' },
 { t:'Harvard / Von Neumann', r:'moore', q:'La ley de Moore dice que…', o:['La memoria se duplica cada año', 'Los transistores por chip (o la potencia) se duplican sin aumentar el costo', 'El costo de un chip se duplica', 'La frecuencia del reloj se mantiene'], a:[1], e:'Y la velocidad de la memoria queda siempre por detrás de la del procesador.' },
 { t:'Ciclo de instrucción', r:'direccionamiento', q:'Si la instrucción contiene la dirección de una posición que a su vez guarda la dirección del operando, el direccionamiento es…', o:['Inmediato', 'Directo', 'Indirecto', 'Por registro'], a:[2], e:'Hace falta un acceso más para obtener la dirección del operando.' },
 { t:'Ciclo de instrucción', r:'direccionamiento', q:'0x1234 se guarda como M[0] = 0x34 y M[1] = 0x12. Es…', o:['Big endian', 'Little endian', 'Direccionamiento indirecto', 'Pila'], a:[1], e:'El byte menos significativo va en la dirección menor: little endian, como en Intel.' },
 { t:'Ciclo de instrucción', r:'cisc_risc', q:'¿Cuál es característica de RISC (ARM)?', o:['Instrucciones de longitud variable', 'Solo LOAD y STORE acceden a memoria', 'Instrucciones que operan directo en memoria', 'Más transistores que CISC'], a:[1], e:'El resto de las instrucciones opera sobre registros.' },
 { t:'Ciclo de instrucción', r:'cisc_risc', q:'Un Arduino UNO es…', o:['Von Neumann y CISC', 'Harvard y RISC', 'Harvard y CISC', 'Von Neumann y RISC'], a:[1], e:'Arquitectura de la computadora Harvard y set de instrucciones RISC: son dos clasificaciones distintas.' },
 { t:'Bus', r:'bus_diseno', q:'En el arbitraje centralizado en cadena, ¿qué dispositivo tiene más prioridad?', o:['El más alejado del árbitro', 'El más cercano eléctricamente', 'El de mayor ancho de bus', 'Todos igual'], a:[1], e:'La concesión pasa en serie: el primero que la recibe y la necesita no la pasa.' },
 { t:'E/S', r:'interrupcion', q:'Al atender una interrupción, ¿dónde se guardan el PC y los registros?', o:['En la caché L3', 'En la pila', 'En el módulo de E/S', 'No se guardan'], a:[1], e:'Se guardan en la pila y se restauran al terminar la rutina de servicio.' },
 { t:'Multiprocesadores', r:'multihilo', q:'¿Qué es más barato: conmutar entre procesos o entre hilos del mismo proceso?', o:['Entre procesos', 'Entre hilos', 'Cuestan lo mismo', 'Depende del bus'], a:[1], e:'El hilo comparte los recursos del proceso: se guarda mucho menos contexto.' },
 { t:'GPU', r:'gpu_extra', q:'La memoria de la GPU, a diferencia de la principal…', o:['Es administrada por el programador', 'Es transparente para el desarrollador', 'No tiene caché', 'Tiene menos ancho de banda'], a:[0], e:'El programador la administra, incluida la coherencia de las cachés internas.' },
 { t:'GPU', r:'gpu_extra', q:'¿Cuántos hilos tiene un warp?', o:['8', '16', '32', '512'], a:[2], e:'Los SM ejecutan grupos de 32 hilos llamados warps.' }
]);
