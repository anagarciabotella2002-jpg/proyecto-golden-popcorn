import { useId } from 'react';
import type { Session } from '@supabase/supabase-js';
import { TitleRating } from '../components/TitleRating';
import { WatchedButton } from '../components/WatchedButton';
import { getTitlePoster, type CatalogTitle } from '../data/featuredTitles';
import { supabase } from '../data/supabase';
import type { CatalogClient } from '../data/supabaseCatalog';
import { getTitlePath } from '../data/titlePaths';
import type { useCatalog } from '../data/useCatalog';
import { useWatchedTitles } from '../data/useWatchedTitles';

const linkClass = 'inline-flex min-h-11 items-center rounded-sm text-sm font-semibold text-highlight underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight';
type Catalog = ReturnType<typeof useCatalog>;

function WatchedCard({ client, userId, title, score, remove }: { client: CatalogClient; userId: string; title: CatalogTitle; score: number | null; remove: () => void }) {
  const heading = useId();
  const poster = getTitlePoster(title);
  return (
    <article aria-labelledby={heading} className="flex h-full flex-col rounded-2xl border border-highlight/20 bg-surface p-4 sm:p-5">
      <div className="flex items-center gap-4">
        {poster && <img src={poster} alt="" width={64} height={96} loading="lazy" className="aspect-[2/3] w-16 shrink-0 rounded-lg object-cover" />}
        <div className="min-w-0">
          <p className="text-xs font-semibold tracking-widest text-highlight uppercase">{title.kind}</p>
          <h2 id={heading} className="mt-1 font-serif text-xl font-bold wrap-anywhere sm:text-2xl">
            <a href={getTitlePath(title.id)} className="rounded-sm hover:text-highlight focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight">{title.title}</a>
          </h2>
        </div>
      </div>
      <TitleRating client={client} titleId={title.id} initialScore={score} />
      <div className="mt-auto pt-3"><WatchedButton client={client} userId={userId} titleId={title.id} watched onChange={remove} /></div>
    </article>
  );
}

function WatchedList({ client, userId, catalog }: { client: CatalogClient; userId: string; catalog: Catalog }) {
  const { state, retry, updateEntry } = useWatchedTitles(client, userId);
  if (state.status === 'error' || catalog.error) return (
    <div className="mt-6">
      <p role="alert" className="text-muted">{state.status === 'error' ? state.message : catalog.error}</p>
      <button type="button" className={linkClass} onClick={state.status === 'error' ? retry : catalog.retry}>Reintentar</button>
    </div>
  );
  if (state.status === 'loading' || catalog.isLoading) return <p role="status" className="mt-6 text-muted">Cargando tus títulos vistos…</p>;

  const titles = new Map(catalog.titles.map((title) => [title.id, title]));
  const entries = state.entries.flatMap((entry) => {
    const title = titles.get(entry.title_id);
    return title ? [{ title, score: entry.catalog_ratings?.score ?? null }] : [];
  });
  return entries.length ? (
    <ul aria-label="Títulos vistos" className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {entries.map(({ title, score }) => (
        <li key={title.id} className="min-w-0">
          <WatchedCard client={client} userId={userId} title={title} score={score} remove={() => updateEntry(title.id, false)} />
        </li>
      ))}
    </ul>
  ) : (
    <div className="mt-6 rounded-2xl border border-highlight/20 bg-surface p-5">
      <p>Todavía no has marcado ningún título como visto. Abre una ficha y pulsa <strong>Marcar como visto</strong> para añadirla.</p>
      <a href="/" className={`mt-2 ${linkClass}`}>Explorar catálogo</a>
    </div>
  );
}

export function Watched({ session, catalog }: { session: Session | null | undefined; catalog: Catalog }) {
  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <a href="/cuenta" className={linkClass}>← Volver a Mi cuenta</a>
      <h1 className="mt-2 font-serif text-3xl font-bold sm:text-5xl">Vistos</h1>
      <p className="mt-2 text-muted">Tu historial privado de películas y series. Puntúa solo las que quieras.</p>
      {!supabase ? <p className="mt-6 text-muted">Conecta el proyecto a Supabase para usar Vistos.</p>
        : session === undefined ? <p role="status" className="mt-6 text-muted">Comprobando la sesión…</p>
        : !session ? <a href="/cuenta" className={`mt-4 ${linkClass}`}>Inicia sesión para ver tu historial</a>
        : <WatchedList key={session.user.id} client={supabase} userId={session.user.id} catalog={catalog} />}
    </main>
  );
}
