//ejercicio1
/*function Esprimo(numero) {
    if (numero > 1) {
        for (let i = 2; i < numero; i++) {
            if (numero % i === 0) {
                return (`el número ${numero} no es un número primo`);
            }
        }
        return (`el número ${numero} es un número primo`);
    } else {
        return (`el número ${numero} no es un número primo`);
    }
}

console.log(Esprimo(7));
console.log(Esprimo(2));
console.log(Esprimo(1));
console.log(Esprimo(3));
console.log(Esprimo(5));
console.log(Esprimo(8));




//ejercicio2
function DiferenciaNúmeros(...numeros) {
    let mayor = Math.max(...numeros);
    let menor = Math.min(...numeros);
    console.log(`el número máximo es: ${mayor}`);
    console.log(`el número mínimo es: ${menor}`);
    return (`la diferencia entre el número máximo y el número mínimo es: ${mayor - menor}`);
}

console.log(DiferenciaNúmeros(10, 5, 8, 3, 12));



//ejercicio3
function CalcularCuenta() {
    let total =Number(prompt("Ingrese el total de la cuenta:"));
    let propina = 0;
    if(total > 50) {
        propina= total * 0.15;
    }else if(total <= 50) {
        propina = total * 0.10;
    }
    return (`El total de la cuenta es: ${total}, la propina es: ${propina} y el total a pagar es: ${total + propina}`);
}
console.log(CalcularCuenta());



//ejercicio4
function sistemaAutenticacion() {
    const usuarios = [
        { usuario: "admin", contrasena: "1234" },
        { usuario: "user", contrasena: "abcd" }
    ];

    const intentos = 3;

    for (let i = 1; i <= intentos; i++) {
        let usuarioIngreso = prompt(`Intento ${i}/${intentos}\nUsuario:`);
        let contraseñaIngreso = prompt(`Intento ${i}/${intentos}\nContraseña:`);

        let verifica = false;

        for (let j = 0; j < usuarios.length; j++) {
            if (usuarios[j].usuario === usuarioIngreso && usuarios[j].contrasena === contraseñaIngreso) {
                verifica = true;
                break;
            }
        }

        if (verifica) {
            console.log(`Usuario ingresado`);
            return;
        } else {
            let misIntentos = intentos - i;
            if (misIntentos > 0) {
                console.warn(`Datos incorrectos. Te quedan ${misIntentos} intentos`);
            } else {
                console.error("Perdiste tus 3 intentos");
            }
        }
    }
}

sistemaAutenticacion();



//ejercicio5
function Edades(...edades) {
    let mayores18 = 0;
    let menores18 = 0;
    for (let i = 0; i < edades.length; i++) {
        if (edades[i] > 18) {
        mayores18++;
        } else if (edades[i] < 18) {
        menores18++;
        }
    }
    return (`Mayores de 18: ${mayores18}, Menores de 18: ${menores18}`);
}
console.log(Edades(20, 15, 30, 10, 25));







//ejercicio6

function Pedidos() {
    let pedido = [
    { nombre: "Pizza", precio: 40 },
    { nombre: "Pasta", precio: 50 },
    { nombre: "Ensalada", precio: 20 }
];

let totalPrecio=(pedido.reduce((total, i) => total + i.precio, 0));
let descuento = 0;
if(totalPrecio > 100) {
    descuento = totalPrecio * 0.15;
}else{
    descuento = totalPrecio ;
}
return (`El total del pedido es: ${totalPrecio}, el descuento aplicado es: ${descuento} y el total a pagar es: ${totalPrecio - descuento}`);
}

console.log(Pedidos());




//ejercicio7
function accesoSeguridad() {
    let contraseñasValidas = ["admin123", "empleado456", "jefe789"];
    let intentos = 3;

    for (let i = 1; i <= intentos; i++) {
        let contraseñaIngreso = prompt("Ingrese su contraseña:");
        let validacion = false;

        for (let j = 0; j < contraseñasValidas.length; j++) {
            if (contraseñaIngreso === contraseñasValidas[j]) {
                validacion = true;
                break;
            }
        }

        if (validacion) {
            console.log("Tienes acceso");
            return;
        } else {
            let fallos = intentos - i;
            if (fallos > 0) {
                console.log("Contraseña incorrecta. Te quedan: " + fallos);
            } else {
                console.log("Perdiste tus 3 intentos");
            }
        }
    }
}

accesoSeguridad();


//ejercicio8
function validarContraseña(contraseña) {
    if (contraseña.length < 8) {
        return "La contraseña debe tener al menos 8 caracteres.";
    }
    const expRegM= /[A-Z]/;
    if(!expRegM.test(contraseña)) {
        return "La contraseña debe contener al menos una letra mayúscula.";
}

    const expRegN= /[0-9]/;
    if(!expRegN.test(contraseña)) {
    return "La contraseña debe contener al menos un número.";
}
return "Contraseña válida.";
}

console.log(validarContraseña("Abc12345"));
console.log(validarContraseña("abc12345"));
console.log(validarContraseña("Password123"));




//ejercicio9
function HabitacionesDisponibles() {
    let habitacionesDisponibles = [
    { numero: 101, disponible: true },
    { numero: 102, disponible: false },
    { numero: 103, disponible: true }
];

const habitacionesLibres = habitacionesDisponibles.filter(habitacion => habitacion.disponible);
return habitacionesLibres;

}

console.log(HabitacionesDisponibles());


//ejercicio10
function gestionarPromocion() {
    const codigosValidos = ["PROMO10", "DESCUENTO20", "AHORRO30"];
    let entrada = prompt("Introduce tu codigo:").toUpperCase();
    if (codigosValidos.includes(entrada)) {
        console.log(`El código (${entrada}) ha sido aplicado.`);
    } else {
        console.warn(`El código (${entrada}) no es válido.`);
    }
}

gestionarPromocion();



//ejercicio11

function buscarVuelosDisponibles() {
    let vuelos = [
        { vuelo: "A123", fecha: "2023-12-15", asientosDisponibles: 50 },
        { vuelo: "B456", fecha: "2023-12-15", asientosDisponibles: 0 },
        { vuelo: "C789", fecha: "2023-12-16", asientosDisponibles: 30 }
    ];

    let fechaBusqueda = prompt("Ingrese la fecha del vuelo por año-mes-dia");

    if (fechaBusqueda) {
        let disponibles = vuelos.filter(v => v.fecha === fechaBusqueda && v.asientosDisponibles > 0);

        if (disponibles.length > 0) {
            console.table("Tienes el siguiente vuelo disponible: ");
            console.table(disponibles);
        } else {
            console.warn("no hay vuelos con asientos disponibles");
        }
    } else {
        console.log("Invalido");
    }
}

buscarVuelosDisponibles();


//ejrcicio12
function calcularPromedio() {
    let suma = 0;

    for (let i = 0; i < 5; i++) {
        let numero = Number(prompt(`Ingrese número ${i + 1}:`));
        suma += numero;
    }

    let promedio = suma / 5;
    console.log(`Promedio: ${promedio}`);

    if (promedio >= 13) {
        console.log("El alumno aprobó");
    } else {
        console.log("El alumno desaprobó");
    }
}

calcularPromedio();



//ejercicio13

function cajeroAutomatico() {
    let saldoDisponible = 1500;

    console.log(`Saldo actual: S/${saldoDisponible}`);

    let montoRetiro = Number(prompt("¿Cuánto dinero desea retirar? S/:"));
    if (montoRetiro > saldoDisponible) {
        console.warn("Fondos insuficientes");
        console.log(`Usted intentó retirar S/${montoRetiro}, pero solo tiene S/${saldoDisponible}.`);
    }
    else {
        saldoDisponible -= montoRetiro;
        console.log(`Retiro exitoso: S/${montoRetiro}`);
        console.log(`Nuevo saldo disponible: S/${saldoDisponible}`);
    }
}

cajeroAutomatico();





//ejercicio14
function verificarStockBajo() {
    let inventario = [
        { nombre: "Producto 1", stock: 10 },
        { nombre: "Producto 2", stock: 2 },
        { nombre: "Producto 3", stock: 7 },
        { nombre: "Producto 4", stock: 1 },
        { nombre: "Producto 5", stock: 15 }
    ];

    let stockCritico = inventario.filter(prod => prod.stock < 5);

    if (stockCritico.length > 0) {
        console.table(stockCritico);
        console.warn(`Tienes ${stockCritico.length} productos menores a  5`);
    } else {
        console.log("Todo el stock es mayor a 5");
    }
}

verificarStockBajo();





//ejercicio15
function calcularDescuentoTienda() {
    let compra = parseFloat(prompt("Ingrese el monto total de su compra (S/)"));

    let descuento = 0;
    let porcentaje = 0;

    if (compra > 500) {
        porcentaje = 20;
        descuento = compra * 0.20;
    } else if (compra > 200) {
        porcentaje = 10;
        descuento = compra * 0.10;
    } else {
        porcentaje = 0;
        descuento = 0;
    }

    let totalPagar = compra - descuento;

    console.log(`Monto original: S/${compra.toFixed(2)}`);

    if (porcentaje > 0) {
        console.log(`Descuento aplicado: ${porcentaje}% (-S/${descuento.toFixed(2)})`);
    } else {
        console.log("No hay descuento");
    }

    console.log(`Total a pagar: S/${totalPagar.toFixed(2)}`);
}

calcularDescuentoTienda();






//ejercicio16

function procesarVotacion() {
    let votos = ["A", "B", "A", "A", "B"];
    let conteoA = 0;
    let conteoB = 0;

    votos.forEach(voto => {
        if (voto === "A") {
        conteoA++;
        } else if (voto === "B") {
        conteoB++;
        }
    });

    console.log(`Candidato A: ${conteoA} votos`);
    console.log(`Candidato B: ${conteoB} votos`);

    if (conteoA > conteoB) {
        console.log("Candidato A gano");
    } else if (conteoB > conteoA) {
        console.log("Candidato B gano");
    } else {
        console.log("Empate");
    }
}

procesarVotacion();

*/


//ejercicio17
function calcularFacturaTotal() {
    let productos = [50, 80, 100, 130, 190];
    const igv = 0.18;

    let subtotal = productos.reduce((acumulador, precioActual) => acumulador + precioActual, 0);

    let igvCalculado = subtotal * igv;
    let totalFinal = subtotal + igv;

    console.log(`Subtotal: S/${subtotal.toFixed(2)}`);
    console.log(`IGV (18%): S/${igvCalculado.toFixed(2)}`);
    console.log(`Total a Pagar: S/${totalFinal.toFixed(2)}`);
}

calcularFacturaTotal();