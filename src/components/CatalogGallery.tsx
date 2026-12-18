import type { CatalogSection } from '../data/catalogSections';
import type { CatalogTitle } from '../data/featuredTitles';
import { getGenreEntries, type GenreSection } from '../data/genreSections';
import { HorizontalTitleList } from './HorizontalTitleList';
import { TitleCard } from './TitleCard';

type CatalogGalleryProps = {
  sections: CatalogSection[];
  titles: CatalogTitle[];
};

function TitleRow({ entries, labelledBy }: { entries: CatalogTitle[]; labelledBy: string }) {
  return (
    <HorizontalTitleList labelledBy={labelledBy} className="-mx-2 mt-2 grid auto-cols-[clamp(7.5rem,42%,11rem)] grid-flow-col gap-4 px-2 py-2 sm:auto-cols-[clamp(9rem,20%,11rem)]">
      {entries.map((entry) => <li key={entry.id} className="min-w-0"><TitleCard entry={entry} /></li>)}
    </HorizontalTitleList>
  );
}

export function GenreGallery({ sections, titles, remainingHeading }: { sections: GenreSection[]; titles: CatalogTitle[]; remainingHeading?: string }) {
  const populated = sections.map((section) => ({ id: section.id, heading: section.heading, entries: getGenreEntries(section, titles) }))
    .filter(({ entries }) => entries.length > 0);
  if (remainingHeading) {
    const listedIds = new Set(populated.flatMap(({ entries }) => entries.map(({ id }) => id)));
    const remaining = titles.filter(({ id }) => !listedIds.has(id));
    if (remaining.length > 0) populated.push({ id: 'otros-titulos', heading: remainingHeading, entries: remaining });
  }
  if (!populated.length) return null;

  return (
    <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">
      {populated.map(({ id, heading, entries }) => (
        <section key={id} aria-labelledby={`genero-${id}`} className="border-t border-muted/20 pt-5 sm:pt-6">
          <h2 id={`genero-${id}`} className="text-xl font-bold tracking-tight wrap-anywhere sm:text-2xl">{heading}</h2>
          <TitleRow entries={entries} labelledBy={`genero-${id}`} />
        </section>
      ))}
    </div>
  );
}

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
            <TitleRow entries={entries} labelledBy={`catalog-heading-${id}`} />
          </section>
        );
      })}
    </div>
  );
}
