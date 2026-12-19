import { useEffect, useState } from 'react';
import type { FeaturedEntry } from './featuredTitles';
import { catalogConfigError, supabase } from './supabase';
import { downloadCatalogOriginal, listCatalogTitles, removeCatalogTitle, saveCatalogTitle } from './supabaseCatalog';
import type { TitleImageUploads } from './titleImages';

const client = supabase;
const downloadOriginal = client ? (path: string) => downloadCatalogOriginal(client, path) : undefined;
const localSaveError = 'No se pudo guardar la ficha. Comprueba que el navegador permita guardar datos y tenga espacio disponible.';

export function useCatalog(localTitles: FeaturedEntry[], saveLocal: (titles: FeaturedEntry[]) => void, refreshOnReturn: boolean) {
  const [remoteTitles, setRemoteTitles] = useState<FeaturedEntry[]>([]);
  const [isLoading, setIsLoading] = useState(Boolean(supabase));
  const [error, setError] = useState(catalogConfigError);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const catalogClient = supabase;
    if (!catalogClient) return;
    let pending: AbortController | undefined;

    const load = (background = false) => {
      if (pending) return;
      const request = new AbortController();
      pending = request;
      void listCatalogTitles(catalogClient, request.signal).then((titles) => {
        if (request.signal.aborted) return;
        setRemoteTitles(titles);
        setError(null);
      }).catch(() => {
        if (!request.signal.aborted && !background) setError('No se pudo cargar el catálogo. Comprueba tu conexión e inténtalo de nuevo.');
      }).finally(() => {
        pending = undefined;
        if (!request.signal.aborted && !background) setIsLoading(false);
      });
    };

    function refreshVisibleCatalog() {
      if (!document.hidden) load(true);
    }

    function refreshRestoredPage(event: PageTransitionEvent) {
      if (event.persisted) refreshVisibleCatalog();
    }

    load();
    if (refreshOnReturn) {
      window.addEventListener('focus', refreshVisibleCatalog);
      window.addEventListener('pageshow', refreshRestoredPage);
      document.addEventListener('visibilitychange', refreshVisibleCatalog);
    }
    return () => {
      pending?.abort();
      if (refreshOnReturn) {
        window.removeEventListener('focus', refreshVisibleCatalog);
        window.removeEventListener('pageshow', refreshRestoredPage);
        document.removeEventListener('visibilitychange', refreshVisibleCatalog);
      }
    };
  }, [attempt, refreshOnReturn]);

  function retry() {
    setError(null);
    setIsLoading(true);
    setAttempt((value) => value + 1);
  }

  async function save(entry: FeaturedEntry, isNew: boolean, uploads?: TitleImageUploads) {
    const updateList = (titles: FeaturedEntry[], updated: FeaturedEntry) => isNew
      ? [...titles, updated]
      : titles.map((title) => title.id === updated.id ? updated : title);

    if (supabase) {
      const saved = await saveCatalogTitle(supabase, entry, isNew, uploads);
      setRemoteTitles((titles) => updateList(titles, saved));
    } else {
      try {
        saveLocal(updateList(localTitles, entry));
      } catch {
        throw new Error(localSaveError);
      }
    }
  }

  async function importTitles(entries: FeaturedEntry[]) {
    const failures = new Map<string, string>();
    if (supabase) {
      const saved: FeaturedEntry[] = [];
      for (const entry of entries) {
        try {
          saved.push(await saveCatalogTitle(supabase, entry, true));
        } catch (reason) {
          failures.set(entry.id, reason instanceof Error ? reason.message : 'No se pudo guardar la ficha.');
        }
      }
      setRemoteTitles((titles) => [...titles, ...saved]);
    } else {
      try {
        saveLocal([...localTitles, ...entries]);
      } catch {
        for (const { id } of entries) failures.set(id, localSaveError);
      }
    }
    return failures;
  }

  async function remove(id: string) {
    const withoutTitle = (titles: FeaturedEntry[]) => titles.filter((title) => title.id !== id);
    if (supabase) {
      await removeCatalogTitle(supabase, id);
      setRemoteTitles(withoutTitle);
    } else {
      try {
        saveLocal(withoutTitle(localTitles));
      } catch {
        throw new Error('No se pudo eliminar la ficha. Comprueba que el navegador permita guardar datos.');
      }
    }
  }

  const isDemo = !supabase && !catalogConfigError;
  return { titles: isDemo ? localTitles : remoteTitles, isDemo, isLoading, error, retry, save, remove, importTitles, downloadOriginal };
}
