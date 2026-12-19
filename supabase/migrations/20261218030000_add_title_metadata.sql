alter table public.catalog_titles
  add column if not exists director text
    check (char_length(btrim(director)) between 1 and 160),
  add column if not exists release_year smallint
    check (release_year between 1000 and 9999),
  add column if not exists letterboxd_rating numeric
    check (letterboxd_rating between 0.5 and 5 and letterboxd_rating = trunc(letterboxd_rating, 2));

grant insert (director, release_year, letterboxd_rating) on table public.catalog_titles to authenticated;
grant update (director, release_year, letterboxd_rating) on table public.catalog_titles to authenticated;
