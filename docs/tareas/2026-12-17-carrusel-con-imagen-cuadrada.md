# Carrusel con imagen cuadrada y selección de destacados

Fecha: 2026-12-17

## Tarea realizada

La portada del carrusel de *The Joker* medía 617 × 324 píxeles y se ampliaba y recortaba al usarla como fondo. El nuevo diseño muestra la imagen completa en un marco cuadrado junto al texto, y encima del texto en móvil. Se mantiene la rotación del carrusel.

## Archivos y decisiones

- `src/components/FeaturedTitle.tsx`: muestra la imagen específica, o reutiliza el póster vertical si no se ha subido otra imagen.
- `src/App.tsx`, `src/pages/Admin.tsx`, `src/components/admin/FeaturedTitleForm.tsx` y `src/data/`: gestionan la selección «Destacar en el carrusel» independientemente de las imágenes.
- `supabase/migrations/20261217000000_select_featured_titles.sql`: añade `is_featured` y conserva los títulos ya destacados.
- `README.md`: documenta la migración y el uso de Admin.

## Comprobaciones y pendientes

- `npm run build` finalizó sin errores.
- Se comprobó el carrusel real de *The Joker* en Chrome a 320, 360 y 1280 píxeles. La imagen se muestra completa, sin ampliación ni desbordamientos. Con datos simulados se verificó la prioridad de las imágenes y el guardado de la selección de destacados.
- El rediseño ya se puede ver. Queda aplicar la migración de selección de destacados en el proyecto real para empezar a usar la casilla de Admin.
