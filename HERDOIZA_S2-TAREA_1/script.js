// ===============================
// MOSTRAR / OCULTAR CONTENIDO
// ===============================

function mostrarContenido() {

    let contenido = document.getElementById("contenidoExtra");

    if (contenido.style.display === "block") {
        contenido.style.display = "none";
    } else {
        contenido.style.display = "block";
    }
}

// ===============================
// VALIDACIÓN DEL FORMULARIO
// ===============================

document.getElementById("formulario")
.addEventListener("submit", function(event){

    event.preventDefault();

    // ===============================
    // OBTENER VALORES
    // ===============================

    let nombre = document.getElementById("nombre").value.trim();

    let correo = document.getElementById("correo").value.trim();

    let password = document.getElementById("password").value.trim();

    let fecha = document.getElementById("fecha").value;

    let genero = document.querySelector('input[name="genero"]:checked');

    let terminos = document.getElementById("terminos").checked;

    // ===============================
    // VALIDAR NOMBRE
    // ===============================

    if(nombre === ""){
        alert("El nombre es obligatorio.");
        return;
    }

    if(nombre.length < 3){
        alert("El nombre debe tener mínimo 3 caracteres.");
        return;
    }

    // Solo letras y espacios
    let regexNombre = /^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/;

    if(!regexNombre.test(nombre)){
        alert("El nombre solo debe contener letras.");
        return;
    }

    // ===============================
    // VALIDAR CORREO
    // ===============================

    if(correo === ""){
        alert("El correo es obligatorio.");
        return;
    }

    let regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!regexCorreo.test(correo)){
        alert("Ingrese un correo válido.");
        return;
    }

    // ===============================
    // VALIDAR CONTRASEÑA
    // ===============================

    if(password === ""){
        alert("La contraseña es obligatoria.");
        return;
    }

    if(password.length < 6){
        alert("La contraseña debe tener mínimo 6 caracteres.");
        return;
    }

    // Al menos una letra y un número
    let regexPassword = /^(?=.*[A-Za-z])(?=.*\d).{6,}$/;

    if(!regexPassword.test(password)){
        alert("La contraseña debe contener letras y números.");
        return;
    }

    // ===============================
    // VALIDAR FECHA
    // ===============================

    if(fecha === ""){
        alert("Debe seleccionar una fecha.");
        return;
    }

    // ===============================
    // VALIDAR RADIO BUTTON
    // ===============================

    if(!genero){
        alert("Seleccione un género.");
        return;
    }

    // ===============================
    // VALIDAR CHECKBOX
    // ===============================

    if(!terminos){
        alert("Debe aceptar los términos y condiciones.");
        return;
    }

    // ===============================
    // FORMULARIO CORRECTO
    // ===============================

    document.getElementById("mensaje").style.display = "block";

    // Limpiar formulario
    document.getElementById("formulario").reset();
});