import { lazy, Suspense, useEffect, useState } from 'react';
import defaultFavicon from '../logo/favicon.png';
import { CatalogAdminGate, isCatalogAdmin } from './components/admin/CatalogAdminGate';
import { CatalogGallery, GenreGallery } from './components/CatalogGallery';
import { FavoriteButton } from './components/FavoriteButton';
import { FeaturedCarousel } from './components/FeaturedCarousel';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { TitleWatchedAction } from './components/WatchedButton';
import { getAdminPage, getAdminTitleEditId, getAdminTitleEditPath } from './data/adminPages';
import { favoritesPath, getCatalogPage, newsPath, watchedPath } from './data/catalogPages';
import { isTitleFeatured } from './data/featuredTitles';
import { readUserProfile } from './data/profile';
import { sampleTitles } from './data/sampleTitles';
import { loadSiteSettings, saveSiteSettings, siteSettingsKey, type SiteSettings } from './data/siteSettings';
import { supabase } from './data/supabase';
import { getTitleId, titlePathPrefix } from './data/titlePaths';
import { useAccountAccessLog } from './data/useAccountAccessLog';
import { useCatalog } from './data/useCatalog';
import { useFavorites } from './data/useFavorites';
import { useGenreSections } from './data/useGenreSections';
import { useProfileAvatar } from './data/useProfileAvatar';
import { useSession } from './data/useSession';
import { Admin } from './pages/Admin';
import { Favorites } from './pages/Favorites';
import { News } from './pages/News';
import { TitleDetails } from './pages/TitleDetails';
import { Watched } from './pages/Watched';

const Account = lazy(() => import('./pages/Account').then(({ Account }) => ({ default: Account })));

