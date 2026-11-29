# Bitacora de JavaScript interactivo

Laboratorio 08: JavaScript Interactivo - DOM, Eventos y Objetos. Navegador usado: (escribe aqui cual usaste)

## Ejercicio 2: Seleccionar y modificar el DOM 
| Instruccion | Que cambio en la pantalla | Se mantiene al recargar (Si/No) |
|---|---|---|
| textContent desde app.js | El título principal (`<h1>`) cambió de "Mi primera pagina interactiva" a "Hola TECSUP" (y se agregó el elemento "JavaScript" a la lista). | Si (porque el código está guardado en `app.js` y se vuelve a ejecutar cada vez que carga la página). |
| style.color | El texto del título principal (`<h1>`) cambió de color negro a color azul (`blue`). | Si (porque la instrucción se ejecuta automáticamente desde `app.js` al recargar). |
## Ejercicio 3: Evento click
| Tipo de evento | Que accion lo dispara | Cuanto suma por accion |
|---|---|---|
| click | Hacer un clic izquierdo con el ratón sobre el botón "Sumar 1". | Suma 1 al contador por cada clic. |
| dblclick | Hacer doble clic rápido con el ratón sobre el botón "Sumar 1". | Suma 1 al contador por cada doble clic (ignora los clics individuales). |
| mouseover | Pasar el puntero del ratón por encima del área del botón "Sumar 1" (sin hacer clic). | Suma 1 al contador cada vez que el puntero entra al botón. |


## Ejercicio 4: Eventos input y submit

| Prueba | Que paso en la pantalla | Se recargo la pagina (Si/No) |
|---|---|---|
| Escribir en el campo nombre | El párrafo inferior (`#saludo`) se actualiza en tiempo real letra por letra mostrando `"Hola, "` seguido del texto ingresado. | No |
| Enviar sin preventDefault | El formulario intenta enviarse de forma nativa, borra los datos escritos en los campos y reinicia el estado de la página (contador y textos vuelven a su estado inicial). | Si |
| Enviar con preventDefault, correo sin @ | Aparece el mensaje `"Correo no valido: falta @"` en color rojo (clase `.error`) debajo del formulario y se conservan los datos ingresados. | No |
| Enviar con preventDefault, correo con @ | Aparece el mensaje `"Enviado: "` seguido del correo ingresado en color negro normal (se remueve la clase `.error`). | No |


## Ejercicio 5: Clases y objetos
## Ejercicio 5: Clases y objetos

| Objeto | nombre | precio | conDescuento(0.25) |
|---|---|---|---|
| laptop | `"Laptop"` | `2500` | `1875` |
| mouse | `"Mouse"` | `45` | `33.75` |
| teclado | `"Teclado"` | `120` | `90` |

[Bitacora de JavaScript interactivo](https://github.com/RENATIZI/lab08-dom/blob/main/notas/BITACORA.md)
[Ver la pagina en vivo](https://renatizi.github.io/lab08-dom/notas/)
