begin;

create function public.is_catalog_release_list(value jsonb)
returns boolean
language plpgsql
immutable
set search_path = ''
as $$
declare
  event jsonb;
  event_date text;
  venue text;
  entry_key text;
  seen text[] := array[]::text[];
begin
  if pg_catalog.jsonb_typeof(value) is distinct from 'array' then
    return false;
  end if;
  if pg_catalog.jsonb_array_length(value) > 30 then
    return false;
  end if;
  for event in select pg_catalog.jsonb_array_elements(value) loop
    if pg_catalog.jsonb_typeof(event) is distinct from 'object'
       or pg_catalog.jsonb_typeof(event->'date') is distinct from 'string'
       or pg_catalog.jsonb_typeof(event->'venue') is distinct from 'string' then
      return false;
    end if;
    event_date := event->>'date';
    venue := event->>'venue';
    if event_date !~ '^[0-9]{4}-[0-9]{2}-[0-9]{2}$' or event_date like '0000-%'
       or char_length(venue) not between 1 and 60 or venue <> btrim(venue) or venue ~ '[[:cntrl:]@|]' then
      return false;
    end if;
    perform pg_catalog.make_date(left(event_date, 4)::integer, substring(event_date, 6, 2)::integer, right(event_date, 2)::integer);
    entry_key := event_date || '@' || lower(venue);
    if entry_key = any(seen) then
      return false;
    end if;
    seen := array_append(seen, entry_key);
  end loop;
  return true;
exception when datetime_field_overflow then
  return false;
end;
$$;

revoke execute on function public.is_catalog_release_list(jsonb) from public, anon;
grant execute on function public.is_catalog_release_list(jsonb) to authenticated, service_role;

alter table public.catalog_titles
  add column release_events jsonb not null default '[]'::jsonb
  check (public.is_catalog_release_list(release_events));

grant insert (release_events), update (release_events) on public.catalog_titles to authenticated;

commit;
