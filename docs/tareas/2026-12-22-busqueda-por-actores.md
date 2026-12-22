# Búsqueda por actores — 22 de diciembre de 2026

- `src/components/TitleSearch.tsx` busca por título y por los nombres del reparto de cada ficha, sin distinguir tildes ni mayúsculas. Muestra los nombres del reparto que coinciden.
- `src/components/Header.tsx` y `README.md` describen la búsqueda. En Películas y Series, el buscador sigue mostrando únicamente resultados de la categoría abierta.
- Verificado con `npm run build` y en Chrome: buscar «joaQUÍN phoENix» muestra *The Joker* en Películas y no lo muestra en Series. También se comprobó la búsqueda por título.
