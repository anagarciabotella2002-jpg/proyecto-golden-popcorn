import type { FeaturedEntry } from './featuredTitles';
import { normalizeTitle } from './normalizeTitle';
import { parseTitleReleases } from './titleReleases';

export const maxCsvBytes = 1024 * 1024;
export const maxCsvTitles = 100;

const textFields = [
  ['titulo', 120, 'Título'],
  ['genero', 80, 'Género'],
  ['descripcion', 280, 'Descripción breve'],
  ['sinopsis', 2000, 'Sinopsis'],
] as const;
const requiredColumns = ['titulo', 'tipo', 'genero', 'descripcion', 'sinopsis'] as const;
const optionalColumns = ['reparto', 'plataformas', 'estrenos'] as const;

export const catalogCsvTemplate = '\uFEFF' + [
  [...requiredColumns, ...optionalColumns].join(';'),
  'El faro de invierno;Película;Drama;Una guardiana recibe una llamada inesperada.;Una guardiana debe decidir si abandona el faro durante una tormenta.;Ana Martín|Luis Vega;;2026-01-10@Cines|2026-03-15@Filmin',
  'Cartas del mañana;Serie;Ciencia ficción;Un grupo recibe cartas del futuro.;Cada episodio sigue a una persona que debe decidir si cambia lo que ha leído.;;;2026-02-20@Disney+',
].join('\r\n') + '\r\n';

type CsvRecord = { line: number; cells: string[]; error?: string };
type TitleDraft = Omit<FeaturedEntry, 'id'>;

export type CatalogCsvRow = {
  line: number;
  title: string;
  kind: string;
  genre: string;
  errors: string[];
  entry?: TitleDraft;
};

// Los saltos dentro de comillas forman parte del campo, pero cuentan para localizar errores.
function readRecords(source: string, separator: string) {
  const records: CsvRecord[] = [];
  let line = 1;
  let start = 1;
  let cells: string[] = [];
  let value = '';
  let state: 'plain' | 'quoted' | 'closed' = 'plain';
  let error: string | undefined;

  function finishField() {
    cells.push(value.trim());
    value = '';
    state = 'plain';
  }

  function finishRecord() {
    finishField();
    if (error || cells.some(Boolean)) {
      if (records.length > maxCsvTitles) throw new Error(`El CSV admite hasta ${maxCsvTitles} fichas por archivo.`);
      records.push({ line: start, cells, error });
    }
    cells = [];
    error = undefined;
  }

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    if (character === '\r' || character === '\n') {
      if (character === '\r' && source[index + 1] === '\n') index += 1;
      line += 1;
      if (state === 'quoted') value += '\n';
      else {
        finishRecord();
        start = line;
      }
    } else if (state === 'quoted') {
      if (character !== '"') value += character;
      else if (source[index + 1] === '"') {
        value += '"';
        index += 1;
      } else state = 'closed';
    } else if (character === separator) finishField();
    else if (character === '"' && state === 'plain' && !value && !error) state = 'quoted';
    else {
      if (character === '"' || (state === 'closed' && character.trim())) {
        error = 'Hay comillas fuera de lugar. Encierra el campo completo entre comillas dobles y escribe "" para una comilla literal.';
      }
      value += character;
    }
  }

  if (state === 'quoted') error = 'Hay un campo con comillas sin cerrar. Revisa esta línea y las siguientes.';
  finishRecord();
  return records;
}

function titleKey(title: string, kind: FeaturedEntry['kind']) {
  return `${kind}:${normalizeTitle(title)}`;
}

function readList(value: string) {
  return [...new Set(value.split(/[|\n]/).map((item) => item.trim()).filter(Boolean))];
}

