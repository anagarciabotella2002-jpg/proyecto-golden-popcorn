import type { CatalogSection } from '../data/catalogSections';
import { titleKinds, type CatalogTitle } from '../data/featuredTitles';
import { getGenreEntries, type GenreSection } from '../data/genreSections';
import { TitleCard } from './TitleCard';

type CatalogGalleryProps = {
  sections: CatalogSection[];
  titles: CatalogTitle[];
};

function TitleGrid({ entries }: { entries: CatalogTitle[] }) {
  return (
    <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-6 min-[460px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6">
      {entries.map((entry) => <li key={entry.id}><TitleCard entry={entry} /></li>)}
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
          {titleKinds.map((kind) => {
            const group = entries.filter((entry) => entry.kind === kind);
            if (!group.length) return null;
            return (
              <div key={kind} className="mt-4">
                <h3 className="text-sm font-semibold text-muted">{kind === 'Película' ? 'Películas' : 'Series'}</h3>
                <TitleGrid entries={group} />
              </div>
            );
          })}
        </section>
      ))}
    </div>
  );
}

export function CatalogGallery({ sections, titles }: CatalogGalleryProps) {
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
