alter table public.catalog_titles
  add column if not exists cast_members text[] not null default '{}',
  add column if not exists watch_platforms text[] not null default '{}';

grant insert (cast_members, watch_platforms) on table public.catalog_titles to authenticated;
grant update (cast_members, watch_platforms) on table public.catalog_titles to authenticated;

-- Joker (2019): reparto principal y suscripciones en España consultadas el 16/12/2026.
-- Fuente: https://www.justwatch.com/es/pelicula/joker-2019
update public.catalog_titles
set cast_members = array['Joaquin Phoenix', 'Robert De Niro', 'Zazie Beetz', 'Frances Conroy', 'Brett Cullen']
where id = '3f235e11-81ad-4e29-9cbe-ccd883294bf8'::uuid
  and cardinality(cast_members) = 0;

update public.catalog_titles
set watch_platforms = array['Netflix', 'Prime Video', 'Movistar Plus+', 'HBO Max']
where id = '3f235e11-81ad-4e29-9cbe-ccd883294bf8'::uuid
  and cardinality(watch_platforms) = 0;
