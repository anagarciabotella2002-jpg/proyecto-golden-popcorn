import type { ReactNode } from 'react';
import { TitleWatchPlatforms } from '../components/TitleWatchPlatforms';
import type { CatalogTitle } from '../data/featuredTitles';

const ratingFormat = new Intl.NumberFormat('es', { maximumFractionDigits: 2 });
const starPath = 'M12 2.8l2.78 5.64 6.22.9-4.5 4.39 1.06 6.2L12 17l-5.56 2.93 1.06-6.2L3 9.34l6.22-.9L12 2.8Z';

function LetterboxdRating({ rating }: { rating: number }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-x-2 gap-y-1">
      <span aria-hidden="true" className="inline-flex items-center gap-0.5 text-highlight">
        {Array.from({ length: 5 }, (_, index) => {
          const fill = Math.round(Math.max(0, Math.min(1, rating - index)) * 100);

          return (
            <svg key={index} viewBox="2 2 20 20" className="size-4 shrink-0 sm:size-[1.125rem]">
              <path d={starPath} className="fill-highlight/10 stroke-highlight/60" strokeWidth="1.25" strokeLinejoin="round" />
              {fill > 0 && (
                <path d={starPath} fill="currentColor" style={fill < 100 ? { clipPath: `inset(0 ${100 - fill}% 0 0)` } : undefined} />
              )}
            </svg>
          );
        })}
      </span>
      <span className="whitespace-nowrap tabular-nums">{ratingFormat.format(rating)} / 5</span>
    </span>
  );
}

