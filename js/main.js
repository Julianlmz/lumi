const contenedor = document.querySelector(".productos");

function formatearPrecio(precio) {
    if (precio === null) return "Precio a consultar";
    return "$" + precio.toLocaleString("es-CO");
}

function crearTarjeta(producto) {
    const mensaje = encodeURIComponent(`Hola Lumi, me interesa este producto: ${producto.nombre}`);
    const enlace = `https://wa.me/${WHATSAPP}?text=${mensaje}`;

    return `
        <article class="tarjeta">
            <img class="foto" src="${producto.imagen}" alt="${producto.nombre} tejido en crochet" loading="lazy">
            <div class="info">
                <span class="categoria">${producto.categoria}</span>
                <h3>${producto.nombre}</h3>
                <span class="precio">${formatearPrecio(producto.precio)}</span>
                <a href="${enlace}" class="boton" target="_blank">Pedir por WhatsApp</a>
            </div>
        </article>
    `;
}

contenedor.innerHTML = productos.map(crearTarjeta).join("");
