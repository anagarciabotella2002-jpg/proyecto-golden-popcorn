# Panel de administración provisional

Fecha: 2026-12-11

## Tarea realizada

Se creó `/admin` para editar las fichas destacadas, añadir películas o series y cambiar el icono del encabezado y de la pestaña del navegador.

## Archivos creados o modificados

- `src/pages/Admin.tsx` y `src/components/admin/`: panel y formularios de fichas e icono.
- `src/data/featuredTitles.ts`, `src/data/sampleTitles.ts` y `src/data/siteSettings.ts`: datos iniciales y almacenamiento local.
- `src/App.tsx`, `src/components/FeaturedCarousel.tsx`, `src/components/FeaturedTitle.tsx`, `src/components/TitleCard.tsx`, `src/components/Header.tsx` y `src/components/TitleSearch.tsx`: integración con la portada.
- `index.html` y `README.md`: favicon y guía de acceso.

## Desarrollo

El panel se abre desde la URL directa y no requiere inicio de sesión en esta fase. Los cambios se guardan en el navegador y se sincronizan entre las pestañas abiertas del mismo sitio. Las fichas comparten datos entre el carrusel, las tarjetas y el buscador. El fondo se indica mediante una URL, y el icono original se puede restaurar desde el panel.

## Comprobaciones

- `npm run build` finalizó sin errores.
- En Chrome se verificaron la vista a 320 píxeles, la edición de una ficha, el alta de una serie, el buscador, la validación del formulario y la persistencia tras recargar.
- También se comprobó que la subida y restauración del icono se reflejan en el encabezado y en el favicon de una pestaña abierta.
