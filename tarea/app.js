class Tarea {
  constructor(titulo, prioridad) {
    this.titulo = titulo;
    this.prioridad = prioridad;
    this.completada = false;
  }

  alternarEstado() {
    this.completada = !this.completada;
  }

  descripcion() {
    const estado = this.completada ? "[Hecha]" : "[Pendiente]";
    return `${estado} ${this.titulo} — Prioridad: ${this.prioridad}`;
  }
}

const formTarea = document.querySelector("#form-tarea");
const inputTitulo = document.querySelector("#input-titulo");
const selectPrioridad = document.querySelector("#select-prioridad");
const mensajeError = document.querySelector("#mensaje-error");
const listaTareas = document.querySelector("#lista-tareas");
const contador = document.querySelector("#contador");

function actualizarContador() {
  contador.textContent = listaTareas.children.length;
}

function renderizarTarea(tareaObj) {
  const li = document.createElement("li");

  const textoSpan = document.createElement("span");
  textoSpan.textContent = tareaObj.descripcion();

  const contenedorBotones = document.createElement("div");
  contenedorBotones.classList.add("acciones");

  const btnCompletar = document.createElement("button");
  btnCompletar.textContent = "Marcar";
  btnCompletar.classList.add("btn-completar");
  btnCompletar.addEventListener("click", () => {
    tareaObj.alternarEstado();
    textoSpan.textContent = tareaObj.descripcion();
    li.classList.toggle("completada");
  });

  const btnBorrar = document.createElement("button");
  btnBorrar.textContent = "Borrar";
  btnBorrar.classList.add("btn-borrar");
  btnBorrar.addEventListener("click", () => {
    li.remove();
    actualizarContador();
  });

  contenedorBotones.appendChild(btnCompletar);
  contenedorBotones.appendChild(btnBorrar);
  li.appendChild(textoSpan);
  li.appendChild(contenedorBotones);
  listaTareas.appendChild(li);

  actualizarContador();
}

// Evento 1: limpiar error mientras el usuario escribe
inputTitulo.addEventListener("input", () => {
  if (inputTitulo.value.trim() !== "") {
    mensajeError.textContent = "";
  }
});

// Evento 2: agregar nueva tarea al enviar el formulario
formTarea.addEventListener("submit", (e) => {
  e.preventDefault();
  const titulo = inputTitulo.value.trim();

  if (titulo === "") {
    mensajeError.textContent = "Por favor, escribe el nombre de la tarea.";
    return;
  }

  const nuevaTarea = new Tarea(titulo, selectPrioridad.value);
  renderizarTarea(nuevaTarea);

  inputTitulo.value = "";
  mensajeError.textContent = "";
});

// Tareas iniciales de prueba
renderizarTarea(new Tarea("Completar bitácora del Lab 08", "Alta"));
renderizarTarea(new Tarea("Revisar enlaces en GitHub Pages", "Media"));