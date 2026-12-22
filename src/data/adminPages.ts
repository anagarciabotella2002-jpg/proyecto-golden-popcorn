export const adminPages = [
  { id: 'titles', path: '/admin', label: 'Películas y series' },
  { id: 'import', path: '/admin/importar', label: 'Importar CSV' },
  { id: 'genres', path: '/admin/generos', label: 'Géneros' },
  { id: 'users', path: '/admin/usuarios', label: 'Usuarios' },
  { id: 'settings', path: '/admin/ajustes', label: 'Ajustes' },
] as const;

export type AdminPage = (typeof adminPages)[number];

const editTitleParam = 'editar';

export function getAdminPage(pathname: string) {
  const path = pathname.replace(/\/$/, '');
  return adminPages.find((page) => page.path === path);
}

export function getAdminTitleEditPath(id: string) {
  return `${adminPages[0].path}?${editTitleParam}=${encodeURIComponent(id)}`;
}

export function getAdminTitleEditId(search: string) {
  return new URLSearchParams(search).get(editTitleParam) || undefined;
}
