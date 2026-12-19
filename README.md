# Laboratorio 10 - Consumo de APIs con Fetch y async/await

## Datos del estudiante

- Estudiante: René Percy Atencio Oliva
- Institución: TECSUP
- Curso: Diseño Avanzado de Interfaces
- Laboratorio: 10
- Tema: Consumo de APIs con JavaScript

## Descripción

En este laboratorio desarrollé una aplicación web que
permite consumir información de una API externa mediante
JavaScript, utilizando fetch, promesas, async/await y
control de errores con try/catch.

Para realizar las pruebas utilicé la API pública
JSONPlaceholder, que proporciona datos de prueba en
formato JSON.

## Objetivos

- Comprender el funcionamiento de las APIs.
- Realizar peticiones HTTP mediante fetch.
- Utilizar promesas y async/await.
- Procesar respuestas en formato JSON.
- Mostrar información dinámica en una página HTML.
- Implementar el control de errores mediante try/catch.

## Tecnologías utilizadas

- HTML5
- JavaScript
- JSON
- API REST
- Visual Studio Code
- Live Server
- Git y GitHub

## Parte guiada

Durante los ejercicios guiados realicé las siguientes
actividades:

- Preparación del proyecto.
- Exploración de la API JSONPlaceholder.
- Consumo de datos mediante fetch y then().
- Uso de funciones asíncronas con async/await.
- Implementación de try/catch.
- Visualización de usuarios en una página HTML.

## Tarea individual: Lista de publicaciones

La tarea consiste en desarrollar una página web que
muestre los títulos de las publicaciones del usuario 1
obtenidos desde la API JSONPlaceholder.

### API utilizada

https://jsonplaceholder.typicode.com/posts?userId=1

Esta dirección permite obtener las 10 publicaciones
correspondientes al usuario 1.

### Estructura del proyecto

```text
lab10-fetch/
├── js/
│   └── app.js
├── tarea/
│   ├── js/
│   │   └── app.js
│   └── index.html
├── index.html
└── README.md
```

### Código principal de la tarea

```javascript
async function mostrarPublicaciones() {

    const lista = document.querySelector("#posts");

    try {

        const res = await fetch(
            "https://jsonplaceholder.typicode.com/posts?userId=1"
        );

        if (!res.ok) {
            throw new Error("No se encontró la información");
        }

        const publicaciones = await res.json();

        lista.innerHTML = publicaciones
            .map(p => `<li>${p.title}</li>`)
            .join("");

        console.log("Publicaciones recibidas:", publicaciones);
        console.log("Total de publicaciones:", publicaciones.length);

    } catch (error) {

        lista.innerHTML = "<li>No se pudo cargar la información</li>";

        console.log("Ocurrió un error:", error.message);

    }
}

mostrarPublicaciones();
```

### Explicación del código

| Instrucción | Función |
|---|---|
| fetch() | Realiza una petición HTTP a la API. |
| async | Declara una función asíncrona. |
| await | Espera el resultado de una promesa. |
| res.json() | Convierte la respuesta JSON en datos de JavaScript. |
| res.ok | Verifica si la respuesta HTTP fue exitosa. |
| map() | Transforma los títulos en elementos de lista. |
| join() | Une los elementos en una cadena de texto. |
| innerHTML | Inserta los resultados en la página. |
| try/catch | Permite gestionar los errores. |

## Pruebas realizadas

| Prueba | Resultado obtenido | Estado |
|---|---|---|
| Consumo de la API correcta | Se recibieron 10 publicaciones. | Correcto |
| Visualización de títulos | Se mostraron los 10 títulos numerados. | Correcto |
| Petición con URL incorrecta | Se obtuvo un error HTTP 404. | Correcto |
| Control de errores | Se mostró un mensaje informativo. | Correcto |
| Restauración de la URL | Se recuperaron las 10 publicaciones. | Correcto |

## Control de errores

Para comprobar el funcionamiento del bloque try/catch,
cambié temporalmente la dirección de la API por:

https://jsonplaceholder.typicode.com/publicaciones

Como resultado, el servidor devolvió un error HTTP 404
y la aplicación mostró el siguiente mensaje:

"No se pudo cargar la información".

Posteriormente, restauré la URL correcta y comprobé
que las 10 publicaciones volvieron a mostrarse.

## Instrucciones de ejecución

1. Clonar o descargar el repositorio.
2. Abrir la carpeta del proyecto en Visual Studio Code.
3. Verificar que la extensión Live Server esté instalada.
4. Abrir el archivo tarea/index.html.
5. Seleccionar Open with Live Server.
6. Presionar F12 para revisar la consola del navegador.

Se requiere conexión a Internet para consultar la API.

## Historial de commits

| Commit | Descripción |
|---|---|
| b810c74 | Creación de la estructura HTML. |
| 91b072d | Implementación del consumo de API y lista de publicaciones. |
| 9d227bf | Implementación del control de errores con try/catch. |

## Lista de verificación

- [x] Desarrollo de los ejercicios guiados.
- [x] Creación de la estructura de la tarea.
- [x] Consumo de la API mediante fetch.
- [x] Implementación de async/await.
- [x] Visualización de las 10 publicaciones.
- [x] Implementación de try/catch.
- [x] Prueba con una URL incorrecta.
- [x] Restauración de la URL correcta.
- [x] Realización de tres commits.
- [ ] Publicación del repositorio en GitHub.
- [ ] Publicación mediante GitHub Pages.

## Reflexión personal

El desarrollo de este laboratorio me permitió comprender
cómo una aplicación web puede obtener información desde
un servidor externo sin necesidad de almacenar los datos
directamente en el código HTML.

También comprendí la importancia del control de errores,
ya que una petición puede fallar y la aplicación debe
informar al usuario de manera adecuada.

Considero que estos conocimientos serán útiles para
desarrollar aplicaciones web dinámicas que interactúen
con servicios externos.

---

Desarrollado por René Percy Atencio Oliva - TECSUP 2026.


## Demostración en vivo

El laboratorio se encuentra publicado mediante GitHub Pages.

- [Ver laboratorio 10 - Parte guiada](https://reneatencio-tech.github.io/lab10-fetch/)

- [Ver tarea individual - Publicaciones del usuario 1](https://reneatencio-tech.github.io/lab10-fetch/tarea/)

- [Ver código fuente del repositorio](https://github.com/reneatencio-tech/lab10-fetch/tree/main)