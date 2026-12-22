import { useId, useRef, useState } from 'react';
import type { CatalogTitle } from '../data/featuredTitles';
import { normalizeTitle } from '../data/normalizeTitle';
import { getTitlePath } from '../data/titlePaths';

export function TitleSearch({ titles, isDemo, label = 'Buscar películas y series por título o reparto' }: { titles: CatalogTitle[]; isDemo: boolean; label?: string }) {
  const searchId = useId();
  const resultsId = `${searchId}-results`;
  const searchInput = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const normalizedQuery = normalizeTitle(query);
  const showResults = isOpen && normalizedQuery.length > 0;
  const results = (showResults ? titles : [])
    .flatMap((entry) => {
      const titleKey = normalizeTitle(entry.title);
      const matchingActors = entry.castMembers?.filter((name) => normalizeTitle(name).includes(normalizedQuery)) ?? [];
      return titleKey.includes(normalizedQuery) || matchingActors.length > 0 ? [{ entry, titleKey, matchingActors }] : [];
    })
    .filter(({ entry: { kind }, titleKey }, index, matches) => !isDemo || matches.findIndex((match) => (
      match.titleKey === titleKey && match.entry.kind === kind
    )) === index);

  const resultMessage = results.length === 0
    ? 'No se encontraron títulos.'
    : results.length === 1 ? '1 título encontrado.' : `${results.length} títulos encontrados.`;

  return (
    <div
      role="search"
      aria-label={label}
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
      onKeyDown={(event) => {
        if (event.key === 'Escape' && showResults) {
          event.preventDefault();
          searchInput.current?.focus();
          setIsOpen(false);
        }
      }}
    >
      <label htmlFor={searchId} className="sr-only">{label}</label>
      <svg
        aria-hidden="true"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
        strokeLinecap="round"
        className="pointer-events-none absolute top-3 left-3 size-5 text-muted"
      >
        <circle cx="10.5" cy="10.5" r="5.5" />
        <path d="m15 15 4 4" />
      </svg>
      <input
        id={searchId}
        ref={searchInput}
        type="search"
        autoComplete="off"
        placeholder="Título o actor"
        aria-controls={resultsId}
        className="h-11 w-full rounded-lg border border-muted/55 bg-canvas pr-3 pl-10 text-base text-foreground placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight sm:text-sm"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onClick={() => setIsOpen(true)}
      />

      <p role="status" className="sr-only">{showResults ? resultMessage : ''}</p>
      <div
        id={resultsId}
        hidden={!showResults}
        className="absolute inset-x-0 top-full z-10 mt-2 rounded-lg border border-muted/30 bg-surface p-3 shadow-lg"
      >
        <p className="text-xs font-semibold tracking-wider text-highlight uppercase">{isDemo ? 'Catálogo de ejemplo' : 'Catálogo'}</p>
        {results.length > 0 ? (
          <ul className="mt-2 max-h-64 space-y-2 overflow-y-auto">
            {results.map(({ entry: { id, title, kind }, matchingActors }) => (
              <li key={id}>
                <a
                  href={getTitlePath(id)}
                  className="block rounded-md bg-canvas px-3 py-2 text-sm wrap-anywhere hover:text-highlight focus-visible:ring-2 focus-visible:ring-highlight focus-visible:ring-inset"
                  onMouseDown={(event) => {
                    // Mantiene abierto el panel hasta que se active el enlace con el ratón.
                    if (event.button === 0) event.preventDefault();
                  }}
                >
                  <span className="block font-semibold">{title}</span>
                  <span className="block text-xs text-muted">{kind}</span>
                  {matchingActors.length > 0 && <span className="block text-xs text-muted">Reparto: {matchingActors.join(', ')}</span>}
                </a>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-sm text-muted">{resultMessage}</p>
        )}
      </div>
    </div>
  );
}
