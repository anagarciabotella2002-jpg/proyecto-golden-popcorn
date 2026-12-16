# Tarjetas de catálogo y favicon circular

Fecha: 2026-12-10

## Tarea realizada

Se adaptó el icono de la pestaña al recorte circular del encabezado y se añadieron las primeras tarjetas de películas y series.

## Archivos creados o modificados

- `logo/favicon.png` e `index.html`: icono circular y referencia desde la página.
- `src/components/TitleCard.tsx` y `src/App.tsx`: tarjeta reutilizable y sección de catálogo en la portada.
- `docs/tareas/2026-12-10-tarjetas-y-favicon.md`: registro de la tarea.

## Desarrollo

El favicon se generó a partir del logotipo original, con el mismo encuadre y borde dorado del encabezado y esquinas transparentes. Las tarjetas reutilizan las imágenes y los datos de *Dune: Parte dos* y *Arcane*. Se muestran en una columna en pantallas estrechas y en dos cuando hay espacio suficiente.

## Comprobaciones

- `npm run build` terminó sin errores.
- En Chrome, a 320 y 1280 píxeles, se verificaron los títulos, la proporción de las imágenes y la distribución de las tarjetas sin desbordamiento horizontal.
- Se comprobó que la compilación sirve el favicon como PNG de 96 × 96 píxeles.
