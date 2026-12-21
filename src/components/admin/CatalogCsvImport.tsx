import { useState, type ChangeEvent } from 'react';
import { catalogCsvTemplate, maxCsvBytes, maxCsvTitles, previewCatalogCsv, type CatalogCsvRow } from '../../data/catalogCsv';
import type { CatalogTitle, FeaturedEntry } from '../../data/featuredTitles';

type CatalogCsvImportProps = {
  titles: CatalogTitle[];
  onImport: (entries: FeaturedEntry[]) => Promise<Map<string, string>>;
  className: string;
};

const templateUrl = `data:text/csv;charset=utf-8,${encodeURIComponent(catalogCsvTemplate)}`;

export function CatalogCsvImport({ titles, onImport, className }: CatalogCsvImportProps) {
  const [preview, setPreview] = useState<{ fileName: string; rows: CatalogCsvRow[] }>();
  const [outcome, setOutcome] = useState<Map<number, string | undefined>>();
  const [error, setError] = useState('');
  const [phase, setPhase] = useState<'idle' | 'reading' | 'importing'>('idle');
  const validRows = preview?.rows.flatMap(({ line, entry }) => entry ? [{ line, entry }] : []) ?? [];
  const invalidCount = (preview?.rows.length ?? 0) - validRows.length;
  const savedCount = outcome ? [...outcome.values()].filter((failure) => !failure).length : 0;

  async function selectFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0];
    if (!file || phase !== 'idle') return;
    event.currentTarget.value = '';
    setPreview(undefined);
    setOutcome(undefined);
    setError('');
    if (file.size > maxCsvBytes) {
      setError('El archivo supera 1 MB. Divídelo en varios CSV más pequeños.');
      return;
    }

    setPhase('reading');
    try {
      const source = new TextDecoder('utf-8', { fatal: true }).decode(await file.arrayBuffer());
      try {
        setPreview({ fileName: file.name, rows: previewCatalogCsv(source, titles) });
      } catch (reason) {
        setError(reason instanceof Error ? reason.message : 'Revisa el formato del CSV e inténtalo de nuevo.');
      }
    } catch {
      setError('No se pudo leer el archivo. Guárdalo como CSV UTF-8 y vuelve a seleccionarlo.');
    } finally {
      setPhase('idle');
    }
  }

  async function importTitles() {
    if (phase !== 'idle' || !validRows.length || outcome) return;
    setError('');
    setPhase('importing');
    try {
      const entries = validRows.map(({ entry }) => ({ ...entry, id: crypto.randomUUID() }));
      const failures = await onImport(entries);
      setOutcome(new Map(validRows.map(({ line }, index) => [line, failures.get(entries[index].id)])));
    } catch {
      setError('No se pudo completar la importación. Comprueba qué fichas se guardaron antes de volver a intentarlo.');
    } finally {
      setPhase('idle');
    }
  }

  return (
    <section aria-labelledby="admin-csv" className={className}>
      <h2 id="admin-csv" className="text-xl font-bold sm:text-2xl">Importar películas y series por CSV</h2>
      <p className="mt-1 text-sm text-muted">Revisa las fichas antes de añadirlas. Después podrás editar cada una para añadirle una portada o destacarla.</p>
      <a href={templateUrl} download="plantilla-catalogo.csv" className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-highlight/50 px-3 text-sm font-bold text-highlight hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2">
        Descargar plantilla CSV
      </a>
      <div className="mt-5 border-t border-muted/20 pt-4">
        <label htmlFor="admin-csv-file" className="text-sm font-semibold">Seleccionar archivo CSV</label>
        <input
          id="admin-csv-file" type="file" accept=".csv,text/csv" disabled={phase !== 'idle'} aria-describedby="admin-csv-help" onChange={(event) => void selectFile(event)}
          className="mt-1 block w-full rounded-lg border border-muted/50 bg-canvas px-3 py-2 text-sm text-muted file:mr-2 file:font-semibold file:text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-60"
        />
        <p id="admin-csv-help" className="mt-2 text-sm text-muted">
          Sustituye las filas de ejemplo y conserva los encabezados. Usa CSV UTF-8 con comas o punto y coma (hasta {maxCsvTitles} fichas y 1 MB). Reparto y plataformas son opcionales; separa cada nombre con <code>|</code>.
          La columna opcional <code>estrenos</code> acepta <code>AAAA-MM-DD@Cines|AAAA-MM-DD@Plataforma</code>.
        </p>
      </div>
      {error && <p role="alert" className="mt-3 text-sm font-semibold text-highlight">{error}</p>}
      <p role="status" className="mt-3 text-sm font-medium text-highlight">
        {phase === 'reading' ? 'Leyendo el archivo…' : phase === 'importing' ? 'Importando fichas. Espera a que termine antes de salir…' : outcome ?
          `Importación finalizada: ${savedCount} de ${preview?.rows.length} fichas añadidas. Errores de validación: ${invalidCount}. Errores al guardar: ${outcome.size - savedCount}.` : preview ?
            `Vista previa: ${validRows.length} para importar y ${invalidCount} con errores.` : ''}
      </p>
      {preview && (
        <div className="mt-4">
          <h3 className="wrap-anywhere text-sm font-bold">Archivo: {preview.fileName}</h3>
          <ul aria-label="Fichas del CSV" className="mt-2 divide-y divide-muted/20 rounded-lg border border-muted/20">
            {preview.rows.map(({ line, title, kind, genre, errors, entry }) => {
              const saveError = outcome?.get(line);
              return (
                <li key={line} className="grid gap-1 px-3 py-2 text-sm sm:grid-cols-2 sm:gap-4">
                  <div className="min-w-0 wrap-anywhere">
                    <span className="font-semibold">{title || 'Sin título'}</span>
                    <p className="text-muted">{[`Línea ${line}`, kind, genre].filter(Boolean).join(' · ')}</p>
                    {entry?.releaseEvents?.map(({ date, venue }) => <p key={`${date}@${venue}`} className="text-muted"><time dateTime={date}>{date}</time> · {venue}</p>)}
                  </div>
                  <div className="min-w-0 wrap-anywhere">
                    {errors.length ? <p className="text-highlight">Error: {errors.join(' ')}</p> : saveError ?
                      <p className="text-highlight">Error al guardar: {saveError}</p> :
                      <p className={outcome ? 'font-semibold text-highlight' : 'text-muted'}>{outcome ? 'Añadida al catálogo' : 'Lista para importar'}</p>}
                  </div>
                </li>
              );
            })}
          </ul>
          {!outcome && validRows.length > 0 && (
            <button type="button" disabled={phase !== 'idle'} onClick={() => void importTitles()} className="mt-4 min-h-11 rounded-lg bg-highlight px-4 text-sm font-bold text-canvas hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-60">
              {phase === 'importing' ? 'Importando…' : validRows.length === 1 ? 'Importar 1 ficha válida' : `Importar ${validRows.length} fichas válidas`}
            </button>
          )}
        </div>
      )}
    </section>
  );
}
