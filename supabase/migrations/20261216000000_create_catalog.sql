create table public.catalog_titles (
  id uuid primary key,
  title text not null check (char_length(btrim(title)) between 1 and 120),
  kind text not null check (kind in ('Película', 'Serie')),
  genre text not null check (char_length(btrim(genre)) between 1 and 80),
  teaser text not null check (char_length(btrim(teaser)) between 1 and 280),
  synopsis text not null check (char_length(btrim(synopsis)) between 1 and 2000),
  backdrop_path text,
  poster_path text,
  created_at timestamptz not null default now(),
  check (backdrop_path is not null or poster_path is not null),
  check (backdrop_path is null or backdrop_path ~ ('^' || id::text || '/backdrop-[a-f0-9-]+\.(webp|png|jpg)$')),
  check (poster_path is null or poster_path ~ ('^' || id::text || '/poster-[a-f0-9-]+\.(webp|png|jpg)$'))
);

alter table public.catalog_titles enable row level security;
revoke all on table public.catalog_titles from public, anon, authenticated;
grant select on table public.catalog_titles to anon, authenticated;
grant insert (id, title, kind, genre, teaser, synopsis, backdrop_path, poster_path)
  on table public.catalog_titles to authenticated;
grant update (title, kind, genre, teaser, synopsis, backdrop_path, poster_path)
  on table public.catalog_titles to authenticated;

create policy "Catalogo de lectura publica" on public.catalog_titles
  for select to anon, authenticated using (true);

create policy "Administracion puede crear fichas" on public.catalog_titles
  for insert to authenticated
  with check ((((select auth.jwt()) -> 'app_metadata') -> 'catalog_admin') = 'true'::jsonb);

create policy "Administracion puede editar fichas" on public.catalog_titles
  for update to authenticated
  using ((((select auth.jwt()) -> 'app_metadata') -> 'catalog_admin') = 'true'::jsonb)
  with check ((((select auth.jwt()) -> 'app_metadata') -> 'catalog_admin') = 'true'::jsonb);

insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('catalog-images', 'catalog-images', true, 393216, array['image/png', 'image/jpeg', 'image/webp']);

create policy "Administracion puede subir imagenes del catalogo" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'catalog-images'
    and (((select auth.jwt()) -> 'app_metadata') -> 'catalog_admin') = 'true'::jsonb);
