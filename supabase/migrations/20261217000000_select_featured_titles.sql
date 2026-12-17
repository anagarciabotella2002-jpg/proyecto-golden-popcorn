alter table public.catalog_titles
  add column if not exists is_featured boolean;

-- Conserva los títulos que ya aparecían en el carrusel.
update public.catalog_titles
set is_featured = (backdrop_path is not null)
where is_featured is null;

alter table public.catalog_titles
  alter column is_featured set default false,
  alter column is_featured set not null;

grant insert (is_featured) on table public.catalog_titles to authenticated;
grant update (is_featured) on table public.catalog_titles to authenticated;
