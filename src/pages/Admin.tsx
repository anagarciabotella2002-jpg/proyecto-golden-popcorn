import { useState } from 'react';
import { CatalogSectionsForm } from '../components/admin/CatalogSectionsForm';
import { FeaturedTitleForm } from '../components/admin/FeaturedTitleForm';
import { GenreSectionsForm } from '../components/admin/GenreSectionsForm';
import { SiteIconForm } from '../components/admin/SiteIconForm';
import type { CatalogTitle, FeaturedEntry } from '../data/featuredTitles';
import type { SiteSettings } from '../data/siteSettings';
import type { TitleImageUploads } from '../data/titleImages';
import { useGenreSections } from '../data/useGenreSections';

type AdminProps = {
  settings: SiteSettings;
  titles: FeaturedEntry[];
  genreTitles: CatalogTitle[];
  isDemo: boolean;
  onSave: (changes: Partial<SiteSettings>) => void;
  onSaveTitle: (entry: FeaturedEntry, isNew: boolean, uploads?: TitleImageUploads) => Promise<void>;
  onDownloadOriginal?: (path: string) => Promise<Blob>;
};

export function Admin({ settings, titles, genreTitles, isDemo, onSave, onSaveTitle, onDownloadOriginal }: AdminProps) {
  const [selectedId, setSelectedId] = useState<string | null>(titles[0]?.id ?? null);
  const [notice, setNotice] = useState('');
  const genres = useGenreSections(settings.genreSections, (genreSections) => onSave({ genreSections }));
  const selectedTitle = titles.find(({ id }) => id === selectedId);

  function selectTitle(id: string | null) {
    setSelectedId(id);
    setNotice('');
  }

  async function saveTitle(entry: FeaturedEntry, uploads: TitleImageUploads) {
    setNotice('');
    await onSaveTitle(entry, !selectedTitle, uploads);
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
        {isDemo
          ? 'Modo de demostración: los cambios solo se guardan en este navegador.'
          : 'Las fichas, sus imágenes y las secciones por género se guardan en Supabase. Las otras secciones y el icono se guardan en este navegador.'}
      </p>

      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <section aria-labelledby="admin-titles" className="min-w-0 rounded-2xl border border-muted/20 bg-surface p-4 sm:p-6">
          <h2 id="admin-titles" className="text-xl font-bold sm:text-2xl">Películas y series</h2>
          <p className="mt-1 text-sm text-muted">Gestiona las fichas del catálogo y elige cuáles aparecen en el carrusel de Inicio.</p>
          <div className="mt-5 flex flex-wrap items-end gap-3">
            <label className="min-w-0 grow text-sm font-semibold">
              Ficha para editar
              <select
                className="mt-1 block w-full rounded-lg border border-muted/50 bg-canvas px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
                value={selectedTitle?.id ?? ''}
                onChange={(event) => selectTitle(event.currentTarget.value || null)}
              >
                <option value="">Nueva película o serie</option>
                {titles.map(({ id, title }) => <option key={id} value={id}>{title}</option>)}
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
          <FeaturedTitleForm key={selectedTitle?.id ?? 'new'} entry={selectedTitle} onSave={saveTitle} onDownloadOriginal={onDownloadOriginal} />
          <p role="status" className={notice ? 'mt-3 text-sm font-medium text-highlight' : 'sr-only'}>{notice}</p>
        </section>

        <div className="grid min-w-0 items-start gap-6">
          <section aria-labelledby="admin-genres" className="min-w-0 rounded-2xl border border-muted/20 bg-surface p-4 sm:p-6">
            <h2 id="admin-genres" className="text-xl font-bold sm:text-2xl">Secciones por género</h2>
            <p className="mt-1 text-sm text-muted">Configura los bloques por género y elige qué películas y series incluye cada uno. Por ahora no se muestran en Inicio.</p>
            {genres.isLoading ? <p role="status" className="mt-3 text-sm text-muted">Cargando secciones por género…</p> : genres.error ? (
              <>
                <p role="alert" className="mt-3 text-sm text-highlight">{genres.error}</p>
                <button type="button" onClick={genres.retry} className="mt-3 rounded-lg border border-highlight/50 px-3 py-2 text-sm font-bold text-highlight">Reintentar</button>
              </>
            ) : <GenreSectionsForm sections={genres.sections} titles={genreTitles} onSave={genres.save} onRemove={genres.remove} />}
          </section>
          <CatalogSectionsForm sections={settings.catalogSections} titles={titles} onSave={(catalogSections) => onSave({ catalogSections })} />
          <SiteIconForm icon={settings.icon} onSave={(icon) => onSave({ icon })} />
        </div>
      </div>
    </main>
  );
}
