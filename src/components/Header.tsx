import logo from '../../logo/logo.png';
import { catalogPages, favoritesPath, type CatalogPage } from '../data/catalogPages';
import type { CatalogTitle } from '../data/featuredTitles';
import { ProfileAvatar } from './account/ProfileAvatar';
import { TitleSearch } from './TitleSearch';

type HeaderProps = {
  icon: string | null;
  titles: CatalogTitle[];
  isDemoCatalog: boolean;
  activeCatalogPage?: CatalogPage;
  hasSession: boolean;
  profileName: string;
  avatarUrl?: string;
  showAdmin: boolean;
  isAccount: boolean;
  isFavorites: boolean;
};

export function Header({ icon, titles, activeCatalogPage, isDemoCatalog, hasSession, profileName, avatarUrl, showAdmin, isAccount, isFavorites }: HeaderProps) {
  const searchLabel = activeCatalogPage?.kind ? `Buscar ${activeCatalogPage.label.toLowerCase()}` : undefined;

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
          <ul className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm font-medium xl:gap-x-4">
            {catalogPages.map(({ path, label }) => {
              const isActive = activeCatalogPage?.path === path;
              return (
                <li key={path}>
                  <a
                    href={path}
                    aria-current={isActive ? 'page' : undefined}
                    className={`inline-flex rounded-full px-3 py-1.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight ${isActive ? 'bg-canvas text-highlight ring-1 ring-highlight/30' : 'text-muted hover:text-highlight'}`}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
            <li><span role="link" aria-disabled="true" className="text-muted/75">Novedades</span></li>
            <li>
              <a href={favoritesPath} aria-current={isFavorites ? 'page' : undefined} className="inline-flex rounded-full px-3 py-1.5 text-muted hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight aria-[current=page]:bg-canvas aria-[current=page]:text-highlight aria-[current=page]:ring-1 aria-[current=page]:ring-highlight/30">
                Favoritos
              </a>
            </li>
            {showAdmin && (
              <li>
                <a href="/admin" className="inline-flex min-h-10 items-center rounded-full border border-highlight/50 px-3 font-semibold text-highlight hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
                  Admin
                </a>
              </li>
            )}
            <li>
              <a
                href="/cuenta" aria-label={hasSession ? 'Mi cuenta' : undefined} aria-current={isAccount ? 'page' : undefined}
                className={`inline-flex min-h-10 items-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight ${hasSession ? 'hover:ring-2 hover:ring-highlight/50' : 'border border-highlight/50 px-3 font-semibold text-highlight hover:bg-canvas'}`}
              >
                {hasSession ? <ProfileAvatar url={avatarUrl} name={profileName} className="size-10 text-sm" /> : 'Iniciar sesión'}
              </a>
            </li>
          </ul>
        </nav>

        <div className="min-w-0 md:col-span-2 lg:col-span-1">
          <TitleSearch titles={titles} isDemo={isDemoCatalog} label={searchLabel} />
        </div>
      </div>
    </header>
  );
}
