alter table public.catalog_titles
  add column original_backdrop_path text,
  add column original_poster_path text;

grant insert (original_backdrop_path, original_poster_path) on table public.catalog_titles to authenticated;
grant update (original_backdrop_path, original_poster_path) on table public.catalog_titles to authenticated;

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('catalog-originals', 'catalog-originals', false, 12582912, array['image/png', 'image/jpeg', 'image/webp']);

create policy "Administracion puede guardar originales del catalogo" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'catalog-originals'
    and (((select auth.jwt()) -> 'app_metadata') -> 'catalog_admin') = 'true'::jsonb);

create policy "Administracion puede descargar originales del catalogo" on storage.objects
  for select to authenticated
  using (bucket_id = 'catalog-originals'
    and (((select auth.jwt()) -> 'app_metadata') -> 'catalog_admin') = 'true'::jsonb);
