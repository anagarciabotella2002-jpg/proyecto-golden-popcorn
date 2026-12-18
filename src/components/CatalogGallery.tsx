import type { CatalogSection } from '../data/catalogSections';
import type { CatalogTitle } from '../data/featuredTitles';
import { TitleCard } from './TitleCard';

type CatalogGalleryProps = {
  sections: CatalogSection[];
  titles: CatalogTitle[];
};

export function CatalogGallery({ sections, titles }: CatalogGalleryProps) {
  if (!sections.length) return null;

  return (
    <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">
      {sections.map(({ id, heading, description, titleIds }) => {
        const selectedIds = titleIds && new Set(titleIds);
        const entries = selectedIds ? titles.filter((title) => selectedIds.has(title.id)) : titles;
        if (entries.length === 0) return null;

        return (
          <section key={id} aria-labelledby={`catalog-heading-${id}`}>
            <h2 id={`catalog-heading-${id}`} className="text-xl font-bold tracking-tight wrap-anywhere sm:text-2xl">{heading}</h2>
            {description && <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted whitespace-pre-line wrap-anywhere sm:text-base">{description}</p>}
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 min-[460px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
              {entries.map((entry) => <li key={entry.id}><TitleCard entry={entry} /></li>)}
            </ul>
          </section>
        );
      })}
    </div>
  );
}
