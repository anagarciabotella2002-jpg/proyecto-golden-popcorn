grant delete on table public.catalog_titles to authenticated;

drop policy if exists "Administracion puede borrar fichas" on public.catalog_titles;
create policy "Administracion puede borrar fichas" on public.catalog_titles
  for delete to authenticated
  using ((((select auth.jwt()) -> 'app_metadata') -> 'catalog_admin') = 'true'::jsonb);
