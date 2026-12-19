import type { User } from '@supabase/supabase-js';
import type { CatalogClient } from './supabaseCatalog';

export const profileAvatarBucket = 'profile-avatars';
export const maxProfileNameLength = 60;
export const maxProfileBioLength = 240;
export const profileImageTypes = ['image/jpeg', 'image/png', 'image/webp'];
export const maxProfileImageBytes = 5 * 1024 * 1024;

export type UserProfile = { name: string; bio: string; avatarPath?: string };

function readText(value: unknown, limit: number) {
  return typeof value === 'string' ? value.trim().slice(0, limit) : '';
}

export function readUserProfile(user?: User): UserProfile {
  const metadata = user?.user_metadata;
  const path: unknown = metadata?.profile_avatar_path;
  const [folder, filename, ...extra] = typeof path === 'string' ? path.split('/') : [];
  const validPath = user && folder === user.id && !extra.length
    && /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}\.(webp|png)$/.test(filename ?? '');

  return {
    name: readText(metadata?.profile_name, maxProfileNameLength),
    bio: readText(metadata?.profile_bio, maxProfileBioLength),
    avatarPath: validPath ? `${folder}/${filename}` : undefined,
  };
}

export async function prepareProfileAvatar(file: File) {
  if (!profileImageTypes.includes(file.type) || !file.size || file.size > maxProfileImageBytes) {
    throw new Error('Elige una imagen JPG, PNG o WebP de hasta 5 MB.');
  }

  const source = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = source;
    await image.decode();
    const canvas = document.createElement('canvas');
    const side = Math.min(image.naturalWidth, image.naturalHeight);
    canvas.width = canvas.height = Math.min(256, side);
    const context = canvas.getContext('2d');
    if (!context || !side) throw new Error();
    context.drawImage(image, (image.naturalWidth - side) / 2, (image.naturalHeight - side) / 2, side, side, 0, 0, canvas.width, canvas.height);
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/webp', 0.88));
    if (!blob) throw new Error();
    return blob;
  } catch {
    throw new Error('No se pudo preparar la foto. Prueba con otra imagen.');
  } finally {
    URL.revokeObjectURL(source);
  }
}

export async function saveUserProfile(client: CatalogClient, userId: string, previous: UserProfile, name: string, bio: string, avatar: Blob | null | undefined) {
  const storage = client.storage.from(profileAvatarBucket);
  let newPath: string | undefined;

  if (avatar) {
    const path = `${userId}/${crypto.randomUUID()}.${avatar.type === 'image/webp' ? 'webp' : 'png'}`;
    const { error } = await storage.upload(path, avatar, { contentType: avatar.type });
    if (error) throw new Error('No se pudo subir la foto. Comprueba tu conexión y que el almacenamiento de perfiles esté configurado.');
    newPath = path;
  }

  // undefined conserva la foto; null la quita. Se guarda la referencia antes de retirar la foto anterior.
  const avatarPath = avatar === undefined ? previous.avatarPath : newPath;
  const { error } = await client.auth.updateUser({ data: {
    profile_name: readText(name, maxProfileNameLength) || null,
    profile_bio: readText(bio, maxProfileBioLength) || null,
    ...(avatar !== undefined ? { profile_avatar_path: avatarPath ?? null } : {}),
  } });

  if (error) {
    // Si hay un fallo de conexión, la referencia podría haberse guardado en el servidor.
    if (newPath && error.status && error.status >= 400 && error.status < 500) await discardAvatar(newPath);
    throw new Error('No se pudo guardar el perfil. Inténtalo de nuevo.');
  }

  if (avatar !== undefined && previous.avatarPath) await discardAvatar(previous.avatarPath);

  async function discardAvatar(path: string) {
    try { await storage.remove([path]); } catch { /* La limpieza no cambia la foto elegida. */ }
  }
}
