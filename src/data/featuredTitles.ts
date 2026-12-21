import arcaneBackdrop from '../assets/titles/arcane.svg';
import duneBackdrop from '../assets/titles/dune.png';
import type { TitleRelease } from './titleReleases';

export const titleKinds = ['Película', 'Serie'] as const;

export type CatalogTitle = {
  id: string;
  title: string;
  kind: (typeof titleKinds)[number];
  genre: string;
  teaser?: string;
  synopsis: string;
  director?: string | null;
  releaseYear?: number | null;
  releaseEvents?: TitleRelease[];
  letterboxdRating?: number | null;
  castMembers?: string[];
  watchPlatforms?: string[];
  imageUrl?: string | null;
  posterUrl?: string;
};

export type FeaturedEntry = CatalogTitle & {
  teaser: string;
  featured?: boolean;
  originalBackdropPath?: string;
  originalPosterPath?: string;
};

const defaultBackdrops = new Map([
  ['dune', { src: duneBackdrop, width: 1200, height: 728 }],
  ['arcane', { src: arcaneBackdrop, width: 1200, height: 728 }],
]);

export function getFeaturedBackdrop(entry: Pick<CatalogTitle, 'id' | 'imageUrl'>) {
  // Un fondo retirado no debe volver a aparecer en los títulos de demostración.
  if (entry.imageUrl === null) return undefined;

  return entry.imageUrl
    ? { src: entry.imageUrl, width: undefined, height: undefined }
    : defaultBackdrops.get(entry.id);
}

export function getTitlePoster(entry: CatalogTitle) {
  return entry.posterUrl ?? getFeaturedBackdrop(entry)?.src;
}

export function isTitleFeatured(entry: FeaturedEntry) {
  // Mantiene la selección anterior mientras no se aplique la migración.
  return entry.featured ?? Boolean(getFeaturedBackdrop(entry));
}

export const featuredTitles: FeaturedEntry[] = [
  {
    id: 'dune',
    title: 'Dune: Parte dos',
    kind: 'Película',
    genre: 'Ciencia ficción',
    teaser: 'Paul Atreides se une a Chani y a los fremen en la lucha por Arrakis.',
    synopsis: 'Tras la caída de su casa, Paul se une a los fremen para enfrentarse a quienes destruyeron a su familia. Mientras la rebelión crece, debe elegir entre su amor por Chani y un futuro que podría desatar una guerra galáctica.',
  },
  {
    id: 'arcane',
    title: 'Arcane',
    kind: 'Serie',
    genre: 'Animación y fantasía',
    teaser: 'Dos hermanas quedan en lados opuestos del conflicto entre Piltover y Zaun.',
    synopsis: 'Vi y Powder crecen en la ciudad subterránea de Zaun. Un robo fallido cambia su relación y las arrastra a un conflicto con Piltover, donde una nueva tecnología promete transformar la vida en ambas ciudades.',
  },
];
