

// Ejercicio 1.1 — var permite reasignar
var nombre = "Carlos";
console.log("1.1 Nombre inicial:", nombre);
nombre = "Andrés";
console.log("1.1 Nombre reasignado:", nombre);

// Ejercicio 1.2 — const NO permite reasignar
/*
    const PI = 3.14;
    PI = 5; 
    Explicación: const declara una constante. Una vez asignado
    su valor, no puede cambiarse. Intentarlo lanza un TypeError.
*/
console.log("1.2 const no permite reasignación (ver comentario en código)");

// Ejercicio 1.3 — let tiene scope de bloque
if (true) {
    let edad = 25;
    console.log("1.3 edad dentro del bloque:", edad); // ✅ funciona
}
// console.log(edad);
/*
    Explicación: let tiene scope de bloque {}. La variable edad
    solo existe dentro del if. Fuera del bloque no es accesible.
*/
console.log("1.3 edad fuera del bloque: no accesible (ReferenceError si se intenta)");

// 2. TIPOS DE DATOS (Primitivos y Complejos)

// Ejercicio 2.1 
let miString    = "Hola";
let miNumber    = 42;
let miBoolean   = true;
let miNull      = null;
let miUndefined = undefined;

console.log("2.1 string   :", typeof miString,    "→", miString);
console.log("2.1 number   :", typeof miNumber,    "→", miNumber);
console.log("2.1 boolean  :", typeof miBoolean,   "→", miBoolean);
console.log("2.1 null     :", typeof miNull,      "→", miNull,      "(typeof devuelve 'object', es un bug histórico de JS)");
console.log("2.1 undefined:", typeof miUndefined, "→", miUndefined);

// Ejercicio 2.2 
const persona = { nombre: "Laura", edad: 30 };
const hobbies = ["leer", "correr", "programar"];

console.log("2.2 tipo objeto:", typeof persona, "→", persona);
console.log("2.2 tipo array :", typeof hobbies, "→", hobbies);

console.log("2.2 ¿Es array?:", Array.isArray(hobbies));

// 3. CONVERSIÓN DE TIPOS (Implícita y Explícita)

// Ejercicio 3.1 
let numero1 = 10;
let numero2 = "5";

console.log("3.1 numero1 + numero2 =", numero1 + numero2);
// → "105" (string) — el + concatena porque numero2 es string

console.log("3.1 numero1 * numero2 =", numero1 * numero2);
// → 50 (number) — el * no puede concatenar, convierte numero2 a número

// Ejercicio 3.2 
let numAString   = String(25);
let stringANum   = Number("100");
let boolVacio    = Boolean("");
let boolConTexto = Boolean("hola");

console.log("3.2 String(25)      :", numAString,   "| tipo:", typeof numAString);
console.log("3.2 Number('100')   :", stringANum,   "| tipo:", typeof stringANum);
console.log("3.2 Boolean('')     :", boolVacio,    "→ string vacío es falsy");
console.log("3.2 Boolean('hola') :", boolConTexto, "→ string con contenido es truthy");



// 4. OPERADORES, CONDICIONALES, CICLOS Y EXCEPCIONES


// Ejercicio 4.1 
console.log("4.1 10 === '10':", 10 === "10");
// → false: compara valor Y tipo. 10 es number, "10" es string → no son iguales.
console.log("4.1 10 == '10' :", 10 == "10");
// → true: == hace conversión de tipos antes de comparar (coerción).

// Ejercicio 4.2 
let numero = 7;
if (numero % 2 === 0) {
    console.log("4.2", numero, "es par");
} else {
    console.log("4.2", numero, "es impar");
}

// Ejercicio 4.3 
process.stdout.write("4.3 Números del 1 al 5: ");
for (let i = 1; i <= 5; i++) {
    process.stdout.write(i + " ");
}
console.log();

// Ejercicio 4.4 
try {
    throw new Error("Este es un error.");
} catch (error) {
    console.log("4.4 Se capturó un error:", error.message);
    console.log("4.4 Mensaje amigable: Algo salió mal, pero la app sigue funcionando.");
}

// 5. FUNCIONES Y ARROW FUNCTIONS

// Ejercicio 5.1 
function multiplicar(a, b) {
    return a * b;
}
console.log("5.1 multiplicar(4, 5):", multiplicar(4, 5));

// Ejercicio 5.2 
const multiplicarArrow = (a, b) => a * b;
console.log("5.2 multiplicarArrow(4, 5):", multiplicarArrow(4, 5));

// Ejercicio 5.3
const saludar = () => "¡Hola a todos!";
console.log("5.3 saludar():", saludar());

// 6. SCOPE Y CONTEXTOS

// Ejercicio 6.1 
let variableGlobal = "Soy global";

function probarScope() {
    let variableLocal = "Soy local";
    console.log("6.1 Dentro de la función - global:", variableGlobal); 
    console.log("6.1 Dentro de la función - local :", variableLocal); 
}
probarScope();
console.log("6.1 Fuera de la función  - global:", variableGlobal); 
// console.log(variableLocal); 
console.log("6.1 Fuera de la función  - local : no accesible (ReferenceError si se intenta)");

// Ejercicio 6.2 
const coche = {
    marca: "Toyota",
    mostrarMarca: function () {
        console.log("6.2 La marca del coche es:", this.marca);
        // 'this' hace referencia al propio objeto 'coche'
    }
};
coche.mostrarMarca();
console.log("6.2 'this' dentro del método apunta al objeto 'coche' que contiene el método.");

// 7. ARRAYS

// Ejercicio 7.1 
let frutas = ["Manzana", "Banana"];
console.log("7.1 Array inicial      :", frutas);

frutas.push("Naranja");
console.log("7.1 Después de push()  :", frutas);

frutas.pop();
console.log("7.1 Después de pop()   :", frutas);

// Ejercicio 7.2 
let numeros = [1, 2, 3];

let dobles = numeros.map(n => n * 2);
console.log("7.2 map() × 2          :", dobles);

let mayoresA1 = numeros.filter(n => n > 1);
console.log("7.2 filter() > 1       :", mayoresA1);

// Ejercicio 7.3 
console.log("7.3 forEach() sobre frutas:");
frutas.forEach(fruta => console.log("   →", fruta));

let frutaEncontrada = frutas.find(f => f === "Banana");
console.log("7.3 find() 'Banana'    :", frutaEncontrada);

let indiceManzana = frutas.findIndex(f => f === "Manzana");
console.log("7.3 findIndex() 'Manzana':", indiceManzana);

// 8. OBJETOS Y CLASES
const libro = {
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    mostrarInfo: function () {
        console.log(`8.1 "${this.titulo}" escrito por ${this.autor}`);
    }
};
libro.mostrarInfo();

// Ejercicio 8.2 
class Animal {
    constructor(nombre) {
        this.nombre = nombre;
    }
    saludar() {
        return `Hola, soy un animal llamado ${this.nombre}.`;
    }
}

const gato = new Animal("Michi");
console.log("8.2", gato.saludar());

// Ejercicio 8.3 
class Perro extends Animal {
    constructor(nombre, raza) {
        super(nombre); // llama al constructor de Animal
        this.raza = raza;
    }
    saludar() {
        return `${super.saludar()} Soy un perro de raza ${this.raza}. ¡Guau!`;
    }
}

const perro = new Perro("Rex", "Labrador");
console.log("8.3", perro.saludar());