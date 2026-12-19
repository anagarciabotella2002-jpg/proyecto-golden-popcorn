import { useEffect, useState } from 'react';
import { profileAvatarBucket } from './profile';
import { supabase } from './supabase';

export function useProfileAvatar(path?: string) {
  const [image, setImage] = useState<{ path: string; url: string }>();

  useEffect(() => {
    if (!supabase || !path) return;
    const controller = new AbortController();
    let url: string | undefined;

    void supabase.storage.from(profileAvatarBucket).download(path, {}, { signal: controller.signal }).then(({ data }) => {
      if (!data || controller.signal.aborted) return;
      url = URL.createObjectURL(data);
      setImage({ path, url });
    }).catch(() => { /* Se muestran las iniciales si la descarga falla. */ });

    return () => {
      controller.abort();
      if (url) URL.revokeObjectURL(url);
    };
  }, [path]);

  return image?.path === path ? image?.url : undefined;
}
