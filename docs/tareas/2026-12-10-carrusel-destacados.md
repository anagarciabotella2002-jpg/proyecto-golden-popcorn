# Carrusel de destacados

Fecha: 2026-12-10

## Tarea realizada

Se actualizó la ficha de *Dune* a *Dune: Parte dos* y se añadió *Arcane* como serie destacada.

## Archivos creados o modificados

- `src/App.tsx`: muestra el carrusel en la portada.
- `src/components/FeaturedCarousel.tsx` y `src/components/FeaturedTitle.tsx`: rotación, controles y ficha de cada título.
- `src/data/featuredTitles.ts` y `src/data/sampleTitles.ts`: fichas de portada compartidas con el buscador.
- `src/assets/titles/arcane.svg`: ilustración original para el fondo de la serie.
- `docs/tareas/2026-12-10-carrusel-destacados.md`: registro de la tarea.

## Desarrollo

La portada alterna los dos títulos cada ocho segundos. Los controles permiten cambiar de ficha, pausar o activar la rotación. El carrusel se detiene mientras el cursor o el foco están dentro, y al abrir una sinopsis o elegir una ficha manualmente. Si el usuario prefiere movimiento reducido, la rotación empieza desactivada.

## Comprobaciones

- `npm run build` terminó sin errores.
- En Chrome, a 320 píxeles, se verificaron la rotación automática, los controles manuales, el ajuste a la pantalla y la carga de ambos fondos.
- Se comprobó que la sinopsis corresponde a la ficha activa, que el buscador devuelve *Dune: Parte dos* y que la rotación empieza desactivada con movimiento reducido.
