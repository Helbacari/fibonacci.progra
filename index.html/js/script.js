/**
 * FIBONACCI SAVER - Motor de Cálculo Financiero Escalar
 * Desarrollado para optimizar el uso de memoria sin arreglos/vectores.
 */

// 1. Vinculamos el botón al script usando su ID de forma limpia
document.getElementById('btn-calcular').addEventListener('click', calcularFibonacci);

function calcularFibonacci() {
    // 2. Capturamos los elementos del DOM mediante getElementById
    var inputDinero = document.getElementById('base-dinero');
    var inputNiveles = document.getElementById('niveles');
    var divResultado = document.getElementById('resultado');

    // 3. Extraemos y transformamos los valores ingresados por el usuario
    var baseDinero = parseFloat(inputDinero.value);
    var niveles = parseInt(inputNiveles.value);

    // 4. Validaciones de rango seguro y control de errores en la interfaz
    if (isNaN(baseDinero) || baseDinero <= 0) {
        divResultado.innerHTML = "<span class='error-msg'>⚠ Por favor, ingresa un depósito inicial válido y mayor a 0.</span>";
        return;
    }
    
    if (isNaN(niveles) || niveles < 2 || niveles > 24) {
        divResultado.innerHTML = "<span class='error-msg'>⚠ El rango de semanas permitido para el reto es de 2 a 24 semanas.</span>";
        return;
    }

    // 5. Inicialización de variables escalares puras (Regla del desafío)
    var a = 1; // F(1) -> Primera semana
    var b = 1; // F(2) -> Segunda semana
    var c;     // Variable temporal para el cálculo del siguiente estado
    var acumulado = 0; // Acumulador del capital total ahorrado

    // 6. Preparación de la estructura HTML que se va a inyectar
    var html = "<h3>Proyección de Ahorro Estructurado:</h3>";
    html = html + "<div class='fib-grid'>"; // Contenedor que activa el diseño Grid CSS

    // 7. Ciclo iterativo 'while' para procesar los flujos monetarios semana a semana
    var i = 1;
    while (i <= niveles) {
        // Cálculo del depósito correspondiente a la semana actual
        var depositoSemana = a * baseDinero;
        
        // Sumamos el depósito al acumulador global
        acumulado = acumulado + depositoSemana;

        // Construimos la tarjeta visual para la semana actual
        html = html +
            "<div class='fib-item'>" +
            "  <span class='fib-nivel'>Semana " + i + "</span>" +
            "  <span class='fib-valor'>Bs. " + depositoSemana.toFixed(2) + "</span>" +
            "  <span class='fib-flor'>Total: Bs. " + acumulado.toFixed(2) + "</span>" +
            "</div>";

        // Transición de estados matemáticos (Algoritmo estándar de Fibonacci)
        c = a + b; // Suma de los dos estados anteriores
        a = b;     // El estado actual pasa a ser el primero del siguiente ciclo
        b = c;     // El resultado de la suma pasa a ser el segundo del siguiente ciclo
        
        i = i + 1; // Incrementamos el contador del ciclo
    }

    html = html + "</div>"; // Cerramos la rejilla Grid
    
    // 8. Inyectamos todo el HTML generado dentro del contenedor de destino
    divResultado.innerHTML = html;
}