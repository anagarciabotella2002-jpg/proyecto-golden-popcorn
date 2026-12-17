# Primera versión de la ficha Programa de sala

Fecha: 2026-12-16

## Tarea realizada

Se rediseñó la ficha de detalle con una cabecera cinematográfica y una sección de sinopsis propia. La cabecera reúne el título, el tipo, el género y la descripción breve cuando aporta un texto distinto de la sinopsis.

## Archivos y decisiones

- `src/pages/TitleDetails.tsx`: muestra el póster vertical junto al título en escritorio y debajo de él en móvil. Usa el fondo horizontal cuando existe; en su ausencia, mantiene un degradado granate.
- `src/data/featuredTitles.ts`: expone la descripción breve como opcional en el modelo de lectura para reutilizar los datos existentes.
- `docs/tareas/2026-12-16-concepto-fichas-detalle.md`: registra la aprobación de la primera versión.

## Comprobaciones

- `npm run build` finalizó sin errores.
- En Chrome se comprobó la ficha real con póster a 1280, 360 y 320 píxeles. Se verificaron la posición del título y el póster, la separación de la sinopsis y la ausencia de desplazamiento horizontal.
- Con una respuesta simulada se comprobó que la cabecera usa el fondo horizontal cuando está disponible y que una descripción idéntica a la sinopsis no se muestra dos veces.
