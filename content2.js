/* Módulos del 2.º parcial, machete y fuentes. */
window.MODULOS.push(
{
  id: "td", n: 11, parcial: 2, titulo: "Definición de procesos: tabla de decisión",
  resumen: "Condiciones, acciones, reglas, cantidad de reglas, simplificación y cómo partir una tabla grande.",
  bloques: [
    { t: "p", x: "La <b>definición de procesos</b> describe la lógica interna de un proceso del DFD. Las herramientas son el lenguaje estructurado, el árbol de decisión y la <b>tabla de decisión (TD)</b>, que es la que se toma en el parcial." },
    { t: "h", x: "Partes de la tabla" },
    { t: "img", src: "img/td-apunte.jpg", cap: "Estructura de una tabla de decisión (condiciones, acciones, reglas) en el resumen manuscrito [JAK]." },
    { t: "table", head: ["", "R1", "R2", "R3", "R4"], rows: [ ["<b>Condiciones</b>", "", "", "", ""], ["¿Es alumno?", "S", "S", "N", "N"], ["¿Tiene beca?", "S", "N", "S", "N"], ["<b>Acciones</b>", "", "", "", ""], ["Aplicar 8%", "X", "", "", ""], ["Cobrar matrícula", "X", "X", "X", "X"], ["Pedir DNI", "", "", "X", "X"] ] },
    { t: "ul", x: [
      "<b>Condiciones</b> (arriba a la izquierda): preguntas sobre los datos. Pueden ser binarias (S/N) o de valores múltiples (antigüedad: &lt;2, 2-4, ≥5).",
      "<b>Acciones</b> (abajo a la izquierda): lo que el proceso hace.",
      "<b>Reglas</b> (columnas): cada combinación de valores de condiciones con las acciones que dispara. Una regla puede disparar <b>varias acciones</b>.",
      "<b>Cantidad de reglas</b> = producto de la cantidad de valores de cada condición (2 condiciones binarias = 4; una de 3 valores y dos binarias = 12)." ] },
    { t: "h", x: "Simplificar y partir" },
    { t: "p", x: "Si dos reglas tienen las mismas acciones y difieren en una sola condición, se fusionan con un <b>guión (–)</b> en esa condición: \"no importa\". También se marca con guión una combinación imposible." },
    { t: "p", x: "Los parciales ponen un <b>máximo de reglas por tabla</b> (12 o 15). Cuando no alcanza, se arma una <b>tabla 0</b> que decide el caso principal (tipo de cliente, tipo de curso) y tiene como acción \"Ir a tabla n\". Cada condición aparece <b>una sola vez</b> por tabla y con todos sus valores (el error \"repite condición\" está marcado en un parcial corregido)." },
    { t: "mc", id: "td1", q: "Una TD tiene una condición de 3 valores y dos condiciones S/N. ¿Cuántas reglas tiene antes de simplificar?", o: ["5", "7", "12", "8"], a: 2, e: "3 × 2 × 2 = 12." },
    { t: "mc", id: "td2", q: "Dos reglas disparan las mismas acciones y sólo difieren en la condición \"¿Tiene beca?\". ¿Qué se hace?", o: ["Se dejan las dos", "Se fusionan en una regla con guión en \"¿Tiene beca?\"", "Se borra la condición de la tabla", "Se pasan a otra tabla"], a: 1, e: "El guión indica que esa condición no influye en esa regla." },
    { t: "mc", id: "td3", q: "Si un enunciado da 20 reglas y el máximo es 12, lo correcto es…", o: ["Entregar una tabla de 20", "Partir: una tabla 0 que deriva a tablas más chicas", "Eliminar condiciones", "Hacer un árbol"], a: 1, e: "Se encadenan tablas con la acción \"Ir a tabla n\"." },
    { t: "mc", id: "td4", q: "¿Dónde se usa la tabla de decisión dentro del análisis estructurado?", o: ["Para dibujar el contexto", "Para especificar la lógica de decisión de un proceso del DFD", "Para definir las entidades del DER", "Para planificar tareas"], a: 1, e: "Es una herramienta de definición de procesos. (Ojo con el V/F del 2.º parcial: la TD no define el proceso completo, representa su lógica de decisión.)" },
    { t: "exam", ref: "p19a-vf3" },
    { t: "exam", ref: "p19a-td1" },
    { t: "exam", ref: "p19c-vf2" }
  ]
},
{
  id: "dfd", n: 12, parcial: 2, titulo: "Diagrama de contexto, tabla de eventos y DFD",
  resumen: "Simbología, reglas de nombres, eventos externos y temporales, demoras y balanceo entre modelos.",
  bloques: [
    { t: "p", x: "Un sistema se descompone en procesos cada vez más detallados (enfoque <b>top-down</b>). El DFD muestra cómo circula y se transforma la información entre el contexto y los procesos internos. Hay DFD <b>lógico</b> (qué datos y procesos, sin tecnología, el que se usa en la materia) y <b>físico</b> (con software, hardware y archivos)." },
    { t: "h", x: "Diagrama de contexto (DC)" },
    { t: "p", x: "Es el DFD de nivel 0: el sistema es <b>un único proceso</b>, rodeado de las <b>entidades externas</b> con las que intercambia <b>flujos de datos</b>. Muestra el límite del sistema. No hay flujos entre entidades externas (lo que pasa entre ellas no interesa)." },
    { t: "img", src: "img/dfd-modelos.jpg", cap: "Relación entre DC, DFD, DD y DER. Presentación de la cátedra (aula 2026), «Diagrama de Flujo de Datos»." },
    { t: "h", x: "Tabla de eventos (TE)" },
    { t: "p", x: "Un <b>evento</b> es un suceso que requiere una respuesta del sistema. Es <b>externo</b> si lo origina una entidad externa con un <b>estímulo</b> (flujo activador), o <b>temporal</b> si lo dispara el tiempo (\"todos los viernes\", \"el último día hábil del mes\")." },
    { t: "table", head: ["Tipo", "Descripción", "Estímulo", "Respuesta", "Entidad", "Función/Proceso"], rows: [
      ["Externo", "El cliente solicita un producto", "Producto_Solicitado", "Factura_Emitida, Producto_Faltante", "Cliente, Dto. Compras", "Realizar venta"],
      ["Temporal", "Los viernes se hace el informe de ventas", "—", "Ventas_Realizadas", "Gerente", "Calcular ventas realizadas"] ] },
    { t: "h", x: "Simbología y reglas del DFD" },
    { t: "img", src: "img/dfd-simbologia.jpg", cap: "Simbología del DFD. Presentación de la cátedra (aula 2026), «Diagrama de Flujo de Datos»." },
    { t: "table", head: ["Elemento", "Qué es", "Nombre", "Reglas"], rows: [
      ["Entidad externa", "Persona, área, organización o sistema que origina o recibe datos", "Sustantivo en <b>singular</b>", "Se puede repetir para no cruzar flujos (con una rayita en la esquina)"],
      ["Flujo de datos", "Información que viaja", "<b>Sustantivo + adjetivo</b> (Factura_Emitida)", "No une entidades entre sí ni procesos entre sí; el estímulo dispara un proceso"],
      ["Proceso", "Función que transforma datos para responder a un evento", "<b>Frase verbal</b> (Realizar venta), numerado", "Tiene al menos una entrada y una salida; debe estar activado por un evento externo o temporal representado en el DFD; no quedan procesos sueltos"],
      ["Demora", "Datos retenidos o disponibles para usar después", "En <b>plural</b>, con código Dn", "Las demoras no se comunican entre sí; estímulos y flujos de salida no se demoran; no indica el soporte físico"] ] },
    { t: "p", x: "Un proceso se relaciona con otro <b>a través de las demoras</b>. Un flujo de un proceso hacia una demora es inserción, actualización o baja; de la demora hacia el proceso, una consulta. Lo que entra a una demora tiene que ser igual a lo que sale (el conjunto de datos demorados)." },
    { t: "img", src: "img/dfd-demoras.jpg", cap: "Interacción entre procesos y demoras. Presentación de la cátedra (aula 2026), «Diagrama de Flujo de Datos»." },
    { t: "tip", x: "<b>Balanceo DC-TE-DFD</b>: las mismas entidades en DC y DFD (sin contar repetidas); los mismos flujos de entrada y salida con el mismo nombre; los estímulos y respuestas de la TE coinciden con los del DFD; y los procesos de la TE son los del DFD." },
    { t: "img", src: ["img/dfd-ej-enunciado.jpg", "img/dfd-ej-te.jpg"], cap: "Ejemplo de la cátedra: enunciado y tabla de eventos. Presentación de la cátedra (aula 2026), «Diagrama de Flujo de Datos»." },
    { t: "img", src: ["img/dfd-ej-dc.jpg", "img/dfd-ej-dfd.jpg"], cap: "Resolución del ejemplo: diagrama de contexto y DFD. Presentación de la cátedra (aula 2026), «Diagrama de Flujo de Datos»." },
    { t: "mc", id: "dfd1", q: "¿Cuál es un nombre correcto de flujo de datos?", o: ["Registrar pago", "Pagos", "Pago_Aprobado", "Tesorería"], a: 2, e: "Sustantivo + adjetivo. \"Registrar pago\" es un proceso, \"Pagos\" una demora y \"Tesorería\" una entidad." },
    { t: "mc", id: "dfd2", q: "\"El último día hábil del mes se genera el listado de reembolsos para Contabilidad\" es un evento…", o: ["Externo", "Temporal", "Interno", "No es un evento"], a: 1, e: "Lo dispara una condición de tiempo, no una entidad externa: temporal, sin estímulo." },
    { t: "mc", id: "dfd3", q: "¿Cuál de estas conexiones está permitida en un DFD?", o: ["Entidad externa → entidad externa", "Demora → demora", "Proceso → demora", "Proceso → proceso directamente"], a: 2, e: "Los procesos se comunican mediante demoras; nunca demora-demora ni entidad-entidad." },
    { t: "mc", id: "dfd4", q: "En el DC del sistema, ¿qué NO puede aparecer?", o: ["Entidades externas", "Flujos de entrada", "Demoras", "Estímulos"], a: 2, e: "El DC muestra el sistema como un solo proceso; las demoras son internas y aparecen recién en el DFD de nivel 1." },
    { t: "mc", id: "dfd5", q: "El balanceo exige que…", o: ["El DFD tenga más entidades que el DC", "Los flujos de entrada y salida del DC estén en el DFD con el mismo nombre", "Cada demora tenga un estímulo", "Los procesos se llamen igual que las entidades"], a: 1, e: "Entidades, flujos y procesos deben coincidir entre DC, TE y DFD." },
    { t: "exam", ref: "p2a-t3" },
    { t: "exam", ref: "p2a-vf1" },
    { t: "exam", ref: "p2a-vf5" },
    { t: "exam", ref: "p2b-dfd" }
  ]
},
{
  id: "dd", n: 13, parcial: 2, titulo: "Diccionario de datos",
  resumen: "Componentes (FD, DEM, ED, DE) y la notación de opcionales, repetitivos y excluyentes.",
  bloques: [
    { t: "p", x: "El <b>diccionario de datos (DD)</b> reúne las características (formato, tipo, significado) de <b>todos</b> los datos del negocio en un único lugar, ordenado <b>alfabéticamente</b>. Refleja el contenido de los modelos (DFD y DER)." },
    { t: "h", x: "Componentes" },
    { t: "table", head: ["Componente", "Qué tiene"], rows: [
      ["Flujo de datos (FD)", "Nombre del DFD, <b>origen – destino</b> (P1 – a), y sus atributos o estructuras"],
      ["Demora (DEM)", "Nombre, <b>código Dn</b> y sus atributos o estructuras"],
      ["Estructura de datos (ED)", "Nombre y conjunto de atributos (o ED) que definen una idea"],
      ["Atributo o dato elemental (DE)", "Nombre y tipo: numérico, alfanumérico o valores predefinidos (Activo/No activo)"] ] },
    { t: "h", x: "Notación" },
    { t: "img", src: "img/dd-atributos.jpg", cap: "Opcionales, repetitivos y excluyentes. Presentación de la cátedra (aula 2026), «Diccionario de Datos»." },
    { t: "ul", x: ["<b>Opcional</b>: entre paréntesis → <code>( Dirección_Cliente )</code>", "<b>Repetitivo</b>: asterisco con mínimo y máximo → <code>Teléfono_Cliente *(1,3)</code>, <code>Artículo *(1,n)</code>", "<b>Excluyentes</b>: entre corchetes, toma uno u otro, nunca los dos → <code>[ egresado_colegio_nacional  egresado_otro_país ]</code>"] },
    { t: "pre", x: "Historial_Cliente (DEM)  D1\n   Historial_Comercial\n\nHistorial_Comercial (ED)\n   Numero_Cliente\n   Nombre_Cliente\n   Tipo_Cliente\n   Estado_Actual\n   Deuda_Actual\n\nTipo_Cliente (DE)   (mayorista / minorista)\nEstado_Actual (DE)  (Activo / No Activo)\nDeuda_Actual (DE)   Numérico" },
    { t: "img", src: ["img/dd-flujo.jpg", "img/dd-completo.jpg"], cap: "Ejemplo de flujo de datos y ejemplo completo con demora. Presentación de la cátedra (aula 2026), «Diccionario de Datos»." },
    { t: "mc", id: "dd1", q: "¿Cómo se escribe que un cliente puede tener de 0 a 2 teléfonos?", o: ["( Teléfono_Cliente )", "Teléfono_Cliente *(0,2)", "[ Teléfono_Cliente ]", "Teléfono_Cliente (2)"], a: 1, e: "Asterisco con mínimo y máximo: repetitivo." },
    { t: "mc", id: "dd2", q: "\"Un alumno es egresado de colegio nacional o egresado de otro país, nunca las dos\" se escribe con…", o: ["Paréntesis", "Asterisco", "Corchetes", "Guión"], a: 2, e: "Los corchetes indican atributos excluyentes." },
    { t: "mc", id: "dd3", q: "¿Qué dato lleva un flujo de datos en el DD que no lleva una demora?", o: ["El código Dn", "El origen – destino", "El tipo de dato", "El orden alfabético"], a: 1, e: "El FD indica de dónde parte y a dónde llega (P1 – a); la demora lleva su código Dn." },
    { t: "exam", ref: "p2a-vf8" },
    { t: "exam", ref: "p2b-dd" }
  ]
},
{
  id: "der", n: 14, parcial: 2, titulo: "Modelo entidad-relación (DER)",
  resumen: "Entidades, atributos, cardinalidad vs modalidad, relaciones unarias, claves y entidades asociativas.",
  bloques: [
    { t: "p", x: "El DER representa, con alto nivel de abstracción, los datos que el sistema <b>persiste</b>. Se compone de <b>entidades</b>, <b>atributos</b> y <b>relaciones</b>, y es la base para diseñar una base de datos relacional." },
    { t: "ul", x: [
      "<b>Entidad</b>: idea relevante del negocio cuya información se guarda. Sustantivo en <b>singular</b> (Alumno, Cliente minorista, Factura). Se dibuja con un rectángulo. Cada ocurrencia es una <b>instancia</b>.",
      "<b>Atributo</b>: característica de la entidad cuyo valor varía entre instancias (Nombre, Legajo, Fecha de nacimiento).",
      "<b>Relación</b>: vínculo lógico entre entidades, una línea que puede nombrarse Rn." ] },
    { t: "img", src: "img/der-ejemplo.jpg", cap: "Entidades, relación, clave y atributos. Presentación de la cátedra (aula 2026), «DER»." },
    { t: "h", x: "Cardinalidad y modalidad" },
    { t: "ul", x: [
      "<b>Cardinalidad</b> = número <b>máximo</b> de instancias relacionadas: 1 a 1, 1 a N, N a M. Se dibuja <b>cerca de la entidad</b>.",
      "<b>Modalidad</b> = número <b>mínimo</b>: <b>obligatoria</b> (siempre se relaciona) u <b>opcional</b> (puede no relacionarse). Se dibuja <b>cerca del centro</b> de la relación." ] },
    { t: "img", src: ["img/der-cardinalidad.jpg", "img/der-modalidad.jpg"], cap: "Notación de cardinalidad y de modalidad. Presentación de la cátedra (aula 2026), «DER»." },
    { t: "p", x: "<b>Relación unaria</b> (recursiva): una entidad con otra instancia de sí misma (un empleado supervisa a otros; una declaración jurada rectifica a otra). Las relaciones <b>N a M</b> se resuelven con una entidad asociativa que guarda los datos propios de la relación (Inscripción entre Alumno y Curso, con fecha y nota)." },
    { t: "img", src: ["img/der-nm.jpg", "img/der-subtipo.jpg"], cap: "Relaciones muchos a muchos (con entidad asociativa) y supertipo-subtipo. Presentación de la cátedra (aula 2026), «DER»." },
    { t: "h", x: "Claves" },
    { t: "p", x: "Una <b>clave</b> identifica unívocamente cada instancia. Las <b>candidatas</b> son los atributos (o combinaciones) que podrían serlo; se elige una como <b>clave primaria</b>, que debe ser única, mínima y no nula. Según su clave, una entidad es <b>fuerte</b> (se identifica sola) o <b>débil</b> (necesita la clave de otra para identificarse). Según generalización, hay supertipos y subtipos (Empleado → Docente, No docente)." },
    { t: "img", src: "img/der-ejemplo2.jpg", cap: "Ejemplo DER de la cátedra (financiera: socios, tarjetas, productos, bancos). Presentación de la cátedra (aula 2026), «DER»." },
    { t: "img", src: "img/der-factura.jpg", cap: "DER armado a partir de una factura. Presentación de la cátedra (aula 2026), «DER»." },
    { t: "mc", id: "der1", q: "\"Un empleado debe pertenecer a un departamento\": la palabra \"debe\" indica…", o: ["Cardinalidad 1", "Modalidad obligatoria", "Relación N a M", "Clave primaria"], a: 1, e: "El mínimo (siempre participa) es la modalidad." },
    { t: "mc", id: "der2", q: "Un alumno cursa muchas materias y una materia tiene muchos alumnos, y hay que guardar la nota. ¿Cómo se modela?", o: ["Atributo nota en Alumno", "Relación 1 a N", "Relación N a M resuelta con una entidad asociativa Cursada con la nota", "Relación unaria"], a: 2, e: "La nota es de la relación, no de ninguna de las dos entidades." },
    { t: "mc", id: "der3", q: "Una declaración jurada rectificativa reemplaza a otra declaración. Eso es una relación…", o: ["Unaria (recursiva)", "1 a 1 entre entidades distintas", "N a M", "De herencia"], a: 0, e: "La entidad se relaciona consigo misma. Así está en el DER del Hito 5 del TP (DECLARACION_JURADA recursiva)." },
    { t: "exam", ref: "p2a-t4" },
    { t: "exam", ref: "p2a-vf4" },
    { t: "exam", ref: "p2a-vf6" },
    { t: "exam", ref: "p2b-der" }
  ]
},
{
  id: "uml", n: 15, parcial: 2, titulo: "UML y diagrama de clases",
  resumen: "Clase, atributos, visibilidad, asociación, agregación, composición, herencia; modelos estáticos y dinámicos.",
  bloques: [
    { t: "p", x: "UML es el lenguaje de modelado del enfoque <b>orientado a objetos</b>. Separa modelos <b>estáticos</b> (estructura: clases, objetos, componentes) de <b>dinámicos</b> (comportamiento en el tiempo: casos de uso, secuencia, actividad, estados)." },
    { t: "h", x: "Clase" },
    { t: "p", x: "Una <b>clase</b> es una plantilla que describe un conjunto de objetos con la misma estructura y comportamiento (el plano; el objeto es el edificio construido). Se dibuja con tres compartimentos: <b>nombre</b> (sustantivo singular, mayúscula inicial), <b>atributos</b> (<code>- nombre: String</code>) y <b>métodos</b> (<code>+ calcularSalario(): Double</code>)." },
    { t: "p", x: "Visibilidad: <code>+</code> pública, <code>-</code> privada, <code>#</code> protegida (la clase y sus subclases), <code>~</code> de paquete." },
    { t: "h", x: "Relaciones" },
    { t: "table", head: ["Relación", "Significa", "Notación", "Ejemplo"], rows: [
      ["Asociación", "Conexión estructural duradera; una clase conoce a otra", "Línea (con flecha si es unidireccional), multiplicidad 1, 0..1, *, 1..*", "Cliente 1 — * Pedido"],
      ["Agregación", "Todo-parte; las partes <b>pueden existir</b> sin el todo", "Rombo <b>vacío</b> del lado del todo", "Equipo ◇— Jugador"],
      ["Composición", "Todo-parte fuerte; las partes <b>no existen</b> sin el todo", "Rombo <b>lleno</b> del lado del todo", "Casa ◆— Habitación"],
      ["Herencia", "Generalización: la hija hereda atributos y métodos", "Flecha con triángulo vacío hacia el padre", "Vehículo ◁— Auto"],
      ["Dependencia", "Uso ocasional, no estructural", "Flecha punteada", "SistemaFacturacion ⇢ Impresora"] ] },
    { t: "img", src: "img/cla-simbolos.jpg", cap: "Glosario de símbolos UML. Apunte «Diagrama de Clases UML» (aula 2026)." },
    { t: "p", x: "Una <b>clase abstracta</b> no se instancia (Vehículo); agrupa lo común de sus subclases. Una <b>interfaz</b> define operaciones que otras clases implementan. En análisis las dependencias casi no se modelan." },
    { t: "mc", id: "uml1", q: "Un pedido tiene líneas de pedido que no tienen sentido si se borra el pedido. La relación es…", o: ["Asociación", "Agregación", "Composición", "Dependencia"], a: 2, e: "Las partes no existen sin el todo: composición, rombo lleno." },
    { t: "mc", id: "uml2", q: "Un departamento tiene empleados, pero si el departamento se cierra los empleados siguen existiendo. Es…", o: ["Composición", "Agregación", "Herencia", "Dependencia"], a: 1, e: "Todo-parte donde las partes sobreviven al todo: agregación." },
    { t: "mc", id: "uml3", q: "¿Cuál es un diagrama estático?", o: ["Diagrama de secuencia", "Diagrama de actividad", "Diagrama de clases", "Diagrama de estados"], a: 2, e: "El de clases muestra la estructura; los otros tres son de comportamiento." },
    { t: "mc", id: "uml4", q: "El símbolo # delante de un atributo indica visibilidad…", o: ["Pública", "Privada", "Protegida", "De paquete"], a: 2, e: "Protegida: accesible desde la clase y sus subclases." },
    { t: "exam", ref: "p2a-t2" },
    { t: "exam", ref: "p2a-t6" },
    { t: "exam", ref: "p2a-vf7" },
    { t: "exam", ref: "p2a-c3" }
  ]
}
);

