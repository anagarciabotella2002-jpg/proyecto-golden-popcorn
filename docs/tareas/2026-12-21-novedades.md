# Novedades — 21 de diciembre de 2026

- `src/pages/News.tsx` muestra las fichas recién incorporadas, ordenadas por fecha de alta y filtrables por Todo, Películas o Series. Reutiliza `TitleCard` y distingue las fichas de demostración.
- `src/App.tsx`, `src/data/catalogPages.ts` y `src/components/Header.tsx` conectan la página pública `/novedades` al menú. Se aprovecha el orden de alta de la consulta existente, sin migraciones ni dependencias nuevas. `README.md` explica cómo usarla.
- Verificado con `npm run build` y Chrome con Supabase simulado: acceso desde el menú sin sesión, orden independiente del año de estreno, filtros con teclado, ancho móvil de 320 px, enlaces a las fichas, estado vacío y reintento tras un error.
