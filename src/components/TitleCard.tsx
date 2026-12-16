import { getTitlePoster, type FeaturedEntry } from '../data/featuredTitles';
import { getTitlePath } from '../data/titlePaths';

type TitleCardProps = {
  entry: FeaturedEntry;
};

export function TitleCard({ entry }: TitleCardProps) {
  return (
    <a href={getTitlePath(entry.id)} className="group block rounded-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-highlight">
      <figure>
        <img
          src={getTitlePoster(entry)}
          alt=""
          width={200}
          height={300}
          loading="lazy"
          decoding="async"
          className="aspect-[2/3] h-auto w-full rounded-lg bg-surface object-cover object-[55%_center] ring-1 ring-muted/20 group-hover:ring-highlight"
        />
        <figcaption className="mt-2 text-center text-sm font-semibold wrap-anywhere group-hover:text-highlight sm:text-base">
          {entry.title}
        </figcaption>
      </figure>
    </a>
  );
}
