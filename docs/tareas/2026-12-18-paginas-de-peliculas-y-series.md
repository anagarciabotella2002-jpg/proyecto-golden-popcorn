# Páginas de Películas y Series — 18 de diciembre de 2026

- El encabezado enlaza a **Películas** (`/peliculas`) y **Series** (`/series`). Cada página filtra los destacados, las filas por género y la búsqueda por el tipo elegido. Las fichas que no están en ninguna sección aparecen en una fila adicional.
- Inicio mantiene el catálogo combinado. Las páginas reutilizan las fichas y la configuración del carrusel de Administración.
- Archivos principales: `src/App.tsx`, `src/data/catalogPages.ts`, `src/components/Header.tsx`, `src/components/CatalogGallery.tsx`, `src/components/FeaturedCarousel.tsx`, `src/components/FeaturedTitle.tsx` y `src/components/TitleSearch.tsx`.
- Se comprobó `npm run build` y se verificaron las tres páginas en Chrome con el catálogo de Supabase a tamaño móvil, incluido el carrusel y la búsqueda de cada tipo.
