//TALLER 2 - JAVASCRIPT
//__________________________________________________________________________

/*
EJERCICIO 1
Pide al usuario un número y determina si es par o impar y si es positivo
o negativo.
*/

alert("Ejercicio 1: Vamos a determinar si un número es par o impar y si es positivo o negativo");
let numero = Number(prompt("Ingrese un número:"));
    if (numero > 0) {
        if (numero % 2 == 0) {
            alert("El número " + numero + " es positivo par");
        } else {
            alert("El número " + numero + " es positivo impar");
        }
    } else if (numero < 0) {
        if (numero % 2 == 0) {
            alert("El número " + numero + " es negativo par");
        } else {
            alert("El número " + numero + " es negativo impar");
        }
    } else {
        alert("El número " + numero + " es neutro");
    }

//__________________________________________________________________________

/*
EJERCICIO 2
Pide al usuario dos números y determina cual es el número mayor y cual es el menor.
*/
alert("Ejercicio 2: Vamos a determinar cual es el número mayor y cual es el menor");
let numero1 = Number(prompt("Ingrese el primer número:"));
let numero2 = Number(prompt("Ingrese el segundo número:"));

    if (numero1 > numero2) {
        alert("El número " + numero1 + " es mayor que " + numero2);
    } else if (numero1 < numero2) {
        alert("El número " + numero1 + " es menor que " + numero2);
    } else {
        alert("Los números son iguales");
    }
//__________________________________________________________________________

/*
EJERCICIO 3
Pide al usuario que digite un numero del 1 al 7 y Realiza 
el código correspondiente para saber cuál es el dia de la
semana correspondiente al número digitado.
*/

alert("Ejercicio 3: Vamos a determinar el día de la semana correspondiente al número digitado");
let dia = Number(prompt("Ingrese un número del 1 al 7:"));
switch (dia) {
    case 1:
        alert("El día de la semana correspondiente al número " + dia + " es Lunes");
        break;
    case 2:
        alert("El día de la semana correspondiente al número " + dia + " es Martes");
        break;
    case 3:
        alert("El día de la semana correspondiente al número " + dia + " es Miércoles");
        break;
    case 4:
        alert("El día de la semana correspondiente al número " + dia + " es Jueves");
        break;
    case 5:
        alert("El día de la semana correspondiente al número " + dia + " es Viernes");
        break;
    case 6:
        alert("El día de la semana correspondiente al número " + dia + " es Sábado");
        break;
    case 7:
        alert("El día de la semana correspondiente al número " + dia + " es Domingo");
        break;
    default:
        alert("Número no válido. Por favor, ingrese un número del 1 al 7.");
}

//__________________________________________________________________________

/*
EJERCICIO 4
Se necesita clasificar la etapa de una persona solo pidiéndole como dato su edad. 
(Si la edad es menor de 18 es adolente), 
(si la edad está en el rango de 18 a 28 es adulto adolecente), 
(si la edad está entre 29 a 49 es adulto), 
(si la edad está entre 50 en adelante es adulto mayor). 
Mostrar en pantalla la etapa de la persona.
*/

alert("Ejercicio 4: Vamos a clasificar la etapa de una persona según su edad");
let edad = Number(prompt("Ingrese la edad de la persona:"));

if (edad < 18) {
    alert("La persona es un adolescente");
} else if (edad >= 18 && edad <= 28) {
    alert("La persona es un adulto adolescente");
} else if (edad >= 29 && edad <= 49) {
    alert("La persona es un adulto");
} else if (edad >= 50) {
    alert("La persona es un adulto mayor");
}
//__________________________________________________________________________

/*
EJERCICIO 5
Realice una factura de venta, ingrese el valor de 3 
productos y calcule lo siguiente:
si paga en efectivo paga el valor total.
si paga con cupón realice un 3% de descuento
si paga a crédito aumente el 5% al total.
*/

alert("Ejercicio 5: Vamos a calcular el valor total de la factura según el método de pago");
let producto1 = Number(prompt("Ingrese el valor del primer producto:"));
let producto2 = Number(prompt("Ingrese el valor del segundo producto:"));
let producto3 = Number(prompt("Ingrese el valor del tercer producto:"));

let total = producto1 + producto2 + producto3;
let metodoPago = Number(prompt("Ingrese el método de pago (1.Efectivo, 2.Cupón, 3.Crédito):"));

