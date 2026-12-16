# Portadas verticales y subida de imágenes

Fecha: 2026-12-11

## Tarea realizada

Se sustituyeron las tarjetas horizontales de la página principal por una galería de portadas de cine y se añadió un acceso a Admin en el encabezado.

## Archivos creados o modificados

- `src/App.tsx`, `src/components/TitleCard.tsx` y `src/components/Header.tsx`: galería y navegación.
- `src/components/admin/FeaturedTitleForm.tsx`, `src/data/titleImages.ts` y `src/data/siteSettings.ts`: subida y guardado de imágenes.
- `src/pages/Admin.tsx` y `README.md`: textos y guía de uso actualizados.

## Desarrollo

Las portadas se muestran en proporción 2:3, con el título debajo. El encabezado ya no muestra los apartados de Películas y Series. Desde Admin se puede elegir un archivo PNG, JPG o WebP; la aplicación lo reduce para guardarlo en el navegador y lo muestra en el carrusel y en la galería. Las fichas existentes conservan la imagen que tenían hasta que se suba otra.

## Comprobaciones

- `npm run build` finalizó sin errores.
- En Chrome se verificaron las portadas a 320 y 1280 píxeles, el acceso a Admin, el reemplazo y el alta de imágenes, el rechazo de un archivo dañado y la persistencia tras recargar.
