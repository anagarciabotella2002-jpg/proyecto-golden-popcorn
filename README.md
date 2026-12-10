# Golden Popcorn

Aplicación web para descubrir películas y series. La versión actual incluye el encabezado adaptable y un buscador que utiliza un catálogo de ejemplo.

## Desarrollo local

Entorno verificado con Node.js 22.19.0 y npm 10.9.3.

```bash
npm ci
npm run dev
```

Abre la dirección que indique Vite en la terminal. Ejecuta `npm run build` para comprobar los tipos y compilar para producción, o `npm run preview` para previsualizar la compilación.

## Flujo de trabajo

- `main` contiene la versión estable del proyecto.
- Cada tarea se desarrolla en una rama propia creada desde `main`. La siguiente es `feature/seccion-destacada`.
- Cuando una tarea esté lista, se comprueba con `npm run build` y se propone su integración en `main` mediante una pull request.

El historial de desarrollo está en [`docs/tareas/`](docs/tareas/).
