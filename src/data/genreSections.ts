export type GenreSection = {
  id: string;
  heading: string;
  genre: string;
  autoInclude: boolean;
  titleIds: string[];
};

export const maxGenreLength = 80;

// Los mismos identificadores que en la migración de secciones por género.
export const defaultGenreSections: GenreSection[] = [
  'Comedia', 'Thriller', 'Ciencia ficción', 'Drama', 'Animación', 'Terror',
].map((genre, index) => ({
  id: `173c16f6-2a1b-47b6-a688-102befc1540${index + 1}`,
  heading: genre, genre, autoInclude: true, titleIds: [],
}));

function normalizeGenre(value: string) {
  return value.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '')
    .replace(/[^\p{L}\p{N}]+/gu, ' ').trim();
}

const genreAliases = [
  ['thriller', 'suspense', 'suspenso'],
  ['ciencia ficcion', 'sci fi', 'science fiction'],
];

export function matchesGenre(titleGenre: string, sectionGenre: string) {
  const term = normalizeGenre(sectionGenre);
  if (!term) return false;
  const title = ` ${normalizeGenre(titleGenre)} `;
  return (genreAliases.find((aliases) => aliases.includes(term)) ?? [term])
    .some((alias) => title.includes(` ${alias} `));
}

export function getGenreEntries<T extends { id: string; genre: string }>(section: GenreSection, titles: T[]) {
  const manualIds = new Set(section.titleIds);
  return titles.filter(({ id, genre }) => manualIds.has(id) || (section.autoInclude && matchesGenre(genre, section.genre)));
}

export function isGenreSection(value: unknown): value is GenreSection {
  if (!value || typeof value !== 'object') return false;
  const section = value as Partial<GenreSection>;
  return typeof section.id === 'string' && section.id.length > 0
    && typeof section.heading === 'string' && section.heading.trim().length > 0 && section.heading.length <= 100
    && typeof section.genre === 'string' && section.genre.length <= maxGenreLength && Boolean(normalizeGenre(section.genre))
    && typeof section.autoInclude === 'boolean'
    && Array.isArray(section.titleIds) && section.titleIds.every((id) => typeof id === 'string' && id.length > 0)
    && (section.autoInclude || section.titleIds.length > 0);
}
