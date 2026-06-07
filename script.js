const inputNombre = document.querySelector('#input-nombre')
const inputApellido = document.querySelector('#input-apellido')
const inputEdad = document.querySelector('#input-edad')
const inputCiudad = document.querySelector('#input-ciudad')

const btnMostrar = document.querySelector('#btn-mostrar')
const btnLimpiar = document.querySelector('#btn-limpiar')

const tarjeta = document.querySelector('#tarjeta-presentacion')
const resultadoNombre = document.querySelector('#resultado-nombre')
const resultadoApellido = document.querySelector('#resultado-apellido')
const resultadoEdad = document.querySelector('#resultado-edad')
const resultadoCiudad = document.querySelector('#resultado-ciudad')


function mostrarDatos() {
    
    const nombreIngresado = inputNombre.value
    const apellidoIngresado = inputApellido.value
    const edadIngresada = inputEdad.value
    const ciudadIngresada = inputCiudad.value

    if (nombreIngresado === "" || apellidoIngresado === "" || edadIngresada === "" || ciudadIngresada === "") {
        alert("Por favor, completa todos los campos.")
        return
    }

    resultadoNombre.textContent = nombreIngresado
    resultadoApellido.textContent = apellidoIngresado
    resultadoEdad.textContent = edadIngresada
    resultadoCiudad.textContent = ciudadIngresada

    tarjeta.style.color = "#ffffff"

    tarjeta.style.backgroundColor = "#2c3e50"
}

function limpiarDatos() {
    inputNombre.value = ""
    inputApellido.value = ""
    inputEdad.value = ""
    inputCiudad.value = ""

    resultadoNombre.textContent = "---"
    resultadoApellido.textContent = "---"
    resultadoEdad.textContent = "---"
    resultadoCiudad.textContent = "---"

    tarjeta.style.backgroundColor = "#fafafa"
    tarjeta.style.color = "#333333"
}


btnMostrar.addEventListener('click', mostrarDatos)

btnLimpiar.addEventListener('click', limpiarDatos)