# Conservación de originales de portadas y fondos

Fecha: 2026-12-16

## Tarea realizada

Las subidas de portadas y fondos conservan el archivo original junto con la versión optimizada que muestra la web. Desde Admin se puede descargar el original para revisar su nitidez o preparar otra versión.

## Archivos y decisiones

- `supabase/migrations/20261216020000_preserve_catalog_originals.sql`: añade las referencias de los originales y crea un bucket privado, con subida y descarga reservadas a las cuentas de administración.
- `src/data/`, `src/App.tsx`, `src/pages/Admin.tsx` y `src/components/admin/FeaturedTitleForm.tsx`: guardan ambas versiones y permiten descargar el archivo original de la imagen activa.
- `README.md` y `.gitignore`: documentan cómo recuperar el archivo en `imagenes-revision/`, una carpeta local excluida de Git.

Los originales anteriores a esta tarea solo se podrán recuperar si se conserva el archivo con el que se hizo la subida.

## Comprobaciones y pendientes

- `npm run build` finalizó sin errores.
- Con Supabase simulado se verificó que el archivo original mantiene los mismos bytes al subirlo y descargarlo, que la web sigue usando la versión optimizada y que un fallo al guardar el original impide actualizar la ficha.
- Queda aplicar la migración en el proyecto real y verificar una subida y una descarga desde Admin.
