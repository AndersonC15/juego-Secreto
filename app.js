let numeroMaximo = 10;
let listaNumerosSorteados = [];
let numeroSecreto = generarNumeroSecreto();
let intentos = 0;


function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
    return;
}

function verificarIntento() {
    let numeroDeUsuario = parseInt(document.getElementById('valorUsuario').value);
    
    if (numeroDeUsuario === numeroSecreto) {
        asignarTextoElemento('p',`Acertaste el número en ${intentos} ${(intentos === 1) ? 'vez' : 'veces'}`);
        document.getElementById('reiniciar').removeAttribute('disabled');
        document.querySelector(`#intentar`).setAttribute(`disabled`, `true`);
    } else {
        //El usuario no acertó.
        if (numeroDeUsuario > numeroSecreto) {
            asignarTextoElemento('p','El número secreto es menor');
        } else {
            asignarTextoElemento('p','El número secreto es mayor');
        }
        intentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() {
    document.querySelector('#valorUsuario').value = '';
}

function generarNumeroSecreto() {
    let numeroGenerado =  Math.floor(Math.random()*numeroMaximo)+1;
    //si el numero generado esta en la lista 
    console.log(numeroGenerado);
    console.log(listaNumerosSorteados);
    //si ya sorteamos todos los numeros
    document.querySelector(`#intentar`).removeAttribute(`disabled`, `true`);

    if(listaNumerosSorteados.length == numeroMaximo){
        asignarTextoElemento(`p`, `Ya se sortearon todos los numeros posibles`);
        document.querySelector(`#intentar`).setAttribute(`disabled`, `true`);   
    }else{
        if (listaNumerosSorteados.includes(numeroGenerado)) {
            return generarNumeroSecreto();
        }else{
            listaNumerosSorteados.push(numeroGenerado);
            return numeroGenerado;
        }
    }
}

function condicionesIniciales() {
    asignarTextoElemento('h1','Juego del número secreto!');
    asignarTextoElemento('p',`Indica un número del 1 al ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    intentos = 1;
}

function reiniciarJuego() {
    //limpiar caja
    limpiarCaja();
    //Indicar mensaje de intervalo de números 
    //Generar el número aleatorio
    //Inicializar el número intentos
    condicionesIniciales();
    //Deshabilitar el botón de nuevo juego
    document.querySelector('#reiniciar').setAttribute('disabled','true');
}

condicionesIniciales();


//Ejercicios para repasar

//Ejercicio 1
let listaGenerica = [];

//Ejercicio 2
let lenguajesProgramacion = ["JavaScript", "Kotlin", "C", "C++", "Python"];

//Ejercicio 3
lenguajesProgramacion.push("Java", "Ruby", "GoLang");
console.log(lenguajesProgramacion);
console.log(lenguajesProgramacion.length);

console.log(lenguajesProgramacion.reverse()); 

//Ejercicios de numeros
function calcularPromedioLista(lista){
    if(lista.length === 0){
        //se usa el === (triple igual) para hacer una comparacion estricta, entre el tipo de la variable y el valor de la variable
        console.log("No se puede dividir para cero gil");
        return 0;
    }

    let suma = 0;
    for(let numero of lista){
        suma+=numero;
    }

    return suma/lista.length;
}

let numeros = [1,5,4,8,7,9,7];
console.log(calcularPromedioLista(numeros).toFixed(2));
//toFixed() sirve para redondear a la cantidad de decimales que quiera, el numero que va entre parentesis lo puedo cambiar


//Ejercicio mayor y menor de la lista
function mayorMenor(lista){
    if(lista.length === 0){
        //se usa el === (triple igual) para hacer una comparacion estricta, entre el tipo de la variable y el valor de la variable
        console.log("No hay numeros, como quieres que saque el menor o el mayor si no me das datos pues ");
        return 0;
    }
    
    let mayor = Math.max(...lista);
    //spread sirve para dividir el arreglo por las comas, es decir los separe ()
    let menor = Math.min(...lista);

    return {mayor, menor};
}    
let numerosMayor = [4,8,7,5,2,1,9];
let resultados = mayorMenor(numerosMayor);

console.log(`El numero mayor es: ${resultados.mayor}`);
console.log(`El numero menor es: ${resultados.menor}`);

//suma de todos los elementos de la lista
function sumalista(lista){
    let suma = 0;
    for(let numero of lista){
        suma+=numero;
    }
    return suma;
}
let sumaNumeros = [3,4,5,3,5,4,8];
let sumaNumeros2 = [1,2,3,4,5,5,6,6,7,7];
console.log(sumalista(sumaNumeros));
console.log(sumalista(sumaNumeros2));

//Posicion de la lista
function posicionLista(lista, numero){
    for(let i = 0; i < lista.length; i++){
        if(lista[i] === numero){
            return i;
        }
    }
    return -1;
}

let asientos = [2,3,4,5,6];
console.log(posicionLista(asientos, 6));

//Lista hecha de la suma de dos listas 

function sumarListas(lista1, lista2) {
    let resultado = [];

    for(let i = 0; i<lista1.length; i++){
        resultado.push(lista1[i] + lista2[i]);
    }
    return resultado;
}

let listaA = [1,2,3,4,5];
let listaB = [2,4,6,6,5];

console.log(sumarListas(listaA, listaB));

//cuadrado de cada numero de una lista
function cuadradoLista(lista) {
    let listaCuadrada = [];
    for(let i =0; i<lista.length; i++){
        listaCuadrada.push(lista[i]*lista[i]);
    }
    return listaCuadrada;
}

let listaC = [2,3,4,5,10,2];
console.log(cuadradoLista(listaC));
