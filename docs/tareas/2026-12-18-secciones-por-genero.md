# Secciones por género — 18 de diciembre de 2026

- Inicio agrupa el catálogo en Comedia, Thriller, Ciencia ficción, Drama, Animación y Terror. Cada grupo separa películas y series y admite títulos con más de un género. Se reutilizan las tarjetas del catálogo y se muestra una alternativa tipográfica cuando una ficha no tiene portada.
- **Admin → Secciones por género** permite crear, editar y eliminar bloques, incluir fichas automáticamente según su género o seleccionarlas a mano. Los cambios se guardan en Supabase para todos los visitantes.
- `supabase/migrations/20261218000000_create_genre_sections.sql` crea las secciones iniciales y sus permisos. `supabase/migrations/20261218010000_seed_genre_titles.sql` incorpora seis películas y seis series sin reemplazar coincidencias por título y tipo.
- Archivos principales: `src/components/CatalogGallery.tsx`, `src/components/admin/GenreSectionsForm.tsx`, `src/data/genreSections.ts` y `src/data/useGenreSections.ts`.
- Comprobado: compilación de producción, migraciones y permisos en PostgreSQL 16 local y recorrido en Chrome con API simulada (Inicio en móvil, ficha y creación de una sección manual que reaparece al volver a Inicio). Pendiente aplicar las dos migraciones al Supabase remoto.
