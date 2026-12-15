const contenedor = document.querySelector(".productos");
const botonVerMas = document.querySelector(".ver-mas");
const filtros = document.querySelector(".filtros");
const estadoFiltros = document.querySelector(".filtros-estado");
const VISIBLES_AL_INICIO = 8;
const TODOS = "Todos";

// Estado del catálogo: qué categoría se está viendo y si ya se abrió la lista completa
let categoriaActiva = TODOS;
let listaAbierta = false;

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
                <h3>${producto.nombre}</h3>
                <span class="precio">${formatearPrecio(producto.precio)}</span>
                <a href="${enlace}" class="boton" target="_blank" rel="noopener">Pedir por WhatsApp</a>
            </div>
        </article>
    `;
}

// Cuenta los productos de cada categoría, en el orden en que aparecen en js/productos.js
function contarCategorias() {
    const conteo = new Map();
    productos.forEach((producto) => {
        conteo.set(producto.categoria, (conteo.get(producto.categoria) || 0) + 1);
    });
    return conteo;
}

function mostrarCatalogo() {
    const lista = categoriaActiva === TODOS
        ? productos
        : productos.filter((producto) => producto.categoria === categoriaActiva);

    contenedor.innerHTML = lista.map(crearTarjeta).join("");

    // "Ver más" solo aplica a "Todos": al elegir una categoría se ven todos sus productos
    const recortar = categoriaActiva === TODOS && !listaAbierta && lista.length > VISIBLES_AL_INICIO;
    contenedor.classList.toggle("recortado", recortar);
    botonVerMas.hidden = !recortar;
    botonVerMas.textContent = `Ver todos los diseños (${productos.length})`;
}

function crearFiltros() {
    const conteo = contarCategorias();
    if (conteo.size < 2) return; // con una sola categoría no hace falta filtrar

    const opciones = [[TODOS, productos.length], ...conteo];

    filtros.innerHTML = opciones.map(([categoria, cantidad]) => `
        <button type="button" class="filtro" data-categoria="${categoria}" aria-pressed="${categoria === categoriaActiva}">
            ${categoria} <span class="filtro-conteo">${cantidad}</span>
        </button>
    `).join("");
    filtros.hidden = false;

    filtros.addEventListener("click", (evento) => {
        const boton = evento.target.closest(".filtro");
        if (!boton || boton.dataset.categoria === categoriaActiva) return;

        categoriaActiva = boton.dataset.categoria;
        filtros.querySelectorAll(".filtro").forEach((filtro) => {
            filtro.setAttribute("aria-pressed", filtro === boton);
        });

        mostrarCatalogo();

        const cantidad = categoriaActiva === TODOS ? productos.length : conteo.get(categoriaActiva);
        const palabra = cantidad === 1 ? "diseño" : "diseños";
        estadoFiltros.textContent = categoriaActiva === TODOS
            ? `Mostrando todos los diseños`
            : `Mostrando ${cantidad} ${palabra} de ${categoriaActiva}`;
    });
}

botonVerMas.addEventListener("click", () => {
    listaAbierta = true;
    mostrarCatalogo();
});

crearFiltros();
mostrarCatalogo();

// Botones fuera del catálogo (como "Contar mi idea"): el mensaje va en data-whatsapp
document.querySelectorAll("[data-whatsapp]").forEach((boton) => {
    boton.href = enlaceWhatsApp(boton.dataset.whatsapp);
});
