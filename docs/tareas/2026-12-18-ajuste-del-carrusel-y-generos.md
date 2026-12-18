# Ajuste del carrusel y de los géneros — 18 de diciembre de 2026

- Se retira el encabezado «Películas y series destacadas» del carrusel. Al pulsar «Ver sinopsis» se despliega la descripción breve de la ficha.
- Los botones y los bloques por género se retiran de Inicio por ahora. La configuración de géneros se consulta desde Admin.
- Archivos principales: `src/App.tsx`, `src/components/FeaturedCarousel.tsx`, `src/components/FeaturedTitle.tsx`, `src/components/CatalogGallery.tsx` y `src/pages/Admin.tsx`.
- Comprobado con `npm run build`. El ajuste no requiere cambios en Supabase.
