# Portadas verticales y secciones del catálogo desde Admin

Fecha: 2026-12-13

## Tarea realizada

Se añadió la edición de portadas verticales y de las secciones de películas y series de la página principal.

## Archivos creados o modificados

- `src/components/admin/FeaturedTitleForm.tsx`, `src/components/admin/CatalogSectionsForm.tsx` y `src/pages/Admin.tsx`: edición de fichas y secciones.
- `src/App.tsx`, `src/components/CatalogGallery.tsx` y `src/components/TitleCard.tsx`: presentación de secciones y portadas.
- `src/data/featuredTitles.ts`, `src/data/catalogSections.ts` y `src/data/siteSettings.ts`: imágenes, secciones y persistencia local.
- `README.md`: guía del panel.

## Desarrollo

Cada ficha permite subir una portada vertical y un fondo para el carrusel. Si solo tiene una imagen, se usa en ambas vistas. Desde Admin se puede editar la sección inicial o añadir otras con un encabezado, una descripción opcional y una selección de fichas. Los datos se guardan en el navegador y son compatibles con las fichas que ya estaban guardadas.

## Comprobaciones

- `npm run build` finalizó sin errores.
- En Chrome se verificaron la vista a 320 píxeles, la compatibilidad con datos previos, la subida de una portada sin cambiar el fondo del carrusel, la creación y edición de secciones, y la persistencia al volver a la página principal.
