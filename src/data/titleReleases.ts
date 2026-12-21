export type TitleRelease = { date: string; venue: string };

export const releaseVenues = ['Cines', 'Disney+', 'HBO Max', 'Netflix', 'Prime Video', 'Apple TV', 'Movistar Plus+', 'Filmin', 'SkyShowtime'] as const;
export const maxReleaseVenueLength = 60;
export const maxTitleReleases = 30;

export function releaseVenueKey(venue: string) {
  return venue.toLowerCase();
}

export function parseTitleReleases(input: readonly TitleRelease[]) {
  const releases: TitleRelease[] = [];
  const seen = new Set<string>();
  if (input.length > maxTitleReleases) throw new Error(`Puedes guardar hasta ${maxTitleReleases} estrenos por ficha.`);

  for (const [index, item] of input.entries()) {
    const date = item.date.trim();
    const venue = item.venue.trim().replace(/ +/g, ' ');
    const day = new Date(`${date}T00:00:00Z`);
    const label = `Estreno ${index + 1}`;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || date.startsWith('0000') || Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== date) {
      throw new Error(`${label}: introduce una fecha válida en formato AAAA-MM-DD.`);
    }
    if (!venue || venue.length > maxReleaseVenueLength || /[\u0000-\u001f\u007f@|]/.test(venue)) {
      throw new Error(`${label}: indica Cines o una plataforma válida (hasta ${maxReleaseVenueLength} caracteres, sin @ ni |).`);
    }
    const name = releaseVenueKey(venue);
    const key = `${date}@${name}`;
    if (seen.has(key)) throw new Error(`${label}: esa fecha y plataforma ya figuran en la ficha.`);
    seen.add(key);
    releases.push({ date, venue: releaseVenues.find((option) => releaseVenueKey(option) === name) ?? venue });
  }
  return releases;
}

export function isTitleReleaseList(value: unknown): value is TitleRelease[] {
  if (!Array.isArray(value) || !value.every((item) => item && typeof item.date === 'string' && typeof item.venue === 'string')) return false;
  try {
    parseTitleReleases(value);
    return true;
  } catch {
    return false;
  }
}
