# Golden Popcorn

Aplicación web para descubrir películas y series, construida con React, Vite, TypeScript y Tailwind CSS. La página de inicio incluye un carrusel de destacados, una galería de portadas y un buscador con un catálogo de ejemplo. Pulsa una portada de la galería o un resultado del buscador para abrir su ficha y consultar el género y la sinopsis.

## Desarrollo local

Entorno verificado con Node.js 22.19.0 y npm 10.9.3.

```bash
npm ci
npm run dev
```

Abre la dirección que indique Vite en la terminal. Ejecuta `npm run build` para comprobar los tipos y compilar para producción, o `npm run preview` para previsualizar la compilación.

## Panel de administración provisional

Pulsa **Admin** en el encabezado o abre `/admin` en el mismo sitio (por ejemplo, `http://localhost:5173/admin`).

- **Títulos destacados:** edita o añade películas y series. Puedes subir la **Portada vertical** de cada ficha por separado del **Fondo del carrusel** (PNG, JPG o WebP de hasta 12 MB por imagen). Las tarjetas se muestran en proporción 2:3.
- **Secciones del catálogo:** edita la sección inicial o elige **Nueva sección** para crear un grupo como «Estrenos destacados». Escribe un encabezado, añade una descripción opcional y elige qué fichas mostrar, o incluye todo el catálogo.
- **Icono de la web:** cambia el icono del encabezado y de la pestaña del navegador (hasta 512 KB).

El panel no requiere inicio de sesión por ahora. Los cambios se guardan en el navegador para esa dirección y no se comparten con otros dispositivos o perfiles.

## Flujo de trabajo

- `main` contiene la versión estable del proyecto.
- Cada tarea se desarrolla en una rama propia creada desde `main`, como `feature/seccion-destacada`.
- Cuando una tarea esté lista, se comprueba con `npm run build` y se propone su integración en `main` mediante una pull request.

Las pautas del proyecto están en [`AGENTS.md`](AGENTS.md). El historial de cambios se consulta en Git y en las pull requests.

Cada tarea se documenta en [`docs/tareas/`](docs/tareas/). Las notas describen el estado del proyecto en la fecha en que se realizaron.

## Documentación de referencia

- [Inicialización del entorno](docs/tareas/2026-12-10-inicializacion.md): configuración original de las herramientas y comprobaciones de arranque.
- [Identidad visual](docs/tareas/2026-12-10-identidad-visual.md): paleta, tipografía y comprobaciones de contraste del diseño base.
