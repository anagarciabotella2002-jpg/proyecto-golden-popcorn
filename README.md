# Golden Popcorn

Aplicación web para descubrir películas y series, construida con React, Vite, TypeScript y Tailwind CSS. En Inicio encontrarás un buscador, un carrusel de destacados y, debajo del carrusel, una fila de películas y series por género. El botón **Ver sinopsis** del carrusel abre la descripción breve. Pulsa una tarjeta del catálogo o un resultado del buscador para consultar la ficha y su sinopsis completa.

En el buscador del encabezado puedes escribir parte de un título o el nombre de un actor o actriz, con o sin tildes. Si la búsqueda coincide con el reparto de una ficha, el resultado muestra el nombre que coincidió.

Las filas del catálogo se desplazan a mano y no muestran barra: arrastra las tarjetas con el ratón, desliza con el dedo o el panel táctil, o enfoca la fila y usa las flechas del teclado.

Desde el encabezado, abre **Películas** (`/peliculas`) o **Series** (`/series`) para ver solo ese tipo de contenido. Cada página usa sus propios destacados y resultados de búsqueda. Las fichas aparecen por género; si la ficha tiene un género que aún no tiene fila, esta se crea automáticamente.

Abre **Novedades** (`/novedades`) para ver los estrenos registrados en España, del más reciente al más antiguo. La página muestra **Este mes** por defecto; también puedes elegir **Este año** y filtrar por tipo y plataforma. Usa la fecha de estreno en cines o de llegada a la plataforma y no muestra fechas futuras.

En el pie de página también encontrarás enlaces a Inicio, Películas, Series y Novedades.

Si dejas abierta la portada o una página del catálogo mientras editas una ficha en otra pestaña, el catálogo se consulta de nuevo al regresar a ella.

## Desarrollo local

Entorno verificado con Node.js 22.19.0 y npm 10.9.3.

```bash
npm ci
npm run dev
```

Abre la dirección que indique Vite en la terminal. Ejecuta `npm run build` para comprobar los tipos y compilar para producción, o `npm run preview` para previsualizar la compilación.

## Desplegar en Vercel

1. Conecta el repositorio de GitHub al proyecto de Vercel y verifica que la rama de producción sea `main`. El proyecto usa el preset **Vite**, `npm run build` y la carpeta de salida `dist`.
2. En **Settings → Environment Variables**, añade `VITE_SUPABASE_URL` y `VITE_SUPABASE_PUBLISHABLE_KEY` al entorno **Production**, con los valores del mismo proyecto de Supabase que contiene tu catálogo. Son las dos variables que se usan en `.env.local`; la clave es la **publicable**. Los cambios de estas variables requieren un nuevo despliegue.
3. En **Deployments**, abre el despliegue de producción con **Visit** y comprueba el catálogo y una ruta directa como `/novedades`. `vercel.json` sirve la aplicación al abrir o recargar esas rutas.
4. En Supabase, configura la **Site URL** con la dirección pública de Vercel y añade su ruta `/cuenta` a **Redirect URLs** para la confirmación de cuentas y la recuperación de contraseña.

## Conectar el catálogo a Supabase

1. Crea un proyecto en Supabase. Abre **SQL Editor** y ejecuta una sola vez el contenido de la [migración del catálogo](supabase/migrations/20261216000000_create_catalog.sql). Crea la tabla de fichas, el almacenamiento de imágenes y sus permisos.
2. Copia `.env.example` a `.env.local`. Rellena `VITE_SUPABASE_URL` con la URL del proyecto y `VITE_SUPABASE_PUBLISHABLE_KEY` con su clave publicable (`sb_publishable_…`), disponibles en **Connect** o en los ajustes de claves del proyecto. Reinicia `npm run dev`. Para desplegar, configura esas mismas variables antes de compilar. Usa HTTPS para el sitio publicado.
3. Para configurar la primera cuenta administradora, créala con correo y contraseña en **Authentication → Users**. Copia el ID de la cuenta y, desde **SQL Editor**, concédele acceso sustituyendo `UUID_DE_TU_USUARIO` por ese ID:

   ```sql
   update auth.users
   set raw_app_meta_data = coalesce(raw_app_meta_data, '{}'::jsonb) || '{"catalog_admin":true}'::jsonb
   where id = 'UUID_DE_TU_USUARIO'::uuid;
   ```

