export const maxDirectorLength = 160;

export function isDirector(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0 && value.trim().length <= maxDirectorLength;
}

export function isReleaseYear(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1000 && value <= 9999;
}

export function isLetterboxdRating(value: unknown): value is number {
  return typeof value === 'number' && value >= 0.5 && value <= 5 && Math.round(value * 100) / 100 === value;
}
