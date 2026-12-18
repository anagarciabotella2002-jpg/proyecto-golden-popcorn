-- Permite preparar secciones manuales antes de añadir fichas al catálogo.
alter table public.catalog_genre_sections
  drop constraint if exists catalog_genre_sections_check;
