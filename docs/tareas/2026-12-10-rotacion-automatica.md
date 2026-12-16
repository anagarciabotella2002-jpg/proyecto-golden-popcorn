# Rotación automática de la portada

Fecha: 2026-12-10

## Tarea realizada

Se retiró la barra de controles del carrusel de destacados.

## Archivos creados o modificados

- `src/components/FeaturedCarousel.tsx`: rotación automática sin barra de controles.
- `src/components/FeaturedTitle.tsx`: notifica cuando la sinopsis se abre o se cierra.
- `docs/tareas/2026-12-10-rotacion-automatica.md`: registro del ajuste.

## Desarrollo

El carrusel cambia de título cada ocho segundos. La rotación se pausa mientras la sinopsis está abierta o el foco de teclado está en la ficha. Al terminar la interacción, el intervalo vuelve a empezar.

## Comprobaciones

- `npm run build` terminó sin errores.
- En Chrome se verificó que desaparecieron los controles, que la ficha no cambia con la sinopsis abierta y que la rotación se reanuda al cerrarla con el ratón.
