// Mostrar historial al abrir
window.onload = function(){

    mostrarHistorial();

}


// Guardar registro
function guardarRegistro(estado){

    let fecha = new Date();

    let registro = {
        fecha: fecha.toLocaleDateString(),
        estado: estado
    };


    let historial = JSON.parse(localStorage.getItem("historial")) || [];

let existeHoy = historial.some(function(item){

    return item.fecha === registro.fecha;

});


if(existeHoy){

    document.getElementById("mensaje").innerHTML =
    "⚠️ Ya registraste tu hidratación de hoy.";

    return;

}
    historial.push(registro);


    localStorage.setItem("historial", JSON.stringify(historial));


    document.getElementById("mensaje").innerHTML =
    "✅ Registro guardado: <b>" + estado + "</b>";


    mostrarHistorial();

}


// Mostrar historial
function mostrarHistorial(){

    let historial = JSON.parse(localStorage.getItem("historial")) || [];

    let caja = document.getElementById("historial");


    if(historial.length === 0){

        caja.innerHTML = "Aún no hay registros.";

        return;

    }


    caja.innerHTML = "";


    historial.forEach(function(registro){

        caja.innerHTML +=
        "<p>📅 " + registro.fecha +
        " - " + registro.estado + "</p>";

    });

}