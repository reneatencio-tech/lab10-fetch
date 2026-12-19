// Laboratorio 10 - Tarea individual
// Publicaciones del usuario 1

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