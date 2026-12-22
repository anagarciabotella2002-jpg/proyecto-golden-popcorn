# Supabase en Vercel — 21 de diciembre de 2026

- Se configuraron `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` en el entorno **Production** de Golden Popcorn mediante la CLI de Vercel. El nuevo despliegue de producción quedó listo y asignado al [dominio público](https://proyecto-golden-popcorn-lznk.vercel.app/).
- Se verificó en Chrome que `/novedades` consulta el mismo Supabase que el entorno local y muestra las 154 fichas del catálogo; también se comprobó la carga de una portada desde Storage y la aparición del formulario de inicio de sesión en `/cuenta`.
- No se probó el envío de correos de registro ni de recuperación. La configuración de redirecciones de Auth se describe en `README.md`.
