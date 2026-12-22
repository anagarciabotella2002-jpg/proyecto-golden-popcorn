import { useEffect } from 'react';
import { supabase } from './supabase';

export function useAccountAccessLog(userId?: string) {
  useEffect(() => {
    const client = supabase;
    if (!client || !userId) return;
    let pending = false;

    const recordVisibleAccess = async () => {
      if (document.hidden || pending) return;
      pending = true;
      try {
        await client.rpc('record_account_access');
      } catch {
        // El registro no debe impedir el uso de la web si falla la conexión.
      } finally {
        pending = false;
      }
    };

    function recordRestoredAccess(event: PageTransitionEvent) {
      if (event.persisted) void recordVisibleAccess();
    }

    void recordVisibleAccess();
    document.addEventListener('visibilitychange', recordVisibleAccess);
    window.addEventListener('pageshow', recordRestoredAccess);
    return () => {
      document.removeEventListener('visibilitychange', recordVisibleAccess);
      window.removeEventListener('pageshow', recordRestoredAccess);
    };
  }, [userId]);
}
