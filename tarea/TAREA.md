# Tarea: Mi componente interactivo

## Componente elegido
Gestor interactivo de lista de tareas pendientes con selector de prioridad, validación en tiempo real, marcado de estado completado y eliminación individual.

## Codigo principal
```js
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
    return `${estado} ${this.titulo} — Prioridad:${this.prioridad}`;
  }
}

function renderizarTarea(tareaObj) {
  const li = document.createElement("li");
  const textoSpan = document.createElement("span");
  textoSpan.textContent = tareaObj.descripcion();

  const btnCompletar = document.createElement("button");
  btnCompletar.textContent = "Marcar";
  btnCompletar.addEventListener("click", () => {
    tareaObj.alternarEstado();
    textoSpan.textContent = tareaObj.descripcion();
    li.classList.toggle("completada");
  });

  const btnBorrar = document.createElement("button");
  btnBorrar.textContent = "Borrar";
  btnBorrar.addEventListener("click", () => {
    li.remove();
    actualizarContador();
  });

  li.appendChild(textoSpan);
  li.appendChild(btnCompletar);
  li.appendChild(btnBorrar);
  listaTareas.appendChild(li);
}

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
});
```

## Pruebas realizadas
| Accion | Resultado esperado | Cumple (Si/No) |
|---|---|---|
| Enviar el formulario con el campo de texto vacío | Muestra el mensaje de error en rojo y no agrega ningún elemento vacío a la lista | Si |
| Escribir `"Estudiar JavaScript"`, elegir prioridad `"Alta"` y pulsar Agregar | Se crea un elemento `<li>` en pantalla con `[Pendiente] Estudiar JavaScript — Prioridad: Alta` y el contador sube en 1 | Si |
| Hacer clic en el botón **Marcar** de una tarea existente | El texto cambia a `[Hecha]`, se tacha visualmente la línea y se actualiza el estado interno del objeto | Si |
| Hacer clic en el botón **Borrar** de una tarea | El elemento `<li>` se elimina del DOM mediante `remove()` y el contador disminuye en 1 | Si |

## Por que disene asi mi clase
Elegí los atributos `titulo`, `prioridad` y `completada` porque representan la información esencial de cualquier tarea cotidiana y permiten cambiar su estado sin perder los datos originales. El método `descripcion()` centraliza el formato del texto que se muestra en el DOM, mientras que `alternarEstado()` encapsula la lógica para marcar o desmarcar la tarea de forma limpia al hacer clic.