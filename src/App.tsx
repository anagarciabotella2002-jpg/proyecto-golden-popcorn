import { useEffect, useState } from 'react';
import defaultFavicon from '../logo/favicon.png';
import { CatalogAdminGate } from './components/admin/CatalogAdminGate';
import { CatalogGallery } from './components/CatalogGallery';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { Header } from './components/Header';
import { isTitleFeatured } from './data/featuredTitles';
import { sampleTitles } from './data/sampleTitles';
import { loadSiteSettings, saveSiteSettings, siteSettingsKey, type SiteSettings } from './data/siteSettings';
import { supabase } from './data/supabase';
import { getTitleId, titlePathPrefix } from './data/titlePaths';
import { useCatalog } from './data/useCatalog';
import { Admin } from './pages/Admin';
import { TitleDetails } from './pages/TitleDetails';

export function App() {
  const [settings, setSettings] = useState(loadSiteSettings);
  const { pathname } = window.location;
  const isAdmin = /^\/admin\/?$/.test(pathname);
  const isTitlePage = pathname === '/titulo' || pathname.startsWith(titlePathPrefix);
  const catalog = useCatalog(settings.titles, (titles) => updateSettings({ titles }));
  const titles = catalog.isDemo ? [...catalog.titles, ...sampleTitles] : catalog.titles;
  const titleId = getTitleId(pathname);
  const activeTitle = titles.find(({ id }) => id === titleId);
  const pageTitle = isTitlePage && !catalog.isLoading && !catalog.error
    ? `${activeTitle?.title ?? 'Ficha no encontrada'} | Golden Popcorn`
    : 'Golden Popcorn';

  useEffect(() => {
    document.getElementById('site-icon')?.setAttribute('href', settings.icon ?? defaultFavicon);
  }, [settings.icon]);

  useEffect(() => { document.title = pageTitle; }, [pageTitle]);

  useEffect(() => {
    function syncSettings(event: StorageEvent) {
      if (event.key === siteSettingsKey || event.key === null) setSettings(loadSiteSettings());
    }

    window.addEventListener('storage', syncSettings);
    return () => window.removeEventListener('storage', syncSettings);
  }, []);

  function updateSettings(changes: Partial<SiteSettings>) {
    const nextSettings = { ...loadSiteSettings(), ...changes };
    saveSiteSettings(nextSettings);
    setSettings(nextSettings);
  }

  const catalogStatus = (catalog.isLoading || catalog.error) && (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      {isAdmin && <a href="/" className="mb-4 inline-block text-sm font-semibold text-highlight">← Volver a la portada</a>}
      {catalog.error ? <p role="alert" className="text-muted">{catalog.error}</p> : <p role="status" className="text-muted">Cargando el catálogo…</p>}
      {catalog.error && supabase && (
        <button type="button" onClick={catalog.retry} className="mt-4 rounded-lg border border-highlight/50 px-3 py-2 text-sm font-bold text-highlight">Reintentar</button>
      )}
    </main>
  );

  if (isAdmin) {
    const panel = catalogStatus || <Admin settings={settings} titles={catalog.titles} isDemo={catalog.isDemo} onSave={updateSettings} onSaveTitle={catalog.save} onDownloadOriginal={catalog.downloadOriginal} />;
    return supabase ? <CatalogAdminGate client={supabase}>{panel}</CatalogAdminGate> : panel;
  }

  const featuredTitles = catalog.titles.filter(isTitleFeatured);

  return (
    <>
      <Header icon={settings.icon} titles={titles} isHome={!isTitlePage} isDemoCatalog={catalog.isDemo} />
      {catalogStatus || (isTitlePage ? <TitleDetails entry={activeTitle} /> : (
        <main className="mx-auto max-w-7xl px-4 pt-5 pb-10 sm:px-6 sm:pt-8 lg:px-8">
          {catalog.titles.length > 0 ? (
            <>
              {featuredTitles.length > 0 && <FeaturedCarousel titles={featuredTitles} />}
              <CatalogGallery sections={settings.catalogSections} titles={catalog.titles} />
            </>
          ) : <p className="py-4 text-muted">Aún no hay películas ni series en el catálogo.</p>}
        </main>
      ))}
    </>
  );
}
