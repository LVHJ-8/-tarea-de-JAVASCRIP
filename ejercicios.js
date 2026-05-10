/* === FUNCIONES PARA CADA EJERCICIO === */
// 5. Área del Rectángulo
function calcularArea() {
    const base = parseFloat(document.getElementById('base').value);
    const altura = parseFloat(document.getElementById('altura').value);
    const resultado = base * altura;
    document.getElementById('resultado').innerText = "Área: " + (isNaN(resultado) ? "0" : resultado);
}
// 6. Celsius a Fahrenheit
function convertirTemperatura() {
    const celsius = parseFloat(document.getElementById('celsius').value);
    const fahrenheit = (celsius * 9/5) + 32;
    document.getElementById('resultado').innerText = celsius + "°C equivalen a " + fahrenheit.toFixed(2) + "°F";
}
// 7. Descuento de Producto
function calcularDescuento() {
    const precio = parseFloat(document.getElementById('precio').value);
    const descuento = precio * 0.20;
    const precioFinal = precio - descuento;
    document.getElementById('resultado').innerText = `Original: S/ ${precio} | Final (-20%): S/ ${precioFinal}`;
}
// 8. Tabla de Multiplicar
function mostrarTabla() {
    const num = parseInt(document.getElementById('numTabla').value);
    let htmlTabla = "";
    if(!isNaN(num)) {
        for(let i = 1; i <= 10; i++) {
            htmlTabla += `${num} x ${i} = ${num * i}\n`;
        }
        document.getElementById('resultado').innerText = htmlTabla;
    }
}
// 9. Contar Números Pares
function contarPares() {
    const input = document.getElementById('listaNumeros').value;
    // Convierte el texto "4, 7, 10" en un array de números [4, 7, 10]
    const numeros = input.split(',').map(Number);
    const pares = numeros.filter(n => n % 2 === 0).length;
    document.getElementById('resultado').innerText = "Cantidad de números pares: " + pares;
}
// 10. Rendimiento Académico
function evaluarRendimiento() {
    const prom = parseFloat(document.getElementById('promedio').value);
    let nivel = "";
    if (prom >= 18) nivel = "Excelente";
    else if (prom >= 15) nivel = "Bueno";
    else if (prom >= 11) nivel = "Regular";
    else nivel = "Bajo";
    document.getElementById('resultado').innerText = "Nivel de rendimiento: " + nivel;
}
/* === FUNCIÓN PARA LIMPIAR (BORRAR) === */
function borrar() {
    const inputs = document.querySelectorAll('input');
    inputs.forEach(input => input.value = "");
    document.getElementById('resultado').innerText = "Resultado: ";
}