4. Inicia sesión con esa cuenta en `/cuenta`. El enlace **Admin** aparecerá en el encabezado. Añade un título y abre la portada en una ventana privada para comprobar que la ficha es pública. Si la sesión ya estaba abierta antes de conceder el permiso, cierra sesión y vuelve a entrar.

La primera migración crea un catálogo vacío. Las fichas de demostración y los títulos guardados antes en el navegador no se importan automáticamente. Si no defines ninguna variable, puedes seguir usando el modo de demostración local.

Ejecuta también la [migración de reparto y plataformas](supabase/migrations/20261216010000_add_cast_and_watch_platforms.sql) después de la inicial para habilitar estos dos campos. En el catálogo existente, la migración rellena los datos de *The Joker* si estaban vacíos.

Aplica la [migración de imágenes originales](supabase/migrations/20261216020000_preserve_catalog_originals.sql) antes de subir nuevas portadas o fondos. Crea `catalog-originals`, el almacenamiento privado accesible desde Admin.

Aplica la [migración de selección de destacados](supabase/migrations/20261217000000_select_featured_titles.sql) para elegir qué fichas aparecen en el carrusel. Conserva los títulos que ya estaban destacados.

Ejecuta la [migración de secciones por género](supabase/migrations/20261218000000_create_genre_sections.sql) y después la [carga de nuevas producciones](supabase/migrations/20261218010000_seed_genre_titles.sql). La primera crea Comedia, Thriller, Ciencia ficción, Drama, Animación y Terror. La segunda añade hasta seis películas y seis series sin reemplazar fichas con el mismo título y tipo. Las fichas nuevas tienen sinopsis y una tarjeta tipográfica hasta que se les suba una portada.

Aplica la [migración de géneros sin fichas](supabase/migrations/20261218020000_allow_empty_genre_sections.sql) para poder guardar una sección manual vacía y asignarle películas o series más adelante.

Si todavía no las aplicaste, ejecuta también la [migración de datos de ficha](supabase/migrations/20261218030000_add_title_metadata.sql) para editar la dirección, el año y la puntuación de Letterboxd, y la [migración de eliminación de fichas](supabase/migrations/20261218040000_allow_admin_title_deletion.sql) para habilitar **Eliminar** solo a las cuentas administradoras.

Aplica la [migración de estrenos en España](supabase/migrations/20261221000000_add_catalog_release_events.sql) para registrar fechas y plataformas en cada ficha. Puedes usar el [CSV inicial de diciembre de 2026](docs/estrenos-espana-diciembre-2026.csv) en Admin → Importar CSV. Si un título ya está en el catálogo, añade su fecha desde el editor de la ficha existente.

## Cuentas y correo de Supabase Auth

- **Inicio de sesión y registro:** abre `/cuenta`. El registro es para cuentas normales y se confirma con un enlace por correo. Después de configurar la primera cuenta administradora, podrás conceder el rol desde **Admin → Usuarios**.
- **Cambio de contraseña:** se hace desde **Mi cuenta** con la contraseña actual. Si la olvidaste, selecciona **¿Olvidaste tu contraseña?**, introduce el código que recibas y elige una nueva.
- **Tu perfil:** en **Mi cuenta** puedes editar tu nombre visible, escribir una biografía opcional y elegir, cambiar o quitar tu foto. Selecciona un JPG, PNG o WebP de hasta 5 MB, revisa la vista previa y pulsa **Guardar perfil**. Pulsa tu avatar en el encabezado para volver a tu cuenta.

Para habilitar las fotos de perfil, abre **SQL Editor → New query** en el proyecto de Supabase que usa la aplicación. Pega y ejecuta una sola vez la [migración de fotos de perfil](supabase/migrations/20261219000000_create_profile_avatars.sql). Crea el bucket privado `profile-avatars` y permite a cada cuenta subir, leer y borrar solo sus propias fotos. Si ves un error al guardar la foto, comprueba en **Storage** que el bucket existe en el mismo proyecto y vuelve a intentar guardar el perfil.

Para habilitar el envío en tu proyecto de Supabase:

