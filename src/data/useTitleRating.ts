import { useEffect, useState } from 'react';
import type { CatalogRatingSummary } from './supabase';
import type { CatalogClient } from './supabaseCatalog';

type RatingState = { status: 'loading' } | { status: 'error'; unavailable: boolean }
  | { status: 'ready'; summary: CatalogRatingSummary };

function isUnavailable(reason: unknown) {
  return typeof reason === 'object' && reason !== null && 'code' in reason
    && (reason.code === 'PGRST202' || reason.code === '42883' || reason.code === '42P01');
}

export function useTitleRating(client: CatalogClient, titleId: string) {
  const [state, setState] = useState<RatingState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);
  const [isSaving, setIsSaving] = useState(false);
  const [writeError, setWriteError] = useState('');

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      try {
        const { data, error } = await client.rpc('get_catalog_rating', { p_title_id: titleId })
          .abortSignal(controller.signal).single();
        if (error) throw error;
        if (!controller.signal.aborted) setState({ status: 'ready', summary: data });
      } catch (reason) {
        if (!controller.signal.aborted) setState({ status: 'error', unavailable: isUnavailable(reason) });
      }
    }

    void load();
    return () => controller.abort();
  }, [client, titleId, attempt]);

  function retry() {
    setState({ status: 'loading' });
    setAttempt((value) => value + 1);
  }

  async function save(score: number | null) {
    if (state.status !== 'ready' || isSaving) return false;
    setIsSaving(true);
    setWriteError('');

    try {
      const { data, error } = await client.rpc('set_catalog_rating', { p_title_id: titleId, p_score: score }).single();
      if (error) throw error;
      setState({ status: 'ready', summary: data });
      return true;
    } catch (reason) {
      setWriteError(isUnavailable(reason) ? 'Las valoraciones aún no están disponibles.'
        : 'No se pudo actualizar tu valoración. Inténtalo de nuevo.');
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  return { state, isSaving, writeError, retry, save };
}
