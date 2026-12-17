# Nuevos enfoques para los destacados de Inicio

Fecha: 2026-12-17

## Tarea realizada

Se revisó la captura del carrusel actual y el reparto de espacio en `src/components/FeaturedTitle.tsx`. La imagen ampliada pierde parte del encuadre y la sinopsis hace que el bloque de Inicio se parezca a una ficha de detalle.

## Propuestas

- **Cartelera de cine:** fila navegable de pósteres verticales con el título y el género debajo. Cada póster abre su ficha. Con un solo destacado, se muestra a tamaño normal y sin controles.
- **Entrada de cine:** franja compacta con un póster a tamaño moderado, una frase breve y un enlace a la ficha. Una línea perforada y un detalle dorado evocan una entrada de cine.
- **Mesa de selección:** miniaturas visibles para elegir un destacado. Debajo se actualizan el título, una descripción breve y el enlace a la ficha seleccionada.

## Decisión pendiente

Se recomienda probar la **Cartelera de cine** con *The Joker* y *The Body*. Queda por elegir el enfoque antes de modificar el carrusel.
