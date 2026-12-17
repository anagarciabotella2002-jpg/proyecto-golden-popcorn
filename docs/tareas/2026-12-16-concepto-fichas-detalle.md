# Propuesta para las fichas: Programa de sala

Fecha: 2026-12-16

## Tarea realizada

Se revisó la ficha actual en `src/pages/TitleDetails.tsx` y se definió una propuesta inspirada en los programas de mano del cine, con la paleta granate, blanco cálido y dorado de Golden Popcorn.

## Propuesta

- **Cabecera:** enlace de regreso al catálogo, póster vertical, título, etiqueta de película o serie, género y descripción breve cuando esté disponible. Si el título tiene fondo horizontal, se puede usar como ambientación; si no, se usa un degradado granate.
- **Sinopsis:** sección propia debajo de la cabecera, con una columna de texto cómoda de leer. En móvil, la cabecera y la sinopsis se muestran en una sola columna.
- **Datos adicionales:** cuando se incorporen, las películas podrán mostrar año, duración y dirección; las series, año de estreno, temporadas y estado. Se recomienda mostrar solo campos que tengan datos.

## Alcance y pendientes

- Se aprobó empezar por la cabecera y la sinopsis en `src/pages/TitleDetails.tsx` con los datos actuales del catálogo. Los campos adicionales se valorarán tras revisar el diseño.
