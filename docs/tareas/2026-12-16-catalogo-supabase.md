# Catálogo de películas y series con Supabase

Fecha: 2026-12-16

## Tarea realizada

Se conectó el catálogo de la portada, el buscador y las fichas a Supabase. Con la conexión configurada, el catálogo empieza vacío y se alimenta desde el panel `/admin`.

## Archivos creados o modificados

- `supabase/migrations/20261216000000_create_catalog.sql`: tabla de fichas, almacenamiento de imágenes y permisos.
- `src/data/`: cliente de Supabase, operaciones del catálogo y gestión de carga y errores.
- `src/App.tsx`, `src/components/` y `src/pages/Admin.tsx`: lectura pública, formulario de alta y edición, y acceso al panel con cuenta autorizada.
- `package.json` y `package-lock.json`: cliente oficial `@supabase/supabase-js`.
- `.env.example`, `.gitignore`, `AGENTS.md` y `README.md`: configuración y documentación del proyecto.

## Desarrollo

Las fichas se guardan en la tabla `catalog_titles`; las portadas y fondos se guardan en el almacenamiento `catalog-images`. Cualquier visitante puede consultar las fichas publicadas. El alta, la edición y la subida de imágenes requieren una sesión con permiso de administración. Las secciones y el icono siguen siendo ajustes del navegador.

## Comprobaciones y pendientes

- `npm run build` finalizó sin errores.
- En Chrome, con un servicio simulado, se verificaron el catálogo inicialmente vacío, el acceso a Admin según el permiso de la cuenta, el alta con portada, la edición sin volver a subir la imagen y la consulta pública de una ficha tras cerrar sesión.
- Se configuraron la URL y la clave publicable del proyecto real en `.env.local`, que está excluido de Git. Tras aplicar la migración, se verificó la lectura pública de `catalog_titles` sin iniciar sesión: Supabase respondió correctamente y el catálogo tenía cero fichas.
- Después de que se confirmara la primera alta desde Admin, se volvió a consultar el catálogo sin iniciar sesión: Supabase respondió correctamente y devolvió una ficha.
