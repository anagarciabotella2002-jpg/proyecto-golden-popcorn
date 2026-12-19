import { useEffect, useRef, useState } from 'react';
import { AdminTitlePicker } from '../components/admin/AdminTitlePicker';
import { CatalogCsvImport } from '../components/admin/CatalogCsvImport';
import { CatalogSectionsForm } from '../components/admin/CatalogSectionsForm';
import { FeaturedTitleForm } from '../components/admin/FeaturedTitleForm';
import { GenreSectionsForm } from '../components/admin/GenreSectionsForm';
import { SiteIconForm } from '../components/admin/SiteIconForm';
import { adminPages, type AdminPage } from '../data/adminPages';
import type { CatalogTitle, FeaturedEntry } from '../data/featuredTitles';
import type { SiteSettings } from '../data/siteSettings';
import type { TitleImageUploads } from '../data/titleImages';
import type { useGenreSections } from '../data/useGenreSections';

type AdminProps = {
  page: AdminPage;
  editTitleId?: string;
  settings: SiteSettings;
  titles: FeaturedEntry[];
  genreTitles: CatalogTitle[];
  genres: ReturnType<typeof useGenreSections>;
  isDemo: boolean;
  onSave: (changes: Partial<SiteSettings>) => void;
  onSaveTitle: (entry: FeaturedEntry, isNew: boolean, uploads?: TitleImageUploads) => Promise<void>;
  onImportTitles: (entries: FeaturedEntry[]) => Promise<Map<string, string>>;
  onDownloadOriginal?: (path: string) => Promise<Blob>;
};

const panelClass = 'min-w-0 rounded-2xl border border-muted/20 bg-surface p-4 sm:p-6';

function TitleEditor({ titles, editTitleId, onSaveTitle, onDownloadOriginal }: Pick<AdminProps, 'titles' | 'editTitleId' | 'onSaveTitle' | 'onDownloadOriginal'>) {
  const [selectedId, setSelectedId] = useState<string | null>(editTitleId ?? titles[0]?.id ?? null);
  const [notice, setNotice] = useState('');
  const selectedTitle = titles.find(({ id }) => id === selectedId);
  const editor = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editTitleId) editor.current?.focus();
  }, [editTitleId]);

  function selectTitle(id: string | null) {
    setSelectedId(id);
    setNotice('');
    editor.current?.focus();
  }

  async function saveTitle(entry: FeaturedEntry, uploads: TitleImageUploads) {
    setNotice('');
    await onSaveTitle(entry, !selectedTitle, uploads);
    setSelectedId(entry.id);
    setNotice(entry.featured ? 'Ficha guardada y destacada en el carrusel.' : 'Ficha guardada en el catálogo.');
  }

  return (
    <section aria-labelledby="admin-titles" className={panelClass}>
      <h2 id="admin-titles" className="text-xl font-bold sm:text-2xl">Películas y series</h2>
      <p className="mt-1 text-sm text-muted">Gestiona las fichas del catálogo y elige cuáles aparecen en el carrusel de Inicio.</p>
      <AdminTitlePicker titles={titles} selectedId={selectedTitle?.id} onSelect={selectTitle} />
      {selectedId !== null && !selectedTitle ? (
        <p role="alert" className="mt-5 text-sm text-muted">No se encontró la ficha solicitada. Elige otra ficha para editar.</p>
      ) : (
        <div ref={editor} tabIndex={-1} role="region" aria-label="Editor de fichas" className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
          <FeaturedTitleForm key={selectedTitle?.id ?? 'new'} entry={selectedTitle} onSave={saveTitle} onDownloadOriginal={onDownloadOriginal} />
        </div>
      )}
      <p role="status" className={notice ? 'mt-3 text-sm font-medium text-highlight' : 'sr-only'}>{notice}</p>
    </section>
  );
}

function GenreEditor({ genres, genreTitles }: Pick<AdminProps, 'genres' | 'genreTitles'>) {
  return (
    <section aria-labelledby="admin-genres" className={panelClass}>
      <h2 id="admin-genres" className="text-xl font-bold sm:text-2xl">Secciones por género</h2>
      <p className="mt-1 text-sm text-muted">Crea géneros y asocia películas y series cuando quieras. Los géneros con fichas se muestran debajo del carrusel de Inicio.</p>
      {genres.isLoading ? <p role="status" className="mt-3 text-sm text-muted">Cargando secciones por género…</p> : genres.error ? (
        <>
          <p role="alert" className="mt-3 text-sm text-highlight">{genres.error}</p>
          <button type="button" onClick={genres.retry} className="mt-3 rounded-lg border border-highlight/50 px-3 py-2 text-sm font-bold text-highlight">Reintentar</button>
        </>
      ) : <GenreSectionsForm sections={genres.sections} titles={genreTitles} onSave={genres.save} onRemove={genres.remove} />}
    </section>
  );
}

export function Admin({ page, editTitleId, settings, titles, genreTitles, genres, isDemo, onSave, onSaveTitle, onImportTitles, onDownloadOriginal }: AdminProps) {
  return (
    <main className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <a href="/" className="inline-flex rounded text-sm font-semibold text-highlight underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
        ← Volver a la portada
      </a>
      <h1 className="mt-5 text-3xl font-black tracking-tight sm:text-5xl">Administración</h1>
      {isDemo && <p className="mt-3 text-sm text-muted">Modo de demostración: los cambios solo se guardan en este navegador.</p>}
      <nav aria-label="Apartados de administración" className="mt-5 flex flex-wrap gap-2 border-b border-muted/20 pb-4">
        {adminPages.map(({ id, path, label }) => (
          <a
            key={id} href={path} aria-current={page.id === id ? 'page' : undefined}
            className="inline-flex min-h-11 items-center rounded-lg border border-transparent px-3 text-sm font-semibold text-muted hover:bg-surface hover:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight aria-[current=page]:border-highlight/35 aria-[current=page]:bg-surface aria-[current=page]:text-highlight"
          >
            {label}
          </a>
        ))}
      </nav>
      <div className="mt-5">
        {page.id === 'titles' ? (
          <TitleEditor titles={titles} editTitleId={editTitleId} onSaveTitle={onSaveTitle} onDownloadOriginal={onDownloadOriginal} />
        ) : page.id === 'import' ? (
          <CatalogCsvImport titles={genreTitles} onImport={onImportTitles} className={panelClass} />
        ) : page.id === 'genres' ? (
          <div className="grid items-start gap-5 lg:grid-cols-2">
            <GenreEditor genres={genres} genreTitles={genreTitles} />
            <CatalogSectionsForm sections={settings.catalogSections} titles={titles} onSave={(catalogSections) => onSave({ catalogSections })} />
          </div>
        ) : (
          <SiteIconForm icon={settings.icon} onSave={(icon) => onSave({ icon })} />
        )}
      </div>
    </main>
  );
}
