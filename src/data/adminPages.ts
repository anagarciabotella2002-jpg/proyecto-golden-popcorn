export const adminPages = [
  { id: 'titles', path: '/admin', label: 'Películas y series' },
  { id: 'genres', path: '/admin/generos', label: 'Géneros' },
  { id: 'settings', path: '/admin/ajustes', label: 'Ajustes' },
] as const;

export type AdminPage = (typeof adminPages)[number];

export function getAdminPage(pathname: string) {
  const path = pathname.replace(/\/$/, '');
  return adminPages.find((page) => page.path === path);
}
