import { useState, type FormEvent } from 'react';
import defaultFavicon from '../../../logo/favicon.png';
import { isSiteIcon, maxIconBytes } from '../../data/siteSettings';

type SiteIconFormProps = {
  icon: string | null;
  onSave: (icon: string | null) => void;
};

function readIcon(file: File) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => isSiteIcon(reader.result) ? resolve(reader.result) : reject();
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function SiteIconForm({ icon, onSave }: SiteIconFormProps) {
  const [notice, setNotice] = useState('');
  const [error, setError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  function saveIcon(value: string | null) {
    setError('');
    setNotice('');
    try {
      onSave(value);
      setNotice(value ? 'Icono actualizado.' : 'Icono original restaurado.');
      return true;
    } catch {
      setError('No se pudo guardar el icono. Comprueba que el navegador permita guardar datos y tenga espacio disponible.');
      return false;
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const file = new FormData(form).get('icon');
    setNotice('');
    setError('');
    if (!(file instanceof File) || file.size === 0 || file.size > maxIconBytes) {
      setError('Selecciona una imagen de hasta 512 KB.');
      return;
    }

    setIsSaving(true);
    try {
      const source = await readIcon(file);
      const image = new Image();
      image.src = source;
      await image.decode();
      if (saveIcon(source)) form.reset();
    } catch {
      setError('No se pudo abrir la imagen. Elige un PNG, JPG o WebP válido.');
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <section aria-labelledby="admin-icon" className="min-w-0 rounded-2xl border border-muted/20 bg-surface p-4 sm:p-6">
      <h2 id="admin-icon" className="text-xl font-bold sm:text-2xl">Icono de la web</h2>
      <p className="mt-1 text-sm text-muted">Se muestra en el encabezado y en la pestaña del navegador.</p>
      <div className="mt-4 flex items-center gap-3">
        <img src={icon ?? defaultFavicon} alt="" className="size-12 rounded-full object-cover ring-1 ring-highlight/40" />
        <span className="text-sm font-medium">Icono actual</span>
      </div>
      <form className="mt-5" onSubmit={handleSubmit}>
        <label htmlFor="icon-file" className="text-sm font-semibold">Elegir imagen</label>
        <input
          id="icon-file" name="icon" type="file" accept="image/png,image/jpeg,image/webp" required
          disabled={isSaving} aria-describedby="icon-help"
          className="mt-1 block w-full rounded-lg text-sm text-muted file:mr-2 file:rounded-lg file:bg-canvas file:px-3 file:py-2 file:font-semibold file:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
        />
        <p id="icon-help" className="mt-1 text-xs text-muted">PNG, JPG o WebP de hasta 512 KB. Se recomienda una imagen cuadrada.</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button type="submit" disabled={isSaving} className="min-h-11 rounded-lg bg-action px-4 py-2 text-sm font-bold hover:bg-action-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-60">
            {isSaving ? 'Guardando…' : 'Guardar icono'}
          </button>
          {icon && <button type="button" disabled={isSaving} onClick={() => saveIcon(null)} className="rounded text-sm font-semibold text-highlight underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 disabled:opacity-60">Restaurar original</button>}
        </div>
        <p role="status" className={notice ? 'mt-3 text-sm font-medium text-highlight' : 'sr-only'}>{notice}</p>
        {error && <p role="alert" className="mt-3 text-sm font-medium text-highlight">{error}</p>}
      </form>
    </section>
  );
}