1. En **Authentication → URL Configuration**, añade `http://localhost:5173/cuenta` a **Redirect URLs**. Para un sitio publicado, configura **Site URL** con su URL HTTPS y añade también su dirección `/cuenta` a **Redirect URLs**.
2. Deja activa la confirmación por correo para el registro. En **Authentication → Email Templates**, abre **Reset password** y pega el contenido de [`supabase/templates/recovery.html`](supabase/templates/recovery.html). La plantilla usa `{{ .Token }}` para enviar el código que espera el formulario.
3. Configura **Custom SMTP** para que reciban correos las personas ajenas al equipo de Supabase. El servicio de correo predeterminado de Supabase solo envía a direcciones autorizadas del equipo.

## Favoritos

Inicia sesión y pulsa el corazón **Favorito** en la ficha de una película o serie para guardarla. Pulsa el corazón otra vez para quitarla. En **Favoritos** (`/favoritos`) verás los títulos guardados, empezando por los más recientes. La lista se guarda en tu cuenta y solo es visible para ti.

Para habilitar esta función en un proyecto nuevo, ejecuta una sola vez la [migración de Favoritos](supabase/migrations/20261219010000_create_catalog_favorites.sql) en **SQL Editor → New query**, después de la migración inicial del catálogo.

## Vistos

Con la sesión iniciada, abre la ficha de una película o serie y pulsa **Marcar como visto**. Abre **Vistos** desde el encabezado o desde **Mi cuenta** para consultar tu historial privado (`/cuenta/vistos`), con lo más reciente primero. Puedes dejar un título sin puntuar o elegir de 1 a 5 estrellas y pulsar **Guardar valoración**. **Quitar valoración** borra solo las estrellas; **Quitar de Vistos** borra el título del historial y su valoración, sin modificar tus favoritos.

Para habilitarlo en Supabase, aplica la [migración de valoraciones](supabase/migrations/20261220000000_create_catalog_ratings.sql) si aún no la ejecutaste. Después ejecuta una sola vez la [migración de Vistos](supabase/migrations/20261220010000_create_catalog_watched.sql) en **SQL Editor → New query**. Los títulos que ya habías puntuado aparecerán en tu historial con su nota.

## Panel de administración

Con una cuenta administradora iniciada, pulsa **Admin** en el encabezado o abre `/admin` (por ejemplo, `http://localhost:5173/admin`).

Desde la página de una película o serie, pulsa **Editar ficha** para abrir el formulario de esa ficha en Admin. El enlace solo aparece con una cuenta administradora.

- **Películas y series** (`/admin`): el listado muestra la portada, el título y el tipo de cada ficha. Busca por título o autoría y combina la búsqueda con el filtro de género. Pulsa **Editar** para abrir una ficha, **Nueva película o serie** para crear otra o **Eliminar** y confirma el título para retirarlo del catálogo.
- **Datos de la ficha**: el formulario permite indicar la dirección, el año de estreno y la puntuación de Letterboxd (de 0,5 a 5). Marca **Destacar en el carrusel** para incluir la ficha en Inicio y en la página de su tipo. Puedes subir una **Imagen del carrusel** o reutilizar la **Portada vertical** (proporción 2:3). La imagen llena un marco de proporción 19:10; si su formato es distinto, se recortan los bordes. Se admiten PNG, JPG o WebP de hasta 12 MB por imagen. Para el reparto y las plataformas, escribe un nombre por línea; la disponibilidad indicada corresponde a España.
- **Estrenos en España**: dentro de la ficha, pulsa **Añadir estreno** e indica la fecha y dónde se estrenó. Puedes guardar varias fechas en la misma ficha (por ejemplo, una en **Cines** y otra en **Disney+**). Actualiza las fechas aquí si cambia el calendario; añadir una plataforma en **Dónde verla** no registra una fecha.
- **Importar CSV** (`/admin/importar`): descarga la plantilla, rellena las fichas y revisa el resultado antes de incorporarlas al catálogo.
- **Géneros** (`/admin/generos`): selecciona **Nuevo género** y pulsa **Añadir género** tras completar el formulario. Puedes guardar géneros vacíos, activar la inclusión automática o seleccionar títulos a mano. En Inicio solo se muestran los géneros con fichas. En este mismo apartado, **Secciones personalizadas** permite crear otros bloques para Inicio, como «Estrenos recientes».
- **Usuarios** (`/admin/usuarios`): consulta el nombre, el correo, la fecha de alta y el último acceso con sesión iniciada, con los más recientes primero. Las cuentas que todavía no hayan entrado desde que se habilitó el registro aparecen como **Sin acceso registrado**. Pulsa **Eliminar** y confirma para borrar una cuenta normal junto con sus fotos de perfil, favoritos, vistos y valoraciones. Las cuentas administradoras están protegidas.
- **Ajustes** (`/admin/ajustes`): cambia el icono de la web (hasta 512 KB).

