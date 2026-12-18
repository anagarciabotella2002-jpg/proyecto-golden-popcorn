create table public.catalog_genre_sections (
  id uuid primary key,
  heading text not null check (char_length(btrim(heading)) between 1 and 100),
  genre text not null check (char_length(btrim(genre)) between 1 and 80),
  auto_include boolean not null default true,
  title_ids uuid[] not null default '{}',
  created_at timestamptz not null default now(),
  check (auto_include or cardinality(title_ids) > 0)
);

alter table public.catalog_genre_sections enable row level security;
revoke all on table public.catalog_genre_sections from public, anon, authenticated;
grant select on table public.catalog_genre_sections to anon, authenticated;
grant insert (id, heading, genre, auto_include, title_ids) on table public.catalog_genre_sections to authenticated;
grant update (heading, genre, auto_include, title_ids) on table public.catalog_genre_sections to authenticated;
grant delete on table public.catalog_genre_sections to authenticated;

create policy "Secciones por genero de lectura publica" on public.catalog_genre_sections
  for select to anon, authenticated using (true);

create policy "Administracion puede crear secciones por genero" on public.catalog_genre_sections
  for insert to authenticated
  with check ((((select auth.jwt()) -> 'app_metadata') -> 'catalog_admin') = 'true'::jsonb);

create policy "Administracion puede editar secciones por genero" on public.catalog_genre_sections
  for update to authenticated
  using ((((select auth.jwt()) -> 'app_metadata') -> 'catalog_admin') = 'true'::jsonb)
  with check ((((select auth.jwt()) -> 'app_metadata') -> 'catalog_admin') = 'true'::jsonb);

create policy "Administracion puede borrar secciones por genero" on public.catalog_genre_sections
  for delete to authenticated
  using ((((select auth.jwt()) -> 'app_metadata') -> 'catalog_admin') = 'true'::jsonb);

insert into public.catalog_genre_sections (id, heading, genre)
values
  ('173c16f6-2a1b-47b6-a688-102befc15401', 'Comedia', 'Comedia'),
  ('173c16f6-2a1b-47b6-a688-102befc15402', 'Thriller', 'Thriller'),
  ('173c16f6-2a1b-47b6-a688-102befc15403', 'Ciencia ficción', 'Ciencia ficción'),
  ('173c16f6-2a1b-47b6-a688-102befc15404', 'Drama', 'Drama'),
  ('173c16f6-2a1b-47b6-a688-102befc15405', 'Animación', 'Animación'),
  ('173c16f6-2a1b-47b6-a688-102befc15406', 'Terror', 'Terror');
