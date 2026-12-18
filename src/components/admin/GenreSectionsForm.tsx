import { useState, type FormEvent } from 'react';
import { maxSectionHeadingLength } from '../../data/catalogSections';
import type { CatalogTitle } from '../../data/featuredTitles';
import { isGenreSection, matchesGenre, maxGenreLength, type GenreSection } from '../../data/genreSections';

type GenreSectionsFormProps = {
  sections: GenreSection[];
  titles: CatalogTitle[];
  onSave: (section: GenreSection, isNew: boolean) => Promise<void>;
  onRemove: (id: string) => Promise<void>;
};

const fieldClass = 'mt-1 block w-full rounded-lg border border-muted/50 bg-canvas px-3 py-2 font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight';

function GenreSectionFields({ section, titles, disabled }: { section?: GenreSection; titles: CatalogTitle[]; disabled: boolean }) {
  const [genre, setGenre] = useState(section?.genre ?? '');
  const [autoInclude, setAutoInclude] = useState(section?.autoInclude ?? true);
  const matches = new Set(titles.filter((title) => matchesGenre(title.genre, genre)).map(({ id }) => id));

  return (
    <fieldset disabled={disabled} className="grid min-w-0 gap-4 disabled:opacity-60">
      <label className="text-sm font-semibold">
        Encabezado
        <input required name="heading" maxLength={maxSectionHeadingLength} defaultValue={section?.heading} placeholder="Cine de aventuras" className={fieldClass} />
      </label>
      <label className="text-sm font-semibold">
        Género
        <input required name="genre" maxLength={maxGenreLength} value={genre} onChange={(event) => setGenre(event.currentTarget.value)} placeholder="Aventura" className={fieldClass} />
      </label>
      <label className="flex items-start gap-2 text-sm">
        <input type="checkbox" name="autoInclude" checked={autoInclude} onChange={(event) => setAutoInclude(event.currentTarget.checked)} className="mt-0.5 size-4 shrink-0 accent-action" />
        <span>Incluir automáticamente las fichas de este género, también las nuevas</span>
      </label>
      <fieldset className="min-w-0">
        <legend className="text-sm font-semibold">Seleccionar fichas a mano</legend>
        <p className="mt-1 text-xs text-muted">
          {autoInclude ? `Coincidencias automáticas: ${matches.size}. Puedes añadir otras fichas.` : 'Solo se mostrarán las fichas que marques.'}
        </p>
        <div className="mt-2 max-h-60 space-y-3 overflow-y-auto rounded-lg border border-muted/20 bg-canvas p-3">
          {titles.length === 0 && <p className="text-sm text-muted">Aún no hay fichas en el catálogo.</p>}
          {titles.map(({ id, title, kind, genre: titleGenre }) => {
            const isAutomatic = autoInclude && matches.has(id);
            return (
              <label key={id} className="flex items-start gap-2 text-sm wrap-anywhere">
                <input type="checkbox" name="titleIds" value={id} defaultChecked={section?.titleIds.includes(id)} className="mt-0.5 size-4 shrink-0 accent-action" />
                <span>{title}<span className="block text-xs text-muted">{kind} · {titleGenre}{isAutomatic && ' · Inclusión automática'}</span></span>
              </label>
            );
          })}
        </div>
      </fieldset>
    </fieldset>
  );
}

export function GenreSectionsForm({ sections, titles, onSave, onRemove }: GenreSectionsFormProps) {
  const [selectedId, setSelectedId] = useState('');
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const selected = sections.find(({ id }) => id === selectedId);

  async function runAction(action: () => Promise<void>, nextId: string, message: string) {
    setNotice('');
    setError('');
    setIsSaving(true);
    try {
      await action();
      setSelectedId(nextId);
      setNotice(message);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'No se pudo actualizar la sección.');
    } finally {
      setIsSaving(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving) return;
    const form = new FormData(event.currentTarget);
    const section: GenreSection = {
      id: selected?.id ?? (crypto.randomUUID?.() ?? `genre-${Date.now()}`),
      heading: String(form.get('heading') ?? '').trim(),
      genre: String(form.get('genre') ?? '').trim(),
      autoInclude: form.has('autoInclude'),
      titleIds: form.getAll('titleIds').map(String),
    };
    if (!section.autoInclude && section.titleIds.length === 0) {
      setNotice('');
      setError('Selecciona al menos una película o serie, o activa la inclusión automática.');
      return;
    }
    if (!isGenreSection(section)) {
      setNotice('');
      setError('Escribe un encabezado y un género válidos.');
      return;
    }
    void runAction(() => onSave(section, !selected), section.id, selected ? 'Sección actualizada.' : 'Sección añadida.');
  }

  return (
    <>
      <label className="mt-5 block text-sm font-semibold">
        Sección para editar
        <select className={fieldClass} disabled={isSaving} value={selected?.id ?? ''} onChange={(event) => {
          setSelectedId(event.currentTarget.value);
          setNotice('');
          setError('');
        }}>
          <option value="">Nueva sección</option>
          {sections.map(({ id, heading }) => <option key={id} value={id}>{heading}</option>)}
        </select>
      </label>
      <form className="mt-5 grid gap-4 border-t border-muted/20 pt-5" onSubmit={handleSubmit}>
        <GenreSectionFields key={selected?.id ?? 'new'} section={selected} titles={titles} disabled={isSaving} />
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" disabled={isSaving} className="min-h-11 rounded-lg bg-action px-4 py-2 text-sm font-bold hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-60">
            {isSaving ? 'Guardando…' : selected ? 'Guardar sección' : 'Añadir sección'}
          </button>
          {selected && (
            <button type="button" disabled={isSaving} onClick={() => void runAction(() => onRemove(selected.id), '', 'Sección eliminada.')} className="rounded text-sm font-semibold text-highlight underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60">
              Eliminar sección
            </button>
          )}
        </div>
      </form>
      <p role="status" className={notice ? 'mt-3 text-sm font-medium text-highlight' : 'sr-only'}>{notice}</p>
      {error && <p role="alert" className="mt-3 text-sm font-medium text-highlight">{error}</p>}
    </>
  );
}
