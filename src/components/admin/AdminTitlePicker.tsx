import { useMemo, useState } from 'react';
import type { CatalogTitle } from '../../data/featuredTitles';
import { normalizeTitle } from '../../data/normalizeTitle';

type AdminTitlePickerProps = {
  titles: CatalogTitle[];
  selectedId?: string;
  onSelect: (id: string | null) => void;
};

const collator = new Intl.Collator('es', { sensitivity: 'base', numeric: true });

export function AdminTitlePicker({ titles, selectedId, onSelect }: AdminTitlePickerProps) {
  const [query, setQuery] = useState('');
  const sortedTitles = useMemo(() => [...titles]
    .sort((a, b) => collator.compare(a.title, b.title) || collator.compare(a.kind, b.kind))
    .map((entry) => ({ entry, searchTitle: normalizeTitle(entry.title) })), [titles]);
  const searchQuery = normalizeTitle(query);
  const results = sortedTitles.filter(({ searchTitle }) => searchTitle.includes(searchQuery));

  return (
    <div className="mt-5">
      <div className="flex flex-wrap items-end gap-3">
        <label className="min-w-0 grow basis-52 text-sm font-semibold">
          Buscar ficha para editar
          <input
            type="search"
            value={query}
            autoComplete="off"
            onChange={(event) => setQuery(event.currentTarget.value)}
            placeholder="Busca por título, p. ej., La llegada"
            className="mt-1 block min-h-11 w-full rounded-lg border border-muted/50 bg-canvas px-3 py-2 font-normal placeholder:text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-highlight"
          />
        </label>
        <button
          type="button"
          className="min-h-11 rounded-lg border border-highlight/50 px-3 text-sm font-bold text-highlight hover:bg-canvas focus-visible:outline-2 focus-visible:outline-offset-2"
          onClick={() => onSelect(null)}
        >
          Añadir película o serie
        </button>
      </div>
      <p role="status" className="mt-3 text-sm text-muted">
        {titles.length === 0 ? 'Todavía no hay fichas en el catálogo.'
          : results.length === 0 ? 'No se encontraron fichas con ese título.'
            : results.length === 1 ? '1 ficha' : `${results.length} fichas`}
      </p>
      {results.length > 0 && (
        <ul aria-label="Fichas del catálogo" className="mt-2 max-h-48 divide-y divide-muted/20 overflow-y-auto rounded-lg border border-muted/20 bg-canvas">
          {results.map(({ entry: { id, title, kind } }) => (
            <li key={id}>
              <button
                type="button"
                aria-pressed={id === selectedId}
                onClick={() => onSelect(id)}
                className="flex min-h-11 w-full flex-wrap items-center justify-between gap-x-3 gap-y-1 px-3 py-2 text-left text-sm hover:bg-surface focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-highlight aria-pressed:bg-highlight/10 aria-pressed:text-highlight"
              >
                <span className="min-w-0 font-semibold wrap-anywhere">{title}</span>
                <span className="text-xs text-muted">{kind}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
