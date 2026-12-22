# Portadas de películas — 21 de diciembre de 2026

- Se localizaron y revisaron 38 carteles verticales para las fichas de películas que no tenían portada. Se comprobó que cada cartel correspondiera al título y a la versión de la película. Las fuentes fueron las fichas públicas de TMDB y Wikipedia, y el Festival de Cannes para *La bola negra*.
- Se guardaron las portadas optimizadas en `catalog-images` y sus originales en `catalog-originals`. Se actualizaron `poster_path` y `original_poster_path` de las 38 fichas de Supabase que no tenían portada, sin sustituir portadas existentes ni añadir fondos horizontales.
- Verificado en producción: las 109 películas tienen portada asignada. Se comprobó la respuesta de Storage para las 38 imágenes nuevas y se verificó la carga de carteles en las tarjetas de *Matrix*, *Sants* y *Heat* desde Chrome móvil.
