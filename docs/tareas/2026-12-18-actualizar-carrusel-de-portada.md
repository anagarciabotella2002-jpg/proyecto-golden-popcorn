# Actualización del carrusel de portada — 18 de diciembre de 2026

- Admin guarda explícitamente la opción **Destacar en el carrusel**. El botón de alta dice **Añadir al catálogo** y el aviso de guardado indica si la ficha está destacada.
- El catálogo público se consulta al volver a la pestaña o al recuperar la página con el historial. Se retiran los encabezados de encima de los carruseles de **Películas** y **Series**.
- Archivos principales: `src/data/useCatalog.ts`, `src/App.tsx`, `src/components/FeaturedCarousel.tsx`, `src/components/FeaturedTitle.tsx`, `src/components/admin/FeaturedTitleForm.tsx` y `src/pages/Admin.tsx`.
- Comprobado con `npm run build` y en Chrome: se verificaron las dos páginas con el catálogo de Supabase y se simuló un nuevo destacado para comprobar la actualización al volver a la pestaña.
