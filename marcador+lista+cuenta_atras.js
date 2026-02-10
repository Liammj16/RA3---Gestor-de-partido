//Marcador de puntos(Contando que es un partido de baloncesto)

//Declaracion de variables
let puntos1 = 0
let puntos2 = 0

const marcador1 = document.getElementById('puntos1')
const marcador2 = document.getElementById('puntos2')

const equipo1 = document.getElementById('equipo1')
const equipo2 = document.getElementById('equipo2')

const historial = document.getElementById('lista-historial')

//Actualizar nombres de los equipos
document.getElementById('formulario').addEventListener('submit', (e) => {
    e.preventDefault()

    const nuevo1 = document.getElementById('input1').value.trim()
    const nuevo2 = document.getElementById('input2').value.trim()

    if (nuevo1 !== '') {
        equipo1.querySelector('.nombre').textContent = nuevo1
    }
    if (nuevo2 !== '') {
        equipo2.querySelector('.nombre').textContent = nuevo2
    }
    
})

//sumar puntos en los marcadores
const botones = document.querySelectorAll('button[data-equipo]')

botones.forEach(boton => {
    boton.addEventListener('click', () => {
        const eq = boton.dataset.equipo
        const suma = parseInt(boton.dataset.suma)
    
        if(eq === '1'){
            puntos1 += suma
            marcador1.textContent = puntos1
        } else {
            puntos2 += suma
            marcador2.textContent = puntos2
        }
        actualizarLider()
    })
})

// Actualizar el lider en tiempo real
function actualizarLider(){
    equipo1.classList.remove('lider')
    equipo2.classList.remove('lider')

    if(puntos1 > puntos2){
        equipo1.classList.add('lider')
    }else if(puntos2 >puntos1){
        equipo2.classList.add('lider')
    } 
}

function añadirHistorial(eq, puntos){
    const li = document.createElement('li')

    const nombre = eq === '1'
    ? equipo1.querySelector('.nombre').textContent
    :equipo2.querySelector('.nombre').textContent
}






//Lista de nombres de participantes


//Declaracion de variables

const inputJugador = document.querySelector('#jugador')
const btnAñadir = document.querySelector('#btnAñadir')
const mensajes = document.querySelector('#mensajes')
const listaJugadores = document.querySelector('#listaJugadores')



// Funcion para gestionar los menajes

function limpiarMensajes(){
    mensajes.innerHTML = ''
    mensajes.className = ''
}

function mostrarMensaje(mensaje, tipo){
    limpiarMensajes()

    const p = document.createElement('p')
    p.textContent = mensaje

    mensajes.classList.add(tipo) //error o okay
    mensajes.appendChild(p)
}


function marcarError(elemento){
    elemento.classList.remove('input.ok')
    elemento.classList.add('input-error')
}

function marcarok(elemento){
    elemento.classList.remove('input-error')
    elemento.classList.add('input-ok')
}

// Activar boton listener

btnAñadir.addEventListener('click', ()=>{
    const nombre =  inputJugador.value.trim()

    if(nombre === ''){
        marcarError(inputJugador)
        mostrarMensaje('Escribe un nombre antes de añadir', 'error')
        return
    }
    
    const li = document.createElement('li')
    li.textContent = nombre

    listaJugadores.appendChild(li)

    marcarok(inputJugador)
    mostrarMensaje('Nombre añadido','ok')

    inputJugador.value = ''
})

// Cuenta atras

let tiempo = 24
let intervalo = null

const contador = document.querySelector('#contador')
const btnReiniciar = document.querySelector('#reiniciar')

// Iniciar la cuenta atras
function iniciarCuentaAtras() {
    contador.textContent = tiempo
    contador.style.color = 'black'

    intervalo = setInterval(() => {
        tiempo--
        contador.textContent = tiempo

        if (tiempo === 0) {
            contador.style.color = 'red'
            clearInterval(intervalo)
        }
    }, 1000)
}

// Boton de reinicio
btnReiniciar.addEventListener('click', () => {
    clearInterval(intervalo)
    tiempo = 24
    iniciarCuentaAtras()
})

// Cuando se carga la pagina empieza a contar
iniciarCuentaAtras()