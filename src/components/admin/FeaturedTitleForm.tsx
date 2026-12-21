import { useId, useRef, useState, type FormEvent } from 'react';
import { getFeaturedBackdrop, isTitleFeatured, titleKinds, type FeaturedEntry } from '../../data/featuredTitles';
import { maxTitleUploadBytes, prepareTitleImage, titleImageTypes, type TitleImageUploads } from '../../data/titleImages';
import { isDirector, isLetterboxdRating, isReleaseYear, maxDirectorLength } from '../../data/titleMetadata';
import { maxReleaseVenueLength, maxTitleReleases, parseTitleReleases, releaseVenues, type TitleRelease } from '../../data/titleReleases';

type DownloadOriginal = (path: string) => Promise<Blob>;

type FeaturedTitleFormProps = {
  entry?: FeaturedEntry;
  onSave: (entry: FeaturedEntry, uploads: TitleImageUploads) => Promise<void>;
  onDownloadOriginal?: DownloadOriginal;
};

const fieldClass = 'mt-1 block w-full rounded-lg border border-muted/50 bg-canvas px-3 py-2 font-normal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight';
const releaseButtonClass = 'min-h-11 rounded-lg border border-highlight/40 px-3 text-sm font-semibold text-highlight hover:bg-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-60';

type ReleaseDraft = TitleRelease & { id: number };

function TitleReleaseFields({ rows, onChange, disabled }: { rows: ReleaseDraft[]; onChange: (rows: ReleaseDraft[]) => void; disabled: boolean }) {
  const nextId = useRef(rows.length);
  const venuesId = useId();
  function update(id: number, field: keyof TitleRelease, value: string) {
    onChange(rows.map((row) => row.id === id ? { ...row, [field]: value } : row));
  }

  return (
    <fieldset disabled={disabled} className="min-w-0 rounded-xl border border-muted/25 px-4 pb-4">
      <legend className="px-1 text-sm font-semibold">Estrenos en España (opcional)</legend>
      <p className="mb-3 text-xs text-muted">Indica la fecha de llegada a cines o a cada plataforma. Las fechas futuras no aparecen en Novedades hasta ese día.</p>
      <datalist id={venuesId}>{releaseVenues.map((venue) => <option key={venue} value={venue} />)}</datalist>
      {rows.map(({ id, date, venue }, index) => (
        <div key={id} role="group" aria-label={`Estreno ${index + 1}`} className="mb-3 grid gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] sm:items-end">
          <label className="min-w-0 text-sm font-semibold">Fecha<input required type="date" value={date} onChange={(event) => update(id, 'date', event.target.value)} className={fieldClass} /></label>
          <label className="min-w-0 text-sm font-semibold">Cines o plataforma<input required list={venuesId} maxLength={maxReleaseVenueLength} value={venue} onChange={(event) => update(id, 'venue', event.target.value)} className={fieldClass} /></label>
          <button type="button" className={releaseButtonClass} aria-label={`Quitar estreno ${index + 1}`} onClick={() => onChange(rows.filter((row) => row.id !== id))}>Quitar</button>
        </div>
      ))}
      <button type="button" className={releaseButtonClass} disabled={rows.length >= maxTitleReleases} onClick={() => onChange([...rows, { id: nextId.current++, date: '', venue: '' }])}>Añadir estreno</button>
    </fieldset>
  );
}

function readDetailList(value: string) {
  return [...new Set(value.split(/\r?\n/).map((item) => item.trim()).filter(Boolean))];
}

type TitleImageFieldProps = {
  name: 'backdrop' | 'poster';
  label: string;
  help: string;
  source?: string;
  originalPath?: string;
  onDownloadOriginal?: DownloadOriginal;
  disabled: boolean;
};

function TitleImageField({ name, label, help, source, originalPath, onDownloadOriginal, disabled }: TitleImageFieldProps) {
  const id = `admin-title-${name}`;
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadError, setDownloadError] = useState('');

  async function downloadOriginal() {
    if (!originalPath || !onDownloadOriginal || isDownloading) return;
    setDownloadError('');
    setIsDownloading(true);
    try {
      const blob = await onDownloadOriginal(originalPath);
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = originalPath.split('/').pop() ?? 'original';
      link.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (reason) {
      setDownloadError(reason instanceof Error ? reason.message : 'No se pudo descargar el original.');
    } finally {
      setIsDownloading(false);
    }
  }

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
      {source && onDownloadOriginal && (originalPath ? (
        <button type="button" className="mt-2 min-h-10 rounded text-sm font-semibold text-highlight underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60" disabled={disabled || isDownloading} onClick={() => void downloadOriginal()}>
          {isDownloading ? 'Descargando…' : name === 'poster' ? 'Descargar portada original' : 'Descargar imagen original del carrusel'}
        </button>
      ) : <p className="mt-2 text-xs text-muted">Original no disponible para esta imagen.</p>)}
      {downloadError && <p role="alert" className="mt-1 text-xs text-highlight">{downloadError}</p>}
    </div>
  );
}

