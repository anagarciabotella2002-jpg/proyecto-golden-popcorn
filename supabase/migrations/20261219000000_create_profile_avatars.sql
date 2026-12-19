insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('profile-avatars', 'profile-avatars', false, 524288, array['image/webp', 'image/png']);

create policy "Cada cuenta puede subir sus fotos de perfil" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'profile-avatars'
    and storage.foldername(name) = array[(select auth.uid())::text]
    and storage.filename(name) ~ '^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\.(webp|png)$');

create policy "Cada cuenta puede leer sus fotos de perfil" on storage.objects
  for select to authenticated
  using (bucket_id = 'profile-avatars' and storage.foldername(name) = array[(select auth.uid())::text]);

create policy "Cada cuenta puede borrar sus fotos de perfil" on storage.objects
  for delete to authenticated
  using (bucket_id = 'profile-avatars' and storage.foldername(name) = array[(select auth.uid())::text]);
