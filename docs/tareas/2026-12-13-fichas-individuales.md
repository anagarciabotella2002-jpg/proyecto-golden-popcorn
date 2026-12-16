# Fichas individuales de películas y series

Fecha: 2026-12-13

## Tarea realizada

Se añadió una ficha individual para cada película o serie, accesible desde las portadas de la galería y los resultados del buscador.

## Archivos creados o modificados

- `src/pages/TitleDetails.tsx`, `src/App.tsx` y `src/data/titlePaths.ts`: vista de detalle y rutas.
- `src/components/TitleCard.tsx`, `src/components/TitleSearch.tsx` y `src/components/Header.tsx`: enlaces y navegación.
- `src/data/featuredTitles.ts` y `src/data/sampleTitles.ts`: datos de las fichas y ejemplos del buscador.
- `README.md`: acceso a las fichas desde el catálogo.

## Desarrollo

Cada ficha muestra el título, el tipo, el género, la sinopsis y la portada cuando está disponible. Se reutilizan las imágenes y los textos gestionados desde Admin. Los títulos de ejemplo del buscador también tienen ficha. Cada URL usa el identificador de la película o serie para que siga funcionando si se edita el nombre.

## Comprobaciones

- `npm run build` finalizó sin errores.
- En Chrome, a 320 y 1280 píxeles, se comprobó la navegación desde una portada y desde el buscador con ratón y teclado. También se verificaron el acceso directo por URL, la vista de una ficha inexistente, la portada de reemplazo cuando falta una imagen y el uso de los datos guardados en Admin.
