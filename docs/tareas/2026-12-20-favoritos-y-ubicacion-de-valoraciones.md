# Favoritos y ubicación de las valoraciones — 20 de diciembre de 2026

- Se incorpora el enlace a `/favoritos` desde `src/components/Header.tsx` y se conecta `src/pages/Favorites.tsx` en `src/App.tsx`. El corazón de `src/components/FavoriteButton.tsx` vuelve a estar disponible en las fichas.
- Se retira el bloque de valoraciones de la comunidad de `src/pages/TitleDetails.tsx`. Se conservan el componente de estrellas, la consulta y la migración ya preparados para reutilizarlos si se confirma la sección Vistos.
- Verificado con `npm run build` y Chrome con Supabase simulado: acceso desde el menú, guardado, retirada, separación de dos cuentas y ausencia del bloque de estrellas en las fichas. El Supabase configurado ya tiene la tabla de Favoritos y deniega el acceso sin sesión.
