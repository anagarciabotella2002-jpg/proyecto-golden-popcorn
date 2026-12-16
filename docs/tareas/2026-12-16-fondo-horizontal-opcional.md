# Fondo horizontal opcional en el carrusel

Fecha: 2026-12-16

## Tarea realizada

Las películas y series con solo una portada vertical siguen disponibles en el catálogo, en el buscador y en su ficha. Solo aparecen en el carrusel si tienen un fondo horizontal. Si no hay fichas destacadas, la portada muestra directamente el catálogo.

## Archivos creados o modificados

- `src/App.tsx`: muestra el carrusel únicamente cuando hay títulos con fondo horizontal.
- `src/pages/Admin.tsx` y `src/components/admin/FeaturedTitleForm.tsx`: campo opcional y opción para quitar el fondo de una ficha existente.
- `src/data/featuredTitles.ts`, `src/data/siteSettings.ts`, `src/data/supabase.ts` y `src/data/supabaseCatalog.ts`: distinguen entre conservar y quitar el fondo, sin reutilizar la portada vertical en el carrusel.
- `README.md`: instrucciones para publicar y destacar fichas.

## Comprobaciones

- `npm run build` finalizó sin errores.
- Con Supabase simulado, se verificó el alta con solo portada vertical y que el fondo se puede añadir, conservar o retirar sin perder la portada. El esquema actual admite estas opciones.
