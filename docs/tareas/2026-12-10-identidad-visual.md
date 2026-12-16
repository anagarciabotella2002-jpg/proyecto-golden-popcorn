# Identidad visual

Fecha: 2026-12-10

## Tarea realizada

Definición de la paleta y la tipografía base de Golden Popcorn, tomando el logotipo como referencia.

## Archivos creados o modificados

- `src/styles/global.css`: tema de Tailwind y estilos base.
- `docs/tareas/2026-12-10-identidad-visual.md`: registro de la tarea.

## Desarrollo

Se definió un fondo casi negro y un granate para las superficies. El blanco cálido se usa para el texto principal y un rosa apagado para el secundario. El rojo inspirado en el logotipo se reserva para el fondo de las acciones y el dorado para acentos. La tipografía base es la sans serif del sistema, sin descargas externas.

## Comprobaciones

- `npm run build` completó la compilación sin errores.
- El texto principal y secundario sobre los fondos oscuros alcanza al menos 10,38:1. El texto blanco cálido sobre los fondos rojos alcanza 5,07:1 en reposo y 4,69:1 al pasar el cursor. Estas combinaciones superan el mínimo de 4,5:1 de WCAG AA para texto normal.
- Los fondos rojos alcanzan al menos 3,08:1 frente al fondo general y la superficie granate. El contraste deberá revisarse en el header cuando se apliquen los colores a los elementos definitivos.
