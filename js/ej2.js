const formulario = document.getElementById("reserva");


const mensajes = {
    nombre: "Escribe un nombre de al menos 3 caracteres en el nombre de la reserva.",
    personas: "La reserva debe ser para un número entero entre 1 y 4 personas.",
    fecha: "Debe elegir entre la fecha de hoy y dentro de un mes.",
    hora: "Debe elegir una hora en punto entre las 9:00 y las 14:00.",
    deportes : "Debe seleccionar un deporte.",
    nivel: "Debe seleccionar un nivel.",
    senial: "Debe indicar una señal total de al menos 9,50 euros por persona."
};

function mostrarError(campo, hayError) {
    const aviso = document.getElementById("error-" + campo.id);
    aviso.textContent = hayError ? mensajes[campo.id] : "";
    campo.classList.toggle("aviso", hayError);
}

function validar(campo) {
    if (campo.id === "nombre") {
        const corto = campo.value.trim().length < campo.minLength;
        campo.setCustomValidity(corto ? mensajes.nombre : "");
    }else if(campo.id === "personas"){
        const valor = Number(campo.value);
        const invalido = !Number.isInteger(valor) || valor < 1 || valor > 4;
        campo.setCustomValidity(invalido ? mensajes.personas : "");

        const campoSenial = document.getElementById("senial");
        if (campoSenial.value.trim() !== "") {
            validar(campoSenial);
        }


    }else if(campo.id === "fecha"){
        const [anio,mes,dia] = campo.value.split("-").map(Number); // truco para convertir a todos en números
        const fechaSeparada = new Date(anio,mes-1,dia);
        const hoy = new Date();
        hoy.setHours(0,0,0,0);
        const enUnMes = new Date(hoy);
        enUnMes.setMonth(hoy.getMonth()+1);

        const invalida = isNaN(fechaSeparada.getTime()) || fechaSeparada < hoy || fechaSeparada > enUnMes;
        campo.setCustomValidity(invalida ? mensajes.fecha : "");

    }else if(campo.id === "hora"){
        const [horas, minutos] = campo.value.split(":").map(Number);
        const invalida = isNaN(horas) || isNaN(minutos) || horas < 9 || horas > 14 || minutos !== 0;
        campo.setCustomValidity(invalida ? mensajes.hora : "");
    }else if(campo.id === "nivel"){
        const marcado = campo.querySelector('input[type="radio"]:checked');
        const correcto = marcado !== null;
        mostrarError(campo, !correcto);
        return correcto;
    }else if(campo.id === "senial"){
        const valor = Number(campo.value);
        const partes = campo.value.trim().split(".");
        const senialMinima = 9.50 * Number(document.getElementById("personas").value);
        const maxDosDecimales = partes.length === 1 || (partes.length === 2 && partes[1].length <= 2);
        const invalido = campo.value.trim() === "" || isNaN(valor) || !maxDosDecimales || valor<senialMinima;

        campo.setCustomValidity(invalido ? mensajes.senial : "");

    }
    const correcto = campo.validity.valid;
    mostrarError(campo, !correcto);
    return correcto;
}

const campos = Object.keys(mensajes).map(id => document.getElementById(id));
for (const campo of campos) {
    if(campo.id == "nombre" || campo.id == "personas" || campo.id == "fecha" || campo.id == "hora" || campo.id == "senial"){
        campo.addEventListener("blur", () => validar(campo));
    }else if(campo == "deporte" || campo == "nivel"){
        campo.addEventListener("change", () => validar(campo));
    }
    campo.addEventListener("input", () => {
        if (campo.classList.contains("error")) validar(campo);
    });
}


formulario.addEventListener("submit", (evento) => {
    const incorrectos = campos.filter(campo => !validar(campo));
    if (incorrectos.length > 0) {
        evento.preventDefault();
        incorrectos[0].focus();
    }
});