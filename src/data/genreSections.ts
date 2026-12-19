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

function genreKey(label: string) {
  const normalized = normalizeGenre(label);
  return genreAliases.find((aliases) => aliases.includes(normalized))?.[0] ?? (normalized || label);
}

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

export function getCatalogGenreRows<T extends { id: string; genre: string }>(sections: GenreSection[], titles: T[], includeCatalogGenres: boolean) {
  const rows = sections.map((section) => ({ id: section.id, heading: section.heading, entries: getGenreEntries(section, titles) }))
    .filter(({ entries }) => entries.length > 0);
  if (!includeCatalogGenres) return rows;

  const missingGenres = new Map<string, { heading: string; entries: Map<string, T> }>();
  const configured = sections.map((section) => ({ ...section, manualIds: new Set(section.titleIds) }));

  for (const title of titles) {
    const labels = title.genre.split(/[,;/]/).map((label) => label.trim()).filter(Boolean);
    for (const label of labels.length ? labels : [title.genre.trim()]) {
      if (configured.some(({ genre, autoInclude, manualIds }) => (autoInclude || manualIds.has(title.id)) && matchesGenre(label, genre))) continue;

      const key = genreKey(label);
      let group = missingGenres.get(key);
      if (!group) {
        group = { heading: label.charAt(0).toLocaleUpperCase('es') + label.slice(1), entries: new Map() };
        missingGenres.set(key, group);
      }
      group.entries.set(title.id, title);
    }
  }

  // En las vistas completas se reutiliza el encabezado si ya hay una fila con ese nombre.
  const byHeading = new Map(rows.map((row) => [genreKey(row.heading), row]));
  for (const [key, { heading, entries }] of [...missingGenres].sort((a, b) => a[1].heading.localeCompare(b[1].heading, 'es'))) {
    const row = byHeading.get(key);
    if (row) {
      const listedIds = new Set(row.entries.map(({ id }) => id));
      row.entries.push(...[...entries.values()].filter(({ id }) => !listedIds.has(id)));
    } else rows.push({ id: `catalogo-${encodeURIComponent(key)}`, heading, entries: [...entries.values()] });
  }
  return rows;
}

export function isGenreSection(value: unknown): value is GenreSection {
  if (!value || typeof value !== 'object') return false;
  const section = value as Partial<GenreSection>;
  return typeof section.id === 'string' && section.id.length > 0
    && typeof section.heading === 'string' && section.heading.trim().length > 0 && section.heading.length <= 100
    && typeof section.genre === 'string' && section.genre.length <= maxGenreLength && Boolean(normalizeGenre(section.genre))
    && typeof section.autoInclude === 'boolean'
    && Array.isArray(section.titleIds) && section.titleIds.every((id) => typeof id === 'string' && id.length > 0);
}
