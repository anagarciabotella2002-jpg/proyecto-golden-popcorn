import type { FeaturedEntry } from './featuredTitles';
import type { CatalogTitleRow, supabase } from './supabase';
import { isTitleImageData } from './titleImages';

export type CatalogClient = NonNullable<typeof supabase>;

const bucketName = 'catalog-images';
const pageSize = 200;

function toEntry(client: CatalogClient, row: CatalogTitleRow): FeaturedEntry {
  const { id, title, kind, genre, teaser, synopsis, backdrop_path, poster_path } = row;
  const images = client.storage.from(bucketName);
  return {
    id, title, kind, genre, teaser, synopsis,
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

async function uploadImage(client: CatalogClient, id: string, field: 'backdrop' | 'poster', source?: string | null) {
  // El formulario conserva las URL remotas de las imágenes que no se han sustituido.
  if (!source || !isTitleImageData(source)) return undefined;

  const blob = await (await fetch(source)).blob();
  const extension = blob.type === 'image/jpeg' ? 'jpg' : blob.type.split('/')[1];
  const path = `${id}/${field}-${crypto.randomUUID()}.${extension}`;
  const { error } = await client.storage.from(bucketName).upload(path, blob, { contentType: blob.type });
  if (error) throw new Error('No se pudo subir una imagen. Comprueba tu conexión e inténtalo de nuevo.');
  return path;
}

export async function saveCatalogTitle(client: CatalogClient, entry: FeaturedEntry, isNew: boolean) {
  const { id, title, kind, genre, teaser, synopsis, imageUrl, posterUrl } = entry;
  const backdrop = await uploadImage(client, id, 'backdrop', imageUrl);
  const poster = await uploadImage(client, id, 'poster', posterUrl);
  const fields = {
    title, kind, genre, teaser, synopsis,
    ...(backdrop || imageUrl === null ? { backdrop_path: backdrop ?? null } : {}),
    ...(poster ? { poster_path: poster } : {}),
  };
  const table = client.from('catalog_titles');
  const query = isNew ? table.insert({ id, ...fields }) : table.update(fields).eq('id', id);
  const { data, error } = await query.select().single();
  if (error) throw new Error('No se pudo guardar la ficha en Supabase. Comprueba tu sesión y vuelve a intentarlo.');
  return toEntry(client, data);
}
