import { useState } from 'react';
import { TitleCard } from '../components/TitleCard';
import type { CatalogTitle } from '../data/featuredTitles';

const filters = [
  { value: 'all', label: 'Todo' },
  { value: 'Película', label: 'Películas' },
  { value: 'Serie', label: 'Series' },
] as const;

type Filter = (typeof filters)[number]['value'];
type NewsProps = {
  titles: CatalogTitle[];
  isDemo: boolean;
  isLoading: boolean;
  error?: string | null;
  onRetry?: () => void;
};

const controlClass = 'inline-flex min-h-11 items-center rounded-full border border-muted/30 px-4 text-sm font-semibold text-muted hover:bg-surface hover:text-foreground';

export function News({ titles, isDemo, isLoading, error, onRetry }: NewsProps) {
  const [filter, setFilter] = useState<Filter>('all');
  // El catálogo llega en orden de alta; filter crea una copia que podemos invertir.
  const entries = titles.filter(({ kind }) => filter === 'all' || kind === filter).reverse();
  const emptyMessage = filter === 'Película' ? 'Todavía no hay películas añadidas.'
    : filter === 'Serie' ? 'Todavía no hay series añadidas.' : 'Todavía no hay fichas en el catálogo.';

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <p className="text-xs font-bold tracking-widest text-highlight uppercase">Novedades</p>
      <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">Recién añadidos</h1>
      <p className="mt-2 text-muted">Las últimas películas y series incorporadas al catálogo.</p>
      {isDemo && <p className="mt-2 text-sm text-muted">Modo de demostración: se incluyen fichas de ejemplo.</p>}

      {isLoading ? <p role="status" className="mt-6 text-muted">Cargando novedades…</p> : error ? (
        <div className="mt-6">
          <p role="alert" className="text-muted">{error}</p>
          {onRetry && <button type="button" className={`${controlClass} mt-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight`} onClick={onRetry}>Reintentar</button>}
        </div>
      ) : (
        <>
          <fieldset className="mt-6 flex flex-wrap gap-2">
            <legend className="sr-only">Filtrar por tipo de título</legend>
            {filters.map(({ value, label }) => (
              <label key={value}>
                <input type="radio" name="news-kind" value={value} className="peer sr-only" checked={filter === value} onChange={() => setFilter(value)} />
                <span className={`${controlClass} cursor-pointer peer-checked:border-highlight/60 peer-checked:bg-surface peer-checked:text-highlight peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-highlight`}>{label}</span>
              </label>
            ))}
          </fieldset>

          <p role="status" className={`mt-4 text-sm text-muted ${entries.length ? 'sr-only' : ''}`}>
            {entries.length === 0 ? emptyMessage : `${entries.length} ${entries.length === 1 ? 'ficha' : 'fichas'}`}
          </p>
          {entries.length > 0 && (
            <ul aria-label="Fichas recién añadidas" className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 min-[460px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {entries.map((entry) => <li key={entry.id} className="min-w-0"><TitleCard entry={entry} /></li>)}
            </ul>
          )}
        </>
      )}
    </main>
  );
}