function TitleMetadata({ director, releaseYear, letterboxdRating }: Pick<CatalogTitle, 'director' | 'releaseYear' | 'letterboxdRating'>) {
  const facts = [
    { label: 'Dirección', value: director },
    { label: 'Año de estreno', value: releaseYear },
    { label: 'Letterboxd', value: letterboxdRating == null ? null : <LetterboxdRating rating={letterboxdRating} /> },
  ].filter(({ value }) => value != null && value !== '');

  if (!facts.length) return null;

  return (
    <dl className="mt-5 flex flex-wrap gap-x-7 gap-y-3 border-l border-highlight/35 pl-4 text-sm sm:text-base">
      {facts.map(({ label, value }) => (
        <div key={label} className="min-w-0">
          <dt className="text-xs font-semibold tracking-wide text-muted">{label}</dt>
          <dd className="mt-1 font-semibold">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function TitleDetailSection({ id, label, children }: { id: string; label: string; children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="mx-1 mt-8 border-t border-dashed border-muted/30 pt-6 sm:mx-9 sm:mt-10 sm:pt-8 md:grid md:grid-cols-[10rem_minmax(0,1fr)] md:gap-8 lg:mx-14 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14">
      <h2 id={id} className="font-serif text-2xl font-bold sm:text-3xl">{label}</h2>
      <div className="mt-3 min-w-0 md:mt-0">{children}</div>
    </section>
  );
}

function getCastInitials(name: string) {
  const words = name.trim().split(/\s+/);
  const parts = words.length > 1 ? [words[0], words[words.length - 1]] : words;
  return parts.map((word) => word.match(/\p{L}/u)?.[0] ?? '').join('').toLocaleUpperCase('es');
}

export function TitleDetails({ entry, editHref, favoriteAction, watchedAction }: { entry?: CatalogTitle; editHref?: string; favoriteAction?: ReactNode; watchedAction?: ReactNode }) {
  const poster = entry?.posterUrl;
  const teaser = entry?.teaser?.trim();
  const showTeaser = teaser && teaser !== entry?.synopsis.trim();

  return (
    <main className="mx-auto max-w-7xl px-4 pt-4 pb-14 sm:px-6 sm:pt-6 sm:pb-20 lg:px-8">
      <a href="/" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-highlight/35 bg-surface/40 px-4 text-sm font-semibold text-highlight transition-colors hover:border-highlight/65 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="size-[1.125rem] shrink-0">
          <path d="M19 12H5m7-7-7 7 7 7" />
        </svg>
        Volver al catálogo
      </a>

      {entry ? (
        <article aria-labelledby="title-heading" className="mt-3 sm:mt-4">
          <header className="rounded-3xl border border-highlight/20">
            <div className={`grid gap-7 px-5 py-7 sm:px-9 sm:py-10 lg:px-14 lg:py-12 ${poster ? 'md:grid-cols-[minmax(9rem,14rem)_minmax(0,1fr)] md:items-center md:gap-10 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-14' : 'sm:min-h-72 sm:content-center'}`}>
              <div className={`min-w-0 wrap-anywhere ${poster ? 'md:col-start-2 md:row-start-1' : ''}`}>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="flex items-center gap-3 text-[0.6875rem] font-bold tracking-[0.24em] text-highlight uppercase">
                    <span aria-hidden="true" className="h-px w-8 shrink-0 bg-highlight/70" />
                    Ficha del título
                  </p>
                  {(favoriteAction || watchedAction || editHref) && (
                    <div className="flex flex-wrap items-start gap-2">
                      {favoriteAction}
                      {watchedAction}
                      {editHref && (
                        <a href={editHref} className="inline-flex min-h-11 items-center rounded-full border border-highlight/35 bg-surface/40 px-4 text-sm font-semibold text-highlight hover:border-highlight/65 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
                          Editar ficha
                        </a>
                      )}
                    </div>
                  )}
                </div>
                <h1 id="title-heading" className="mt-4 font-serif text-[clamp(2.375rem,5.6vw,5rem)] leading-[1.05] font-bold tracking-tight">
                  {entry.title}
                </h1>
                <ul aria-label="Datos del título" className="mt-4 flex flex-wrap items-center gap-2 text-sm sm:mt-5">
                  <li className="rounded-full border border-highlight/45 bg-canvas/60 px-3 py-1 font-semibold text-highlight">{entry.kind}</li>
                  <li className="min-w-0 rounded-full border border-muted/30 bg-canvas/60 px-3 py-1 text-muted">{entry.genre}</li>
                </ul>
                <TitleMetadata director={entry.director} releaseYear={entry.releaseYear} letterboxdRating={entry.letterboxdRating} />
                {showTeaser && <p className="mt-5 max-w-xl leading-relaxed whitespace-pre-line text-foreground/90 sm:text-lg">{teaser}</p>}
                {!!entry.watchPlatforms?.length && <TitleWatchPlatforms platforms={entry.watchPlatforms} />}
              </div>

              {poster && (
                <img src={poster} alt="" width={240} height={360} className="aspect-[2/3] h-auto w-36 max-w-full rounded-xl object-cover shadow-xl shadow-black/40 ring-1 ring-highlight/30 sm:w-44 md:col-start-1 md:row-start-1 md:w-full" />
              )}
            </div>
          </header>

          <TitleDetailSection id="synopsis-heading" label="Sinopsis">
            <p className="max-w-prose leading-relaxed wrap-anywhere whitespace-pre-line text-muted sm:text-lg">{entry.synopsis}</p>
          </TitleDetailSection>

          {!!entry.castMembers?.length && (
            <TitleDetailSection id="cast-heading" label="Reparto">
              <ol className="grid gap-x-6 sm:grid-cols-2 xl:grid-cols-3">
                {entry.castMembers.map((name) => (
                  <li key={name} className="flex min-w-0 items-center gap-3 border-b border-muted/20 py-3">
                    <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border border-highlight/25 bg-surface/50 font-serif text-xs font-bold tracking-wide text-highlight">
                      {getCastInitials(name)}
                    </span>
                    <span className="min-w-0 font-medium wrap-anywhere">{name}</span>
                  </li>
                ))}
              </ol>
            </TitleDetailSection>
          )}
        </article>
      ) : (
        <section className="mt-3 rounded-3xl border border-muted/20 bg-surface p-5 sm:mt-4 sm:p-8">
          <h1 className="text-3xl font-black tracking-tight">Ficha no encontrada</h1>
          <p className="mt-3 text-muted">Vuelve al catálogo o usa el buscador para encontrar otra película o serie.</p>
        </section>
      )}
    </main>
  );
}
