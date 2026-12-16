import { useState } from 'react';
import { CatalogSectionsForm } from '../components/admin/CatalogSectionsForm';
import { FeaturedTitleForm } from '../components/admin/FeaturedTitleForm';
import { SiteIconForm } from '../components/admin/SiteIconForm';
import type { FeaturedEntry } from '../data/featuredTitles';
import type { SiteSettings } from '../data/siteSettings';

type AdminProps = {
  settings: SiteSettings;
  onSave: (changes: Partial<SiteSettings>) => void;
};

export function Admin({ settings, onSave }: AdminProps) {
  const [selectedId, setSelectedId] = useState<string | null>(settings.titles[0]?.id ?? null);
  const [notice, setNotice] = useState('');
  const selectedTitle = settings.titles.find(({ id }) => id === selectedId);

  function selectTitle(id: string | null) {
    setSelectedId(id);
    setNotice('');
  }

  function saveTitle(entry: FeaturedEntry) {
    const titles = selectedTitle
      ? settings.titles.map((title) => title.id === selectedTitle.id ? entry : title)
      : [...settings.titles, entry];

    onSave({ titles });
    setSelectedId(entry.id);
    setNotice(selectedTitle ? 'Cambios guardados en la portada.' : 'Título añadido a la portada.');
  }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <a href="/" className="inline-flex rounded text-sm font-semibold text-highlight underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
        ← Volver a la portada
      </a>
      <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">Administración</h1>
      <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
        Gestiona las fichas, las secciones del catálogo y el icono de Golden Popcorn. Por ahora, el acceso no requiere iniciar sesión y los cambios solo se guardan en este navegador.
      </p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section aria-labelledby="admin-featured" className="min-w-0 rounded-2xl border border-muted/20 bg-surface p-4 sm:p-6">
          <h2 id="admin-featured" className="text-xl font-bold sm:text-2xl">Títulos destacados</h2>
          <p className="mt-1 text-sm text-muted">Las fichas aparecen en el carrusel y el buscador. Puedes elegir cómo agrupar sus portadas en las secciones del catálogo.</p>
          <div className="mt-5 flex flex-wrap items-end gap-3">
            <label className="min-w-0 grow text-sm font-semibold">
              Ficha para editar
              <select
                className="mt-1 block w-full rounded-lg border border-muted/50 bg-canvas px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
                value={selectedTitle?.id ?? ''}
                onChange={(event) => selectTitle(event.currentTarget.value || null)}
              >
                <option value="">Nueva película o serie</option>
                {settings.titles.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
              </select>
            </label>
            <button
              type="button"
              className="min-h-10 rounded-lg border border-highlight/50 px-3 text-sm font-bold text-highlight hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2"
              onClick={() => selectTitle(null)}
            >
              Añadir película o serie
            </button>
          </div>
          <FeaturedTitleForm key={selectedTitle?.id ?? 'new'} entry={selectedTitle} onSave={saveTitle} />
          <p role="status" className={notice ? 'mt-3 text-sm font-medium text-highlight' : 'sr-only'}>{notice}</p>
        </section>

        <div className="grid min-w-0 items-start gap-6">
          <CatalogSectionsForm sections={settings.catalogSections} titles={settings.titles} onSave={(catalogSections) => onSave({ catalogSections })} />
          <SiteIconForm icon={settings.icon} onSave={(icon) => onSave({ icon })} />
        </div>
      </div>
    </main>
  );
}