export function FeaturedTitleForm({ entry, onSave, onDownloadOriginal }: FeaturedTitleFormProps) {
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);
  const [removeBackdrop, setRemoveBackdrop] = useState(false);
  const [releaseRows, setReleaseRows] = useState(() => (entry?.releaseEvents ?? []).map((release, id) => ({ ...release, id })));
  const backdrop = entry && getFeaturedBackdrop(entry);
  const poster = entry?.posterUrl;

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
    const director = read('director');
    const yearInput = read('releaseYear');
    const ratingInput = read('letterboxdRating');
    const releaseYear = Number(yearInput);
    const letterboxdRating = Number(ratingInput.replace(',', '.'));
    const castMembers = readDetailList(read('castMembers'));
    const watchPlatforms = readDetailList(read('watchPlatforms'));
    const featured = form.has('featured');
    const readFile = (name: string) => {
      const file = form.get(name);
      return file instanceof File && file.name ? file : null;
    };
    const backdropFile = removeBackdrop ? null : readFile('backdrop');
    const posterFile = readFile('poster');

    if (!title || !kind || !genre || !teaser || !synopsis) {
      setError('Completa el título, el tipo, el género, la descripción y la sinopsis.');
      return;
    }
    if (director && !isDirector(director)) {
      setError(`El nombre de dirección no puede superar los ${maxDirectorLength} caracteres.`);
      return;
    }
    if (yearInput && (!/^\d{4}$/.test(yearInput) || !isReleaseYear(releaseYear))) {
      setError('Introduce un año de estreno de cuatro cifras.');
      return;
    }
    if (ratingInput && (!/^\d(?:[.,]\d{1,2})?$/.test(ratingInput) || !isLetterboxdRating(letterboxdRating))) {
      setError('Introduce una puntuación de Letterboxd entre 0,5 y 5, con hasta dos decimales.');
      return;
    }
    let releaseEvents;
    try {
      releaseEvents = parseTitleReleases(releaseRows);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'Revisa las fechas de estreno.');
      return;
    }
    const hasImage = posterFile || poster || backdropFile || (backdrop && !removeBackdrop);
    if (!hasImage && (!entry || featured || backdrop)) {
      setError('Añade una portada vertical o conserva una imagen para el carrusel.');
      return;
    }
    const invalidFile = [backdropFile, posterFile].some((file) => file
      && (!titleImageTypes.includes(file.type) || file.size === 0 || file.size > maxTitleUploadBytes));
    if (invalidFile) {
      setError('Cada imagen debe ser un PNG, JPG o WebP de hasta 12 MB.');
      return;
    }

    setIsSaving(true);
    try {
      let imageUrl = removeBackdrop ? null : entry?.imageUrl;
      let posterUrl = entry?.posterUrl;
      try {
        if (backdropFile) imageUrl = await prepareTitleImage(backdropFile);
        if (posterFile) posterUrl = await prepareTitleImage(posterFile);
      } catch {
        setError('No se pudo preparar una de las imágenes. Revisa los archivos elegidos.');
        return;
      }
      if (!formElement.isConnected) return;
      await onSave({
        id: entry?.id ?? (crypto.randomUUID?.() ?? `title-${Date.now()}`),
        title, kind, genre, teaser, synopsis,
        // null borra un valor anterior; undefined omite un campo que nunca se ha rellenado.
        director: director || (entry?.director != null ? null : undefined),
        releaseYear: yearInput ? releaseYear : entry?.releaseYear != null ? null : undefined,
        releaseEvents: releaseEvents.length || entry?.releaseEvents?.length ? releaseEvents : undefined,
        letterboxdRating: ratingInput ? letterboxdRating : entry?.letterboxdRating != null ? null : undefined,
        featured,
        // Distingue borrar una lista existente de dejarla sin rellenar.
        castMembers: castMembers.length || entry?.castMembers?.length ? castMembers : undefined,
        watchPlatforms: watchPlatforms.length || entry?.watchPlatforms?.length ? watchPlatforms : undefined,
        imageUrl, posterUrl,
        originalBackdropPath: entry?.originalBackdropPath,
      }, {
        backdrop: backdropFile ?? undefined,
        poster: posterFile ?? undefined,
      });
      formElement.querySelectorAll<HTMLInputElement>('input[type="file"]').forEach((input) => { input.value = ''; });
      setRemoveBackdrop(false);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : 'No se pudo guardar la ficha. Inténtalo de nuevo.');
    } finally {
      setIsSaving(false);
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
          <input required name="genre" maxLength={80} defaultValue={entry?.genre} className={fieldClass} aria-describedby="admin-genre-help" />
          <span id="admin-genre-help" className="mt-1 block text-xs font-normal text-muted">Si hay varios géneros, sepáralos con comas, por ejemplo: Ciencia ficción, Drama.</span>
        </label>
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        <label className="text-sm font-semibold">
          Director/a (opcional)
          <input name="director" maxLength={maxDirectorLength} defaultValue={entry?.director ?? ''} className={fieldClass} />
        </label>
        <label className="text-sm font-semibold">
          Año de estreno (opcional)
          <input name="releaseYear" inputMode="numeric" maxLength={4} defaultValue={entry?.releaseYear ?? ''} placeholder="2014" className={fieldClass} />
        </label>
        <label className="text-sm font-semibold">
          Puntuación en Letterboxd (opcional)
          <input name="letterboxdRating" inputMode="decimal" maxLength={4} defaultValue={entry?.letterboxdRating?.toString().replace('.', ',')} placeholder="4,5" className={fieldClass} aria-describedby="admin-letterboxd-help" />
          <span id="admin-letterboxd-help" className="mt-1 block text-xs font-normal text-muted">De 0,5 a 5. Si el título no tiene nota en Letterboxd, déjalo vacío.</span>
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
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="text-sm font-semibold">
          Reparto (opcional)
          <textarea name="castMembers" rows={4} maxLength={2000} defaultValue={entry?.castMembers?.join('\n')} className={fieldClass} aria-describedby="admin-cast-help" />
          <span id="admin-cast-help" className="mt-1 block text-xs font-normal text-muted">Un nombre por línea, en el orden en que quieras mostrarlos.</span>
        </label>
        <label className="text-sm font-semibold">
          Dónde verla en España (opcional)
          <textarea name="watchPlatforms" rows={4} maxLength={2000} defaultValue={entry?.watchPlatforms?.join('\n')} className={fieldClass} aria-describedby="admin-platforms-help" />
          <span id="admin-platforms-help" className="mt-1 block text-xs font-normal text-muted">Una plataforma por línea. Si solo está de alquiler, indícalo junto al nombre.</span>
        </label>
      </div>
      <TitleReleaseFields rows={releaseRows} onChange={setReleaseRows} disabled={isSaving} />
      <label className="flex items-start gap-3 rounded-xl border border-highlight/25 bg-highlight/5 px-4 py-3 text-sm">
        <input type="checkbox" name="featured" defaultChecked={entry ? isTitleFeatured(entry) : false} disabled={isSaving} className="mt-1 accent-highlight" />
        <span>
          <span className="block font-semibold">Destacar en el carrusel</span>
          <span className="mt-1 block text-xs text-muted">Incluye esta ficha en el carrusel de Inicio y en el de su tipo. Si no subes una imagen específica, se usa la portada vertical.</span>
        </span>
      </label>
      <p className="text-xs text-muted">
        PNG, JPG o WebP de hasta 12 MB por imagen. {entry ? 'Selecciona solo las imágenes que quieras cambiar.' : 'Una portada vertical es suficiente para publicar en el catálogo.'}
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <TitleImageField name="poster" label="Portada vertical" help="Se muestra en las tarjetas. Proporción recomendada: 2:3." source={poster} originalPath={entry?.originalPosterPath} onDownloadOriginal={onDownloadOriginal} disabled={isSaving} />
        <div>
          <TitleImageField name="backdrop" label="Imagen del carrusel (opcional)" help="Recomendamos una imagen cuadrada. Si la dejas vacía, el carrusel usa la portada vertical." source={removeBackdrop ? undefined : backdrop?.src} originalPath={entry?.originalBackdropPath} onDownloadOriginal={onDownloadOriginal} disabled={isSaving || removeBackdrop} />
          {backdrop && (
            <label className="mt-3 flex items-start gap-2 text-sm text-muted">
              <input type="checkbox" checked={removeBackdrop} disabled={isSaving} onChange={(event) => setRemoveBackdrop(event.currentTarget.checked)} className="mt-1 accent-highlight" />
              Quitar la imagen específica del carrusel
            </label>
          )}
        </div>
      </div>
      <div>
        <button type="submit" disabled={isSaving} className="min-h-11 rounded-lg bg-action px-4 py-2 text-sm font-bold hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-60">
          {isSaving ? 'Guardando ficha…' : entry ? 'Guardar cambios' : 'Añadir al catálogo'}
        </button>
      </div>
      {error && <p role="alert" className="text-sm font-medium text-highlight">{error}</p>}
    </form>
  );
}
