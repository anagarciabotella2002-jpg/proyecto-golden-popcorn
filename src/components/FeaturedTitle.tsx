import { getFeaturedBackdrop, type FeaturedEntry } from '../data/featuredTitles';

type FeaturedTitleProps = {
  entry: FeaturedEntry;
  onSynopsisToggle: (isOpen: boolean) => void;
};

export function FeaturedTitle({ entry, onSynopsisToggle }: FeaturedTitleProps) {
  const backdrop = getFeaturedBackdrop(entry);

  return (
    <div className="relative isolate overflow-hidden bg-surface">
      <img
        src={backdrop?.src}
        alt=""
        width={backdrop?.width}
        height={backdrop?.height}
        className="absolute inset-0 -z-20 h-full w-full object-cover object-[55%_center] sm:object-[center_35%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(180deg,transparent,rgba(19,13,17,.24)_23%,rgba(19,13,17,.89)_46%,#130d11_82%)] sm:bg-[linear-gradient(90deg,#130d11,rgba(19,13,17,.96)_28%,rgba(19,13,17,.65)_55%,rgba(19,13,17,.08))]"
      />

      <div className="flex min-h-120 items-end px-5 pt-36 pb-7 sm:min-h-112 sm:items-center sm:px-10 sm:py-12 lg:min-h-122 lg:px-14">
        <div className="max-w-md wrap-anywhere">
          <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold tracking-widest text-highlight uppercase">
            <span aria-hidden="true" className="h-px w-5 bg-highlight" />
            En portada
          </p>
          <h1 className="text-4xl leading-none font-black tracking-tighter sm:text-6xl lg:text-7xl">
            {entry.title}
          </h1>
          <p className="mt-3 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm font-semibold text-muted">
            <span>{entry.kind}</span>
            <span aria-hidden="true">·</span>
            <span>{entry.genre}</span>
          </p>
          <p className="mt-4 leading-relaxed text-foreground sm:text-lg">{entry.teaser}</p>

          <details
            className="group mt-5"
            onToggle={(event) => onSynopsisToggle(event.currentTarget.open)}
          >
            <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-2 rounded-lg bg-action px-4 py-2 text-sm font-bold text-foreground hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight [&::-webkit-details-marker]:hidden">
              <span className="group-open:hidden">Ver sinopsis</span>
              <span className="hidden group-open:inline">Ocultar sinopsis</span>
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="size-4 group-open:rotate-180">
                <path d="m6 9 6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </summary>
            <p className="mt-4 border-l border-highlight/50 pl-4 text-sm leading-relaxed text-muted">
              {entry.synopsis}
            </p>
          </details>
        </div>
      </div>
    </div>
  );
}
