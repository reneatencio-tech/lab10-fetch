async function mostrarPublicaciones() {

    const lista = document.querySelector("#posts");

    const res = await fetch(
        "https://jsonplaceholder.typicode.com/posts?userId=1"
    );

    const publicaciones = await res.json();

    lista.innerHTML = publicaciones
        .map(p => `<li>${p.title}</li>`)
        .join("");

    console.log("Publicaciones recibidas:", publicaciones);
    console.log("Total de publicaciones:", publicaciones.length);
}

mostrarPublicaciones();