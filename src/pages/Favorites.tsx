import type { Session } from '@supabase/supabase-js';
import { TitleCard } from '../components/TitleCard';
import { supabase } from '../data/supabase';
import type { useCatalog } from '../data/useCatalog';
import type { useFavorites } from '../data/useFavorites';

const actionClass = 'mt-4 inline-flex min-h-11 items-center rounded-full border border-highlight/40 px-4 text-sm font-semibold text-highlight hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight';

export function Favorites({ session, catalog, favorites }: { session: Session | null | undefined; catalog: ReturnType<typeof useCatalog>; favorites: ReturnType<typeof useFavorites> }) {
  const loading = session === undefined || (session && (favorites.isLoading || catalog.isLoading));
  const error = favorites.error || catalog.error;
  const byId = new Map(catalog.titles.map((title) => [title.id, title]));
  const entries = favorites.ids.map((id) => byId.get(id)).filter((title) => title !== undefined);

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <h1 className="font-serif text-3xl font-bold sm:text-5xl">Favoritos</h1>
      <p className="mt-2 text-muted">Las películas y series que has guardado en tu cuenta.</p>
      {!supabase ? <p className="mt-6 text-muted">Conecta el proyecto a Supabase para usar Favoritos.</p>
        : loading ? <p role="status" className="mt-6 text-muted">Cargando tus favoritos…</p>
        : !session ? (
          <div className="mt-6 rounded-2xl border border-muted/20 bg-surface p-5">
            <p>Inicia sesión para guardar fichas y encontrarlas aquí.</p>
            <a href="/cuenta" className={actionClass}>Iniciar sesión</a>
          </div>
        ) : error ? (
          <div className="mt-6">
            <p role="alert" className="text-muted">{error}</p>
            <button type="button" className={actionClass} onClick={favorites.error ? favorites.retry : catalog.retry}>Reintentar</button>
          </div>
        ) : entries.length ? (
          <ul aria-label="Títulos guardados" className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 min-[460px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
            {entries.map((entry) => <li key={entry.id} className="min-w-0"><TitleCard entry={entry} /></li>)}
          </ul>
        ) : (
          <div className="mt-6 rounded-2xl border border-muted/20 bg-surface p-5">
            <p>Todavía no has guardado ningún título. Abre una ficha y pulsa el corazón para añadirla.</p>
            <a href="/" className={actionClass}>Explorar catálogo</a>
          </div>
        )}
    </main>
  );
}
