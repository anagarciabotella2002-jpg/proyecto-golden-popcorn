export const titleImageTypes = ['image/png', 'image/jpeg', 'image/webp'];
export const maxTitleUploadBytes = 12 * 1024 * 1024;

export type TitleImageUploads = Partial<Record<'backdrop' | 'poster', File>>;

const maxTitleImageBytes = 384 * 1024;
const maxEncodedLength = Math.ceil(maxTitleImageBytes / 3) * 4 + 32;

export function isTitleImageData(value: string) {
  return value.length <= maxEncodedLength
    && /^data:image\/(png|jpeg|webp);base64,[a-z\d+/]+=*$/i.test(value);
}

export async function prepareTitleImage(file: File) {
  const objectUrl = URL.createObjectURL(file);

  try {
    const image = new Image();
    image.src = objectUrl;
    await image.decode();

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error('No se pudo preparar la imagen.');

    for (const maxEdge of [1440, 1120, 900, 640]) {
      const scale = Math.min(1, maxEdge / Math.max(image.naturalWidth, image.naturalHeight));
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      context.drawImage(image, 0, 0, canvas.width, canvas.height);

      const source = canvas.toDataURL('image/webp', 0.84);
      if (isTitleImageData(source)) return source;
    }

    throw new Error('La imagen supera el tamaño de almacenamiento.');
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}
