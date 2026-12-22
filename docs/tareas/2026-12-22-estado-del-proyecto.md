# Estado de Golden Popcorn — 22 de diciembre de 2026

- **Web pública:** portada con buscador, destacados y filas por género; páginas de Películas, Series y Novedades; fichas con imágenes, sinopsis, reparto y plataformas de España. Los estrenos se mantienen desde el panel y se filtran por periodo, tipo y plataforma.
- **Mi cuenta:** registro, inicio de sesión, cambio y recuperación de contraseña, nombre, biografía y avatar. Favoritos y Vistos son privados, y Vistos admite valoraciones de 1 a 5 estrellas.
- **Administración:** altas, edición y bajas de fichas, importación CSV, gestión de géneros y destacados. Usuarios muestra la fecha de alta y el último acceso con sesión iniciada, permite eliminar cuentas normales y conceder el rol de administrador a cuentas con correo confirmado.
- **Publicación:** [Vercel](https://proyecto-golden-popcorn-lznk.vercel.app/) sirve la web desde `main`. Supabase gestiona los datos, las imágenes y las cuentas. El [README](../../README.md) recoge el uso y la configuración.
- **Antes de dar esta versión por cerrada:** verificar con cuentas de prueba en producción la entrega de los correos de registro y recuperación a una dirección externa, la separación de Favoritos y Vistos y el recorrido completo de alta, promoción y eliminación de cuentas. Son comprobaciones finales de funciones ya implementadas.
