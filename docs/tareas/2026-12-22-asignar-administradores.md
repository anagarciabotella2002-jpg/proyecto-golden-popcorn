# Asignar administradores — 22 de diciembre de 2026

- **Admin → Usuarios** permite conceder el rol de administrador a una cuenta activa con correo confirmado. El listado refleja el nuevo rol al terminar.
- `src/components/admin/AdminUsers.tsx` incorpora la acción y sus mensajes. `supabase/migrations/20261222010000_allow_admin_promotion.sql` comprueba el rol vigente de quien concede el permiso y guarda el cambio en los metadatos de Supabase Auth.
- `README.md` explica la configuración de la primera cuenta y el uso posterior del panel.
- Verificado con `npm run build` y con cuentas de prueba en una transacción revertida: una cuenta administradora puede conceder el rol sin sobrescribir otros metadatos; una cuenta normal o anónima no puede concederlo y una cuenta sin confirmar no puede recibirlo.
