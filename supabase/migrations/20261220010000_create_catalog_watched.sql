begin;

create table public.catalog_watched (
  user_id uuid not null references auth.users (id) on delete cascade,
  title_id uuid not null references public.catalog_titles (id) on delete cascade,
  watched_at timestamptz not null default now(),
  primary key (user_id, title_id)
);

create index catalog_watched_recent_idx on public.catalog_watched (user_id, watched_at desc, title_id);
create index catalog_watched_title_idx on public.catalog_watched (title_id);

alter table public.catalog_watched enable row level security;
revoke all on table public.catalog_watched from public, anon, authenticated;
grant select, delete on table public.catalog_watched to authenticated;
grant insert (user_id, title_id) on table public.catalog_watched to authenticated;

create policy "Cada cuenta puede consultar sus vistos" on public.catalog_watched
  for select to authenticated using (user_id = (select auth.uid()));

create policy "Cada cuenta puede marcar un titulo como visto" on public.catalog_watched
  for insert to authenticated with check (user_id = (select auth.uid()));

create policy "Cada cuenta puede quitar un titulo de vistos" on public.catalog_watched
  for delete to authenticated using (user_id = (select auth.uid()));

-- Conserva los votos que se guardaron antes de habilitar Vistos.
insert into public.catalog_watched (user_id, title_id)
select user_id, title_id from public.catalog_ratings;

alter table public.catalog_ratings add constraint catalog_ratings_watched_fkey
  foreign key (user_id, title_id) references public.catalog_watched (user_id, title_id) on delete cascade;

commit;