export function previewCatalogCsv(text: string, titles: readonly Pick<FeaturedEntry, 'title' | 'kind'>[]): CatalogCsvRow[] {
  const source = text.replace(/^\uFEFF/, '');
  const firstLine = source.split(/\r\n|\n|\r/).find((line) => line.trim());
  const [header, ...records] = readRecords(source, firstLine?.includes(';') ? ';' : ',');
  if (!header) throw new Error('El CSV está vacío. Descarga la plantilla para empezar.');
  if (header.error) throw new Error(`Línea ${header.line} (encabezados): ${header.error}`);

  const columns = header.cells.map(normalizeTitle);
  const allowedColumns: readonly string[] = [...requiredColumns, ...optionalColumns];
  const missing = requiredColumns.filter((column) => !columns.includes(column));
  if (missing.length) throw new Error(`Faltan columnas obligatorias: ${missing.join(', ')}.`);
  if (columns.some((column) => !allowedColumns.includes(column))) throw new Error('Hay columnas desconocidas. Usa los encabezados de la plantilla.');
  if (new Set(columns).size !== columns.length) throw new Error('Hay columnas repetidas en los encabezados del CSV.');
  if (!records.length) throw new Error('El CSV no contiene fichas debajo de los encabezados.');

  const existing = new Set(titles.map(({ title, kind }) => titleKey(title, kind)));
  const accepted = new Map<string, number>();

  return records.map(({ cells, line, error }) => {
    const read = (column: string) => cells[columns.indexOf(column)] ?? '';
    const title = read('titulo');
    const genre = read('genero');
    const type = read('tipo');
    const normalizedType = normalizeTitle(type);
    const kind = normalizedType === 'pelicula' ? 'Película' : normalizedType === 'serie' ? 'Serie' : undefined;
    const errors: string[] = [];
    const row: CatalogCsvRow = { line, title, kind: kind ?? type, genre, errors };

    if (error) errors.push(error);
    else if (cells.length !== columns.length) errors.push(`Se esperaban ${columns.length} columnas y se encontraron ${cells.length}.`);
    if (errors.length) return row;

    for (const [column, limit, label] of textFields) {
      const value = read(column);
      if (!value) errors.push(`${label}: campo obligatorio.`);
      else if (value.length > limit) errors.push(`${label}: máximo ${limit} caracteres.`);
    }
    if (!kind) errors.push('Tipo: escribe Película o Serie.');
    for (const [column, label, limit] of [['reparto', 'Reparto', 2000], ['plataformas', 'Plataformas', 2000], ['estrenos', 'Estrenos', 2200]] as const) {
      if (read(column).length > limit) errors.push(`${label}: máximo ${limit} caracteres.`);
    }
    if (cells.some((cell) => cell.includes('\0'))) errors.push('La fila contiene un carácter no válido.');
    if (errors.length || !kind) return row;

    let releaseEvents;
    try {
      releaseEvents = parseTitleReleases(read('estrenos').split(/[|\n]/).map((item) => item.trim()).filter(Boolean).map((item) => {
        const [date, venue, ...extra] = item.split('@');
        if (venue === undefined || extra.length) throw new Error('Usa AAAA-MM-DD@Plataforma y separa los estrenos con |.');
        return { date, venue };
      }));
    } catch (reason) {
      errors.push(`Estrenos: ${reason instanceof Error ? reason.message : 'Revisa las fechas y plataformas.'}`);
      return row;
    }

    const key = titleKey(title, kind);
    const first = accepted.get(key);
    if (existing.has(key)) errors.push('Ya existe una ficha con este título y tipo en el catálogo.');
    else if (first !== undefined) errors.push(`Este título y tipo ya aparecen en la línea ${first}.`);
    else {
      accepted.set(key, line);
      row.entry = {
        title, kind, genre, teaser: read('descripcion'), synopsis: read('sinopsis'), featured: false,
        castMembers: readList(read('reparto')), watchPlatforms: readList(read('plataformas')),
        releaseEvents: releaseEvents.length ? releaseEvents : undefined,
      };
    }
    return row;
  });
}
