# Formulario de contraseña solo en recuperación

Fecha: 2026-12-17

## Tarea realizada

- `src/pages/Account.tsx`: al iniciar sesión, «Mi cuenta» muestra el correo, el acceso a la recuperación y la opción de cerrar sesión.
- `src/components/account/ChangePasswordForm.tsx`: se usa únicamente en el flujo de recuperación, después de que Supabase verifique el código enviado por correo.
- `README.md`: actualiza los pasos para elegir una contraseña nueva.

## Comprobaciones

- `npm run build` finalizó sin errores.
- Se comprobó que la única ruta que muestra el formulario es el paso posterior a verificar el código de recuperación.
