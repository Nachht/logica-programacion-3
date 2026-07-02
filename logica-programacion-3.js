const prompt = require('prompt-sync')();

let numero = parseInt(prompt("Ingrese un número:"));
let factorial = 1n;

// Se usa BigInt para que el factorial de un numero como 99 se muestre completo
// Sino se mostrara 9.33262154439441e+155
// Por eso mismo se usa 1n que es BigInt

for (let i = 1n; i <= BigInt(numero); i++) {
    factorial = factorial * i;
}

console.log("La multiplicacion de los numeros hasta " + numero + " es: " + factorial.toString());