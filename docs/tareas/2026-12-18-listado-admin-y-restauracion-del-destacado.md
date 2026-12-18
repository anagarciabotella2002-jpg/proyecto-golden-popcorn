# Listado de Admin y restauración del destacado — 18 de diciembre de 2026

- El carrusel de portada vuelve a mostrar un destacado completo a la vez, con su rotación anterior y sin desplazamiento lateral. Las filas de géneros y demás secciones del catálogo conservan el desplazamiento manual sin barra visible.
- En Admin, el selector se sustituye por un listado con portada, título, tipo y dirección. La búsqueda admite coincidencias por título y dirección sin distinguir tildes; el filtro usa los géneros de las fichas. **Editar** abre el formulario con los datos existentes y **Nueva película o serie** lo abre vacío.
- **Eliminar** pide confirmar el título y retira su ficha del catálogo. La migración habilita el borrado solo para cuentas administradoras. No retira los archivos de imagen guardados en Supabase Storage.
- Archivos principales: `src/components/FeaturedCarousel.tsx`, `src/components/admin/AdminTitleList.tsx`, `src/pages/Admin.tsx`, `src/data/useCatalog.ts`, `src/data/supabaseCatalog.ts` y `supabase/migrations/20261218040000_allow_admin_title_deletion.sql`.
- Verificado con `npm run build` y en Chrome (escritorio y móvil) con Supabase simulado: destacado sin scroll, búsqueda y filtro, edición prellenada, alta con portada, cancelación y confirmación de borrado y aviso cuando faltan permisos. Pendiente aplicar la migración en el proyecto de Supabase que aloja el catálogo.
