begin;

create function public.grant_catalog_admin(p_user_id uuid)
returns void
language plpgsql
security definer
set search_path = ''
as $$
begin
  if not exists (
    select 1 from auth.users as caller
    where caller.id = (select auth.uid()) and caller.deleted_at is null
      and caller.is_anonymous is not true and (caller.banned_until is null or caller.banned_until <= now())
      and caller.raw_app_meta_data -> 'catalog_admin' = 'true'::jsonb
  ) then
    raise exception 'Se requiere una cuenta administradora' using errcode = '42501';
  end if;

  update auth.users as account
  set raw_app_meta_data = coalesce(account.raw_app_meta_data, '{}'::jsonb) || '{"catalog_admin":true}'::jsonb,
      updated_at = now()
  where account.id = p_user_id and account.deleted_at is null
    and account.is_anonymous is not true and (account.banned_until is null or account.banned_until <= now())
    and account.email is not null and account.email_confirmed_at is not null;

  if not found then
    raise exception 'La cuenta debe estar activa y tener el correo confirmado' using errcode = '22023';
  end if;
end;
$$;

revoke all on function public.grant_catalog_admin(uuid) from public, anon, authenticated;
grant execute on function public.grant_catalog_admin(uuid) to authenticated;

commit;
