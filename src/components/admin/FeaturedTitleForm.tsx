import { useState, type FormEvent } from 'react';
import { getFeaturedBackdrop, getTitlePoster, titleKinds, type FeaturedEntry } from '../../data/featuredTitles';
import { maxTitleUploadBytes, prepareTitleImage, titleImageTypes } from '../../data/titleImages';

type FeaturedTitleFormProps = {
  entry?: FeaturedEntry;
  onSave: (entry: FeaturedEntry) => void;
};

const fieldClass = 'mt-1 block w-full rounded-lg border border-muted/50 bg-canvas px-3 py-2 font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight';

type TitleImageFieldProps = {
  name: 'backdrop' | 'poster';
  label: string;
  help: string;
  source?: string;
  disabled: boolean;
};

function TitleImageField({ name, label, help, source, disabled }: TitleImageFieldProps) {
  const id = `admin-title-${name}`;

  return (
    <div>
      <label htmlFor={id} className="text-sm font-semibold">{label}</label>
      <input
        id={id} type="file" name={name} disabled={disabled}
        accept={titleImageTypes.join(',')} aria-describedby={`${id}-help`}
        className={`${fieldClass} text-sm text-muted file:mr-2 file:font-semibold file:text-foreground disabled:opacity-60`}
      />
      <p id={`${id}-help`} className="mt-1 text-xs text-muted">{help}</p>
      {source && (
        <img
          src={source} alt={`${label} actual`}
          className={`mt-3 rounded-lg object-cover ${name === 'poster' ? 'aspect-[2/3] w-20 object-[55%_center]' : 'aspect-video w-36'}`}
        />
      )}
    </div>
  );
}

export function FeaturedTitleForm({ entry, onSave }: FeaturedTitleFormProps) {
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const backdrop = entry && getFeaturedBackdrop(entry);
  const poster = entry && getTitlePoster(entry);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (isSaving) return;
    setError('');
    const formElement = event.currentTarget;
    const form = new FormData(formElement);
    const read = (field: string) => String(form.get(field) ?? '').trim();
    const title = read('title');
    const kind = titleKinds.find((option) => option === read('kind'));
    const genre = read('genre');
    const teaser = read('teaser');
    const synopsis = read('synopsis');
    const readFile = (name: string) => {
      const file = form.get(name);
      return file instanceof File && file.name ? file : null;
    };
    const backdropFile = readFile('backdrop');
    const posterFile = readFile('poster');

    if (!title || !kind || !genre || !teaser || !synopsis) {
      setError('Completa el título, el tipo, el género, la descripción y la sinopsis.');
      return;
    }
    if (!backdropFile && !posterFile && !backdrop) {
      setError('Sube al menos un fondo del carrusel o una portada vertical.');
      return;
    }
    const invalidFile = [backdropFile, posterFile].some((file) => file
      && (!titleImageTypes.includes(file.type) || file.size === 0 || file.size > maxTitleUploadBytes));
    if (invalidFile) {
      setError('Cada imagen debe ser un PNG, JPG o WebP de hasta 12 MB.');
      return;
    }

    let imageUrl = entry?.imageUrl;
    let posterUrl = entry?.posterUrl;
    if (backdropFile || posterFile) {
      setIsSaving(true);
      try {
        if (backdropFile) imageUrl = await prepareTitleImage(backdropFile);
        if (posterFile) posterUrl = await prepareTitleImage(posterFile);
      } catch {
        setError('No se pudo preparar una de las imágenes. Revisa los archivos elegidos.');
        return;
      } finally {
        setIsSaving(false);
      }
    }

    if (!formElement.isConnected) return;
    try {
      onSave({
        id: entry?.id ?? (crypto.randomUUID?.() ?? `title-${Date.now()}`),
        title, kind, genre, teaser, synopsis,
        imageUrl, posterUrl,
      });
      formElement.querySelectorAll<HTMLInputElement>('input[type="file"]').forEach((input) => { input.value = ''; });
    } catch {
      setError('No se pudo guardar la ficha. Comprueba que el navegador permita guardar datos y tenga espacio disponible.');
    }
  }

  return (
    <form className="mt-6 grid gap-4 border-t border-muted/20 pt-5" onSubmit={handleSubmit}>
      <h3 className="font-bold">{entry ? 'Editar ficha' : 'Nueva ficha'}</h3>
      <label className="text-sm font-semibold">
        Título
        <input required name="title" maxLength={120} defaultValue={entry?.title} className={fieldClass} />
      </label>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Tipo
          <select name="kind" defaultValue={entry?.kind ?? titleKinds[0]} className={fieldClass}>
            {titleKinds.map((kind) => <option key={kind}>{kind}</option>)}
          </select>
        </label>
        <label className="text-sm font-semibold">
          Género
          <input required name="genre" maxLength={80} defaultValue={entry?.genre} className={fieldClass} />
        </label>
      </div>
      <label className="text-sm font-semibold">
        Descripción breve
        <textarea required name="teaser" rows={2} maxLength={280} defaultValue={entry?.teaser} className={fieldClass} />
      </label>
      <label className="text-sm font-semibold">
        Sinopsis
        <textarea required name="synopsis" rows={4} maxLength={2000} defaultValue={entry?.synopsis} className={fieldClass} />
      </label>
      <p className="text-xs text-muted">
        PNG, JPG o WebP de hasta 12 MB por imagen. {entry ? 'Selecciona solo las imágenes que quieras cambiar.' : 'Puedes subir una sola imagen para que se muestre tanto en el carrusel como en la galería.'}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <TitleImageField name="poster" label="Portada vertical" help="Se muestra en las tarjetas. Proporción recomendada: 2:3." source={poster} disabled={isSaving} />
        <TitleImageField name="backdrop" label="Fondo del carrusel" help="Se recomienda una imagen horizontal." source={backdrop?.src} disabled={isSaving} />
      </div>
      <div>
        <button type="submit" disabled={isSaving} className="min-h-11 rounded-lg bg-action px-4 py-2 text-sm font-bold hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-60">
          {isSaving ? 'Preparando imágenes…' : entry ? 'Guardar cambios' : 'Añadir a portada'}
        </button>
      </div>
      {error && <p role="alert" className="text-sm font-medium text-highlight">{error}</p>}
    </form>
  );
}
