export const titlePathPrefix = '/titulo/';

export function getTitlePath(id: string) {
  return `${titlePathPrefix}${encodeURIComponent(id)}`;
}

export function getTitleId(pathname: string) {
  if (!pathname.startsWith(titlePathPrefix)) return undefined;

  const segment = pathname.slice(titlePathPrefix.length).replace(/\/$/, '');
  if (!segment || segment.includes('/')) return undefined;

  try {
    return decodeURIComponent(segment);
  } catch {
    return undefined;
  }
}