window.MACHETE = `
<h2>1.er parcial (recuperatorio lunes 14/12, 8:30)</h2>
<ul>
<li><b>SI</b> = subsistemas interrelacionados que <b>recolectan, almacenan, procesan y distribuyen</b> información para decisiones y control. En el ejemplo, mostrá entradas, proceso, salidas y quién decide con eso.</li>
<li><b>TGS</b>: sinergia (todo &gt; suma de partes), jerarquía (subsistemas dentro de suprasistemas), entropía (desorden), homeostasis (equilibrio), adaptabilidad (cambiar para sobrevivir).</li>
<li><b>Metodología</b>: Reconocimiento → Relevamiento → Diagnóstico → Factibilidad → Análisis de requisitos → Diseño → Desarrollo → Pruebas → Puesta en marcha → Mantenimiento → Sustitución. Transversales: proyecto, calidad, configuración.</li>
<li><b>Ciclos</b>: cascada (req. estables) · prototipo evolutivo/desechable (usuario no sabe) · espiral (<b>riesgos</b>, más costo) · incremental (usable desde la 1.ª entrega) · ágil (cambio bienvenido).</li>
<li><b>IR</b>: carta · índice · nombre · objetivo org. · objetivo del mandato · sponsor · estructura (Anexo A) · funciones · procesos (Anexo B) · problemas/necesidades · conclusiones (qué relevar). Sin soluciones. Datos faltantes aparte y concretos.</li>
<li><b>RF</b> = qué hace (avisar por stock mínimo es RF). <b>RNF</b>: producto (10 s, usuario y contraseña) · organizacional (Oracle, web) · externo (leyes).</li>
<li><b>CU</b>: actor en singular · verbo + objeto · cada paso con sujeto · alternativos 4.1, 4.2… → Ir al paso n / Fin CU · include = siempre · extend = opcional · Iniciar sesión: 3 formas válidas.</li>
<li><b>CPM</b>: ida con máximo, vuelta con mínimo, holgura = tardío − temprano, crítico = holgura 0 (puede haber varios caminos). Crítica atrasada x → proyecto +x. No crítica: hasta su holgura no pasa nada.</li>
<li><b>PERT</b>: te = (o + 4m + p)/6.</li>
<li><b>Agilidad</b>: 4 valores, PO ordena backlog, SM remueve impedimentos, Review = visibilidad al cliente. HU: Como… quiero… para… · Card, Conversation, Confirmation · INVEST.</li>
</ul>
<h2>2.º parcial (recuperatorio jueves 10/12, 8:30)</h2>
<ul>
<li><b>TD</b>: reglas = producto de valores · guión = no importa · tabla 0 para partir · no repetir condición.</li>
<li><b>DFD</b>: entidad singular · flujo sustantivo+adjetivo · proceso verbo · demora plural Dn · procesos se comunican por demoras · demoras no se hablan entre sí · estímulos y salidas del sistema no se demoran · cada proceso activado por un evento.</li>
<li><b>TE</b>: Tipo · Descripción · Estímulo · Respuesta · Entidad · Proceso. Temporal = sin estímulo.</li>
<li><b>Balanceo</b>: mismas entidades, flujos (mismo nombre) y procesos en DC, TE y DFD.</li>
<li><b>DD</b>: FD (origen–destino), DEM (Dn), ED, DE (tipo) · ( ) opcional · *(1,n) repetitivo · [ ] excluyentes · orden alfabético.</li>
<li><b>DER</b>: cardinalidad = máximo (cerca de la entidad) · modalidad = mínimo (cerca del centro) · unaria · N a M → asociativa.</li>
<li><b>Clases</b>: + - # ~ · asociación · agregación ◇ (parte sobrevive) · composición ◆ (no sobrevive) · herencia ◁. Clases = estático; secuencia/actividad/estados/CU = dinámico.</li>
</ul>
<h2>Para justificar un V/F</h2>
<p>Decí V o F, después la regla de la teoría con sus palabras clave, y un ejemplo corto. Si la afirmación es falsa, corregila: \"es falso porque…; lo correcto es…\".</p>`;

