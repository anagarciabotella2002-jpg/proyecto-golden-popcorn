# Perfil de usuario — 19 de diciembre de 2026

- **Mi cuenta** permite editar el nombre visible, escribir una biografía opcional y previsualizar, cambiar o quitar la foto. La foto guardada aparece también junto al acceso a la cuenta en el encabezado.
- `ProfileForm.tsx` y `ProfileAvatar.tsx` en `src/components/account/` presentan el perfil. `Account.tsx`, `Header.tsx` y `App.tsx` lo integran. `src/data/profile.ts` usa los metadatos de Supabase Auth y `src/data/useProfileAvatar.ts` carga la foto privada.
- La migración `supabase/migrations/20261219000000_create_profile_avatars.sql` crea el bucket `profile-avatars` y limita el acceso a la carpeta de cada cuenta. El README explica cómo habilitar las fotos en Supabase.
- Verificado con `npm run build`, Chrome con Supabase simulado y PostgreSQL local: guardado, persistencia, reemplazo y retirada de la foto, y permisos de lectura, subida y borrado por cuenta.
