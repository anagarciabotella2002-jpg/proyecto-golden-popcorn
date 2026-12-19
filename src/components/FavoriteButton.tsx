import type { useFavorites } from '../data/useFavorites';

const actionClass = 'inline-flex min-h-11 items-center gap-2 rounded-full border border-highlight/35 bg-surface/40 px-4 text-sm font-semibold text-highlight hover:border-highlight/65 hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight disabled:opacity-60';

function Heart({ active = false }: { active?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill={active ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className="size-5 shrink-0">
      <path d="M20.9 5.7a5 5 0 0 0-7.1 0L12 7.5l-1.8-1.8a5 5 0 0 0-7.1 7.1L12 21l8.9-8.2a5 5 0 0 0 0-7.1Z" />
    </svg>
  );
}

export function FavoriteButton({ signedIn, favorites }: { signedIn: boolean; favorites: ReturnType<typeof useFavorites> }) {
  if (!signedIn) return <a href="/cuenta" className={actionClass}><Heart /> Inicia sesión para guardar</a>;

  const active = favorites.ids.length > 0;
  return (
    <div>
      {favorites.error ? (
        <button type="button" className={actionClass} onClick={favorites.retry}><Heart /> Reintentar favoritos</button>
      ) : (
        <button type="button" className={actionClass} aria-pressed={active} disabled={favorites.isLoading || favorites.isSaving} onClick={() => void favorites.toggle()}>
          <Heart active={active} /> Favorito
        </button>
      )}
      {(favorites.error || favorites.writeError) && <p role="alert" className="mt-2 text-sm text-muted">{favorites.error || favorites.writeError}</p>}
    </div>
  );
}
