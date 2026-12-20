import { useEffect, useState } from 'react';
import { supabase } from './supabase';
import type { CatalogClient } from './supabaseCatalog';

const pageSize = 200;
const noTitles: string[] = [];
const setupError = 'Aplica la migración de Favoritos en Supabase para habilitar esta función.';

function favoritesError(reason: unknown, fallback: string) {
  const code = typeof reason === 'object' && reason && 'code' in reason ? reason.code : undefined;
  return code === '42P01' || code === 'PGRST205' ? setupError : fallback;
}

async function loadFavoriteIds(client: CatalogClient, userId: string, titleId: string | undefined, signal: AbortSignal) {
  const ids: string[] = [];
  for (let offset = 0; ; offset += pageSize) {
    const query = client.from('catalog_favorites').select('title_id').eq('user_id', userId).abortSignal(signal);
    const { data, error } = await (titleId ? query.eq('title_id', titleId) : query
      .order('created_at', { ascending: false }).order('title_id').range(offset, offset + pageSize - 1));
    if (error) throw error;
    ids.push(...data.map(({ title_id }) => title_id));
    if (titleId || data.length < pageSize) return ids;
  }
}

export function useFavorites(userId?: string, titleId?: string) {
  const key = userId ? `${userId}:${titleId ?? ''}` : undefined;
  const [snapshot, setSnapshot] = useState<{ key: string; ids: string[]; error: string }>();
  const [write, setWrite] = useState<{ key: string; pending: boolean; error: string }>();
  const [attempt, setAttempt] = useState(0);
  const current = key && snapshot?.key === key ? snapshot : undefined;
  const change = key && write?.key === key ? write : undefined;
  const isLoading = Boolean(supabase && key && !current);

  function retry() {
    setSnapshot(undefined);
    setWrite(undefined);
    setAttempt((value) => value + 1);
  }

  useEffect(() => {
    if (!supabase || !userId || !key) return;
    const controller = new AbortController();
    void loadFavoriteIds(supabase, userId, titleId, controller.signal).then((ids) => {
      if (!controller.signal.aborted) setSnapshot({ key, ids, error: '' });
    }).catch((reason) => {
      if (!controller.signal.aborted) setSnapshot({ key, ids: [], error: favoritesError(reason, 'No se pudieron cargar tus favoritos. Inténtalo de nuevo.') });
    });

    function refreshRestoredPage(event: PageTransitionEvent) {
      if (event.persisted) retry();
    }
    window.addEventListener('pageshow', refreshRestoredPage);
    return () => {
      controller.abort();
      window.removeEventListener('pageshow', refreshRestoredPage);
    };
  }, [userId, titleId, key, attempt]);

  async function toggle() {
    if (!supabase || !key || !userId || !titleId || !current || current.error || change?.pending) return;
    const isSaved = current.ids.includes(titleId);
    setWrite({ key, pending: true, error: '' });

    try {
      const table = supabase.from('catalog_favorites');
      const { error } = await (isSaved
        ? table.delete().eq('user_id', userId).eq('title_id', titleId)
        : table.insert({ user_id: userId, title_id: titleId }));
      if (error && (isSaved || error.code !== '23505')) throw error;
      setSnapshot((previous) => previous?.key === key ? { ...previous, ids: isSaved ? [] : [titleId] } : previous);
      setWrite((previous) => previous?.key === key ? undefined : previous);
    } catch (reason) {
      setWrite((previous) => previous?.key === key
        ? { key, pending: false, error: favoritesError(reason, 'No se pudo actualizar este favorito. Inténtalo de nuevo.') }
        : previous);
    }
  }

  return { ids: current?.ids ?? noTitles, error: current?.error ?? '', writeError: change?.error ?? '', isLoading, isSaving: Boolean(change?.pending), retry, toggle };
}
