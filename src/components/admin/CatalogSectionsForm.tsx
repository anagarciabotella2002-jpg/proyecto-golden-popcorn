import { useState, type FormEvent } from 'react';
import { maxSectionDescriptionLength, maxSectionHeadingLength, type CatalogSection } from '../../data/catalogSections';
import type { FeaturedEntry } from '../../data/featuredTitles';

type CatalogSectionsFormProps = {
  sections: CatalogSection[];
  titles: FeaturedEntry[];
  onSave: (sections: CatalogSection[]) => void;
};

const fieldClass = 'mt-1 block w-full rounded-lg border border-muted/50 bg-canvas px-3 py-2 font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight';

export function CatalogSectionsForm({ sections, titles, onSave }: CatalogSectionsFormProps) {
  const [selectedId, setSelectedId] = useState<string | null>(sections[0]?.id ?? null);
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const selectedSection = sections.find(({ id }) => id === selectedId);

  function selectSection(id: string | null) {
    setSelectedId(id);
    setNotice('');
    setError('');
  }

  function saveSections(nextSections: CatalogSection[], nextSelectedId: string, message: string) {
    setNotice('');
    setError('');
    try {
      onSave(nextSections);
      setSelectedId(nextSelectedId);
      setNotice(message);
    } catch {
      setError('No se pudieron guardar las secciones. Comprueba el espacio disponible en el navegador.');
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setNotice('');
    setError('');
    const form = new FormData(event.currentTarget);
    const heading = String(form.get('heading') ?? '').trim();
    const description = String(form.get('description') ?? '').trim();
    const selectedIds = new Set(form.getAll('titleIds'));
    const titleIds = form.has('showAll') ? null : titles.filter(({ id }) => selectedIds.has(id)).map(({ id }) => id);

    if (!heading || titleIds?.length === 0) {
      setError(!heading ? 'Escribe un encabezado para la sección.' : 'Selecciona al menos una película o serie.');
      return;
    }

    const section: CatalogSection = {
      id: selectedSection?.id ?? (crypto.randomUUID?.() ?? `section-${Date.now()}`),
      heading, description, titleIds,
    };
    const nextSections = selectedSection
      ? sections.map((entry) => entry.id === section.id ? section : entry)
      : [...sections, section];
    saveSections(nextSections, section.id, selectedSection ? 'Sección actualizada.' : 'Sección añadida.');
  }

  function removeSection() {
    if (!selectedSection || sections.length < 2) return;
    const nextSections = sections.filter(({ id }) => id !== selectedSection.id);
    saveSections(nextSections, nextSections[0].id, 'Sección eliminada.');
  }

  return (
    <section aria-labelledby="admin-catalog" className="min-w-0 rounded-2xl border border-muted/20 bg-surface p-4 sm:p-6">
      <h2 id="admin-catalog" className="text-xl font-bold sm:text-2xl">Secciones del catálogo</h2>
      <p className="mt-1 text-sm text-muted">Organiza las portadas de la página principal en grupos con su propio encabezado y descripción.</p>
      <label className="mt-5 block text-sm font-semibold">
        Sección para editar
        <select className={fieldClass} value={selectedSection?.id ?? ''} onChange={(event) => selectSection(event.currentTarget.value || null)}>
          <option value="">Nueva sección</option>
          {sections.map(({ id, heading }) => <option key={id} value={id}>{heading}</option>)}
        </select>
      </label>
      <form key={selectedSection?.id ?? 'new'} className="mt-5 grid gap-4 border-t border-muted/20 pt-5" onSubmit={handleSubmit}>
        <label className="text-sm font-semibold">
          Encabezado
          <input required name="heading" maxLength={maxSectionHeadingLength} defaultValue={selectedSection?.heading} placeholder="Estrenos destacados" className={fieldClass} />
        </label>
        <label className="text-sm font-semibold">
          Descripción (opcional)
          <textarea name="description" rows={2} maxLength={maxSectionDescriptionLength} defaultValue={selectedSection?.description} className={fieldClass} />
        </label>
        <fieldset className="min-w-0">
          <legend className="text-sm font-semibold">Películas y series de la sección</legend>
          <label className="peer mt-2 flex items-start gap-2 text-sm">
            <input type="checkbox" name="showAll" defaultChecked={selectedSection?.titleIds === null} className="mt-0.5 size-4 shrink-0 accent-action" />
            <span>Mostrar todo el catálogo, incluidas las fichas nuevas</span>
          </label>
          <div className="mt-2 max-h-52 space-y-2 overflow-y-auto rounded-lg border border-muted/20 bg-canvas p-3 peer-has-checked:hidden">
            {titles.map(({ id, title }) => (
              <label key={id} className="flex items-start gap-2 text-sm wrap-anywhere">
                <input type="checkbox" name="titleIds" value={id} defaultChecked={selectedSection?.titleIds?.includes(id)} className="mt-0.5 size-4 shrink-0 accent-action" />
                <span>{title}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="flex flex-wrap items-center gap-3">
          <button type="submit" className="min-h-11 rounded-lg bg-action px-4 py-2 text-sm font-bold hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight">
            {selectedSection ? 'Guardar sección' : 'Añadir sección'}
          </button>
          {selectedSection && sections.length > 1 && (
            <button type="button" onClick={removeSection} className="rounded text-sm font-semibold text-highlight underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2">
              Eliminar sección
            </button>
          )}
        </div>
      </form>
      <p role="status" className={notice ? 'mt-3 text-sm font-medium text-highlight' : 'sr-only'}>{notice}</p>
      {error && <p role="alert" className="mt-3 text-sm font-medium text-highlight">{error}</p>}
    </section>
  );
}
