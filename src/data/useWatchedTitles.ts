import { useEffect, useState } from 'react';
import type { CatalogClient } from './supabaseCatalog';

const pageSize = 200;
type WatchedEntry = { title_id: string; catalog_ratings: { score: number } | null };
type State = { status: 'loading' } | { status: 'error'; message: string }
  | { status: 'ready'; entries: WatchedEntry[] };

async function loadWatched(client: CatalogClient, userId: string, titleId: string | undefined, signal: AbortSignal) {
  const entries: WatchedEntry[] = [];
  for (let offset = 0; ; offset += pageSize) {
    const query = client.from('catalog_watched').select('title_id,catalog_ratings(score)').eq('user_id', userId).abortSignal(signal);
    const { data, error } = await (titleId ? query.eq('title_id', titleId) : query
      .order('watched_at', { ascending: false }).order('title_id').range(offset, offset + pageSize - 1));
    if (error) throw error;
    entries.push(...data);
    if (titleId || data.length < pageSize) return entries;
  }
}

export function useWatchedTitles(client: CatalogClient, userId: string, titleId?: string) {
  const [state, setState] = useState<State>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  function retry() {
    setState({ status: 'loading' });
    setAttempt((previous) => previous + 1);
  }

  useEffect(() => {
    const controller = new AbortController();
    void loadWatched(client, userId, titleId, controller.signal).then((entries) => {
      if (!controller.signal.aborted) setState({ status: 'ready', entries });
    }).catch((reason) => {
      const code = typeof reason === 'object' && reason && 'code' in reason ? reason.code : undefined;
      if (!controller.signal.aborted) setState({ status: 'error', message: ['42P01', 'PGRST200', 'PGRST205'].includes(String(code))
        ? 'Vistos aún no está disponible.' : 'No se pudo cargar el historial.' });
    });

    function refreshRestoredPage(event: PageTransitionEvent) {
      if (event.persisted) retry();
    }
    window.addEventListener('pageshow', refreshRestoredPage);
    return () => {
      controller.abort();
      window.removeEventListener('pageshow', refreshRestoredPage);
    };
  }, [client, userId, titleId, attempt]);

  function updateEntry(id: string, watched: boolean) {
    setState((previous) => {
      if (previous.status !== 'ready') return previous;
      const entries = previous.entries.filter(({ title_id }) => title_id !== id);
      return { status: 'ready', entries: watched ? [{ title_id: id, catalog_ratings: null }, ...entries] : entries };
    });
  }

  return { state, retry, updateEntry };
}

export async function setTitleWatched(client: CatalogClient, userId: string, titleId: string, watched: boolean) {
  const table = client.from('catalog_watched');
  const { error } = await (watched ? table.insert({ user_id: userId, title_id: titleId })
    : table.delete().eq('user_id', userId).eq('title_id', titleId));
  if (error && !(watched && error.code === '23505')) throw error;
}
