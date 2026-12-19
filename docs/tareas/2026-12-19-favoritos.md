# Favoritos — 19 de diciembre de 2026

- El corazón de `src/components/FavoriteButton.tsx` permite guardar o quitar una película o serie desde `src/pages/TitleDetails.tsx`. `src/pages/Favorites.tsx` muestra la lista personal, con lo más reciente primero. `src/App.tsx` y `src/components/Header.tsx` conectan la ruta `/favoritos` con las fichas y el menú.
- `src/data/useFavorites.ts` consulta y guarda la selección con la sesión actual. La migración `supabase/migrations/20261219010000_create_catalog_favorites.sql` limita el acceso a la cuenta propietaria, evita duplicados y retira la referencia al eliminar una ficha del catálogo.
- Verificado con `npm run build`, Chrome con Supabase simulado y PostgreSQL local: guardar, quitar, persistencia, recuperación de errores y separación entre cuentas. Queda por ejecutar la migración en el proyecto de Supabase que sirve el catálogo.
