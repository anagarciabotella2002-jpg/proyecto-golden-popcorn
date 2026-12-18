# Restaurar las filas por género — 18 de diciembre de 2026

- Los bloques por género vuelven debajo del carrusel de Inicio. Cada bloque muestra películas y series en una sola fila horizontal. Se retiran los botones de acceso rápido a los géneros.
- Las filas usan las secciones guardadas en Administración y solo aparecen cuando contienen fichas.
- Archivos principales: `src/App.tsx`, `src/components/CatalogGallery.tsx`, `src/data/genreSections.ts`, `src/data/useGenreSections.ts` y `src/pages/Admin.tsx`.
- Comprobado con `npm run build` y en Chrome a tamaño móvil con el catálogo de Supabase: seis filas bajo el carrusel, con películas y series juntas y sin botones de acceso rápido.