Con Supabase, el catálogo se puede consultar sin cuenta, pero solo una cuenta autorizada puede editar las secciones por género, gestionar las fichas y subir imágenes. Las fichas y las secciones por género se guardan en PostgreSQL; las portadas y fondos, en Supabase Storage. Las secciones generales y el icono se siguen guardando en el navegador. Si sustituyes una imagen o eliminas una ficha, sus archivos de imagen no se borran automáticamente del almacenamiento.

### Habilitar el registro de usuarios

1. En el proyecto de Supabase que usa Vercel, aplica primero las migraciones de fotos de perfil, Favoritos y Vistos si no están instaladas. Aplica la [migración del registro de accesos](supabase/migrations/20261222000000_create_account_access_log.sql) en **SQL Editor**.
2. Despliega la función de Supabase desde la raíz del repositorio con `supabase functions deploy delete-account --use-api --no-verify-jwt`, tras enlazar la CLI al mismo proyecto. La función verifica el token y el permiso vigente del usuario directamente en Supabase Auth. La clave de servicio la proporciona Supabase en la función; no la añadas a Vercel ni a las variables `VITE_`.
3. Publica el frontend y abre **Admin → Usuarios**. Para comprobar la eliminación, usa una cuenta de prueba: entra con ella, comprueba que figura con su último acceso y elimínala desde una cuenta administradora.

El registro conserva solo la última fecha por cuenta. Se actualiza al abrir la web o regresar a la pestaña con sesión iniciada, como máximo una vez por minuto. No registra visitas anónimas, direcciones IP ni páginas consultadas.

### Añadir una cuenta administradora

Aplica la [migración para asignar el rol de administrador](supabase/migrations/20261222010000_allow_admin_promotion.sql) en **SQL Editor**. En **Admin → Usuarios**, busca en el listado una cuenta activa que haya confirmado su correo, pulsa **Hacer administrador** y confirma. El permiso permite gestionar el catálogo y las cuentas, incluido conceder el mismo rol a otras personas. Si la persona ya tenía una sesión abierta, puede cerrarla y volver a entrar para ver el menú **Admin**.

### Importar películas y series desde un CSV

1. En **Admin → Importar CSV**, pulsa **Descargar plantilla CSV** y sustituye los dos ejemplos por tus fichas. Conserva los encabezados `titulo`, `tipo`, `genero`, `descripcion` (breve) y `sinopsis`. En `tipo`, escribe `Película` o `Serie`. Las columnas `reparto` y `plataformas` son opcionales; separa cada nombre con `|`.
   En la columna opcional `estrenos` indica la fecha de llegada en España con `AAAA-MM-DD@Plataforma`. Para guardar varias, sepáralas con `|`: `2026-02-13@Cines|2026-05-08@HBO Max`.
2. Guarda el archivo en formato CSV UTF-8. Puedes usar comas o punto y coma como separador, con hasta 100 fichas y 1 MB por archivo. Selecciónalo para ver el título, tipo y género de cada ficha, y la línea y motivo de los errores antes de guardar.
3. Pulsa **Importar fichas válidas**. Las filas con errores se omiten, incluidos los títulos repetidos del mismo tipo. Al terminar, el resumen indica qué fichas se añadieron y cuáles no se pudieron guardar. Puedes corregir el CSV y volver a subirlo: las fichas que ya existen se detectan en la nueva vista previa.

Las fichas importadas se crean sin imágenes y no se incluyen en el carrusel. Puedes añadirles una portada y destacarlas desde **Películas y series**. La importación usa las migraciones existentes del catálogo, incluida la [carga de nuevas producciones](supabase/migrations/20261218010000_seed_genre_titles.sql), que permite fichas sin imágenes.

### Recuperar una imagen para revisarla

Cada subida nueva guarda dos archivos: la versión optimizada que muestra la web y el original sin comprimir. En **Admin → Películas y series**, pulsa **Editar** y luego **Descargar imagen original del carrusel** o **Descargar portada original**. Para revisarlo desde este proyecto, guarda o mueve el archivo descargado a `imagenes-revision/` en la raíz y comparte su nombre. Esa carpeta queda fuera de Git.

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
