const contenedor = document.querySelector(".productos");
const botonVerMas = document.querySelector(".ver-mas");
const VISIBLES_AL_INICIO = 8;

// Si todos los productos son de la misma categoría, no tiene sentido mostrar la etiqueta
const categorias = new Set(productos.map((producto) => producto.categoria));
const mostrarCategoria = categorias.size > 1;

function formatearPrecio(precio) {
    if (precio === null) return "Precio a consultar";
    return "$" + precio.toLocaleString("es-CO");
}

function enlaceWhatsApp(mensaje) {
    return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(mensaje)}`;
}

function crearTarjeta(producto) {
    const enlace = enlaceWhatsApp(`Hola Lumi, me interesa este producto: ${producto.nombre}`);

    return `
        <article class="tarjeta">
            <img class="foto" src="${producto.imagen}" alt="${producto.nombre} tejido en crochet" loading="lazy">
            <div class="info">
                ${mostrarCategoria ? `<span class="categoria">${producto.categoria}</span>` : ""}
                <h3>${producto.nombre}</h3>
                <span class="precio">${formatearPrecio(producto.precio)}</span>
                <a href="${enlace}" class="boton" target="_blank" rel="noopener">Pedir por WhatsApp</a>
            </div>
        </article>
    `;
}

contenedor.innerHTML = productos.map(crearTarjeta).join("");

// "Ver más": al inicio solo se ven algunos productos, el resto aparece con el botón
if (productos.length > VISIBLES_AL_INICIO) {
    contenedor.classList.add("recortado");
    botonVerMas.textContent = `Ver todos los diseños (${productos.length})`;
    botonVerMas.hidden = false;

    botonVerMas.addEventListener("click", () => {
        contenedor.classList.remove("recortado");
        botonVerMas.hidden = true;
    });
}

// Botones fuera del catálogo (como "Contar mi idea"): el mensaje va en data-whatsapp
document.querySelectorAll("[data-whatsapp]").forEach((boton) => {
    boton.href = enlaceWhatsApp(boton.dataset.whatsapp);
});
