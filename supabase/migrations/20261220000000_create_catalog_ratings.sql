create table public.catalog_ratings (
  user_id uuid not null references auth.users (id) on delete cascade,
  title_id uuid not null references public.catalog_titles (id) on delete cascade,
  score smallint not null check (score between 1 and 5),
  primary key (user_id, title_id)
);

create index catalog_ratings_title_idx on public.catalog_ratings (title_id);

alter table public.catalog_ratings enable row level security;
revoke all on table public.catalog_ratings from public, anon, authenticated;
grant select, delete on table public.catalog_ratings to authenticated;
grant insert (user_id, title_id, score), update (score) on table public.catalog_ratings to authenticated;

create policy "Cada cuenta puede consultar su valoracion" on public.catalog_ratings
  for select to authenticated using (user_id = (select auth.uid()));

create policy "Cada cuenta puede crear su valoracion" on public.catalog_ratings
  for insert to authenticated with check (user_id = (select auth.uid()));

create policy "Cada cuenta puede cambiar su valoracion" on public.catalog_ratings
  for update to authenticated using (user_id = (select auth.uid()))
  with check (user_id = (select auth.uid()));

create policy "Cada cuenta puede quitar su valoracion" on public.catalog_ratings
  for delete to authenticated using (user_id = (select auth.uid()));

-- Lee todos los votos para el resumen, pero solo devuelve la nota individual de la sesión.
create function public.get_catalog_rating(p_title_id uuid)
returns table (average_score numeric, vote_count bigint, user_score smallint)
language sql stable security definer set search_path = ''
as $$
  select round(avg(r.score), 1), count(*), max(r.score) filter (where r.user_id = (select auth.uid()))
  from public.catalog_ratings as r
  where r.title_id = p_title_id;
$$;

revoke all on function public.get_catalog_rating(uuid) from public, anon, authenticated;
grant execute on function public.get_catalog_rating(uuid) to anon, authenticated;

create function public.set_catalog_rating(p_title_id uuid, p_score smallint)
returns table (average_score numeric, vote_count bigint, user_score smallint)
language plpgsql security invoker set search_path = ''
as $$
declare
  viewer_id uuid := auth.uid();
begin
  if viewer_id is null then
    raise exception 'Se requiere una cuenta para puntuar' using errcode = '42501';
  end if;

  if p_score is null then
    delete from public.catalog_ratings where user_id = viewer_id and title_id = p_title_id;
  else
    insert into public.catalog_ratings (user_id, title_id, score) values (viewer_id, p_title_id, p_score)
    on conflict (user_id, title_id) do update set score = excluded.score;
  end if;

  return query select * from public.get_catalog_rating(p_title_id);
end;
$$;

revoke all on function public.set_catalog_rating(uuid, smallint) from public, anon, authenticated;
grant execute on function public.set_catalog_rating(uuid, smallint) to authenticated;
