# Cuentas, roles y recuperación de contraseña

Fecha: 2026-12-17

## Tarea realizada

Se añadió `/cuenta` para iniciar sesión, crear una cuenta, cerrar sesión y cambiar la contraseña. El registro se confirma por correo. Las cuentas normales y las de administración comparten la misma entrada; el encabezado y la ruta `/admin` verifican el permiso `catalog_admin` de Supabase.

## Archivos y decisiones

- `src/pages/Account.tsx`, `src/components/account/` y `src/data/useSession.ts`: formularios y sesión de Supabase Auth. El cambio desde una sesión abierta verifica la contraseña actual. La recuperación verifica un código antes de permitir el cambio.
- `src/App.tsx`, `src/components/Header.tsx` y `src/components/admin/CatalogAdminGate.tsx`: navegación y control de acceso.
- `supabase/templates/recovery.html` y `README.md`: plantilla de correo con el código e instrucciones para las URL autorizadas y el envío de correos.

## Comprobaciones y pendientes

- `npm run build` finalizó sin errores.
- En Chrome, con Supabase simulado, se probaron el registro, el inicio y cierre de sesión, el acceso por rol, el cambio de contraseña y la recuperación con un código incorrecto y uno válido.
- El proyecto real permite el registro por correo. Falta aplicar la plantilla de recuperación y comprobar la entrega real de correos desde el panel de Supabase.
