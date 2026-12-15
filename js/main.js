const contenedor = document.querySelector(".productos");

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
                <span class="categoria">${producto.categoria}</span>
                <h3>${producto.nombre}</h3>
                <span class="precio">${formatearPrecio(producto.precio)}</span>
                <a href="${enlace}" class="boton" target="_blank">Pedir por WhatsApp</a>
            </div>
        </article>
    `;
}

contenedor.innerHTML = productos.map(crearTarjeta).join("");

// Botones fuera del catálogo (como "Contar mi idea"): el mensaje va en data-whatsapp
document.querySelectorAll("[data-whatsapp]").forEach((boton) => {
    boton.href = enlaceWhatsApp(boton.dataset.whatsapp);
});
