import { useEffect, useState } from 'react';
import type { FeaturedEntry } from './featuredTitles';
import { catalogConfigError, supabase } from './supabase';
import { downloadCatalogOriginal, listCatalogTitles, saveCatalogTitle } from './supabaseCatalog';
import type { TitleImageUploads } from './titleImages';

const client = supabase;
const downloadOriginal = client ? (path: string) => downloadCatalogOriginal(client, path) : undefined;

export function useCatalog(localTitles: FeaturedEntry[], saveLocal: (titles: FeaturedEntry[]) => void) {
  const [remoteTitles, setRemoteTitles] = useState<FeaturedEntry[]>([]);
  const [isLoading, setIsLoading] = useState(Boolean(supabase));
  const [error, setError] = useState(catalogConfigError);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!supabase) return;
    const controller = new AbortController();
    void listCatalogTitles(supabase, controller.signal).then((titles) => {
      if (!controller.signal.aborted) setRemoteTitles(titles);
    }).catch(() => {
      if (!controller.signal.aborted) setError('No se pudo cargar el catálogo. Comprueba tu conexión e inténtalo de nuevo.');
    }).finally(() => {
      if (!controller.signal.aborted) setIsLoading(false);
    });
    return () => controller.abort();
  }, [attempt]);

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
        throw new Error('No se pudo guardar la ficha. Comprueba que el navegador permita guardar datos y tenga espacio disponible.');
      }
    }
  }

  const isDemo = !supabase && !catalogConfigError;
  return { titles: isDemo ? localTitles : remoteTitles, isDemo, isLoading, error, retry, save, downloadOriginal };
}
