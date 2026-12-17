# Restablecimiento del arranque de Vite

Fecha: 2026-12-17

## Tarea realizada

Una instancia de Vite que se había dejado abierta para previsualizar el carrusel ocupaba el puerto 5173. Se cerró ese proceso para que el servidor pueda iniciarse desde la terminal con `npm run dev`.

## Comprobaciones

- Se ejecutó `npm run dev` y `http://localhost:5173/` respondió con HTTP 200.
- Se cerró el servidor de comprobación y se verificó que el puerto 5173 quedó libre.
