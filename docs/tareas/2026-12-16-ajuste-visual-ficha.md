# Plataformas y reparto en la ficha de detalle

Fecha: 2026-12-16

## Tarea realizada

Se movió «Dónde verla» a la tarjeta del póster y el título. Cada plataforma muestra su icono junto a su nombre. El reparto se presenta como créditos con iniciales y nombres. La cabecera de detalle tiene el mismo aspecto aunque la ficha tenga un fondo horizontal para el carrusel.

## Archivos y decisiones

- `src/pages/TitleDetails.tsx`: tarjeta sin imagen de fondo y sección de créditos.
- `src/components/TitleWatchPlatforms.tsx`: disponibilidad en España con iconos de marca y un icono genérico para plataformas sin recurso local.
- `src/assets/platforms/`: vectores de Netflix, Movistar y HBO Max de [Simple Icons](https://simpleicons.org/), y símbolo de Prime Video extraído de su [icono de Simple Icons 11](https://cdn.jsdelivr.net/npm/simple-icons@v11/icons/primevideo.svg).

## Comprobaciones

- `npm run build` finalizó sin errores.
- Se comprobó la ficha real de *The Joker* en Chrome a 320, 360 y 1280 píxeles: cargaron los cuatro iconos dentro de la tarjeta y los cinco créditos del reparto, sin fondo en la cabecera ni desbordamiento horizontal.
