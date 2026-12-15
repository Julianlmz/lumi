# Lumi 🧶

Página web de **Lumi**, un emprendimiento de crochet hecho a mano por encargo en Colombia: amigurumis, accesorios y detalles para el hogar. Los pedidos se hacen por WhatsApp.

🔗 **Página publicada:** https://lumi.lumicrochet.workers.dev/

## Tecnologías

- HTML, CSS y JavaScript, sin frameworks ni proceso de compilación.
- Kit de diseño y animaciones de [taste-skill](https://github.com/leonxlnx/taste-skill) en `assets/`.
- Fuentes de Google Fonts: Fraunces (títulos) y Nunito (texto).
- Publicada con Cloudflare (Workers), que se actualiza sola con cada `git push` a `main`.

## Estructura

| Archivo o carpeta | Qué contiene |
|---|---|
| `index.html` | La página. |
| `css/styles.css` | Paleta de colores de Lumi (variables al inicio) y los ajustes propios de la página. Se carga de último, así que sus reglas mandan. |
| `js/productos.js` | **El número de WhatsApp y la lista del catálogo.** Es el archivo que más se edita. |
| `js/main.js` | Arma las tarjetas, los filtros por categoría, el botón "Ver todos" y los enlaces de WhatsApp. |
| `assets/` | Kit de taste-skill (estructura, animaciones, componentes). No hace falta tocarlo. |
| `img/amigurumis/`, `img/accesorios/`, `img/hogar-y-vida/` | Fotos del catálogo, una carpeta por categoría. |
| `img/logo-lumi.webp` | El logo de Lumi (versión clara para fondos oscuros: `logo-lumi-claro.webp`). Los íconos de la pestaña y del celular son `favicon-32.png` y `apple-touch-icon.png`. |
| `img/share.jpg` | Imagen que aparece al compartir el link por WhatsApp o redes (1200×630). |
| `PRODUCT.md` | Descripción del negocio para las herramientas de IA (Impeccable). |

## Agregar o cambiar un producto

1. Guarda la foto en la carpeta de su categoría, con un nombre en minúsculas, sin espacios ni tildes (por ejemplo `img/amigurumis/oso-panda.jpg`).
2. En `js/productos.js`, copia una línea de la lista y cambia los datos:

   ```js
   { nombre: "Oso panda", imagen: "img/amigurumis/oso-panda.jpg", categoria: "Amigurumis", precio: 45000 },
   ```

   - Si `precio` es `null`, la tarjeta muestra "Precio a consultar".
   - El orden de las líneas es el orden del catálogo: los primeros se ven sin tocar "Ver todos".

3. Guarda, revisa con Live Server y haz commit.

## Agregar una categoría nueva

Crea la carpeta `img/nombre-categoria/`, guarda las fotos y agrega las líneas en `js/productos.js` con el nuevo `categoria: "Nombre"`. **El filtro, su contador y el total del hero aparecen solos.** Si quieres que también salga en el menú desplegable y en el pie de página, agrega su enlace en `index.html` (busca `data-ir-categoria`).

## Fotos

Por ahora las fotos son **de referencia** (trabajos de otras personas que muestran lo que Lumi puede tejer), y la página lo dice claramente. A medida que Lumi teja sus piezas, se reemplazan por fotos propias: luz natural, fondo claro, formato cuadrado y al menos 1000 px de ancho.
