# Restauración del desplazamiento manual — 19 de diciembre de 2026

- Recuperado el desplazamiento horizontal de `feature/scroll-y-detalles` para las filas por género y las secciones personalizadas. La barra queda oculta y el usuario mueve las tarjetas a mano, sin ajuste automático de la posición.
- `src/components/HorizontalTitleList.tsx` distingue el arrastre del clic que abre una ficha. `src/components/CatalogGallery.tsx` usa el componente para las filas y `src/styles/global.css` oculta la barra.
- Verificado con `npm run build` y en Chrome: filas sin barra en Inicio, Películas y Series, arrastre en ambas direcciones, clic normal, flechas del teclado y gesto táctil en móvil emulado.
