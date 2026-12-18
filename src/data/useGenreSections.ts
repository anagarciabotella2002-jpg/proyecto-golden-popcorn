import { useEffect, useState } from 'react';
import { defaultGenreSections, type GenreSection } from './genreSections';
import { supabase, type GenreSectionRow } from './supabase';

function toSection({ id, heading, genre, auto_include, title_ids }: GenreSectionRow): GenreSection {
  return { id, heading, genre, autoInclude: auto_include, titleIds: title_ids };
}

export function useGenreSections(localSections: GenreSection[], saveLocal: (sections: GenreSection[]) => void, enabled: boolean) {
  const [remoteSections, setRemoteSections] = useState(defaultGenreSections);
  const [isLoading, setIsLoading] = useState(enabled && Boolean(supabase));
  const [error, setError] = useState('');
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (!enabled || !supabase) return;
    const table = supabase.from('catalog_genre_sections');
    const controller = new AbortController();
    async function load() {
      const rows: GenreSectionRow[] = [];
      const pageSize = 200;
      for (let offset = 0; ; offset += pageSize) {
        const { data, error } = await table.select('*').order('created_at').order('id')
          .range(offset, offset + pageSize - 1).abortSignal(controller.signal);
        if (error?.code === 'PGRST205' || error?.code === '42P01') {
          throw new Error('Aplica la migración de secciones por género en Supabase antes de editar estas secciones.');
        }
        if (error) throw error;
        rows.push(...data);
        if (data.length < pageSize) return rows.map(toSection);
      }
    }
    void load().then((sections) => {
      if (!controller.signal.aborted) setRemoteSections(sections);
    }).catch((reason) => {
      if (!controller.signal.aborted) {
        setError(reason instanceof Error ? reason.message : 'No se pudieron cargar las secciones por género.');
      }
    }).finally(() => {
      if (!controller.signal.aborted) setIsLoading(false);
    });
    return () => controller.abort();
  }, [attempt, enabled]);

  function retry() {
    setError('');
    setIsLoading(true);
    setAttempt((value) => value + 1);
  }

  function saveLocally(sections: GenreSection[]) {
    try {
      saveLocal(sections);
    } catch {
      throw new Error('No se pudieron guardar las secciones en este navegador.');
    }
  }

  async function save(section: GenreSection, isNew: boolean) {
    const updateList = (sections: GenreSection[], updated: GenreSection) => isNew
      ? [...sections, updated]
      : sections.map((entry) => entry.id === updated.id ? updated : entry);

    if (!supabase) {
      saveLocally(updateList(localSections, section));
      return;
    }
    const { id, heading, genre, autoInclude, titleIds } = section;
    const fields = { heading, genre, auto_include: autoInclude, title_ids: titleIds };
    const table = supabase.from('catalog_genre_sections');
    const query = isNew ? table.insert({ id, ...fields }) : table.update(fields).eq('id', id);
    const { data, error } = await query.select().single();
    if (error?.code === '23514' && error.message.includes('catalog_genre_sections_check')) {
      throw new Error('Aplica la migración de géneros sin fichas en Supabase antes de guardar una sección vacía.');
    }
    if (error) throw new Error('No se pudo guardar la sección. Comprueba tu sesión e inténtalo de nuevo.');
    setRemoteSections((sections) => updateList(sections, toSection(data)));
  }

  async function remove(id: string) {
    const withoutSection = (sections: GenreSection[]) => sections.filter((section) => section.id !== id);
    if (!supabase) {
      saveLocally(withoutSection(localSections));
      return;
    }
    const { error } = await supabase.from('catalog_genre_sections').delete().eq('id', id).select('id').single();
    if (error) throw new Error('No se pudo eliminar la sección. Comprueba tu sesión e inténtalo de nuevo.');
    setRemoteSections(withoutSection);
  }

  return { sections: supabase ? remoteSections : localSections, isLoading, error, retry, save, remove };
}
