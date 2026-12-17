# Sinopsis desplegable sin barra en el carrusel

Fecha: 2026-12-17

## Tarea realizada

En `src/components/FeaturedTitle.tsx` se retiraron el desplazamiento interno y la descripción previa. La tarjeta muestra el título, el género y el botón «Ver sinopsis». Al abrirlo, la sinopsis aparece completa debajo y la tarjeta crece; al cerrarlo, recupera su altura inicial.

## Comprobaciones

- `npm run build` finalizó sin errores.
- En Chrome, a 1280 y 360 píxeles de ancho, se comprobó que la tarjeta crece al abrir la sinopsis, vuelve a su altura al cerrarla y no muestra barras de desplazamiento internas.
