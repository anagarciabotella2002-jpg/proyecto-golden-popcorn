import type { FeaturedEntry } from './featuredTitles';
import type { CatalogTitleRow, supabase } from './supabase';
import { isTitleImageData, type TitleImageUploads } from './titleImages';

export type CatalogClient = NonNullable<typeof supabase>;

const bucketName = 'catalog-images';
const originalsBucket = 'catalog-originals';
const pageSize = 200;

function toEntry(client: CatalogClient, row: CatalogTitleRow): FeaturedEntry {
  const { id, title, kind, genre, teaser, synopsis, backdrop_path, poster_path, cast_members, watch_platforms } = row;
  const images = client.storage.from(bucketName);
  return {
    id, title, kind, genre, teaser, synopsis,
    director: row.director,
    releaseYear: row.release_year,
    releaseEvents: row.release_events,
    letterboxdRating: row.letterboxd_rating,
    featured: row.is_featured,
    castMembers: cast_members,
    watchPlatforms: watch_platforms,
    originalBackdropPath: row.original_backdrop_path ?? undefined,
    originalPosterPath: row.original_poster_path ?? undefined,
    imageUrl: backdrop_path ? images.getPublicUrl(backdrop_path).data.publicUrl : undefined,
    posterUrl: poster_path ? images.getPublicUrl(poster_path).data.publicUrl : undefined,
  };
}

export async function listCatalogTitles(client: CatalogClient, signal: AbortSignal) {
  const entries: FeaturedEntry[] = [];

  for (let offset = 0; ; offset += pageSize) {
    const { data, error } = await client.from('catalog_titles').select('*')
      .order('created_at').order('id').range(offset, offset + pageSize - 1).abortSignal(signal);
    if (error) throw error;
    entries.push(...data.map((row) => toEntry(client, row)));
    if (data.length < pageSize) return entries;
  }
}

function imageExtension(type: string) {
  return type === 'image/jpeg' ? 'jpg' : type.split('/')[1];
}

async function uploadImage(client: CatalogClient, id: string, field: keyof TitleImageUploads, source?: string | null, original?: File) {
  // El formulario conserva las URL remotas de las imágenes que no se han sustituido.
  if (!source || !isTitleImageData(source)) return undefined;
  if (!original) throw new Error('Vuelve a seleccionar el archivo original antes de guardar.');

  const blob = await (await fetch(source)).blob();
  const stem = `${id}/${field}-${crypto.randomUUID()}`;
  const originalPath = `${stem}.${imageExtension(original.type)}`;
  const backup = await client.storage.from(originalsBucket).upload(originalPath, original, { contentType: original.type });
  if (backup.error) throw new Error('No se pudo guardar el original. Comprueba que se haya aplicado la migración de imágenes originales y vuelve a intentarlo.');

  const path = `${stem}.${imageExtension(blob.type)}`;
  const { error } = await client.storage.from(bucketName).upload(path, blob, { contentType: blob.type });
  if (error) throw new Error('No se pudo subir una imagen. Comprueba tu conexión e inténtalo de nuevo.');
  return { path, originalPath };
}

export async function downloadCatalogOriginal(client: CatalogClient, path: string) {
  const { data, error } = await client.storage.from(originalsBucket).download(path);
  if (error) throw new Error('No se pudo descargar el original. Comprueba tu sesión e inténtalo de nuevo.');
  return data;
}

export async function saveCatalogTitle(client: CatalogClient, entry: FeaturedEntry, isNew: boolean, uploads?: TitleImageUploads) {
  const { id, title, kind, genre, teaser, synopsis, imageUrl, posterUrl, featured, castMembers, watchPlatforms, director, releaseYear, releaseEvents, letterboxdRating } = entry;
  const backdrop = await uploadImage(client, id, 'backdrop', imageUrl, uploads?.backdrop);
  const poster = await uploadImage(client, id, 'poster', posterUrl, uploads?.poster);
  const fields = {
    title, kind, genre, teaser, synopsis,
    ...(director === undefined ? {} : { director }),
    ...(releaseYear === undefined ? {} : { release_year: releaseYear }),
    ...(releaseEvents === undefined ? {} : { release_events: releaseEvents }),
    ...(letterboxdRating === undefined ? {} : { letterboxd_rating: letterboxdRating }),
    ...(featured === undefined ? {} : { is_featured: featured }),
    ...(castMembers ? { cast_members: castMembers } : {}),
    ...(watchPlatforms ? { watch_platforms: watchPlatforms } : {}),
    ...(backdrop ? { backdrop_path: backdrop.path, original_backdrop_path: backdrop.originalPath } : {}),
    ...(imageUrl === null ? { backdrop_path: null } : {}),
    ...(imageUrl === null && entry.originalBackdropPath ? { original_backdrop_path: null } : {}),
    ...(poster ? { poster_path: poster.path, original_poster_path: poster.originalPath } : {}),
  };
  const table = client.from('catalog_titles');
  const query = isNew ? table.insert({ id, ...fields }) : table.update(fields).eq('id', id);
  const { data, error } = await query.select().single();
  if (error?.code === 'PGRST204' || error?.code === '42703') {
    throw new Error('Aplica las migraciones pendientes del catálogo en Supabase antes de guardar estos cambios.');
  }
  if (error) throw new Error('No se pudo guardar la ficha en Supabase. Comprueba tu sesión y vuelve a intentarlo.');
  return toEntry(client, data);
}

export async function removeCatalogTitle(client: CatalogClient, id: string) {
  const { data, error } = await client.from('catalog_titles').delete().eq('id', id).select('id').maybeSingle();
  if (error?.code === '42501') {
    throw new Error('No se pudo eliminar la ficha. Comprueba tu sesión de administración y que se haya aplicado la migración de eliminación en Supabase.');
  }
  if (error) throw new Error('No se pudo eliminar la ficha en Supabase. Comprueba tu conexión e inténtalo de nuevo.');
  if (!data) throw new Error('La ficha ya no está disponible o tu cuenta no tiene permiso para eliminarla.');
}
