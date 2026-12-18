# Buscador de fichas en Administración — 18 de diciembre de 2026

- El desplegable de fichas se sustituye por una búsqueda por título con resultados ordenados alfabéticamente. La búsqueda admite coincidencias parciales y funciona sin escribir tildes. Al pulsar una ficha se abre el editor.
- **Añadir género** está en **Géneros**. En **Ajustes** se identifican como **Secciones personalizadas** los bloques creados para Inicio.
- Archivos principales: `src/components/admin/AdminTitlePicker.tsx`, `src/pages/Admin.tsx`, `src/components/admin/GenreSectionsForm.tsx` y `src/components/admin/CatalogSectionsForm.tsx`.
- Comprobación: `npm run build`. El cambio no necesita migraciones.
