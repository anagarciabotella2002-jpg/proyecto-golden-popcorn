import { isCatalogSection, type CatalogSection } from './catalogSections';
import { featuredTitles, getFeaturedBackdrop, titleKinds, type FeaturedEntry } from './featuredTitles';
import { defaultGenreSections, isGenreSection, type GenreSection } from './genreSections';
import { isTitleImageData } from './titleImages';
import { isDirector, isLetterboxdRating, isReleaseYear } from './titleMetadata';
import { isTitleReleaseList } from './titleReleases';

export type SiteSettings = {
  titles: FeaturedEntry[];
  catalogSections: CatalogSection[];
  genreSections: GenreSection[];
  icon: string | null;
};

export const siteSettingsKey = 'golden-popcorn:site-settings:v1';
export const maxIconBytes = 512 * 1024;

function isTitleImageSource(value: string) {
  if (value.startsWith('data:')) return isTitleImageData(value);

  // Mantiene las imágenes por URL guardadas con la versión anterior del panel.
  try {
    const { protocol } = new URL(value);
    return protocol === 'https:' || protocol === 'http:';
  } catch {
    return false;
  }
}

export function isSiteIcon(value: unknown): value is string {
  return typeof value === 'string'
    && value.length <= Math.ceil(maxIconBytes / 3) * 4 + 32
    && /^data:image\/(png|jpeg|webp);base64,[a-z\d+/]+=*$/i.test(value);
}

function isOptionalDetailList(value: unknown) {
  return value === undefined || (Array.isArray(value) && value.every((item) => typeof item === 'string' && item.trim().length > 0));
}

function isFeaturedEntry(value: unknown): value is FeaturedEntry {
  if (!value || typeof value !== 'object') return false;

  const entry = value as Partial<FeaturedEntry>;
  return typeof entry.id === 'string' && entry.id.length > 0
    && typeof entry.title === 'string' && entry.title.trim().length > 0
    && entry.kind !== undefined && titleKinds.includes(entry.kind)
    && typeof entry.genre === 'string' && entry.genre.trim().length > 0
    && typeof entry.teaser === 'string' && entry.teaser.trim().length > 0
    && typeof entry.synopsis === 'string' && entry.synopsis.trim().length > 0
    && (entry.director == null || isDirector(entry.director))
    && (entry.releaseYear == null || isReleaseYear(entry.releaseYear))
    && (entry.releaseEvents === undefined || isTitleReleaseList(entry.releaseEvents))
    && (entry.letterboxdRating == null || isLetterboxdRating(entry.letterboxdRating))
    && (entry.featured === undefined || typeof entry.featured === 'boolean')
    && isOptionalDetailList(entry.castMembers) && isOptionalDetailList(entry.watchPlatforms)
    && (entry.imageUrl == null || (typeof entry.imageUrl === 'string' && isTitleImageSource(entry.imageUrl)))
    && (entry.posterUrl === undefined || (typeof entry.posterUrl === 'string' && isTitleImageData(entry.posterUrl)))
    && (entry.featured !== true || Boolean(entry.posterUrl || getFeaturedBackdrop({ id: entry.id, imageUrl: entry.imageUrl })));
}

export function loadSiteSettings(): SiteSettings {
  try {
    const saved = window.localStorage.getItem(siteSettingsKey);
    if (saved) {
      const { titles, icon, catalogSections, genreSections } = JSON.parse(saved);
      if (Array.isArray(titles) && titles.every(isFeaturedEntry)
        && new Set(titles.map(({ id }) => id)).size === titles.length
        && (icon === null || isSiteIcon(icon))) {
        const validSections = Array.isArray(catalogSections)
          && catalogSections.every(isCatalogSection)
          && new Set(catalogSections.map(({ id }) => id)).size === catalogSections.length;
        // Retira solo la antigua sección general si no se había personalizado.
        const sections = validSections ? (catalogSections as CatalogSection[]).filter(({ id, heading, description, titleIds }) =>
          id !== 'catalog' || heading !== 'Películas y series' || description !== '' || titleIds !== null) : [];
        const validGenreSections = Array.isArray(genreSections) && genreSections.every(isGenreSection)
          && new Set(genreSections.map(({ id }) => id)).size === genreSections.length;
        return {
          titles, icon, catalogSections: sections,
          genreSections: validGenreSections ? genreSections : defaultGenreSections,
        };
      }
    }
  } catch {
    // Los datos iniciales siguen disponibles si el almacenamiento no lo está.
  }

  return { titles: featuredTitles, icon: null, catalogSections: [], genreSections: defaultGenreSections };
}

export function saveSiteSettings(settings: SiteSettings) {
  window.localStorage.setItem(siteSettingsKey, JSON.stringify(settings));
}
