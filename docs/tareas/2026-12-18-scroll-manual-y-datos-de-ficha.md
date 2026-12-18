# Scroll manual y datos de ficha — 18 de diciembre de 2026

- Los destacados, los géneros y las secciones personalizadas usan filas sin barra visible, ajuste automático ni rotación. Se pueden mover por gesto táctil, panel táctil, arrastre con ratón o teclado.
- Las películas y series tienen tres campos opcionales: dirección, año de estreno y nota de Letterboxd sobre 5. Se guardan desde Admin y se muestran en la cabecera de la ficha cuando tienen valor. La nota se introduce a mano y admite coma o punto decimal.
- Archivos principales: `src/components/HorizontalTitleList.tsx`, `src/components/CatalogGallery.tsx`, `src/components/FeaturedCarousel.tsx`, `src/components/admin/FeaturedTitleForm.tsx`, `src/pages/TitleDetails.tsx` y `supabase/migrations/20261218030000_add_title_metadata.sql`.
- Comprobado con `npm run build` y en Chrome (escritorio y móvil): desplazamiento, clic normal y guardado, lectura y borrado en fichas de película y serie con Supabase simulado. Queda por aplicar la migración en el proyecto de Supabase que aloja el catálogo.
