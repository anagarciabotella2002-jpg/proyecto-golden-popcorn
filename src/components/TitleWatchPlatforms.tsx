import hboMaxLogo from '../assets/platforms/hbo-max.svg';
import movistarLogo from '../assets/platforms/movistar.svg';
import netflixLogo from '../assets/platforms/netflix.svg';
import primeVideoLogo from '../assets/platforms/prime-video.svg';

const platformLogos = [
  { pattern: /^netflix\b/i, logo: netflixLogo },
  { pattern: /^(?:amazon\s+)?prime\s+video\b/i, logo: primeVideoLogo },
  { pattern: /^movistar\b/i, logo: movistarLogo },
  { pattern: /^(?:hbo\s+)?max\b/i, logo: hboMaxLogo },
];

export function TitleWatchPlatforms({ platforms }: { platforms: string[] }) {
  return (
    <section aria-labelledby="watch-heading" className="mt-6 border-t border-muted/20 pt-5 sm:mt-8">
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h2 id="watch-heading" className="font-serif text-xl font-bold">Dónde verla</h2>
        <span className="text-xs text-muted">España</span>
      </div>
      <ul className="mt-3 flex flex-wrap gap-2">
        {platforms.map((name) => {
          const logo = platformLogos.find(({ pattern }) => pattern.test(name.trim()))?.logo;
          return (
            <li key={name} className="flex min-h-11 max-w-full items-center gap-2 rounded-lg border border-muted/25 px-2.5 py-1.5 text-sm font-medium">
              <span className="grid size-7 shrink-0 place-items-center rounded bg-surface/60">
                {logo ? <img src={logo} alt="" width={20} height={20} className="size-5 object-contain" /> : (
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 text-muted">
                    <rect x="3" y="5" width="18" height="14" rx="3" />
                    <path d="m10 9 5 3-5 3z" />
                  </svg>
                )}
              </span>
              <span className="min-w-0 wrap-anywhere">{name}</span>
            </li>
          );
        })}
      </ul>
      <p className="mt-2 text-xs text-muted">La disponibilidad puede cambiar.</p>
    </section>
  );
}
