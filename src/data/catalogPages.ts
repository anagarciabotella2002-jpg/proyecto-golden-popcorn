export const catalogPages = [
  { path: '/', label: 'Inicio', kind: null },
  { path: '/peliculas', label: 'Películas', kind: 'Película' },
  { path: '/series', label: 'Series', kind: 'Serie' },
] as const;

export type CatalogPage = (typeof catalogPages)[number];
export const favoritesPath = '/favoritos';
export const watchedPath = '/cuenta/vistos';

export function getCatalogPage(pathname: string) {
  const path = pathname.replace(/\/$/, '') || '/';
  return catalogPages.find((page) => page.path === path);
}
