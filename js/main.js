const contenedor = document.querySelector(".productos");
const botonVerMas = document.querySelector(".ver-mas");
const filtros = document.querySelector(".filtros");
const estadoFiltros = document.querySelector(".filtros-estado");
const seccionCatalogo = document.querySelector("#catalogo");
const VISIBLES_AL_INICIO = 8;
const TODOS = "Todos";

// Estado del catálogo: qué categoría se está viendo y si ya se abrió la lista completa
let categoriaActiva = TODOS;
let listaAbierta = false;

// ===== Animaciones (Web Animations API, sin librerías) =====
const EASE_OUT = "cubic-bezier(0.23, 1, 0.32, 1)";
const movimientoReducido = window.matchMedia("(prefers-reduced-motion: reduce)");
let cambioEnCurso = 0; // permite interrumpir un cambio si tocan otro filtro a mitad de camino

function esperar(animaciones) {
    return Promise.all(animaciones.map((animacion) => animacion.finished.catch(() => {})));
}

// Salida: las tarjetas se desvanecen y bajan apenas. Sin "from": parte del estado actual,
// así un segundo toque a mitad de la salida no hace saltar nada.
function animarSalida(tarjetas) {
    if (movimientoReducido.matches) return Promise.resolve();
    return esperar(tarjetas.map((tarjeta) => tarjeta.animate(
        [{ opacity: 0, transform: "translateY(6px) scale(0.98)" }],
        { duration: 150, easing: EASE_OUT, fill: "forwards" }
    )));
}

// Entrada: aparecen subiendo un poco, una tras otra (escalonado con tope para no hacer esperar)
function animarEntrada(tarjetas) {
    tarjetas.forEach((tarjeta, i) => {
        if (movimientoReducido.matches) {
            tarjeta.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 150, easing: "ease" });
            return;
        }
        tarjeta.animate(
            [
                { opacity: 0, transform: "translateY(10px) scale(0.98)" },
                { opacity: 1, transform: "none" },
            ],
            { duration: 260, delay: Math.min(i, 6) * 40, easing: EASE_OUT, fill: "backwards" }
        );
    });
}

function tarjetasVisibles(desde = 0) {
    return [...contenedor.children].slice(desde).filter((tarjeta) => tarjeta.offsetParent !== null);
}

async function cambiarCatalogo() {
    const id = ++cambioEnCurso;
    await animarSalida([...contenedor.children]);
    if (id !== cambioEnCurso) return; // llegó otro toque: ese manda

    const botonVisibleAntes = !botonVerMas.hidden;
    mostrarCatalogo();
    animarEntrada(tarjetasVisibles());

    // El botón "Ver todos" reaparece suave cuando se vuelve a "Todos"
    if (!botonVisibleAntes && !botonVerMas.hidden) {
        botonVerMas.animate(
            movimientoReducido.matches
                ? [{ opacity: 0 }, { opacity: 1 }]
                : [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }],
            { duration: 220, delay: 120, easing: EASE_OUT, fill: "backwards" }
        );
    }
}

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
                <a href="${enlace}" class="btn btn--secondary" target="_blank" rel="noopener">Pedir este diseño</a>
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

    // La sección mide dos pantallas con 8 diseños; si se muestran más, crece con ellos
    seccionCatalogo.classList.toggle("catalogo--crece", !recortar && lista.length > VISIBLES_AL_INICIO);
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

        // El chip cambia al instante (respuesta inmediata); las tarjetas siguen con su animación
        const nuevaCategoria = boton.dataset.categoria;
        filtros.querySelectorAll(".filtro").forEach((filtro) => {
            filtro.setAttribute("aria-pressed", filtro === boton);
        });

        categoriaActiva = nuevaCategoria;
        cambiarCatalogo();

        const cantidad = categoriaActiva === TODOS ? productos.length : conteo.get(categoriaActiva);
        const palabra = cantidad === 1 ? "diseño" : "diseños";
        estadoFiltros.textContent = categoriaActiva === TODOS
            ? `Mostrando todos los diseños`
            : `Mostrando ${cantidad} ${palabra} de ${categoriaActiva}`;
    });
}

