export type CatalogSection = {
  id: string;
  heading: string;
  description: string;
  titleIds: string[] | null; // null incluye todo el catálogo, también las fichas nuevas.
};

export const maxSectionHeadingLength = 100;
export const maxSectionDescriptionLength = 400;

export const defaultCatalogSections: CatalogSection[] = [
  { id: 'catalog', heading: 'Películas y series', description: '', titleIds: null },
];

export function isCatalogSection(value: unknown): value is CatalogSection {
  if (!value || typeof value !== 'object') return false;

  const section = value as Partial<CatalogSection>;
  return typeof section.id === 'string' && section.id.length > 0
    && typeof section.heading === 'string' && section.heading.trim().length > 0
    && section.heading.length <= maxSectionHeadingLength
    && typeof section.description === 'string' && section.description.length <= maxSectionDescriptionLength
    && (section.titleIds === null || (Array.isArray(section.titleIds) && section.titleIds.length > 0
      && section.titleIds.every((id) => typeof id === 'string' && id.length > 0)
      && new Set(section.titleIds).size === section.titleIds.length));
}
