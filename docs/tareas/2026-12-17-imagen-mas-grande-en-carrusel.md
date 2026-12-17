# Imagen más grande y sin difuminado en el carrusel

Fecha: 2026-12-17

## Tarea realizada

- `src/components/FeaturedTitle.tsx`: da más espacio a la imagen del carrusel. La imagen sigue centrada y conserva su proporción sin recortes.
- `src/styles/global.css`: elimina el difuminado de los bordes.
- `README.md`: actualiza la descripción del encuadre.

## Comprobaciones

- `npm run build` finalizó sin errores y `git diff --check` no detectó problemas.
- La página de inicio local respondió con HTTP 200.
