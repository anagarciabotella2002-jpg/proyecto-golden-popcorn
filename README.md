# Golden Popcorn

Aplicación web para descubrir películas y series, construida con React, Vite, TypeScript y Tailwind CSS. La página de inicio incluye un carrusel de destacados, una galería de portadas y un buscador. Pulsa una portada de la galería o un resultado del buscador para abrir su ficha y consultar el género y la sinopsis.

## Desarrollo local

Entorno verificado con Node.js 22.19.0 y npm 10.9.3.

```bash
npm ci
npm run dev
```

Abre la dirección que indique Vite en la terminal. Ejecuta `npm run build` para comprobar los tipos y compilar para producción, o `npm run preview` para previsualizar la compilación.

## Conectar el catálogo a Supabase

1. Crea un proyecto en Supabase. Abre **SQL Editor** y ejecuta una sola vez el contenido de la [migración del catálogo](supabase/migrations/20261216000000_create_catalog.sql). Crea la tabla de fichas, el almacenamiento de imágenes y sus permisos.
2. Copia `.env.example` a `.env.local`. Rellena `VITE_SUPABASE_URL` con la URL del proyecto y `VITE_SUPABASE_PUBLISHABLE_KEY` con su clave publicable (`sb_publishable_…`), disponibles en **Connect** o en los ajustes de claves del proyecto. Reinicia `npm run dev`. Para desplegar, configura esas mismas variables antes de compilar. Usa HTTPS para el sitio publicado.
3. En **Authentication → Users**, crea tu cuenta con correo y contraseña. Copia el ID de la cuenta y, desde **SQL Editor**, concédele acceso sustituyendo `UUID_DE_TU_USUARIO` por ese ID:

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"catalog_admin":true}'::jsonb
   where id = 'UUID_DE_TU_USUARIO'::uuid;
   ```

4. Abre `/admin` e inicia sesión con esa cuenta. Añade un título y abre la portada en otro navegador o en una ventana privada para comprobar que la ficha es pública. Si ya tenías una sesión antes de conceder el permiso, cierra sesión y vuelve a entrar.

El catálogo conectado empieza vacío. Las fichas de demostración y los títulos guardados antes en el navegador no se importan automáticamente. Si no defines ninguna variable, puedes seguir usando el modo de demostración local.

Ejecuta también la [migración de reparto y plataformas](supabase/migrations/20261216010000_add_cast_and_watch_platforms.sql) después de la inicial para habilitar estos dos campos. En el catálogo existente, la migración rellena los datos de *The Joker* si estaban vacíos.

Aplica la [migración de imágenes originales](supabase/migrations/20261216020000_preserve_catalog_originals.sql) antes de subir nuevas portadas o fondos. Crea `catalog-originals`, el almacenamiento privado accesible desde Admin.

Aplica la [migración de selección de destacados](supabase/migrations/20261217000000_select_featured_titles.sql) para elegir qué fichas aparecen en el carrusel. Conserva los títulos que ya estaban destacados.

## Panel de administración

Pulsa **Admin** en el encabezado o abre `/admin` en el mismo sitio (por ejemplo, `http://localhost:5173/admin`).

- **Películas y series:** añade o edita fichas. Marca **Destacar en el carrusel** para incluir una ficha en Inicio. Puedes subir una **Imagen del carrusel** o dejar ese campo vacío para reutilizar la **Portada vertical** (proporción 2:3). La imagen llena un marco común de proporción 19:10; si su formato es distinto, se recortan los bordes. Se admiten PNG, JPG o WebP de hasta 12 MB por imagen.
- **Reparto y dónde verla:** al editar una ficha, escribe un nombre o plataforma por línea. Los campos son opcionales y la disponibilidad indicada corresponde a España.
- **Secciones del catálogo:** edita la sección inicial o elige **Nueva sección** para crear un grupo como «Estrenos destacados». Escribe un encabezado, añade una descripción opcional y elige qué fichas mostrar, o incluye todo el catálogo.
- **Icono de la web:** cambia el icono del encabezado y de la pestaña del navegador (hasta 512 KB).

Con Supabase, el catálogo se puede consultar sin cuenta, pero solo una cuenta autorizada puede añadir o editar fichas y subir imágenes. Las fichas se guardan en PostgreSQL y las portadas y fondos en Supabase Storage. Las secciones y el icono se siguen guardando en el navegador. Si sustituyes una imagen, el archivo anterior no se borra automáticamente del almacenamiento.

### Recuperar una imagen para revisarla

Cada subida nueva guarda dos archivos: la versión optimizada que muestra la web y el original sin comprimir. En **Admin → Películas y series**, selecciona la ficha y pulsa **Descargar imagen original del carrusel** o **Descargar portada original**. Para revisarlo desde este proyecto, guarda o mueve el archivo descargado a `imagenes-revision/` en la raíz y comparte su nombre. Esa carpeta queda fuera de Git.

Las imágenes subidas antes de activar los originales solo tienen la versión optimizada. Si conservas su archivo original, vuelve a subirlo para guardar ambas versiones.

## Flujo de trabajo

- `main` contiene la versión estable del proyecto.
- Cada tarea se desarrolla en una rama propia creada desde `main`, como `feature/seccion-destacada`.
- Cuando una tarea esté lista, se comprueba con `npm run build` y se propone su integración en `main` mediante una pull request.

Las pautas del proyecto están en [`AGENTS.md`](AGENTS.md). El historial de cambios se consulta en Git y en las pull requests.

Cada tarea se documenta en [`docs/tareas/`](docs/tareas/). Las notas describen el estado del proyecto en la fecha en que se realizaron.

## Documentación de referencia

- [Inicialización del entorno](docs/tareas/2026-12-10-inicializacion.md): configuración original de las herramientas y comprobaciones de arranque.
- [Identidad visual](docs/tareas/2026-12-10-identidad-visual.md): paleta, tipografía y comprobaciones de contraste del diseño base.
