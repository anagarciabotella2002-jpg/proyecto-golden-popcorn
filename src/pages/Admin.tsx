import { useEffect, useRef, useState } from 'react';
import { AdminTitleList } from '../components/admin/AdminTitleList';
import { AdminUsers } from '../components/admin/AdminUsers';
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
  onRemoveTitle: (id: string) => Promise<void>;
  onImportTitles: (entries: FeaturedEntry[]) => Promise<Map<string, string>>;
  onDownloadOriginal?: (path: string) => Promise<Blob>;
};

const panelClass = 'min-w-0 rounded-2xl border border-muted/20 bg-surface p-4 sm:p-6';

function TitleEditor({ titles, editTitleId, onSaveTitle, onRemoveTitle, onDownloadOriginal }: Pick<AdminProps, 'titles' | 'editTitleId' | 'onSaveTitle' | 'onRemoveTitle' | 'onDownloadOriginal'>) {
  // undefined muestra el listado; null abre una ficha nueva.
  const [selectedId, setSelectedId] = useState<string | null | undefined>(editTitleId);
  const [notice, setNotice] = useState('');
  const [removeError, setRemoveError] = useState('');
  const [removingId, setRemovingId] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const selectedTitle = titles.find(({ id }) => id === selectedId);
  const editor = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const focusListOnReturn = useRef(false);

  useEffect(() => {
    if (selectedId !== undefined) editor.current?.focus();
    else if (focusListOnReturn.current) {
      focusListOnReturn.current = false;
      list.current?.focus();
    }
  }, [selectedId]);

  function selectTitle(id?: string | null) {
    focusListOnReturn.current = id === undefined;
    setSelectedId(id);
    setNotice('');
    setRemoveError('');
  }

  async function saveTitle(entry: FeaturedEntry, uploads: TitleImageUploads) {
    setNotice('');
    setIsSaving(true);
    try {
      await onSaveTitle(entry, selectedId === null, uploads);
      setSelectedId(entry.id);
      setNotice(entry.featured ? 'Ficha guardada y destacada en el carrusel.' : 'Ficha guardada en el catálogo.');
    } finally {
      setIsSaving(false);
    }
  }

  async function removeTitle({ id, title }: CatalogTitle) {
    if (removingId !== null || !window.confirm(`¿Eliminar «${title}» del catálogo? Esta acción no se puede deshacer.`)) return;
    setNotice('');
    setRemoveError('');
    setRemovingId(id);
    try {
      await onRemoveTitle(id);
      setNotice(`Se eliminó «${title}» del catálogo.`);
    } catch (reason) {
      setRemoveError(reason instanceof Error ? reason.message : 'No se pudo eliminar la ficha. Inténtalo de nuevo.');
    } finally {
      setRemovingId(null);
      list.current?.focus();
    }
  }

  const status = <p role="status" className={notice ? 'mt-3 text-sm font-medium text-highlight' : 'sr-only'}>{notice}</p>;

  return (
    <section aria-labelledby="admin-titles" className={panelClass}>
      <h2 id="admin-titles" className="text-xl font-bold sm:text-2xl">Películas y series</h2>
      <p className="mt-1 text-sm text-muted">Gestiona las fichas del catálogo y elige cuáles aparecen en el carrusel de Inicio.</p>
      <div ref={list} hidden={selectedId !== undefined} tabIndex={-1} role="region" aria-label="Listado de fichas" className="rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
        {selectedId === undefined && status}
        {removeError && <p role="alert" className="mt-3 text-sm font-medium text-highlight">{removeError}</p>}
        <AdminTitleList titles={titles} onEdit={selectTitle} onNew={() => selectTitle(null)} onRemove={(entry) => void removeTitle(entry)} removingId={removingId} />
      </div>
      {selectedId !== undefined && (
        <div ref={editor} tabIndex={-1} role="region" aria-label="Editor de fichas" className="mt-4 rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
          <button type="button" disabled={isSaving} onClick={() => selectTitle()} className="min-h-11 rounded-lg border border-highlight/50 px-3 text-sm font-bold text-highlight hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60">
            Volver al listado
          </button>
          {selectedId !== null && !selectedTitle ? (
            <p role="alert" className="mt-5 text-sm text-muted">No se encontró la ficha solicitada. Vuelve al listado para elegir otra.</p>
          ) : (
            <FeaturedTitleForm key={selectedTitle?.id ?? 'new'} entry={selectedTitle} onSave={saveTitle} onDownloadOriginal={onDownloadOriginal} />
          )}
          {status}
        </div>
      )}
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

export function Admin({ page, editTitleId, settings, titles, genreTitles, genres, isDemo, onSave, onSaveTitle, onRemoveTitle, onImportTitles, onDownloadOriginal }: AdminProps) {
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
          <TitleEditor titles={titles} editTitleId={editTitleId} onSaveTitle={onSaveTitle} onRemoveTitle={onRemoveTitle} onDownloadOriginal={onDownloadOriginal} />
        ) : page.id === 'import' ? (
          <CatalogCsvImport titles={genreTitles} onImport={onImportTitles} className={panelClass} />
        ) : page.id === 'genres' ? (
          <div className="grid items-start gap-5 lg:grid-cols-2">
            <GenreEditor genres={genres} genreTitles={genreTitles} />
            <CatalogSectionsForm sections={settings.catalogSections} titles={titles} onSave={(catalogSections) => onSave({ catalogSections })} />
          </div>
        ) : page.id === 'users' ? <AdminUsers className={panelClass} /> : (
          <SiteIconForm icon={settings.icon} onSave={(icon) => onSave({ icon })} />
        )}
      </div>
    </main>
  );
}