window.FUENTES = `Aula virtual ADS 2026 K2151 (Ing. Ramiro Garbarini, Fernando Muraca, Luciana Bertolani): presentaciones de metodología, ciclos de vida, técnicas de obtención, agilidad, historias de usuario, procesos de negocio, requerimientos, casos de uso (apunte v202503), DER v2025, diagrama de clases, DC/TE/DFD y diccionario de datos. Parciales de la cátedra Pollo-Cattaneo (donde está Cinthia Vegega), escaneados en tu carpeta <code>cursada pollo</code>. Hilos de UTNianos (los adjuntos no se pueden bajar sin cuenta, por eso no están cargados): <a href="https://www.utnianos.com.ar/foro/tema-parciales-pollo-mansilla-2024-ads-analisis-de-sistemas" target="_blank">Parciales Pollo-Mansilla 2024</a>, <a href="https://www.utnianos.com.ar/foro/tema-aporte-primer-parcial-an%C3%A1lisis-de-sistemas-13-06-2018" target="_blank">1.er parcial 13/06/2018</a>, <a href="https://www.utnianos.com.ar/foro/tema-aporte-segundo-parcial-an%C3%A1lisis-de-sistemas-31-10-2018" target="_blank">2.º parcial 31/10/2018</a>, <a href="https://www.utnianos.com.ar/foro/tema-an%C3%A1lisis-de-sistemas-parciales" target="_blank">Análisis de Sistemas: parciales</a>, <a href="https://www.utnianos.com.ar/foro/tema-analisis-de-sistemas-resumen-del-primer-y-segundo-parcial" target="_blank">Resumen 1.er y 2.º parcial</a>, <a href="https://www.utnianos.com.ar/foro/tema-resumen-completo-primer-parcial-de-an%C3%A1lisis-de-sistemas" target="_blank">Resumen completo 1.er parcial</a>. Vegega figura en el equipo docente de ADS según <a href="https://frba.utn.edu.ar/ead/seguimos-con-los-relatos-de-experiencias-de-evaluacion-en-la-virtualidad/" target="_blank">esta nota de EAD FRBA</a>. Libro de cátedra: Pollo-Cattaneo, <i>Resolviendo problemas en los sistemas de información</i>.`;