export function App() {
  const [settings, setSettings] = useState(loadSiteSettings);
  const { pathname, search } = window.location;
  const adminPage = getAdminPage(pathname);
  const activeCatalogPage = getCatalogPage(pathname);
  const category = activeCatalogPage?.kind ? activeCatalogPage : undefined;
  const isNews = activeCatalogPage?.path === newsPath;
  const isAccount = /^\/cuenta\/?$/.test(pathname);
  const isFavorites = pathname.replace(/\/$/, '') === favoritesPath;
  const isWatched = pathname.replace(/\/$/, '') === watchedPath;
  const session = useSession();
  useAccountAccessLog(session?.user.id);
  const profile = readUserProfile(session?.user);
  const avatarUrl = useProfileAvatar(profile.avatarPath);
  const canAdministerCatalog = isCatalogAdmin(session);
  const isTitlePage = pathname === '/titulo' || pathname.startsWith(titlePathPrefix);
  const catalog = useCatalog(settings.titles, (titles) => updateSettings({ titles }), !adminPage && !isAccount);
  const usesGenres = adminPage ? adminPage.id === 'genres' : !isAccount && !isTitlePage && !isFavorites && !isWatched && !isNews;
  const genres = useGenreSections(settings.genreSections, (genreSections) => updateSettings({ genreSections }), usesGenres);
  const titles = catalog.isDemo ? [...catalog.titles, ...sampleTitles] : catalog.titles;
  const categoryTitles = category ? titles.filter(({ kind }) => kind === category.kind) : titles;
  const categoryLabel = category?.label.toLowerCase();
  const titleId = getTitleId(pathname);
  const activeTitle = titles.find(({ id }) => id === titleId);
  const favorites = useFavorites(isFavorites || activeTitle ? session?.user.id : undefined, activeTitle?.id);
  const editHref = canAdministerCatalog && activeTitle && catalog.titles.some(({ id }) => id === activeTitle.id)
    ? getAdminTitleEditPath(activeTitle.id) : undefined;
  const pageTitle = isTitlePage && !catalog.isLoading && !catalog.error
    ? `${activeTitle?.title ?? 'Ficha no encontrada'} | Golden Popcorn`
    : isWatched ? 'Vistos | Golden Popcorn' : isAccount ? 'Mi cuenta | Golden Popcorn' : isFavorites ? 'Favoritos | Golden Popcorn' : adminPage ? `${adminPage.label} · Administración | Golden Popcorn`
      : activeCatalogPage && activeCatalogPage.path !== '/' ? `${activeCatalogPage.label} | Golden Popcorn` : 'Golden Popcorn';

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
      {adminPage && <a href="/" className="mb-4 inline-block text-sm font-semibold text-highlight">← Volver a la portada</a>}
      {catalog.error ? <p role="alert" className="text-muted">{catalog.error}</p> : <p role="status" className="text-muted">Cargando el catálogo…</p>}
      {catalog.error && supabase && (
        <button type="button" onClick={catalog.retry} className="mt-4 rounded-lg border border-highlight/50 px-3 py-2 text-sm font-bold text-highlight">Reintentar</button>
      )}
    </main>
  );

  const featuredTitles = catalog.titles.filter((entry) => (!category || entry.kind === category.kind) && isTitleFeatured(entry));
  const favoriteAction = activeTitle && supabase && session !== undefined && <FavoriteButton signedIn={Boolean(session)} favorites={favorites} />;
  const watchedAction = activeTitle && supabase && !catalog.isDemo && session && (
    <TitleWatchedAction key={`${session.user.id}:${activeTitle.id}`} client={supabase} userId={session.user.id} titleId={activeTitle.id} />
  );
  const catalogPage = isNews ? (
    <News titles={catalog.titles} isDemo={catalog.isDemo} isLoading={catalog.isLoading} error={catalog.error} onRetry={supabase ? catalog.retry : undefined} />
  ) : catalogStatus || (isTitlePage ? <TitleDetails entry={activeTitle} editHref={editHref} favoriteAction={favoriteAction} watchedAction={watchedAction} /> : (
    <main className="mx-auto max-w-7xl px-4 pt-5 pb-10 sm:px-6 sm:pt-8 lg:px-8">
      {categoryTitles.length > 0 ? (
        <>
          {featuredTitles.length > 0 && <FeaturedCarousel titles={featuredTitles} />}
          {!genres.isLoading && <GenreGallery sections={genres.sections} titles={categoryTitles} includeCatalogGenres={Boolean(category)} />}
          {!category && <CatalogGallery sections={settings.catalogSections} titles={catalog.titles} />}
        </>
      ) : <p className="py-4 text-muted">Aún no hay {categoryLabel ?? 'películas ni series'} en el catálogo.</p>}
    </main>
  ));

  return (
    <div className="flex min-h-dvh flex-col">
      <Header icon={settings.icon} titles={categoryTitles} activeCatalogPage={activeCatalogPage} isDemoCatalog={catalog.isDemo} hasSession={Boolean(session)} profileName={profile.name} avatarUrl={avatarUrl} showAdmin={canAdministerCatalog} isAccount={isAccount} isFavorites={isFavorites} isWatched={isWatched} />
      <div className="grow">
        {isAccount ? (
          <Suspense fallback={<main className="mx-auto max-w-xl px-4 py-8"><p role="status" className="text-muted">Cargando mi cuenta…</p></main>}>
            <Account session={session} profile={profile} avatarUrl={avatarUrl} />
          </Suspense>
        ) : isFavorites ? <Favorites session={session} catalog={catalog} favorites={favorites} /> : isWatched ? <Watched session={session} catalog={catalog} /> : adminPage ? (
          <CatalogAdminGate session={session}>
            {(adminPage.id !== 'users' && catalogStatus) || <Admin page={adminPage} editTitleId={getAdminTitleEditId(search)} settings={settings} titles={catalog.titles} genreTitles={titles} genres={genres} isDemo={catalog.isDemo} onSave={updateSettings} onSaveTitle={catalog.save} onRemoveTitle={catalog.remove} onImportTitles={catalog.importTitles} onDownloadOriginal={catalog.downloadOriginal} />}
          </CatalogAdminGate>
        ) : catalogPage}
      </div>
      <Footer activeCatalogPage={activeCatalogPage} />
    </div>
  );
}
