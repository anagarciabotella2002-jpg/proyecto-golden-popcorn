# Restablecimiento de la vista previa local

Fecha: 2026-12-17

## Tarea realizada

El navegador mostraba `ERR_CONNECTION_REFUSED` porque no había un servidor escuchando en el puerto 5173. El bloqueo mostrado en el historial de la terminal correspondía a un proceso anterior que ya estaba cerrado.

Se inició `npm run dev` en una ventana separada desde la carpeta de Golden Popcorn. La ventana debe quedarse abierta mientras se usa la web; al cerrar el servidor con `Ctrl+C`, la dirección local deja de responder hasta el siguiente arranque.

## Comprobaciones

- `http://localhost:5173/` respondió con HTTP 200 y sirvió Golden Popcorn.
