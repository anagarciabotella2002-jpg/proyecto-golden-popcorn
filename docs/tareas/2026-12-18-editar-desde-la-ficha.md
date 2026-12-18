# Edición desde la ficha — 18 de diciembre de 2026

- **Editar ficha** aparece en las fichas del catálogo cuando hay una sesión administradora. Abre el editor de Admin con la película o serie ya seleccionada. Si el título solicitado no existe, el panel lo indica y permite elegir otro.
- Archivos principales: `src/pages/TitleDetails.tsx`, `src/App.tsx`, `src/pages/Admin.tsx` y `src/data/adminPages.ts`.
- Comprobado con `npm run build` y en Chrome con API simulada: el enlace solo aparece para administradores, abre la ficha correcta y el panel gestiona un identificador inexistente.
