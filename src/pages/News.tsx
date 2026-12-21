import { useState } from 'react';
import { TitleCard } from '../components/TitleCard';
import type { CatalogTitle } from '../data/featuredTitles';
import { releaseVenueKey, releaseVenues } from '../data/titleReleases';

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
const selectClass = 'mt-1 block w-full min-w-0 rounded-lg border border-muted/40 bg-canvas px-3 py-2 text-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight';
const calendar = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Madrid', year: 'numeric', month: '2-digit', day: '2-digit' });
const releaseDateFormat = new Intl.DateTimeFormat('es-ES', { timeZone: 'UTC', day: 'numeric', month: 'short', year: 'numeric' });

export function News({ titles, isDemo, isLoading, error, onRetry }: NewsProps) {
  const [filter, setFilter] = useState<Filter>('all');
  const [period, setPeriod] = useState('month');
  const [venue, setVenue] = useState('');
  const today = calendar.format(new Date());
  const from = period === 'month' ? `${today.slice(0, 7)}-01` : `${today.slice(0, 4)}-01-01`;
  const venues = new Map(releaseVenues.map((name) => [releaseVenueKey(name), name] as [string, string]));
  const releases = titles.flatMap((title) => (title.releaseEvents ?? []).map((release) => ({ title, ...release })));
  for (const release of releases) {
    const key = releaseVenueKey(release.venue);
    if (!venues.has(key)) venues.set(key, release.venue);
  }
  const entries = releases.filter((release) => release.date >= from && release.date <= today
    && (filter === 'all' || release.title.kind === filter)
    && (!venue || releaseVenueKey(release.venue) === venue))
    .sort((a, b) => b.date.localeCompare(a.date) || a.title.title.localeCompare(b.title.title, 'es') || a.venue.localeCompare(b.venue, 'es'));

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <p className="text-xs font-bold tracking-widest text-highlight uppercase">Novedades</p>
      <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">Estrenos en España</h1>
      <p className="mt-2 text-muted">Lo último en cines y plataformas, ordenado por fecha de estreno.</p>
      {isDemo && <p className="mt-2 text-sm text-muted">Modo de demostración: solo se muestran los estrenos guardados en este navegador.</p>}

      {isLoading ? <p role="status" className="mt-6 text-muted">Cargando novedades…</p> : error ? (
        <div className="mt-6">
          <p role="alert" className="text-muted">{error}</p>
          {onRetry && <button type="button" className={`${controlClass} mt-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight`} onClick={onRetry}>Reintentar</button>}
        </div>
      ) : (
        <>
          <div className="mt-6 grid max-w-lg gap-3 sm:grid-cols-2">
            <label className="text-sm font-semibold">Periodo
              <select value={period} onChange={(event) => setPeriod(event.target.value)} className={selectClass}>
                <option value="month">Este mes</option>
                <option value="year">Este año</option>
              </select>
            </label>
            <label className="text-sm font-semibold">Cines o plataforma
              <select value={venue} onChange={(event) => setVenue(event.target.value)} className={selectClass}>
                <option value="">Todos</option>
                {[...venues].map(([key, name]) => <option key={key} value={key}>{name}</option>)}
              </select>
            </label>
          </div>
          <fieldset className="mt-4 flex flex-wrap gap-2">
            <legend className="sr-only">Filtrar por tipo de título</legend>
            {filters.map(({ value, label }) => (
              <label key={value}>
                <input type="radio" name="news-kind" value={value} className="peer sr-only" checked={filter === value} onChange={() => setFilter(value)} />
                <span className={`${controlClass} cursor-pointer peer-checked:border-highlight/60 peer-checked:bg-surface peer-checked:text-highlight peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-highlight`}>{label}</span>
              </label>
            ))}
          </fieldset>

          <p role="status" className={`mt-4 text-sm text-muted ${entries.length ? 'sr-only' : ''}`}>
            {entries.length === 0 ? 'No hay estrenos registrados para estos filtros.' : `${entries.length} ${entries.length === 1 ? 'estreno' : 'estrenos'}`}
          </p>
          {entries.length > 0 && (
            <ul aria-label="Estrenos en España" className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 min-[460px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {entries.map(({ title, date, venue: name }) => (
                <li key={`${title.id}:${date}:${releaseVenueKey(name)}`} className="min-w-0">
                  <TitleCard entry={title} />
                  <p className="mt-1 text-center text-xs text-muted wrap-anywhere"><span className="font-semibold text-highlight">{name}</span> · <time dateTime={date}>{releaseDateFormat.format(new Date(`${date}T00:00:00Z`))}</time></p>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </main>
  );
}
