import { useState } from 'react';

export function ProfileAvatar({ url, name, className }: { url?: string; name: string; className: string }) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const initials = name.split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0] ?? '').join('').toLocaleUpperCase('es');

  return (
    <span aria-hidden="true" className={`grid shrink-0 place-items-center overflow-hidden rounded-full bg-canvas font-bold text-highlight ring-1 ring-highlight/40 ${className}`}>
      {url && url !== failedUrl ? (
        <img src={url} alt="" className="size-full object-cover" onError={() => setFailedUrl(url)} />
      ) : initials || (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="size-1/2">
          <circle cx="12" cy="8" r="3" />
          <path d="M5 20v-1a7 5 0 0 1 14 0v1" />
        </svg>
      )}
    </span>
  );
}
