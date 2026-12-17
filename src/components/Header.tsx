import logo from '../../logo/logo.png';
import type { CatalogTitle } from '../data/featuredTitles';
import { TitleSearch } from './TitleSearch';

const upcomingSections = ['Novedades', 'Favoritos'];

type HeaderProps = {
  icon: string | null;
  titles: CatalogTitle[];
  isDemoCatalog: boolean;
  isHome: boolean;
  hasSession: boolean;
  showAdmin: boolean;
  isAccount: boolean;
};

export function Header({ icon, titles, isHome, isDemoCatalog, hasSession, showAdmin, isAccount }: HeaderProps) {
  return (
    <header className="border-y border-muted/15 bg-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 md:grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)_minmax(12rem,16rem)] lg:px-8">
        <a
          href="/"
          className="flex items-center gap-3 justify-self-start rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
        >
          <span className="size-12 shrink-0 overflow-hidden rounded-full ring-1 ring-highlight/40 sm:size-14">
            <img src={icon ?? logo} alt="" className={`size-full ${icon ? 'object-cover' : 'scale-[1.65]'}`} />
          </span>
          <span className="flex flex-col gap-0.5">
            <span className="text-xl leading-tight font-black tracking-tight sm:text-2xl">
              Golden <span className="text-highlight">Popcorn</span>
            </span>
            <span className="text-xs font-semibold tracking-widest text-muted uppercase">
              Cine y series
            </span>
          </span>
        </a>

        <nav
          aria-label="Navegación principal"
          className="border-t border-muted/15 pt-3 md:justify-self-end md:border-0 md:pt-0 lg:justify-self-center"
        >
          <ul className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm font-medium lg:gap-x-6">
            <li>
              <a
                href="/"
                aria-current={isHome ? 'page' : undefined}
                className={`inline-flex rounded-full px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight ${isHome ? 'bg-canvas text-highlight ring-1 ring-highlight/30' : 'text-muted hover:text-highlight'}`}
              >
                Inicio
              </a>
            </li>
            {upcomingSections.map((section) => (
              <li key={section}>
                <span role="link" aria-disabled="true" className="text-muted/75">
                  {section}
                </span>
              </li>
            ))}
            {showAdmin && (
              <li>
                <a href="/admin" className="inline-flex min-h-10 items-center rounded-full border border-highlight/50 px-3 font-semibold text-highlight hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
                  Admin
                </a>
              </li>
            )}
            <li>
              <a href="/cuenta" aria-current={isAccount ? 'page' : undefined} className="inline-flex min-h-10 items-center rounded-full border border-highlight/50 px-3 font-semibold text-highlight hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
                {hasSession ? 'Mi cuenta' : 'Iniciar sesión'}
              </a>
            </li>
          </ul>
        </nav>

        <div className="min-w-0 md:col-span-2 lg:col-span-1">
          <TitleSearch titles={titles} isDemo={isDemoCatalog} />
        </div>
      </div>
    </header>
  );
}
