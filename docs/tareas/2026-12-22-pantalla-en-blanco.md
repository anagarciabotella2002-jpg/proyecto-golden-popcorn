# Pantalla en blanco en desarrollo — 22 de diciembre de 2026

- Chrome reprodujo la pantalla en blanco en `localhost:5173`: Vite devolvía `504 (Outdated Optimize Dep)` al servir las dependencias de React tras reinstalarlas con el servidor abierto.
- Se reinició el servidor local con la caché regenerada. Si vuelve a ocurrir, detén el servidor y ejecuta `npm run dev -- --force`.
- Se comprobó en Chrome que la portada y `/admin/usuarios` vuelven a renderizar en local sin errores, y que ambas rutas funcionaban también en el dominio de Vercel conectado a Supabase.
