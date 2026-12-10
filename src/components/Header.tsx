import logo from '../../logo/logo.png';
import { TitleSearch } from './TitleSearch';

const upcomingSections = ['Películas', 'Series', 'Novedades', 'Favoritos'];

export function Header() {
  return (
    <header className="border-y border-muted/15 bg-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-4 px-4 py-4 sm:px-6 md:grid-cols-[auto_minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)_minmax(12rem,16rem)] lg:px-8">
        <a
          href="/"
          className="flex items-center gap-3 justify-self-start rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
        >
          <span className="size-12 shrink-0 overflow-hidden rounded-full ring-1 ring-highlight/40 sm:size-14">
            <img src={logo} alt="" width={500} height={500} className="size-full scale-[1.65]" />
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
                aria-current="page"
                className="inline-flex rounded-full bg-canvas px-3 py-1.5 text-highlight ring-1 ring-highlight/30 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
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
          </ul>
        </nav>

        <div className="min-w-0 md:col-span-2 lg:col-span-1">
          <TitleSearch />
        </div>
      </div>
    </header>
  );
}
