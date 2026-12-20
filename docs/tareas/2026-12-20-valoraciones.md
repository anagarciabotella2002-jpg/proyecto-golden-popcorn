# Valoraciones — 20 de diciembre de 2026

- `src/components/TitleRating.tsx` muestra la media de la comunidad y el número de votos en la ficha, por separado de Letterboxd. Con sesión, se puede guardar, cambiar o quitar una valoración de 1 a 5 estrellas. `src/App.tsx` y `src/pages/TitleDetails.tsx` conectan el bloque con la ficha; `src/data/useTitleRating.ts` y `src/data/supabase.ts` gestionan las consultas y el guardado.
- `supabase/migrations/20261220000000_create_catalog_ratings.sql` limita el voto a uno por cuenta y título. Los permisos por fila protegen los votos individuales y el resumen público solo muestra la media y el recuento; la sesión recibe también su propia puntuación.
- Verificado con `npm run build`, Chrome con Supabase simulado y PostgreSQL local: teclado, móvil, persistencia, recuperación de errores, media y permisos con dos cuentas. Queda aplicar la migración en el proyecto de Supabase que sirve el catálogo.
