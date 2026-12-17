# Tamaño uniforme de las tarjetas del carrusel

Fecha: 2026-12-17

## Tarea realizada

Se tomó la tarjeta de *The Body* como referencia. Todas las diapositivas mantienen el mismo tamaño para un mismo ancho de pantalla, aunque cambie la proporción de la foto o la longitud del texto. Las fotos llenan el marco común de proporción 19:10 sin deformarse. La sinopsis se puede desplazar dentro de la tarjeta al abrirla.

## Archivos

- `src/components/FeaturedTitle.tsx`: fija el tamaño de la tarjeta y del marco de imagen, manteniendo las esquinas redondeadas y el contorno.
- `README.md`: documenta el encuadre del carrusel.

## Comprobaciones

- `npm run build` finalizó sin errores.
- En Chrome, *The Body* y *The Joker* mostraron tarjetas e imágenes de las mismas dimensiones al rotar a 1280 y 360 píxeles de ancho. La altura tampoco cambió al abrir la sinopsis.
