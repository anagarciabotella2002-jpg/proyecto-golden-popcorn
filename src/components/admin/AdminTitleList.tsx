import { useMemo, useState } from 'react';
import { getTitlePoster, type CatalogTitle } from '../../data/featuredTitles';
import { normalizeTitle } from '../../data/normalizeTitle';

type AdminTitleListProps = {
  titles: CatalogTitle[];
  onEdit: (id: string) => void;
  onNew: () => void;
  onRemove: (entry: CatalogTitle) => void;
  removingId: string | null;
};

const collator = new Intl.Collator('es', { sensitivity: 'base', numeric: true });
const fieldClass = 'mt-1 block min-h-11 w-full rounded-lg border border-muted/50 bg-canvas px-3 py-2 font-normal placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight';
const buttonClass = 'inline-flex min-h-11 items-center justify-center rounded-lg border px-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight disabled:opacity-60';

function TitleRow({ entry, removingId, onEdit, onRemove }: Pick<AdminTitleListProps, 'removingId' | 'onEdit' | 'onRemove'> & { entry: CatalogTitle }) {
  const poster = getTitlePoster(entry);

  return (
    <li className="grid grid-cols-[3.5rem_minmax(0,1fr)] items-center gap-x-3 gap-y-2 rounded-xl border border-muted/20 bg-canvas p-3 sm:grid-cols-[3.5rem_minmax(0,1fr)_auto] sm:gap-x-4">
      {poster ? (
        <img src={poster} alt="" width={56} height={84} loading="lazy" className="aspect-[2/3] w-full rounded-md bg-surface object-cover ring-1 ring-muted/20" />
      ) : (
        <span aria-hidden="true" className="grid aspect-[2/3] w-full place-items-center rounded-md bg-surface text-lg font-bold text-highlight ring-1 ring-muted/20">{Array.from(entry.title)[0]}</span>
      )}
      <div className="min-w-0 wrap-anywhere">
        <h3 className="font-bold">{entry.title}</h3>
        <p className="mt-0.5 text-sm text-muted"><span className="font-semibold text-highlight">{entry.kind}</span> <span aria-hidden="true">·</span> {entry.genre}</p>
        {entry.director && <p className="mt-0.5 text-sm text-muted">Dirección: {entry.director}</p>}
      </div>
      <div className="col-start-2 flex flex-wrap gap-2 sm:col-start-3 sm:row-start-1 sm:justify-end">
        <button type="button" aria-label={`Editar ${entry.title}`} disabled={removingId !== null} onClick={() => onEdit(entry.id)} className={`${buttonClass} border-highlight/50 text-highlight hover:bg-highlight/10`}>
          Editar
        </button>
        <button type="button" aria-label={`Eliminar ${entry.title}`} disabled={removingId !== null} onClick={() => onRemove(entry)} className={`${buttonClass} border-red-400/40 text-red-200 hover:bg-action/15`}>
          {removingId === entry.id ? 'Eliminando…' : 'Eliminar'}
        </button>
      </div>
    </li>
  );
}

export function AdminTitleList({ titles, onEdit, onNew, onRemove, removingId }: AdminTitleListProps) {
  const [query, setQuery] = useState('');
  const [genre, setGenre] = useState('');
  const { entries, genres } = useMemo(() => {
    const genres = new Map<string, string>();
    const entries = [...titles]
      .sort((a, b) => collator.compare(a.title, b.title) || collator.compare(a.kind, b.kind))
      .map((entry) => {
        const genreIds = entry.genre.split(',').map((part) => part.trim()).filter(Boolean).map((label) => {
          const id = normalizeTitle(label);
          if (!genres.has(id)) genres.set(id, label);
          return id;
        });
        return { entry, genreIds, searchText: normalizeTitle(`${entry.title} ${entry.director ?? ''}`) };
      });
    return { entries, genres };
  }, [titles]);
  const activeGenre = genres.has(genre) ? genre : '';
  const searchTerms = normalizeTitle(query).split(' ').filter(Boolean);
  const results = entries.filter(({ genreIds, searchText }) => (!activeGenre || genreIds.includes(activeGenre))
    && searchTerms.every((term) => searchText.includes(term)));

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-end gap-3">
        <label className="min-w-0 grow basis-52 text-sm font-semibold">
          Buscar por título o autoría
          <input type="search" value={query} autoComplete="off" onChange={(event) => setQuery(event.currentTarget.value)} placeholder="Ej.: Whiplash o Damien Chazelle" className={fieldClass} />
        </label>
        <label className="min-w-0 grow basis-40 text-sm font-semibold sm:grow-0">
          Género
          <select value={activeGenre} onChange={(event) => setGenre(event.currentTarget.value)} className={fieldClass}>
            <option value="">Todos los géneros</option>
            {[...genres].sort((a, b) => collator.compare(a[1], b[1])).map(([id, label]) => <option key={id} value={id}>{label}</option>)}
          </select>
        </label>
        <button type="button" disabled={removingId !== null} onClick={onNew} className={`${buttonClass} border-transparent bg-highlight text-canvas hover:bg-highlight/85`}>
          Nueva película o serie
        </button>
      </div>
      <p role="status" className="mt-4 text-sm text-muted">
        {titles.length === 0 ? 'Todavía no hay fichas en el catálogo.'
          : results.length === 0 ? 'Ninguna ficha coincide con la búsqueda y el género seleccionados.'
            : results.length === 1 ? '1 ficha' : `${results.length} fichas`}
      </p>
      {results.length > 0 && (
        <ul aria-label="Fichas del catálogo" className="mt-2 grid gap-2">
          {results.map(({ entry }) => <TitleRow key={entry.id} entry={entry} removingId={removingId} onEdit={onEdit} onRemove={onRemove} />)}
        </ul>
      )}
    </div>
  );
}
