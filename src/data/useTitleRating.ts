import { useState } from 'react';
import type { CatalogClient } from './supabaseCatalog';

export function useTitleRating(client: CatalogClient, titleId: string, initialScore: number | null) {
  const [savedScore, setSavedScore] = useState(initialScore);
  const [isSaving, setIsSaving] = useState(false);
  const [writeError, setWriteError] = useState('');

  async function save(score: number | null) {
    if (isSaving) return false;
    setIsSaving(true);
    setWriteError('');

    try {
      const { data, error } = await client.rpc('set_catalog_rating', { p_title_id: titleId, p_score: score }).single();
      if (error) throw error;
      setSavedScore(data.user_score);
      return true;
    } catch {
      setWriteError('No se pudo actualizar tu valoración. Inténtalo de nuevo.');
      return false;
    } finally {
      setIsSaving(false);
    }
  }

  return { savedScore, isSaving, writeError, save };
}
