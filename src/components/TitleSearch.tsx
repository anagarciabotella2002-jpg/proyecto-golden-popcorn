import { useId, useState } from 'react';
import { sampleTitles } from '../data/sampleTitles';

function normalizeTitle(value: string) {
  return value
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .trim()
    .replace(/\s+/g, ' ');
}

export function TitleSearch() {
  const searchId = useId();
  const resultsId = `${searchId}-results`;
  const [query, setQuery] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const normalizedQuery = normalizeTitle(query);
  const showResults = isOpen && normalizedQuery.length > 0;
  const results = showResults
    ? sampleTitles.filter(({ title }) => normalizeTitle(title).includes(normalizedQuery))
    : [];

  const resultMessage = results.length === 0
    ? 'No se encontraron títulos.'
    : results.length === 1 ? '1 título encontrado.' : `${results.length} títulos encontrados.`;

  return (
    <div
      role="search"
      aria-label="Catálogo de películas y series"
      className="relative"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsOpen(false);
        }
      }}
    >
      <label htmlFor={searchId} className="sr-only">Buscar películas y series</label>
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
        type="search"
        autoComplete="off"
        placeholder="Buscar películas y series"
        aria-controls={resultsId}
        className="h-11 w-full rounded-lg border border-muted/55 bg-canvas pr-3 pl-10 text-base text-foreground placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight sm:text-sm"
        value={query}
        onChange={(event) => {
          setQuery(event.target.value);
          setIsOpen(true);
        }}
        onFocus={() => setIsOpen(true)}
        onClick={() => setIsOpen(true)}
        onKeyDown={(event) => {
          if (event.key === 'Escape' && showResults) {
            event.preventDefault();
            setIsOpen(false);
          }
        }}
      />

      <p role="status" className="sr-only">{showResults ? resultMessage : ''}</p>
      <div
        id={resultsId}
        hidden={!showResults}
        className="absolute inset-x-0 top-full z-10 mt-2 rounded-lg border border-muted/30 bg-surface p-3 shadow-lg"
      >
        <p className="text-xs font-semibold tracking-wider text-highlight uppercase">Catálogo de ejemplo</p>
        {results.length > 0 ? (
          <ul className="mt-2 max-h-64 space-y-2 overflow-y-auto">
            {results.map(({ title, kind }) => (
              <li key={title} className="rounded-md bg-canvas px-3 py-2 text-sm">
                <span className="block font-semibold">{title}</span>
                <span className="block text-xs text-muted">{kind}</span>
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
