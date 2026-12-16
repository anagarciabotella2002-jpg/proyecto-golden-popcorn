import { useEffect, useState } from 'react';
import defaultFavicon from '../logo/favicon.png';
import { CatalogGallery } from './components/CatalogGallery';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { Header } from './components/Header';
import { sampleTitles } from './data/sampleTitles';
import { loadSiteSettings, saveSiteSettings, siteSettingsKey, type SiteSettings } from './data/siteSettings';
import { getTitleId, titlePathPrefix } from './data/titlePaths';
import { Admin } from './pages/Admin';
import { TitleDetails } from './pages/TitleDetails';

export function App() {
  const [settings, setSettings] = useState(loadSiteSettings);
  const { pathname } = window.location;
  const isAdmin = /^\/admin\/?$/.test(pathname);
  const isTitlePage = pathname === '/titulo' || pathname.startsWith(titlePathPrefix);
  const titles = [...settings.titles, ...sampleTitles];
  const titleId = getTitleId(pathname);
  const activeTitle = titles.find(({ id }) => id === titleId);
  const pageTitle = isTitlePage ? `${activeTitle?.title ?? 'Ficha no encontrada'} | Golden Popcorn` : 'Golden Popcorn';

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

  if (isAdmin) return <Admin settings={settings} onSave={updateSettings} />;

  return (
    <>
      <Header icon={settings.icon} titles={titles} isHome={!isTitlePage} />
      {isTitlePage ? <TitleDetails entry={activeTitle} /> : (
        <main className="mx-auto max-w-7xl px-4 pt-5 pb-10 sm:px-6 sm:pt-8 lg:px-8">
          <FeaturedCarousel titles={settings.titles} />
          <CatalogGallery sections={settings.catalogSections} titles={settings.titles} />
        </main>
      )}
    </>
  );
}