switch (metodoPago) {
    case 1:
        alert("El valor total a pagar es: $" + total);
        break;
    case 2:
        let descuento = total * 0.03;
        alert("El valor total a pagar con descuento es: $" + (total - descuento));
        break;
    case 3:
        let interes = total * 0.05;
        alert("El valor total a pagar con interés es: $" + (total + interes));
        break;
    default:
        alert("Método de pago no válido.");
}

//__________________________________________________________________________

/*
EJERCICIO 6
Se pide ingresar 3 notas y calcular el promedio de un alumno, 
mostrar el nivel de los alumnos según su promedio: 
*  menos 2,0 = Malo
*  menos 2,9 = Debe recuperar
* entre 3 – 3,9 = Regular.
* entre 4 – 4,4 = Bueno.
* entre 4,5 – 5 = Muy bueno.
*/

alert("Ejercicio 6: Vamos a calcular el promedio de un alumno y determinar su nivel");
let nota1 = Number(prompt("Ingrese la primera nota:"));
let nota2 = Number(prompt("Ingrese la segunda nota:"));
let nota3 = Number(prompt("Ingrese la tercera nota:"));

let promedio = (nota1 + nota2 + nota3) / 3;

if (promedio < 2.0) {
    alert("El alumno tiene un nivel malo");
} else if (promedio < 2.9) {
    alert("El alumno debe recuperar");
} else if (promedio <= 3.9) {
    alert("El alumno tiene un nivel regular");
} else if (promedio <= 4.4) {
    alert("El alumno tiene un nivel bueno");
} else {
    alert("El alumno tiene un nivel muy bueno");
}
//__________________________________________________________________________

/*
EJERCICIO 7
Calcula la edad actual de una persona a partir de su fecha de nacimiento.
Los datos a pedir son: día, mes y año de nacimiento. new Date();
*/
alert("Ejercicio 7: Vamos a calcular la edad actual de una persona a partir de su fecha de nacimiento");
let diaNacimiento = Number(prompt("Ingrese el día de nacimiento (1-31):"));
let mesNacimiento = Number(prompt("Ingrese el mes de nacimiento (1-12):"));
let anioNacimiento = Number(prompt("Ingrese el año de nacimiento (YYYY):"));

let fechaNacimiento = new Date(anioNacimiento, mesNacimiento - 1, diaNacimiento);
let fechaActual = new Date();
let edadActual = fechaActual.getFullYear() - fechaNacimiento.getFullYear();

alert("La edad actual de la persona es: " + edadActual + " años");
//__________________________________________________________________________

/*
EJERCICIO 8
Calcula cuánto se debe pagar por costos de hospitalización 
en la clínica Me Muero según los siguientes datos:
- Mostrar en pantalla días de hospitalización del paciente
- Valor dia según su edad
- Valor del recargo y total a pagar
*/

alert("Ejercicio 8: Vamos a calcular el costo de hospitalización en la clínica Me Muero");
let diasHospitalizacion = Number(prompt("Ingrese el número de días de hospitalización:"));
let edadPaciente = Number(prompt("Ingrese la edad del paciente:"));

let costoDeDia0a1 = 20000; // Costo por día para un día o menos
let costoDeDia2a4 = 30000; // Costo por día para 2 a 4 días
let costoDeDia5a7 = 25000; // Costo por día para 5 a 7 días
let costoDeDia8oMas = 50000; // Costo por día para 8 días o más


switch (true) {
    case ((diasHospitalizacion >= 0 && diasHospitalizacion <= 1) && (edadPaciente >= 0)):
        alert("El costo total a pagar es: $" + costoDeDia0a1);
        break;
    case ((diasHospitalizacion >= 2 && diasHospitalizacion <= 4) && (edadPaciente >= 0)):
        alert("El costo total a pagar es: $" + (costoDeDia2a4 * diasHospitalizacion)); 
        break;
    case ((diasHospitalizacion >= 5 && diasHospitalizacion <= 7) && ((edadPaciente >= 0 && edadPaciente <= 10) || (edadPaciente >= 50))) :
        alert("El costo total a pagar es: $" + (costoDeDia5a7 * diasHospitalizacion*1.15));
        break;
    case ((diasHospitalizacion >= 8) && (edadPaciente >= 0 && edadPaciente <= 10)) :
        alert("El costo total a pagar es: $" + (costoDeDia8oMas * diasHospitalizacion*1.05));
        break;
    case ((diasHospitalizacion >= 8) && (edadPaciente >= 50)) :
        alert("El costo total a pagar es: $" + (costoDeDia8oMas * diasHospitalizacion*1.20));
        break;
    default:
        alert("Número de días de hospitalización no válido.")
        break;
}//Fin switch
