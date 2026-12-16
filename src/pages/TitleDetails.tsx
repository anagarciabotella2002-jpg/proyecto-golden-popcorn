import { getTitlePoster, type CatalogTitle } from '../data/featuredTitles';

export function TitleDetails({ entry }: { entry?: CatalogTitle }) {
  const poster = entry && getTitlePoster(entry);

  return (
    <main className="mx-auto max-w-7xl px-4 pt-5 pb-10 sm:px-6 sm:pt-8 lg:px-8">
      <a href="/" className="inline-flex rounded text-sm font-semibold text-highlight underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
        ← Volver al catálogo
      </a>

      {entry ? (
        <article className="mt-5 grid items-start gap-6 rounded-3xl border border-muted/20 bg-surface p-4 sm:grid-cols-[minmax(9rem,12rem)_minmax(0,1fr)] sm:gap-8 sm:p-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
          {poster ? (
            <img src={poster} alt="" width={240} height={360} className="aspect-[2/3] h-auto w-full max-w-40 rounded-xl object-cover object-[55%_center] ring-1 ring-muted/20 sm:max-w-none" />
          ) : (
            <div className="grid aspect-[2/3] w-full max-w-40 place-items-center rounded-xl border border-dashed border-muted/35 bg-canvas p-4 text-center text-sm text-muted sm:max-w-none">
              Portada no disponible
            </div>
          )}

          <div className="min-w-0 wrap-anywhere">
            <p className="text-xs font-bold tracking-widest text-highlight uppercase">{entry.kind}</p>
            <h1 className="mt-2 text-3xl font-black tracking-tight sm:text-5xl">{entry.title}</h1>
            <p className="mt-3 text-sm text-muted sm:text-base"><span className="font-semibold text-foreground">Género:</span> {entry.genre}</p>

            <section aria-labelledby="synopsis-heading" className="mt-6 border-t border-muted/20 pt-5 sm:mt-8">
              <h2 id="synopsis-heading" className="text-xl font-bold">Sinopsis</h2>
              <p className="mt-2 max-w-prose leading-relaxed whitespace-pre-line text-muted">{entry.synopsis}</p>
            </section>
          </div>
        </article>
      ) : (
        <section className="mt-5 rounded-3xl border border-muted/20 bg-surface p-5 sm:p-8">
          <h1 className="text-3xl font-black tracking-tight">Ficha no encontrada</h1>
          <p className="mt-3 text-muted">Vuelve al catálogo o usa el buscador para encontrar otra película o serie.</p>
        </section>
      )}
    </main>
  );
}
