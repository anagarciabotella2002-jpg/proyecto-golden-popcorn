# Imagen centrada y con bordes difuminados en el carrusel

Fecha: 2026-12-17

## Tarea realizada

- `src/components/FeaturedTitle.tsx`: centra la imagen de cada diapositiva sin marco. Mantiene su proporción y su tamaño natural, y solo la reduce si no cabe en el espacio disponible.
- `src/styles/global.css`: añade un difuminado en los cuatro bordes para integrar la imagen con el fondo.
- `README.md`: actualiza la descripción de las imágenes destacadas.

## Comprobaciones

- `npm run build` finalizó sin errores.
- En Chrome, a 1280 píxeles de ancho, la imagen de 617 píxeles se mostró sin ampliación. A 360 píxeles se redujo para caber. Se comprobó el difuminado y que no hubo desbordamiento horizontal en ninguno de los tamaños.
