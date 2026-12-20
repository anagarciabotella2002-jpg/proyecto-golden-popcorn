import { useState } from 'react';
import type { CatalogClient } from '../data/supabaseCatalog';
import { setTitleWatched, useWatchedTitles } from '../data/useWatchedTitles';

const actionClass = 'inline-flex min-h-11 items-center gap-2 rounded-full border border-highlight/35 bg-surface/40 px-4 text-sm font-semibold text-highlight hover:border-highlight/65 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight disabled:opacity-60';

export function WatchedButton({ client, userId, titleId, watched, onChange }: { client: CatalogClient; userId: string; titleId: string; watched: boolean; onChange: (watched: boolean) => void }) {
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState('');

  async function toggle() {
    if (isSaving || (watched && !window.confirm('¿Quitar este título de Vistos? Si lo puntuaste, también se borrará tu valoración.'))) return;
    setIsSaving(true);
    setError('');

    try {
      await setTitleWatched(client, userId, titleId, !watched);
      onChange(!watched);
    } catch {
      setError('No se pudo actualizar Vistos. Inténtalo de nuevo.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <div>
      <button type="button" className={actionClass} disabled={isSaving} onClick={() => void toggle()}>
        {isSaving ? 'Actualizando…' : watched ? 'Quitar de Vistos' : 'Marcar como visto'}
      </button>
      {error && <p role="alert" className="mt-2 text-sm text-muted">{error}</p>}
    </div>
  );
}

export function TitleWatchedAction({ client, userId, titleId }: { client: CatalogClient; userId: string; titleId: string }) {
  const { state, retry, updateEntry } = useWatchedTitles(client, userId, titleId);
  if (state.status === 'loading') return <p role="status" className="px-2 py-3 text-sm text-muted">Comprobando Vistos…</p>;
  if (state.status === 'error') return (
    <div>
      <p role="alert" className="mb-1 text-sm text-muted">{state.message}</p>
      <button type="button" className={actionClass} onClick={retry}>Reintentar Vistos</button>
    </div>
  );
  return <WatchedButton client={client} userId={userId} titleId={titleId} watched={state.entries.length > 0} onChange={(watched) => updateEntry(titleId, watched)} />;
}
