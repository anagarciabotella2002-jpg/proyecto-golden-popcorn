# Preparación de la rama para el rediseño de fichas

Fecha: 2026-12-16

## Tarea realizada

Se consolidaron la integración del catálogo con Supabase y el fondo horizontal opcional en `feature/catalogo-supabase`. Ese commit sirve de punto de partida para `feature/rediseno-fichas`.

## Archivos relevantes

- `docs/tareas/2026-12-16-catalogo-supabase.md`: estado de la conexión y comprobación del catálogo real.
- `docs/tareas/2026-12-16-fondo-horizontal-opcional.md`: comportamiento del carrusel cuando una ficha no tiene fondo.

## Comprobaciones y pendientes

- `npm run build` finalizó sin errores y la consulta pública a Supabase devolvió una ficha.
- Queda por definir el nuevo diseño y qué información mostrar al abrir una ficha.
