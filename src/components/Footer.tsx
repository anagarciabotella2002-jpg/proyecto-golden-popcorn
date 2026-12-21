import logo from '../../logo/logo.png';
import { catalogPages, type CatalogPage } from '../data/catalogPages';

export function Footer({ activeCatalogPage }: { activeCatalogPage?: CatalogPage }) {
  return (
    <footer className="border-t border-highlight/20 bg-surface">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
          <div className="flex items-center gap-3">
            <span className="size-10 shrink-0 overflow-hidden rounded-full ring-1 ring-highlight/40">
              <img src={logo} alt="" width={40} height={40} loading="lazy" className="size-full scale-[1.65]" />
            </span>
            <div>
              <p className="font-bold">Golden <span className="text-highlight">Popcorn</span></p>
              <p className="mt-1 text-sm text-muted">Descubre películas, series y estrenos en España.</p>
            </div>
          </div>
          <nav aria-label="Navegación del pie de página">
            <ul className="flex flex-wrap gap-x-4 text-sm font-medium">
              {catalogPages.map(({ path, label }) => (
                <li key={path}>
                  <a href={path} aria-current={activeCatalogPage?.path === path ? 'page' : undefined} className="inline-flex min-h-11 items-center rounded text-muted underline-offset-4 hover:text-highlight hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight aria-[current=page]:text-highlight">{label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
        <p className="mt-4 border-t border-muted/20 pt-4 text-xs text-muted">© {new Date().getFullYear()} Golden Popcorn</p>
      </div>
    </footer>
  );
}