botonVerMas.addEventListener("click", () => {
    if (listaAbierta) return; // evita un doble toque mientras el botón se desvanece
    listaAbierta = true;
    // En computador se ven 8 al inicio y en celular 4: se cuentan las que ya estaban a la vista
    const yaVisibles = tarjetasVisibles().length;
    contenedor.classList.remove("recortado");
    seccionCatalogo.classList.add("catalogo--crece");

    // Solo las tarjetas nuevas entran; las que ya se veían no se mueven
    animarEntrada(tarjetasVisibles(yaVisibles));

    // El botón se despide con un desvanecido corto y luego deja de ocupar espacio
    if (movimientoReducido.matches) {
        botonVerMas.hidden = true;
        return;
    }
    botonVerMas.animate(
        [{ opacity: 0, transform: "scale(0.97)" }],
        { duration: 150, easing: EASE_OUT, fill: "forwards" }
    ).finished.then((animacion) => {
        botonVerMas.hidden = true;
        animacion.cancel();
    }).catch(() => {});
});

crearFiltros();
mostrarCatalogo();

// Indica si quedan chips escondidos a la derecha (para mostrar el desvanecido)
function revisarDesbordeFiltros() {
    const faltaPorVer = filtros.scrollWidth - filtros.clientWidth - filtros.scrollLeft > 4;
    filtros.classList.toggle("hay-mas", faltaPorVer);
}

filtros.addEventListener("scroll", revisarDesbordeFiltros, { passive: true });
window.addEventListener("resize", revisarDesbordeFiltros);
revisarDesbordeFiltros();

// Enlaces que llevan a una categoría (menú y pie de página): abren el catálogo con ese filtro
document.querySelectorAll("[data-ir-categoria]").forEach((enlace) => {
    enlace.addEventListener("click", () => {
        const chip = filtros.querySelector(`[data-categoria="${enlace.dataset.irCategoria}"]`);
        if (chip && chip.getAttribute("aria-pressed") !== "true") chip.click();
    });
});

// El número de diseños del aviso del inicio se cuenta solo
document.querySelectorAll("[data-total-disenos]").forEach((el) => {
    el.textContent = productos.length;
});

// Botones fuera del catálogo (como "Contar mi idea"): el mensaje va en data-whatsapp
document.querySelectorAll("[data-whatsapp]").forEach((boton) => {
    boton.href = enlaceWhatsApp(boton.dataset.whatsapp);
});

// En computador, el botón "Pedir por WhatsApp" del menú se esconde mientras se ve el del hero
// (así nunca hay dos botones iguales a la vista). Sin JavaScript, el del menú siempre se ve.
const botonHero = document.querySelector(".hero .btn--primary");
if (botonHero && "IntersectionObserver" in window) {
    new IntersectionObserver(([entrada]) => {
        document.documentElement.classList.toggle("boton-hero-visible", entrada.isIntersecting);
    }, { rootMargin: "-72px 0px 0px 0px" }).observe(botonHero);
}

// "Cómo pedir" en celular y tablet: el efecto de scroll fijo solo existe en computador
// (fijar la pantalla en un celular incomoda al deslizar). Aquí, cada paso aparece suave
// a medida que llega a la pantalla.
const seccionPasos = document.getElementById("como-pedir");
if (seccionPasos && "IntersectionObserver" in window) {
    seccionPasos.classList.add("pasos-animados");
    const observador = new IntersectionObserver((entradas) => {
        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("paso-visible");
                observador.unobserve(entrada.target);
            }
        });
    }, { threshold: 0.25 });
    seccionPasos.querySelectorAll(".mo-pc__step").forEach((paso) => observador.observe(paso));
}
