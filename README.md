# Lumi

Página web de Lumi, un emprendimiento de crochet hecho a mano en Colombia. Es una página sencilla en HTML, CSS y JavaScript, sin dependencias. Para verla, abre `index.html` en el navegador.

## Estructura

- `index.html`: la página.
- `css/styles.css`: estilos y paleta de colores (variables al inicio del archivo).
- `js/productos.js`: número de WhatsApp y lista del catálogo.
- `js/main.js`: arma las tarjetas del catálogo a partir de la lista.
- `img/amigurumis/`: fotos de los productos.

## Agregar o cambiar un producto

1. Guarda la foto en `img/amigurumis/` con un nombre sin espacios ni tildes (por ejemplo `oso-panda.jpg`).
2. En `js/productos.js`, copia una línea de la lista y cambia los datos:

   ```js
   { nombre: "Oso panda", imagen: "img/amigurumis/oso-panda.jpg", categoria: "Amigurumis", precio: 45000 },
   ```

   Si `precio` es `null`, la tarjeta muestra "Precio a consultar".

El botón "Pedir por WhatsApp" de cada tarjeta abre un mensaje con el nombre del producto, enviado al número de la constante `WHATSAPP` en `js/productos.js`.
