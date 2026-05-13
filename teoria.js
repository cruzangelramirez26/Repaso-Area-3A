document.addEventListener('DOMContentLoaded', function() {
  const el = document.getElementById('page-teoria');
  if (el) { el.innerHTML = `

    <!-- 3.1 LENGUAJES DE DESARROLLO -->
    <div class="section">
      <div class="section-hdr">
        <div class="sh-icon" style="background:rgba(234,88,12,.1);color:#ea580c">⚙️</div>
        <div>
          <div class="sh-title">3.1 — Lenguajes de desarrollo</div>
          <div class="sh-sub">SWEBOK v4 · Pressman 7ª · Sommerville 10ª · EGEL SOFT 23 (p.325, 327, 328)</div>
        </div>
      </div>

      <p class="prose">El EGEL evalúa esta subárea principalmente con <strong>fragmentos de código</strong> (identificar errores), <strong>preguntas de selección de lenguaje</strong> por restricciones técnicas, y preguntas sobre <strong>estructuras de datos con código</strong> (pila, cola, árbol). Dominar los 4 tipos de error y las estructuras de datos garantiza puntos directos del simulador.</p>

      <div class="sub-label">Compilado vs Interpretado — y el caso especial de Java</div>
      <p class="prose">La forma en que el código fuente se transforma en lenguaje máquina determina rendimiento, portabilidad y cuándo se detectan los errores.</p>

      <table class="comp-table">
        <tr><th>Estrategia</th><th>Qué hace</th><th>Ventaja clave</th><th>Ejemplos</th></tr>
        <tr><td>Compilado</td><td>Traduce todo el fuente a ejecutable nativo antes de correr</td><td>Mayor velocidad; errores léxicos y sintácticos detectados antes de ejecutar</td><td>C, C++, Go, Rust</td></tr>
        <tr><td>Interpretado</td><td>Traduce y ejecuta línea por línea en tiempo real</td><td>Portabilidad inmediata; el error en línea 100 no impide correr líneas 1–99</td><td>Python, Ruby, PHP</td></tr>
        <tr><td>Híbrido (Bytecode)</td><td>Compila a código intermedio; la VM lo interpreta o compila JIT</td><td>Portabilidad real ("Write Once, Run Anywhere") + rendimiento via JIT</td><td>Java (JVM), C# (CLR), Kotlin</td></tr>
      </table>

      <div class="tip tip-amber">
        <span class="tip-icon">⚠️</span>
        <div class="tip-text"><strong>Trampa frecuente:</strong> Java compila a <em>bytecode</em> (.class), no a código máquina nativo. La JVM lo ejecuta con JIT (Just-In-Time compilation), que compila los fragmentos más ejecutados a código nativo durante la ejecución. Java NO es puramente compilado ni puramente interpretado.</div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Tipado: Estático/Dinámico vs Fuerte/Débil — dos dimensiones independientes</div>
      <p class="prose">Son dos ejes distintos que se confunden constantemente. El primero define <em>cuándo</em> se verifican los tipos; el segundo define <em>qué tan estricto</em> es el lenguaje al mezclar tipos distintos.</p>

      <table class="comp-table">
        <tr><th>Dimensión</th><th>Definición</th><th>Ejemplos</th></tr>
        <tr><td>Estático</td><td>Tipos verificados en <strong>compilación</strong>. La variable no puede cambiar de tipo en runtime.</td><td>Java, C, C++, TypeScript</td></tr>
        <tr><td>Dinámico</td><td>Tipos verificados en <strong>ejecución</strong>. Una variable puede ser int y luego string.</td><td>Python, JavaScript, Ruby, PHP</td></tr>
        <tr><td>Fuerte</td><td>El lenguaje <strong>prohíbe</strong> operaciones entre tipos incompatibles sin conversión explícita. Lanza error.</td><td>Python, Java, C#, Go</td></tr>
        <tr><td>Débil</td><td>El lenguaje realiza <strong>coerciones implícitas</strong> para que la operación no falle aunque los tipos sean distintos.</td><td>JavaScript, PHP</td></tr>
      </table>

      <p class="prose">El contraste más preguntado en el EGEL — mismo código, comportamiento opuesto:</p>
      <div class="qcode">Python — Dinámico FUERTE (lanza error, NO coerciona):
x = "5"
y = 1
resultado = x + y
# TypeError: can only concatenate str (not "int") to str
# Python se niega a mezclar tipos sin conversión explícita

JavaScript — Dinámico DÉBIL (coerciona silenciosamente):
let x = "5";
let y = 1;
console.log(x + y);   // "51"  — concatena (string gana)
console.log(x - y);   // 4     — resta (convierte "5" a número)
console.log(x * y);   // 5     — multiplica
// JS decide el tipo según el operador — comportamiento inconsistente</div>

      <div class="kv-block">
        <div class="kv"><div class="kv-k">Java</div><div class="kv-v">Estático + Fuerte. Tipos verificados al compilar; incompatibilidades son errores de compilación antes de correr.</div></div>
        <div class="kv"><div class="kv-k">Python</div><div class="kv-v"><strong>Dinámico + Fuerte.</strong> Tipos asignados en ejecución, pero no hace coerciones implícitas entre tipos incompatibles. La trampa más preguntada.</div></div>
        <div class="kv"><div class="kv-k">JavaScript</div><div class="kv-v">Dinámico + Débil. Coerciones implícitas frecuentes: <code>"5" - 1</code> = 4 (convierte a número); <code>"5" + 1</code> = "51" (concatena).</div></div>
        <div class="kv"><div class="kv-k">TypeScript</div><div class="kv-v">Estático + Fuerte en tiempo de compilación. Superset de JS que agrega verificación de tipos; el JS generado en runtime sigue siendo dinámico y débil.</div></div>
      </div>

      <div class="tip tip-red">
        <span class="tip-icon">🔴</span>
        <div class="tip-text"><strong>Trampa clásica del EGEL:</strong> Python es <em>dinámico</em> (tipo asignado en ejecución) pero <em>fuerte</em> (<code>"5" + 1</code> lanza TypeError). JavaScript es <em>dinámico y débil</em> (<code>"5" + 1</code> da <code>"51"</code> por coerción implícita). <strong>Dinámico no implica débil — son dimensiones separadas e independientes.</strong></div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Alcance, Lifetime y Paso de Parámetros</div>
      <p class="prose">El <strong>alcance</strong> (scope) define desde dónde es visible una variable. El <strong>lifetime</strong> define cuánto tiempo existe en memoria. El <strong>paso de parámetros</strong> define cómo se transfiere información a un subprograma.</p>

      <div class="kv-block">
        <div class="kv"><div class="kv-k">Local</div><div class="kv-v">Visible y existe solo dentro del bloque o función donde se declara. Se destruye al salir del bloque. Cada llamada a la función crea una nueva instancia local.</div></div>
        <div class="kv"><div class="kv-k">Global</div><div class="kv-v">Visible en todo el programa. Persiste durante toda la ejecución. Riesgo: cualquier parte del código puede modificarla, generando efectos colaterales difíciles de rastrear.</div></div>
        <div class="kv"><div class="kv-k">Estático (static)</div><div class="kv-v">Alcance local (solo visible en su función), pero <em>lifetime global</em>: la variable se crea una vez y conserva su valor entre llamadas. Útil para contadores locales persistentes.</div></div>
      </div>

      <div class="sub-label">Paso de parámetros — con código</div>
      <p class="prose">La diferencia entre valor y referencia es invisible sin ver qué le pasa a la variable original después de la llamada.</p>

      <div class="qcode">// Java — primitivos SIEMPRE por valor
void duplicar(int x) {
    x = x * 2;   // modifica solo la copia local
}

int n = 5;
duplicar(n);
System.out.println(n);   // 5 — el original NO cambió

// Java — objetos: la REFERENCIA se pasa por valor
// (puedes modificar el objeto, pero no redirigir el puntero)
void agregarElemento(List&lt;Integer&gt; lista) {
    lista.add(42);   // modifica el objeto al que apunta la referencia
}

List&lt;Integer&gt; nums = new ArrayList&lt;&gt;();
agregarElemento(nums);
System.out.println(nums);   // [42] — el objeto SÍ cambió</div>

      <div class="qcode">// C++ — paso por referencia real con &amp;
void duplicar(int&amp; x) {
    x = x * 2;   // modifica la variable original directamente
}

int n = 5;
duplicar(n);
cout &lt;&lt; n;   // 10 — el original SÍ cambió

// Python — comportamiento según mutabilidad del objeto
def modificar(lista, numero):
    lista.append(99)   // lista es mutable — SÍ cambia
    numero = 999       // int es inmutable — NO cambia el original

mi_lista = [1, 2, 3]
mi_num = 5
modificar(mi_lista, mi_num)
print(mi_lista)   // [1, 2, 3, 99] — cambió
print(mi_num)     // 5 — no cambió</div>

      <div class="tip tip-amber">
        <span class="tip-icon">💡</span>
        <div class="tip-text"><strong>Java y los objetos:</strong> Java pasa la <em>referencia al objeto por valor</em>. No puedes hacer que la variable del llamador apunte a otro objeto, pero sí puedes modificar el objeto en sí desde la función. No confundir con "pasar por referencia" puro de C++.</div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Tipos de Error en Código — tema garantizado en el examen</div>
      <p class="prose">El EGEL presenta un fragmento de código y pide clasificar el error (confirmado en P17, P19 del simulador). La trampa central es siempre confundir <strong>semántico con lógico</strong>. Estudia estos 4 ejemplos hasta reconocerlos sin pensar.</p>

      <div class="qcode">// ERROR LÉXICO — token inválido que el scanner no reconoce
int x = 5;
int y = x # 3;   // # no es un operador del lenguaje
                 // el analizador léxico se detiene aquí
                 // detectado: ANTES de construir el árbol sintáctico</div>

      <div class="qcode">// ERROR SINTÁCTICO — estructura gramaticalmente inválida
int z = (5 + 3;   // falta el paréntesis de cierre )
                  // los tokens son válidos pero la estructura no
                  // detectado: al construir el AST (árbol sintáctico)

if x &gt; 5 {       // falta el paréntesis en la condición (en Java/C)
    print(x);
}</div>

      <div class="qcode">// ERROR SEMÁNTICO — sintaxis correcta, tipos incompatibles
int a = "hola";      // asignar String a variable int — error semántico
String s = 42;       // idem al revés

void metodo(int n) { ... }
metodo("texto");     // tipo de argumento incorrecto
                     // detectado: en análisis semántico (compiladores estáticos)
                     // o en runtime (lenguajes dinámicos como Python)</div>

      <div class="qcode">// ERROR LÓGICO — compila, corre, pero da resultado incorrecto
int suma = 0;
for (int i = 1; i &lt;= 10; i++) {
    suma = suma - i;   // DEBERÍA ser suma + i
}
System.out.println(suma);
// Da -55 en lugar de 55 — el programa funciona, la lógica es incorrecta

// Otro error lógico clásico:
double promedio = suma / cantidad;   // si suma y cantidad son int,
                                     // la división trunca decimales (p.ej. 7/2=3)
                                     // debería ser: (double)suma / cantidad</div>

      <div class="tip tip-red">
        <span class="tip-icon">🔴</span>
        <div class="tip-text"><strong>Trampa central del EGEL (P19 del simulador):</strong> "El programa compila y corre, pero da resultados incorrectos" = <strong>error lógico</strong>, NO semántico. Otra trampa: acceder a un índice fuera de rango (IndexOutOfBounds, NullPointerException) es un error en <em>tiempo de ejecución</em> — el código compila bien. Si el código compila sin queja y solo falla en la lógica, la respuesta es lógico.</div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Estructuras de Datos con Código — pila, cola y árbol</div>
      <p class="prose">Estas estructuras aparecen en el examen tanto como teoría (¿cuál estructura corresponde a PEPS?) como con código (¿qué instrucción extrae el tope?). Dominar las 3 garantiza puntos directos del simulador (P20, P21, P24).</p>

      <div class="kv-block">
        <div class="kv">
          <div class="kv-k">Pila (Stack) — LIFO</div>
          <div class="kv-v">
            <strong>Last In, First Out</strong> — el último en entrar es el primero en salir. Analogía: platos apilados, solo tomas el de arriba.<br><br>
            Operaciones: <em>push(x)</em> → inserta en el tope · <em>pop()</em> → extrae y elimina el tope · <em>peek()/top()</em> → consulta el tope sin eliminarlo<br><br>
            Usos reales: función Deshacer (Ctrl+Z), pila de llamadas del sistema (call stack), evaluación de expresiones matemáticas.
          </div>
        </div>
        <div class="kv">
          <div class="kv-k">Cola (Queue) — FIFO</div>
          <div class="kv-v">
            <strong>First In, First Out</strong> — el primero en entrar es el primero en salir. Analogía: fila del supermercado.<br><br>
            Operaciones: <em>enqueue(x)</em> → inserta al final · <em>dequeue()</em> → extrae del frente<br><br>
            Usos reales: PEPS en inventario (Primeras Entradas, Primeras Salidas), cola de impresión, mensajería entre servicios.
          </div>
        </div>
      </div>

      <div class="qcode">// Pila en Java — operaciones LIFO
Stack&lt;Integer&gt; pila = new Stack&lt;&gt;();
pila.push(10);   // [10]
pila.push(20);   // [10, 20]
pila.push(30);   // [10, 20, 30]

int tope = pila.peek();   // 30 — solo consulta, NO extrae
int extraido = pila.pop();   // 30 — extrae y elimina del tope
// pila queda: [10, 20]

// Cola en Java — operaciones FIFO
Queue&lt;Integer&gt; cola = new LinkedList&lt;&gt;();
cola.offer(10);   // [10]
cola.offer(20);   // [10, 20]
cola.offer(30);   // [10, 20, 30]

int primero = cola.poll();   // 10 — extrae el PRIMERO que entró
// cola queda: [20, 30]</div>

      <div class="tip tip-red">
        <span class="tip-icon">🔴</span>
        <div class="tip-text"><strong>Trampa del simulador (P20 y P24):</strong> PEPS = Primeras Entradas, Primeras Salidas = FIFO = <strong>Cola</strong>, no Pila. UEPS = LIFO = Pila. Y "extraer el primer elemento del tope de la pila" = operación <em>pop()</em>. No confundir pop() (extrae y elimina) con peek() (solo consulta).</div>
      </div>

      <div class="sub-label">Árbol Binario — recorridos con código completo</div>
      <p class="prose">Un árbol binario tiene un nodo raíz con máximo dos hijos. El EGEL pregunta sobre los recorridos con código, incluyendo errores en las llamadas recursivas (P21 del simulador). <strong>El prefijo indica cuándo se visita la Raíz.</strong></p>

      <table class="comp-table">
        <tr><th>Recorrido</th><th>Orden de visita</th><th>Caso de uso principal</th></tr>
        <tr><td>Preorden</td><td>Raíz → Izquierda → Derecha</td><td>Copiar el árbol; serializar la estructura jerárquica</td></tr>
        <tr><td>Inorden</td><td>Izquierda → Raíz → Derecha</td><td>En un BST produce datos ordenados de menor a mayor</td></tr>
        <tr><td>Postorden</td><td>Izquierda → Derecha → Raíz</td><td>Eliminar nodos de abajo hacia arriba; evaluar expresiones</td></tr>
      </table>

      <div class="qcode">// Los tres recorridos — pseudocódigo con punteros
void preorden(Nodo* nodo) {
    if (nodo == NULL) return;     // caso base
    visitar(nodo);                // Raíz PRIMERO (Pre = antes)
    preorden(nodo-&gt;izquierda);   // luego subárbol izquierdo
    preorden(nodo-&gt;derecha);     // luego subárbol derecho
}

void inorden(Nodo* nodo) {
    if (nodo == NULL) return;
    inorden(nodo-&gt;izquierda);    // subárbol izquierdo primero
    visitar(nodo);                // Raíz EN MEDIO (In = entre)
    inorden(nodo-&gt;derecha);      // luego subárbol derecho
}

void postorden(Nodo* nodo) {
    if (nodo == NULL) return;
    postorden(nodo-&gt;izquierda);  // subárbol izquierdo
    postorden(nodo-&gt;derecha);    // subárbol derecho
    visitar(nodo);                // Raíz AL FINAL (Post = después)
}

// Árbol de ejemplo:
//       4
//      / \
//     2   6
//    / \
//   1   3
//
// Preorden:   4, 2, 1, 3, 6
// Inorden:    1, 2, 3, 4, 6   (ordenado ascendente en BST)
// Postorden:  1, 3, 2, 6, 4</div>

      <div class="qcode">// BUG del simulador (P21) — llamada recursiva incorrecta
void recorrerPreorden(Nodo* nodo) {
    if (nodo == NULL) return;
    visitar(nodo);
    recorrerPreorden(izquierda);    // ERROR: 'izquierda' es un identificador
                                    // suelto, no el hijo del nodo actual
    recorrerPreorden(derecha);      // mismo error
}

// CORRECCIÓN — pasar el apuntador hijo del nodo actual
void recorrerPreorden(Nodo* nodo) {
    if (nodo == NULL) return;
    visitar(nodo);
    recorrerPreorden(nodo-&gt;izquierda);   // accede al hijo izquierdo del nodo
    recorrerPreorden(nodo-&gt;derecha);     // accede al hijo derecho del nodo
}</div>

      <div class="divider"></div>
      <div class="sub-label">Fases del Compilador — pipeline completo</div>
      <p class="prose">Un compilador convierte código fuente a código objeto en 6 fases encadenadas, como un Pipe and Filter. Cada fase produce la entrada de la siguiente.</p>

      <div class="qcode">// Ejemplo de transformación para la expresión:  x = 5 + 3 * y

// FASE 1 — Análisis léxico: agrupa caracteres en tokens
Tokens: [ID:x] [OP:=] [NUM:5] [OP:+] [NUM:3] [OP:*] [ID:y]

// FASE 2 — Análisis sintáctico: verifica gramática, construye AST
AST:
  ASIGNACION
  ├── destino: x
  └── valor: SUMA
            ├── 5
            └── MULTIPLICACION
                ├── 3
                └── y

// FASE 3 — Análisis semántico: verifica tipos y alcance
// Si 'y' no está declarada → Error semántico: variable no definida
// Si 'x' es String y el resultado es int → Error semántico: tipos incompatibles

// FASE 4 — Código intermedio (tres direcciones)
t1 = 3 * y
t2 = 5 + t1
x = t2

// FASE 5 — Optimización (elimina temporales innecesarios)
x = 5 + 3 * y   // plegado de constantes, reducción de código

// FASE 6 — Código objeto (ensamblador específico de la plataforma)
MUL R1, 3, y
ADD R2, 5, R1
MOV x, R2</div>

      <div class="tip tip-amber">
        <span class="tip-icon">💡</span>
        <div class="tip-text"><strong>JIT (Just-In-Time compilation):</strong> La JVM y el CLR compilan el bytecode a código nativo <em>durante la ejecución</em>, específicamente los fragmentos más ejecutados ("hotspots"). Por eso Java tiene mejor rendimiento que un lenguaje puramente interpretado a pesar de usar bytecode como intermedio.</div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Generaciones de Lenguajes — 1GL a 4GL</div>
      <p class="prose">El examen pregunta qué generación aplica dado un ejemplo real. Confirmado en EGEL SOFT 23 (preguntas 325, 327, 328).</p>

      <table class="comp-table">
        <tr><th>Generación</th><th>Nivel</th><th>Características</th><th>Ejemplos</th></tr>
        <tr><td>1GL</td><td>Lenguaje máquina</td><td>Código binario directo para la CPU. Sin abstracción. Específico de arquitectura.</td><td>001101...</td></tr>
        <tr><td>2GL</td><td>Ensamblador</td><td>Mnemónicos que mapean 1:1 a instrucciones máquina. MOV, ADD, JMP. Aún específico de arquitectura.</td><td>Assembly x86, ARM</td></tr>
        <tr><td>3GL</td><td>Alto nivel, general</td><td>Abstrae el hardware. Tipos, estructuras de control, subprogramas. El programador define <em>cómo</em> resolver el problema.</td><td>C, Java, Python, C++</td></tr>
        <tr><td>4GL</td><td>Dominio específico</td><td>Declara <em>qué</em> se quiere sin detallar el cómo. Muy alta abstracción. RAD. No sirven para programar cualquier cosa.</td><td>SQL, MATLAB, R, Crystal Reports</td></tr>
      </table>

      <div class="qcode">// 2GL — Ensamblador x86 (mnemónicos 1:1 con instrucciones máquina)
MOV AX, 5      ; cargar 5 en registro AX
MOV BX, 3      ; cargar 3 en registro BX
ADD AX, BX     ; AX = AX + BX  (resultado: 8)
MOV [x], AX   ; guardar resultado en memoria

// 3GL — C (el programador dice CÓMO)
int x = 5 + 3;   // abstrae los registros completamente

// 4GL — SQL (el programador dice QUÉ, no CÓMO buscarlo)
SELECT nombre, salario
FROM empleados
WHERE departamento = 'TI'
ORDER BY salario DESC;
// No hay bucles, no hay índices, no hay gestión de memoria</div>

      <div class="tip tip-red">
        <span class="tip-icon">🔴</span>
        <div class="tip-text"><strong>Trampa del EGEL:</strong> C++ y Java son de <strong>tercera</strong> generación (3GL), no de cuarta, aunque sean lenguajes modernos y populares. La clave para identificar un 4GL es que es de dominio específico y declarativo: SQL solo sirve para consultar datos, MATLAB solo para cómputo matemático.</div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Subprogramas, Recursividad y Corrutinas</div>

      <div class="kv-block">
        <div class="kv">
          <div class="kv-k">Subprograma</div>
          <div class="kv-v">Bloque de código con un punto de entrada. Al terminar, devuelve el control al llamador. <strong>No recuerda su estado</strong> entre llamadas: cada invocación empieza desde cero. Implementado usando la pila de llamadas del sistema.</div>
        </div>
        <div class="kv">
          <div class="kv-k">Recursividad</div>
          <div class="kv-v">
            Un subprograma que se llama a sí mismo. <strong>Requiere</strong> un <em>caso base</em> (condición de parada) y un <em>caso recursivo</em> que acerque el problema al caso base.<br><br>
            Sin caso base → bucle infinito → stack overflow (desbordamiento de la pila de llamadas).<br><br>
            Costo: cada llamada recursiva ocupa espacio en la pila. Puede ser más costoso en memoria que una solución iterativa, pero más expresiva para árboles y grafos.
          </div>
        </div>
        <div class="kv">
          <div class="kv-k">Corrutina</div>
          <div class="kv-v">
            Subprograma con <strong>múltiples puntos de entrada y salida</strong>. Puede pausar su ejecución (<em>yield</em>), ceder el control, y reanudarse exactamente donde se detuvo, conservando su estado interno.<br><br>
            Diferencia clave: un subprograma normal siempre comienza en su primera línea; una corrutina retoma desde su último punto de pausa.<br><br>
            Usos: programación asíncrona (async/await en Python, JS, Kotlin), animaciones en Unity (C#), generadores de secuencias.
          </div>
        </div>
      </div>

      <div class="qcode">// Recursividad — factorial con y sin caso base

// SIN caso base — produce stack overflow
def factorial_roto(n):
    return n * factorial_roto(n - 1)   # nunca para — pila crece hasta reventar

# factorial_roto(5) llama factorial_roto(4) llama factorial_roto(3)... infinito

// CON caso base correcto
def factorial(n):
    if n == 0:                        # caso base — detiene la recursion
        return 1
    return n * factorial(n - 1)       # caso recursivo — acerca al caso base

# Traza de factorial(4):
# factorial(4) = 4 * factorial(3)
#              = 4 * 3 * factorial(2)
#              = 4 * 3 * 2 * factorial(1)
#              = 4 * 3 * 2 * 1 * factorial(0)
#              = 4 * 3 * 2 * 1 * 1  =  24
# Cada llamada crea un frame en la pila — 5 frames para factorial(4)</div>

      <div class="qcode">// Corrutina — generador Python con yield
# La diferencia clave con un subprograma: conserva estado entre llamadas

def contador():
    n = 0
    while True:
        yield n      # PAUSA aqui, cede control, conserva el valor de n
        n += 1       # se ejecuta solo cuando se pide el siguiente valor

gen = contador()
print(next(gen))    # 0 — arranca desde el inicio
print(next(gen))    # 1 — RETOMA desde yield, n ya vale 1
print(next(gen))    # 2 — RETOMA de nuevo, n ya vale 2

# Comparacion con subprograma normal:
def contador_normal():
    return 0         # siempre devuelve 0, NO recuerda estado entre llamadas

# contador_normal() -> 0
# contador_normal() -> 0   (vuelve a empezar desde cero cada vez)

// async/await — forma moderna de corrutinas (Python, JS, Kotlin)
async def obtener_datos(url):
    await asyncio.sleep(1)   # cede el control mientras espera I/O
    return datos             # retoma cuando el I/O termina</div>

      <div class="tip tip-red">
        <span class="tip-icon">🔴</span>
        <div class="tip-text"><strong>Trampa:</strong> "La recursividad no usa memoria extra" es falso. Cada llamada recursiva crea un nuevo frame en la pila del sistema. Una recursión muy profunda produce StackOverflowError. Soluciones: recursión de cola (tail recursion, el compilador la optimiza) o convertir a iteración.</div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Criterios para Seleccionar un Lenguaje</div>
      <p class="prose">El EGEL presenta un escenario con restricciones técnicas y pide elegir el lenguaje correcto. No gana el lenguaje "más popular" — gana el que cumple exactamente las restricciones del escenario (P18 del simulador).</p>

      <div class="kv-block">
        <div class="kv"><div class="kv-k">OO + portable + multiplataforma</div><div class="kv-v"><strong>Java</strong> — respuesta esperada en P18. Compila a bytecode que corre en la JVM en cualquier SO. OO como pilar central del diseño.</div></div>
        <div class="kv"><div class="kv-k">Máximo rendimiento + hardware</div><div class="kv-v"><strong>C / C++</strong> — compilado a código nativo, control directo de memoria. Para sistemas embebidos, drivers, motores de videojuegos, sistemas en tiempo real.</div></div>
        <div class="kv"><div class="kv-k">Web frontend exclusivo</div><div class="kv-v"><strong>JavaScript / TypeScript</strong> — el único lenguaje nativo del navegador. TypeScript agrega tipado estático en compilación sin cambiar el runtime.</div></div>
        <div class="kv"><div class="kv-k">Embebido / tiempo real sin GC</div><div class="kv-v"><strong>C / C++ / Rust</strong> — sin recolector de basura. Determinismo en tiempo de respuesta, crítico para RTOS y sistemas de control.</div></div>
      </div>

      <div class="tip tip-amber">
        <span class="tip-icon">💡</span>
        <div class="tip-text"><strong>Criterio del EGEL:</strong> Extrae las restricciones explícitas del escenario — ¿OO como paradigma central? ¿Debe correr en múltiples SO sin recompilar? ¿Restricciones de rendimiento o hardware? C++ también es OO y también compila en múltiples plataformas, pero requiere recompilar por plataforma — no es "portable" en el sentido de la JVM.</div>
      </div>

    </div>

    <div class="divider"></div>

    <!-- 3.2 PARADIGMAS -->
    <div class="section">
      <div class="section-hdr">
        <div class="sh-icon" style="background:rgba(234,88,12,.1);color:#ea580c">🧠</div>
        <div>
          <div class="sh-title">3.2 — Paradigmas de programación</div>
          <div class="sh-sub">Pressman Cap. 2.4.3 · SWEBOK v4 §4.4–§4.5 · EGEL SOFT 23 (preguntas 72, 73, 129)</div>
        </div>
      </div>

      <p class="prose">Un <strong>paradigma</strong> es una forma de pensar y estructurar la solución. El EGEL evalúa (1) identificar qué paradigma describe un escenario, (2) distinguir conceptos específicos (cross-cutting concern vs herencia), y (3) saber cuándo un paradigma es más apropiado. Un lenguaje puede soportar más de un paradigma.</p>

      <div class="divider"></div>
      <div class="sub-label">Paradigma Imperativo / Estructurado</div>
      <p class="prose">El paradigma más fundamental. El programa se expresa como una <strong>secuencia de instrucciones que modifican el estado</strong>. Su variante estructurada organiza el flujo con tres construcciones: <em>secuencia</em>, <em>selección</em> e <em>iteración</em> (eliminando el GOTO).</p>

      <div class="kv-block">
        <div class="kv"><div class="kv-k">Describe el</div><div class="kv-v"><strong>CÓMO</strong> resolver el problema: paso 1, paso 2, paso 3... El programador especifica el algoritmo detalladamente. Estado mutable como base.</div></div>
        <div class="kv"><div class="kv-k">Lenguajes puros</div><div class="kv-v">C, Pascal, COBOL. Diseñados como lenguajes puramente imperativos. Python y Java también soportan el estilo imperativo aunque sean multiparadigma.</div></div>
        <div class="kv"><div class="kv-k">Uso ideal</div><div class="kv-v">Sistemas embebidos, drivers, algoritmos de bajo nivel donde el control fino del flujo y la memoria son críticos.</div></div>
      </div>

      <div class="qcode">// Imperativo — el programador especifica CADA paso
// Calcular la suma de cuadrados de los pares de 1 a 10

int suma = 0;
for (int i = 1; i &lt;= 10; i++) {
    if (i % 2 == 0) {         // seleccion
        suma = suma + i * i;   // estado mutable modificado explicitamente
    }
}
System.out.println(suma);   // 220
// El programador controla el flujo: inicializar, iterar, condicion, acumular</div>

      <div class="tip tip-amber">
        <span class="tip-icon">💡</span>
        <div class="tip-text"><strong>Diferencia Imperativo vs Estructurado:</strong> Todo lo estructurado es imperativo, pero no viceversa. El ensamblador es imperativo pero no estructurado (usa saltos JMP sin restricciones). Lo estructurado agrega la disciplina de las tres estructuras de control y la eliminación del GOTO.</div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Paradigma Orientado a Objetos (OO)</div>
      <p class="prose">Modela el sistema como una colección de <strong>objetos</strong> que combinan datos (atributos) y comportamiento (métodos). Los objetos se comunican mediante mensajes. Se apoya en cuatro pilares.</p>

      <div class="kv-block">
        <div class="kv"><div class="kv-k">Encapsulamiento</div><div class="kv-v">Agrupar atributos y métodos en una clase y ocultar los detalles internos. El acceso al estado interno se da solo a través de interfaces públicas. Protege la integridad del objeto y reduce el acoplamiento.</div></div>
        <div class="kv"><div class="kv-k">Herencia</div><div class="kv-v">Una subclase adquiere atributos y métodos de una superclase. Relación <strong>"ES UN"</strong>: un Perro ES UN Animal. Promueve reutilización. Una subclase puede especializar o extender el comportamiento de la superclase.</div></div>
        <div class="kv"><div class="kv-k">Polimorfismo</div><div class="kv-v">Una misma interfaz puede comportarse distinto según el tipo concreto del objeto. Reduce el esfuerzo al extender el sistema — puedes agregar nuevas clases sin modificar el código cliente existente.</div></div>
        <div class="kv"><div class="kv-k">Abstracción</div><div class="kv-v">Identificar atributos y comportamientos esenciales ignorando los detalles menos relevantes. Una clase abstracta o interfaz define el contrato sin implementación concreta.</div></div>
      </div>

      <div class="qcode">// Encapsulamiento — estado privado, acceso via métodos públicos
public class CuentaBancaria {
    private double saldo;      // privado — nadie puede modificarlo directamente

    public void depositar(double monto) {
        if (monto &gt; 0) saldo += monto;   // validación antes de modificar
    }

    public double getSaldo() {
        return saldo;   // acceso controlado de lectura
    }
}

CuentaBancaria cuenta = new CuentaBancaria();
cuenta.saldo = 1000;      // ERROR de compilación — saldo es private
cuenta.depositar(1000);   // OK — usa la interfaz publica</div>

      <div class="qcode">// Polimorfismo — sobrescritura (Overriding) vs sobrecarga (Overloading)

// SOBRESCRITURA (Override) — mismo nombre y firma, diferente clase
// Polimorfismo DINAMICO — resuelto en tiempo de ejecución
class Animal {
    String sonido() { return "..."; }
}
class Perro extends Animal {
    @Override
    String sonido() { return "Guau"; }   // misma firma, otra implementación
}
class Gato extends Animal {
    @Override
    String sonido() { return "Miau"; }
}

Animal a = new Perro();
a.sonido();   // "Guau" — la JVM decide en runtime según el tipo real

// SOBRECARGA (Overload) — mismo nombre, diferentes parámetros, misma clase
// Polimorfismo ESTATICO — resuelto en tiempo de compilación
class Calculadora {
    int sumar(int a, int b)          { return a + b; }
    double sumar(double a, double b) { return a + b; }   // distinto tipo
    int sumar(int a, int b, int c)   { return a + b + c; }  // distinta aridad
}</div>

      <div class="tip tip-red">
        <span class="tip-icon">🔴</span>
        <div class="tip-text"><strong>Trampa del EGEL — sobrecarga vs sobrescritura:</strong> <em>Sobrecarga (Overloading)</em> = mismo nombre de método, diferentes parámetros, en la misma clase = polimorfismo estático (se resuelve en compilación). <em>Sobrescritura (Overriding)</em> = mismo nombre y firma, diferente implementación en la subclase = polimorfismo dinámico (se resuelve en ejecución con @Override). Y: <em>clase ≠ objeto</em>. La clase es la plantilla; el objeto es la instancia que ocupa memoria en tiempo de ejecución.</div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Composición sobre Herencia — con código</div>
      <p class="prose">Principio de diseño OO: en lugar de jerarquías de herencia rígidas, ensamblar comportamientos mediante <strong>delegación a objetos internos</strong>. Es la relación <strong>"TIENE UN"</strong>: un Auto TIENE UN Motor.</p>

      <div class="qcode">// HERENCIA — frágil cuando la relación "ES UN" no es genuina
class Animal {
    void respirar() { System.out.println("respirando"); }
}
class Perro extends Animal {      // Perro ES UN Animal — relación genuina
    void ladrar() { ... }
}
class RobotPerro extends Perro {  // RobotPerro ES UN Perro? — frágil
    // hereda respirar() aunque un robot no respira
    // un cambio en Animal puede romper RobotPerro sin que tenga sentido
}

// COMPOSICIÓN — flexible, relación "TIENE UN"
class Motor {
    void encender() { System.out.println("vroom"); }
}
class SistemaAudio {
    void reproducir(String cancion) { ... }
}

class Auto {
    private Motor motor;          // Auto TIENE UN Motor
    private SistemaAudio audio;   // Auto TIENE UN SistemaAudio

    Auto(Motor motor, SistemaAudio audio) {
        this.motor = motor;
        this.audio = audio;
    }

    void arrancar() { motor.encender(); }   // delega al objeto interno
    void poner(String cancion) { audio.reproducir(cancion); }
}

// Si cambia Motor, Auto no hereda el cambio automáticamente
// Puedes inyectar distintos tipos de Motor sin cambiar Auto — testeable</div>

      <div class="kv-block">
        <div class="kv"><div class="kv-k">¿Por qué evitar herencia profunda?</div><div class="kv-v">La herencia crea acoplamiento rígido: un cambio en la clase base puede romper a todas las subclases. Jerarquías profundas son difíciles de entender y mantener. Si no existe una relación genuina "ES UN", la herencia introduce diseño frágil.</div></div>
        <div class="kv"><div class="kv-k">Cuándo usar herencia</div><div class="kv-v">Solo cuando existe una relación genuina, estable y obvia "ES UN": CuentaAhorro ES UNA CuentaBancaria. Si tienes dudas, usa composición. Go y Rust no tienen herencia — fuerzan la composición.</div></div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Paradigma Orientado a Aspectos (POA / AOP)</div>
      <p class="prose">Separa las <strong>incumbencias transversales</strong> (cross-cutting concerns) del código de negocio. Son funcionalidades que "cortan" a través de muchos módulos — colocarlas en cada clase genera código enredado (tangling) y duplicado.</p>

      <div class="kv-block">
        <div class="kv"><div class="kv-k">Cross-cutting concerns</div><div class="kv-v">Funcionalidades que afectan a múltiples módulos simultáneamente: seguridad (autenticación, autorización), logging (auditoría), gestión de transacciones, manejo de excepciones. No pertenecen a ninguna clase específica de negocio.</div></div>
        <div class="kv"><div class="kv-k">Aspecto</div><div class="kv-v">El módulo que encapsula una incumbencia transversal. Define <em>dónde</em> actúa (Pointcut: conjunto de Join Points seleccionados) y <em>qué</em> hace (Advice: el código a ejecutar).</div></div>
        <div class="kv"><div class="kv-k">Join point</div><div class="kv-v">Punto en la ejecución donde puede insertarse un aspecto: antes de un método (@Before), después (@After), alrededor (@Around), al lanzar una excepción.</div></div>
        <div class="kv"><div class="kv-k">Weaving</div><div class="kv-v">El proceso de inyectar el código del aspecto en los puntos de unión. Puede ocurrir en tiempo de compilación, carga de clases o en runtime.</div></div>
      </div>

      <div class="qcode">// SIN POA — el logging ensucia CADA método de negocio (tangling)
class ServicioFacturacion {
    void emitirFactura(Pedido p) {
        log.info("Iniciando emision de factura");    // logging repetido
        verificarSesion();                           // seguridad repetida
        // ... logica de negocio ...
        log.info("Factura emitida: " + p.getId());
    }
    void cancelarFactura(Pedido p) {
        log.info("Iniciando cancelacion");           // mismo logging copiado
        verificarSesion();                           // misma seguridad copiada
        // ... logica de negocio ...
    }
}

// CON POA (Spring AOP) — el aspecto se inyecta automáticamente
@Aspect
@Component
public class AspectoAuditoria {
    @Before("execution(* com.empresa.servicio.*.*(..))")  // Pointcut
    public void logAntes(JoinPoint jp) {                  // Advice
        log.info("Llamando: " + jp.getSignature().getName());
    }
}

// ServicioFacturacion ahora solo tiene logica de negocio — limpio
class ServicioFacturacion {
    void emitirFactura(Pedido p) { ... }    // el aspecto se inyecta solo
    void cancelarFactura(Pedido p) { ... }  // en todos los metodos
}</div>

      <div class="tip tip-red">
        <span class="tip-icon">🔴</span>
        <div class="tip-text"><strong>Confirmado en EGEL SOFT 23 preguntas 72, 73 y 129:</strong> Cuando el escenario describe un comportamiento que se aplica a múltiples clases simultáneamente — verificar sesión, guardar log de auditoría, gestionar transacciones — la respuesta es <strong>Aspecto (POA)</strong>, no una clase adicional de OO. La POA complementa a la OO, no la reemplaza. OO = lógica vertical de negocio. POA = servicios horizontales transversales.</div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Paradigma Funcional — con código</div>
      <p class="prose">Trata el cálculo como la evaluación de <strong>funciones matemáticas puras</strong>. El objetivo es minimizar efectos secundarios y estado mutable. Describe el <strong>QUÉ</strong> se quiere, no el CÓMO lograrlo paso a paso.</p>

      <div class="qcode">// Función IMPURA — tiene efectos secundarios y depende de estado externo
impuesto = 0.16
def calcular_total_impuro(precio):
    global impuesto              # depende de variable externa mutable
    print("Calculando...")       # efecto secundario: I/O
    return precio * (1 + impuesto)

# Problemas:
# 1. Si alguien cambia 'impuesto', la funcion da otro resultado
# 2. El print hace dificil testear en automatico
# 3. No puedes ejecutarla en paralelo sin riesgo

// Función PURA — mismo input SIEMPRE produce mismo output, sin efectos
def calcular_total_puro(precio, tasa):
    return precio * (1 + tasa)   # sin estado externo, sin I/O, sin sorpresas

calcular_total_puro(100, 0.16)  # siempre 116.0 — predecible, testeable</div>

      <div class="kv-block">
        <div class="kv"><div class="kv-k">Función pura</div><div class="kv-v">Para los mismos inputs, siempre devuelve el mismo output, y no modifica nada fuera de la función (sin efectos secundarios). Son predecibles y fáciles de probar.</div></div>
        <div class="kv"><div class="kv-k">Inmutabilidad</div><div class="kv-v">Una vez asignada, una variable no cambia. Si necesitas modificar datos, creas una nueva versión transformada. Elimina errores por estado compartido en concurrencia.</div></div>
        <div class="kv"><div class="kv-k">Lenguajes</div><div class="kv-v">Haskell (puramente funcional), F#, Lisp, Erlang. Python, JavaScript y Scala soportan el estilo funcional aunque no son puros.</div></div>
      </div>

      <div class="sub-label">HOF — Funciones de Orden Superior (map / filter / reduce)</div>
      <p class="prose">Las HOF reciben funciones como parámetros o las retornan. Son las herramientas centrales del estilo funcional — reemplazan los bucles imperativos con transformaciones declarativas.</p>

      <div class="qcode">numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

# map — transforma CADA elemento (no modifica la lista original)
cuadrados = list(map(lambda x: x ** 2, numeros))
# [1, 4, 9, 16, 25, 36, 49, 64, 81, 100]

# filter — selecciona elementos que cumplen la condicion
pares = list(filter(lambda x: x % 2 == 0, numeros))
# [2, 4, 6, 8, 10]

# reduce — agrega todos los elementos a un unico valor
from functools import reduce
suma = reduce(lambda acum, x: acum + x, numeros, 0)
# 55   (acumulador empieza en 0)

# Encadenados — estilo funcional puro (sin variables intermedias mutables)
resultado = reduce(
    lambda acum, x: acum + x,
    map(lambda x: x ** 2,
        filter(lambda x: x % 2 == 0, numeros))
)
# Suma de cuadrados de pares: 4+16+36+64+100 = 220

// Equivalente IMPERATIVO — mas verboso, estado mutable
int resultado = 0;
for (int n : numeros) {
    if (n % 2 == 0) {
        resultado += n * n;   // estado mutable modificado en cada iteracion
    }
}</div>

      <div class="sub-label">Evaluación Perezosa (Lazy Evaluation)</div>
      <p class="prose">Las expresiones no se evalúan hasta que su valor es estrictamente necesario. Permite trabajar con secuencias potencialmente infinitas y evita cómputo innecesario.</p>

      <div class="qcode">// Python — generadores son evaluación perezosa
def naturales():
    n = 0
    while True:       # secuencia INFINITA — nunca terminaría si se evaluara todo
        yield n       # produce UN valor y pausa — solo cuando se pide
        n += 1

gen = naturales()
print(next(gen))      # 0  — evalua SOLO lo necesario
print(next(gen))      # 1
print(next(gen))      # 2

# Tomar los primeros 5 de una secuencia infinita — sin memoria infinita
primeros_5 = list(itertools.islice(naturales(), 5))
# [0, 1, 2, 3, 4]

# EAGER (ansioso) — fallaría con secuencia infinita
# lista_infinita = list(naturales())  # se cuelga — evalua TODO de golpe

// Haskell — lazy por defecto en todo el lenguaje
take 5 [1..]        -- [1,2,3,4,5]   lista infinita, solo toma 5
take 3 (filter even [1..])   -- [2,4,6]   filtra infinita, toma 3</div>

      <div class="tip tip-amber">
        <span class="tip-icon">💡</span>
        <div class="tip-text"><strong>Ventaja en concurrencia:</strong> Al no haber estado mutable compartido, el código funcional no tiene condiciones de carrera. Por eso es ideal para sistemas de procesamiento masivo de datos (MapReduce, Apache Spark) y concurrencia de alto rendimiento. Erlang — puramente funcional — se usa en telecomunicaciones para sistemas con 99.9999% de disponibilidad.</div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Paradigma Lógico — con código Prolog</div>
      <p class="prose">El programador declara <strong>hechos y reglas</strong>. El motor del lenguaje usa inferencia lógica para encontrar respuestas a consultas. No hay control de flujo explícito: el motor decide cómo buscar la solución (Elmasri Cap. 24.4).</p>

      <div class="qcode">% Prolog — base de conocimiento: hechos y reglas

% HECHOS — proposiciones verdaderas
padre(juan, pedro).    % juan es padre de pedro
padre(juan, maria).    % juan es padre de maria
padre(pedro, ana).     % pedro es padre de ana
padre(pedro, luis).    % pedro es padre de luis

% REGLAS — permite inferir nuevos hechos
abuelo(X, Y) :- padre(X, Z), padre(Z, Y).
% X es abuelo de Y SI X es padre de Z Y Z es padre de Y

hermano(X, Y) :- padre(P, X), padre(P, Y), X \= Y.
% X e Y son hermanos SI tienen el mismo padre P y no son el mismo

% CONSULTAS — el motor infiere la respuesta
?- abuelo(juan, ana).
% true — el motor unifica X=juan, busca Z tal que padre(juan,Z)
%        encuentra Z=pedro, verifica padre(pedro,ana) — verdadero

?- hermano(pedro, maria).
% true — padre(juan,pedro) y padre(juan,maria) y pedro \= maria

?- abuelo(juan, Q).
% Q = ana ;   (backtracking — busca más soluciones)
% Q = luis</div>

      <div class="kv-block">
        <div class="kv"><div class="kv-k">Backtracking</div><div class="kv-v">Cuando un camino de inferencia llega a un callejón sin salida, el motor retrocede y prueba otra alternativa. Es el mecanismo de búsqueda exhaustiva de Prolog. No hay while ni for — la iteración es implícita.</div></div>
        <div class="kv"><div class="kv-k">Unificación</div><div class="kv-v">El algoritmo que intenta emparejar patrones y variables con valores concretos para que una regla sea aplicable. Es el núcleo del motor de Prolog. <code>padre(juan, X)</code> unifica X con pedro y maria.</div></div>
        <div class="kv"><div class="kv-k">Usos reales</div><div class="kv-v">IA clásica, sistemas expertos de diagnóstico médico, reglas de negocio complejas, bases de datos deductivas (Datalog).</div></div>
      </div>

      <div class="tip tip-amber">
        <span class="tip-icon">💡</span>
        <div class="tip-text"><strong>Clave para el EGEL:</strong> En el paradigma lógico no hay bucles ni control de flujo explícito. Si buscas un while o un for, no los encontrarás. La "iteración" está implícita en el backtracking del motor. El programador define el <em>qué</em> (conocimiento del dominio); el motor define el <em>cómo</em> (estrategia de búsqueda).</div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Paradigma Distribuido vs Paralelo — con código</div>

      <table class="comp-table">
        <tr><th>Dimensión</th><th>Paralelo</th><th>Distribuido</th></tr>
        <tr><td>Infraestructura</td><td>Una sola máquina con múltiples núcleos</td><td>Múltiples máquinas conectadas en red</td></tr>
        <tr><td>Memoria</td><td>Compartida (todos los núcleos acceden al mismo RAM)</td><td>Distribuida (cada nodo tiene su RAM; comunican por mensajes)</td></tr>
        <tr><td>Comunicación</td><td>Variables compartidas, mutex, semáforos</td><td>Paso de mensajes: RPC, HTTP, gRPC, cola de mensajes</td></tr>
        <tr><td>Problema principal</td><td>Condiciones de carrera, deadlocks</td><td>Latencia de red, consistencia eventual, fallos de nodo</td></tr>
        <tr><td>Ejemplo concreto</td><td>Algoritmo en GPU; servidor web con múltiples hilos en una máquina</td><td>Microservicios en AWS; Hadoop MapReduce; sistema bancario multinodo</td></tr>
      </table>

      <div class="qcode">// Condición de carrera — el bug más común en programación paralela
import threading

saldo = 1000   # variable compartida entre hilos

def retirar(monto):
    global saldo
    temp = saldo           # hilo A lee 1000
    # ... otro hilo puede ejecutarse aqui y también leer 1000 ...
    temp = temp - monto    # hilo A calcula 1000 - 200 = 800
    saldo = temp           # hilo A escribe 800
                           # hilo B también calculó 1000 - 300 = 700 y escribe 700
                           # resultado final: 700, pero deberían ser 500

# Dos retiros simultáneos
t1 = threading.Thread(target=retirar, args=(200,))   # retira 200
t2 = threading.Thread(target=retirar, args=(300,))   # retira 300
t1.start(); t2.start()
t1.join();  t2.join()
print(saldo)   # puede ser 800, 700 o 500 — no determinístico

// SOLUCIÓN — mutex (exclusión mutua): solo un hilo a la vez
lock = threading.Lock()

def retirar_seguro(monto):
    global saldo
    with lock:             # solo un hilo puede ejecutar este bloque
        if saldo &gt;= monto:
            saldo -= monto # operación atómica — nadie puede interrumpir

t1 = threading.Thread(target=retirar_seguro, args=(200,))
t2 = threading.Thread(target=retirar_seguro, args=(300,))
t1.start(); t2.start()
t1.join();  t2.join()
print(saldo)   # siempre 500 — resultado correcto y determinístico</div>

      <div class="tip tip-red">
        <span class="tip-icon">🔴</span>
        <div class="tip-text"><strong>Trampa del EGEL:</strong> "Varias sucursales bancarias conectadas en red, cada una con su propia base de datos" = <strong>distribuido</strong>. "Algoritmo que procesa imágenes usando 16 núcleos de una misma máquina" = <strong>paralelo</strong>. Y <em>concurrencia</em> es más amplio que ambos: es la capacidad de manejar múltiples actividades de forma intercalada — puede lograrse con un solo núcleo mediante time-slicing.</div>
      </div>

      <div class="divider"></div>
      <div class="sub-label">Lenguajes Multiparadigma</div>
      <p class="prose">Un lenguaje multiparadigma soporta más de un estilo de programación. El EGEL puede preguntar cuál paradigma predomina, o cuál lenguaje se adapta mejor a una combinación de estilos.</p>

      <div class="qcode">// Scala — OO + Funcional sobre JVM, el multiparadigma por excelencia

// OO: clases con encapsulamiento normal
class Cuenta(val titular: String, var saldo: Double) {
    def depositar(monto: Double): Unit = saldo += monto
}

// Funcional: inmutabilidad, HOF, sin efectos secundarios
val transacciones = List(100.0, -50.0, 200.0, -30.0)

val saldoFinal = transacciones
    .filter(_ &gt; 0)          // solo depositos — funcional puro
    .map(_ * 0.99)           // aplica comision del 1% — transforma
    .sum                     // reduce a un valor

println(saldoFinal)   // 296.01

// Java 8+ — funcional dentro de OO (lambdas y Streams)
List&lt;Integer&gt; numeros = Arrays.asList(1,2,3,4,5,6,7,8,9,10);

int resultado = numeros.stream()
    .filter(n -&gt; n % 2 == 0)     // HOF: filter
    .map(n -&gt; n * n)              // HOF: map
    .reduce(0, Integer::sum);     // HOF: reduce
// 220 — suma de cuadrados de pares</div>

      <div class="card-grid">
        <div class="tcard">
          <div class="tc-name">Python</div>
          <div class="tc-body">Imperativo + OO + funcional. Dinámico y fuerte. Excelente para ciencia de datos, IA, scripting. No es la primera opción cuando el escenario pide OO empresarial estricto.</div>
          <span class="tc-tag" style="background:rgba(234,88,12,.1);color:#ea580c">Dinámico · Fuerte</span>
        </div>
        <div class="tcard">
          <div class="tc-name">JavaScript</div>
          <div class="tc-body">Imperativo + OO basado en prototipos + funcional. Dinámico y débil. Único lenguaje nativo del navegador. Node.js lo lleva al backend.</div>
          <span class="tc-tag" style="background:rgba(234,88,12,.1);color:#ea580c">Dinámico · Débil</span>
        </div>
        <div class="tcard">
          <div class="tc-name">Scala</div>
          <div class="tc-body">OO + funcional puro sobre JVM. Diseñado explícitamente para fusionar ambos paradigmas. Apache Spark está escrito en Scala. Ideal para Big Data y sistemas altamente concurrentes.</div>
          <span class="tc-tag" style="background:rgba(234,88,12,.1);color:#ea580c">Estático · Fuerte</span>
        </div>
        <div class="tcard">
          <div class="tc-name">Java</div>
          <div class="tc-body">OO predominante + funcional desde Java 8 (lambdas, streams). Estático y fuerte. Empresarial. Portable vía JVM. Respuesta esperada para OO+portable+multiplataforma.</div>
          <span class="tc-tag" style="background:rgba(234,88,12,.1);color:#ea580c">Estático · Fuerte</span>
        </div>
      </div>

      <div class="sub-label">Tabla resumen — ¿Cuándo elegir cada paradigma?</div>
      <table class="comp-table">
        <tr><th>Paradigma</th><th>Elige cuando el problema...</th><th>Lenguajes representativos</th></tr>
        <tr><td>Imperativo</td><td>Requiere control fino de flujo, hardware, rendimiento crítico</td><td>C, C++, ensamblador</td></tr>
        <tr><td>OO</td><td>Modela entidades del mundo real con comportamiento y estado propio</td><td>Java, C#, Python, C++</td></tr>
        <tr><td>Funcional</td><td>Transformaciones de datos masivas, concurrencia, pureza matemática</td><td>Haskell, Scala, F#, Erlang</td></tr>
        <tr><td>Lógico</td><td>Razonamiento declarativo, reglas de negocio complejas, IA simbólica</td><td>Prolog, Datalog</td></tr>
        <tr><td>Aspectos (POA)</td><td>Servicios transversales (log, seguridad) que cruzan múltiples módulos</td><td>Java + Spring AOP, AspectJ</td></tr>
        <tr><td>Distribuido</td><td>Múltiples máquinas en red, tolerancia a fallos, escalabilidad horizontal</td><td>Erlang, REST/gRPC, Kafka</td></tr>
        <tr><td>Paralelo</td><td>Una máquina con múltiples núcleos, procesamiento intensivo de cómputo</td><td>C++ OpenMP, CUDA, Java threads</td></tr>
      </table>

    </div>
  `; }
});
