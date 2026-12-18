import type { CatalogSection } from '../data/catalogSections';
import type { CatalogTitle } from '../data/featuredTitles';
import { getGenreEntries, type GenreSection } from '../data/genreSections';
import { TitleCard } from './TitleCard';

type CatalogGalleryProps = {
  sections: CatalogSection[];
  titles: CatalogTitle[];
};

function TitleGrid({ entries, horizontal = false }: { entries: CatalogTitle[]; horizontal?: boolean }) {
  const layout = horizontal
    ? '-mx-2 mt-2 grid auto-cols-[clamp(7.5rem,42%,11rem)] snap-x snap-proximity grid-flow-col gap-4 overflow-x-auto scroll-px-2 px-2 pt-2 pb-3 sm:auto-cols-[clamp(9rem,20%,11rem)]'
    : 'mt-4 grid grid-cols-2 gap-x-4 gap-y-6 min-[460px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6';

  return (
    <ul className={layout}>
      {entries.map((entry) => <li key={entry.id} className={horizontal ? 'min-w-0 snap-start' : undefined}><TitleCard entry={entry} /></li>)}
    </ul>
  );
}

export function GenreGallery({ sections, titles }: { sections: GenreSection[]; titles: CatalogTitle[] }) {
  const populated = sections.map((section) => ({ ...section, entries: getGenreEntries(section, titles) }))
    .filter(({ entries }) => entries.length > 0);
  if (!populated.length) return null;

  return (
    <div className="mt-8 space-y-8 sm:mt-10 sm:space-y-10">
      <nav aria-label="Explorar por género" className="flex flex-wrap items-center gap-2">
        {populated.map(({ id, heading }) => (
          <a key={id} href={`#genero-${id}`} className="rounded-full border border-highlight/35 px-3 py-2 text-sm font-semibold text-highlight wrap-anywhere hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2">{heading}</a>
        ))}
      </nav>
      {populated.map(({ id, heading, entries }) => (
        <section key={id} aria-labelledby={`genero-${id}`} className="border-t border-muted/20 pt-5 sm:pt-6">
          <h2 id={`genero-${id}`} className="scroll-mt-24 text-xl font-bold tracking-tight wrap-anywhere sm:text-2xl">{heading}</h2>
          <TitleGrid entries={entries} horizontal />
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
            <TitleGrid entries={entries} />
          </section>
        );
      })}
    </div>
  );
}
