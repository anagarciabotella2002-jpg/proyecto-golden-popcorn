# Apartados de Administración — 18 de diciembre de 2026

- El panel se reparte en **Películas y series**, **Géneros** y **Ajustes**, con un formulario o grupo de ajustes por apartado. Las tres rutas requieren una cuenta administradora.
- En **Géneros** se pueden guardar secciones manuales sin fichas y asignar películas o series en otro momento.
- Archivos principales: `src/App.tsx`, `src/pages/Admin.tsx`, `src/components/admin/GenreSectionsForm.tsx` y `supabase/migrations/20261218020000_allow_empty_genre_sections.sql`.
- Comprobado con `npm run build` y en PostgreSQL local: creación y edición de secciones vacías con cuenta administradora y escritura denegada para una cuenta sin permiso. Pendiente aplicar la migración en el Supabase remoto.
