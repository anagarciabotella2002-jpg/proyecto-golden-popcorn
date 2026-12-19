# Avatar y filas por género — 19 de diciembre de 2026

- `src/components/Header.tsx` muestra solo el avatar de 40 px como acceso visual a la cuenta. El enlace conserva un nombre accesible para lectores de pantalla.
- `src/data/genreSections.ts`, `src/components/CatalogGallery.tsx` y `src/App.tsx` agrupan las fichas de **Películas** y **Series** por los géneros guardados y generan las filas que faltan. Una ficha con varios géneros puede aparecer en varias filas; ya no hay filas genéricas de «Más».
- Verificado con `npm run build` y en Chrome: acceso a la cuenta desde el avatar, asignación de fichas con varios géneros, separación por tipo y desplazamiento manual de las filas.
