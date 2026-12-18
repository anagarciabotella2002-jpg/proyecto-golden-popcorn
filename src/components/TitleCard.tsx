import { getTitlePoster, type CatalogTitle } from '../data/featuredTitles';
import { getTitlePath } from '../data/titlePaths';

type TitleCardProps = {
  entry: CatalogTitle;
};

export function TitleCard({ entry }: TitleCardProps) {
  const poster = getTitlePoster(entry);
  return (
    <a href={getTitlePath(entry.id)} className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
      <figure>
        {poster ? (
          <img
            src={poster} alt="" width={200} height={300} loading="lazy" decoding="async"
            className="aspect-[2/3] h-auto w-full rounded-lg bg-surface object-cover object-[55%_center] ring-1 ring-muted/20 group-hover:ring-highlight"
          />
        ) : (
          <div aria-hidden="true" className="flex aspect-[2/3] flex-col justify-end rounded-lg bg-linear-to-br from-surface via-canvas to-action/35 p-3 ring-1 ring-muted/25 group-hover:ring-highlight sm:p-4">
            <span className="mb-2 h-px w-8 bg-highlight/70" />
            <span className="text-xs font-bold tracking-wider text-highlight uppercase">{entry.kind}</span>
            <span className="mt-1 line-clamp-4 font-serif text-lg leading-tight sm:text-xl">{entry.title}</span>
          </div>
        )}
        <figcaption className="mt-2 text-center text-sm font-semibold wrap-anywhere group-hover:text-highlight sm:text-base">
          {entry.title}
        </figcaption>
      </figure>
    </a>
  );
}
