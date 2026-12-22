begin;

create table public.account_access_log (
  user_id uuid primary key references auth.users (id) on delete cascade,
  last_access_at timestamptz not null
);

alter table public.account_access_log enable row level security;
revoke all on table public.account_access_log from public, anon, authenticated;

create function public.record_account_access()
returns void
language sql
security definer
set search_path = ''
as $$
  insert into public.account_access_log as access_log (user_id, last_access_at)
  select account.id, statement_timestamp()
  from auth.users as account
  where account.id = (select auth.uid()) and account.deleted_at is null and account.is_anonymous is not true
  for key share
  on conflict (user_id) do update set last_access_at = excluded.last_access_at
  where access_log.last_access_at <= excluded.last_access_at - interval '1 minute';
$$;

create function public.list_admin_users(page_offset integer, page_size integer)
returns table (
  user_id uuid,
  email text,
  profile_name text,
  registered_at timestamptz,
  last_access_at timestamptz,
  is_admin boolean
)
language plpgsql
stable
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

  return query
    select account.id, account.email::text,
      case when jsonb_typeof(account.raw_user_meta_data -> 'profile_name') = 'string'
        then left(btrim(account.raw_user_meta_data ->> 'profile_name'), 60) end,
      account.created_at, access_log.last_access_at,
      coalesce(account.raw_app_meta_data -> 'catalog_admin' = 'true'::jsonb, false)
    from auth.users as account
    left join public.account_access_log as access_log on access_log.user_id = account.id
    where account.deleted_at is null and account.is_anonymous is not true
    order by access_log.last_access_at desc nulls last, account.created_at desc, account.id
    limit least(greatest(coalesce(page_size, 25), 1), 100)
    offset greatest(coalesce(page_offset, 0), 0);
end;
$$;

revoke all on function public.record_account_access() from public, anon, authenticated;
revoke all on function public.list_admin_users(integer, integer) from public, anon, authenticated;
grant execute on function public.record_account_access() to authenticated;
grant execute on function public.list_admin_users(integer, integer) to authenticated;

commit;
