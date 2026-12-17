# Reparto y plataformas en las fichas

Fecha: 2026-12-16

## Tarea realizada

Se añadieron «Reparto» y «Dónde verla» a la ficha de detalle y al panel de administración. Son campos opcionales: se escribe un actor o una plataforma por línea y las secciones públicas aparecen cuando tienen datos. La disponibilidad se indica para España.

## Archivos y decisiones

- `supabase/migrations/20261216010000_add_cast_and_watch_platforms.sql`: añade `cast_members` y `watch_platforms`, conserva los permisos de administración e incluye la carga inicial de *The Joker* si los campos están vacíos.
- `src/data/`: permite leer, guardar y borrar ambas listas.
- `src/pages/TitleDetails.tsx` y `src/components/admin/FeaturedTitleForm.tsx`: muestran y permiten editar los datos.
- `README.md`: explica cómo aplicar la migración y editar las fichas.

El reparto y las opciones en España de *Joker* (2019) se comprobaron en [JustWatch](https://www.justwatch.com/es/pelicula/joker-2019) el 16/12/2026. La carga inicial incluye Netflix, Prime Video, Movistar Plus+ y HBO Max como opciones por suscripción.

## Comprobaciones y pendientes

- `npm run build` finalizó sin errores.
- Con Supabase simulado se verificaron la lectura del catálogo anterior, el guardado y borrado de las listas, la precarga en Admin y la vista pública con campos opcionales.
- El proyecto real aún no tiene las columnas nuevas. Falta ejecutar la migración en el Editor SQL y comprobar la ficha cargada.
