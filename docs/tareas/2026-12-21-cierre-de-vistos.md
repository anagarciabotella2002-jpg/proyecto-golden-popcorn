# Verificación de Vistos — 21 de diciembre de 2026

- El Supabase configurado reconoce `catalog_watched` y su relación con `catalog_ratings`, tal como define la [migración de Vistos](../../supabase/migrations/20261220010000_create_catalog_watched.sql). La API rechaza la consulta sin sesión. No es necesario volver a ejecutar la migración en este proyecto.
- `npm run build` completado. En Chrome con Supabase simulado se verificaron los accesos desde el encabezado y Mi cuenta, las estrellas con teclado, la persistencia tras recargar, la separación entre dos cuentas y la conservación de Favoritos al quitar un visto. PostgreSQL local confirmó también la incorporación de valoraciones anteriores al historial y el borrado de la nota al eliminar un visto.
- Pendiente: repetir el recorrido con dos cuentas reales de prueba en el Supabase configurado. La [nota de integración](2026-12-21-integrar-vistos.md) recoge la actualización posterior de `main`.
