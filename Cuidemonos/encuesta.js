let formulario = document.getElementById("form-encuesta");
let mensaje = document.getElementById("mensaje");
let botonBorrar = document.getElementById("borrar");

function obtenerRespuestas() {
  let guardado = localStorage.getItem("encuesta");

  if (guardado == null) {
    return [];
  }

  return JSON.parse(guardado);
}

function valorMarcado(nombre) {
  let opcion = document.querySelector("input[name='" + nombre + "']:checked");

  if (opcion == null) {
    return "";
  }

  return opcion.value;
}

function mostrarMensaje(texto, tipo) {
  mensaje.textContent = texto;
  mensaje.className = "mensaje " + tipo;
}

function mostrarResultados() {
  let respuestas = obtenerRespuestas();
  let preguntas = ["p1", "p2", "p3"];

  for (let i = 0; i < preguntas.length; i++) {
    let si = 0;
    let no = 0;

    for (let j = 0; j < respuestas.length; j++) {
      if (respuestas[j][preguntas[i]] == "si") {
        si = si + 1;
      } else {
        no = no + 1;
      }
    }

    document.getElementById(preguntas[i] + "-si").textContent = si;
    document.getElementById(preguntas[i] + "-no").textContent = no;
  }

  document.getElementById("total").textContent = respuestas.length;
}

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault();
  let respuesta = {
    semestre: document.getElementById("semestre").value,
    turno: valorMarcado("turno"),
    p1: valorMarcado("p1"),
    p2: valorMarcado("p2"),
    p3: valorMarcado("p3")
  };

  if (respuesta.semestre == "" || respuesta.turno == "" ||
      respuesta.p1 == "" || respuesta.p2 == "" || respuesta.p3 == "") {
    mostrarMensaje("Te falta contestar algo. Revisa todas las preguntas.", "error");
    return;
  }

  let respuestas = obtenerRespuestas();
  respuestas.push(respuesta);
  localStorage.setItem("encuesta", JSON.stringify(respuestas));

  mostrarMensaje("¡Gracias! Tus respuestas se guardaron en este dispositivo.", "correcto");
  formulario.reset();
  mostrarResultados();
});

botonBorrar.addEventListener("click", function () {
  if (confirm("¿Seguro que quieres borrar todas las respuestas?")) {
    localStorage.removeItem("encuesta");
    mostrarResultados();
    mensaje.className = "mensaje oculto";
  }
});

mostrarResultados();
