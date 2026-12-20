create table public.catalog_favorites (
  user_id uuid not null references auth.users (id) on delete cascade,
  title_id uuid not null references public.catalog_titles (id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, title_id)
);

create index catalog_favorites_recent_idx on public.catalog_favorites (user_id, created_at desc, title_id);
create index catalog_favorites_title_idx on public.catalog_favorites (title_id);

alter table public.catalog_favorites enable row level security;
revoke all on table public.catalog_favorites from public, anon, authenticated;
grant select, delete on table public.catalog_favorites to authenticated;
grant insert (user_id, title_id) on table public.catalog_favorites to authenticated;

create policy "Cada cuenta puede consultar sus favoritos" on public.catalog_favorites
  for select to authenticated using (user_id = (select auth.uid()));

create policy "Cada cuenta puede guardar sus favoritos" on public.catalog_favorites
  for insert to authenticated with check (user_id = (select auth.uid()));

create policy "Cada cuenta puede quitar sus favoritos" on public.catalog_favorites
  for delete to authenticated using (user_id = (select auth.uid()));
