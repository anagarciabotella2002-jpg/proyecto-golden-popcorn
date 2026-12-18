import { useId, useState } from 'react';
import { getFeaturedBackdrop, type FeaturedEntry } from '../data/featuredTitles';

type FeaturedTitleProps = {
  entry: FeaturedEntry;
  titleHeading: 'h1' | 'h2';
  onSynopsisToggle: (isOpen: boolean) => void;
};

export function FeaturedTitle({ entry, titleHeading: Heading, onSynopsisToggle }: FeaturedTitleProps) {
  const [isSynopsisOpen, setIsSynopsisOpen] = useState(false);
  const synopsisId = useId();
  const artwork = getFeaturedBackdrop(entry)?.src ?? entry.posterUrl;

  function toggleSynopsis() {
    const nextOpen = !isSynopsisOpen;
    setIsSynopsisOpen(nextOpen);
    onSynopsisToggle(nextOpen);
  }

  return (
    <div className="bg-linear-to-br from-surface via-canvas to-surface">
      <div className="grid md:min-h-104 md:grid-cols-[minmax(0,0.78fr)_minmax(0,1.22fr)] lg:min-h-118">
        <div className="grid min-w-0 place-items-center px-4 pt-5 sm:px-7 md:col-start-2 md:row-start-1 md:py-7 md:pr-6 md:pl-0 lg:pr-8">
          <div className="relative aspect-[19/10] w-full overflow-hidden rounded-xl bg-canvas ring-1 ring-highlight/30">
            {artwork && <img src={artwork} alt="" className="absolute inset-0 size-full object-cover" />}
          </div>
        </div>

        <div className="flex min-h-56 min-w-0 items-center px-5 py-6 sm:px-9 sm:py-9 md:col-start-1 md:row-start-1 lg:px-14 lg:py-12">
          <div className="max-w-lg wrap-anywhere">
            <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-widest text-highlight uppercase">
              <span aria-hidden="true" className="h-px w-5 bg-highlight" />
              En portada
            </p>
            <Heading className="line-clamp-2 font-serif text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[1.05] font-bold tracking-tight">
              {entry.title}
            </Heading>
            <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-muted">
              <span>{entry.kind}</span>
              <span aria-hidden="true">·</span>
              <span>{entry.genre}</span>
            </p>
            <button
              type="button"
              aria-expanded={isSynopsisOpen}
              aria-controls={synopsisId}
              onClick={toggleSynopsis}
              className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-lg bg-action px-4 py-2 text-sm font-bold text-foreground hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight"
            >
              {isSynopsisOpen ? 'Ocultar sinopsis' : 'Ver sinopsis'}
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={`size-4 ${isSynopsisOpen ? 'rotate-180' : ''}`}>
                <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <p id={synopsisId} hidden={!isSynopsisOpen} className="mt-4 border-l border-highlight/50 pl-4 text-sm leading-relaxed wrap-anywhere whitespace-pre-line text-muted">
              {entry.teaser}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
