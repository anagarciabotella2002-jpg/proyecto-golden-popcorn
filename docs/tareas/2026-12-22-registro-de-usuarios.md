# Registro de usuarios — 22 de diciembre de 2026

- **Admin → Usuarios** (`/admin/usuarios`) muestra una tabla paginada de cuentas, fecha de alta y último acceso. El registro conserva una sola fecha por cuenta con sesión iniciada.
- `supabase/migrations/20261222000000_create_account_access_log.sql` protege el listado y el registro en la base de datos. `supabase/functions/delete-account/index.ts` comprueba el permiso administrador, protege las cuentas administradoras y elimina las fotos de perfil y la cuenta de Auth.
- El `README.md` describe la puesta en marcha y la comprobación con una cuenta de prueba.
- Compilación comprobada con `npm run build`. Se aplicó la migración y se desplegó la función en el mismo Supabase que usa la web publicada.
