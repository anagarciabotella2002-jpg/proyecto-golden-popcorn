# Importación CSV del catálogo — 19 de diciembre de 2026

- **Admin → Importar CSV** ofrece una plantilla con dos ejemplos y una vista previa de cada título. La vista previa identifica las filas inválidas o duplicadas con su línea y motivo. Tras confirmar, se añaden las fichas válidas y se informa de los fallos de guardado por separado.
- `src/data/catalogCsv.ts` valida los CSV con coma o punto y coma, incluidas las comillas y los saltos de línea en celdas. `src/components/admin/CatalogCsvImport.tsx`, `src/pages/Admin.tsx` y `src/data/adminPages.ts` presentan el apartado. `src/App.tsx` y `src/data/useCatalog.ts` lo conectan al catálogo existente.
- Las fichas se importan sin imágenes y sin destacar. Se reutilizan las inserciones y los permisos de Supabase; no hacen falta dependencias ni migraciones nuevas. El formato y los pasos de uso están en `README.md`.
- Verificado con `npm run build` y en Chrome con Supabase simulado: acceso de administrador, descarga de plantilla, vista previa móvil, errores por fila, importación parcial y apertura de una ficha importada.
