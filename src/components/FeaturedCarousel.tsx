import { useEffect, useState } from 'react';
import type { FeaturedEntry } from '../data/featuredTitles';
import { FeaturedTitle } from './FeaturedTitle';

const rotationInterval = 8000;

export function FeaturedCarousel({ titles, titleHeading = 'h1' }: { titles: FeaturedEntry[]; titleHeading?: 'h1' | 'h2' }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isSynopsisOpen, setIsSynopsisOpen] = useState(false);
  const [hasKeyboardFocus, setHasKeyboardFocus] = useState(false);
  const visibleIndex = activeIndex % titles.length;
  const activeTitle = titles[visibleIndex];

  useEffect(() => {
    if (isSynopsisOpen || hasKeyboardFocus || titles.length < 2) return;

    const timer = window.setInterval(() => {
      if (!document.hidden) setActiveIndex((index) => (index + 1) % titles.length);
    }, rotationInterval);

    return () => window.clearInterval(timer);
  }, [isSynopsisOpen, hasKeyboardFocus, titles.length]);

  return (
    <section
      aria-label="Destacados de la portada"
      aria-roledescription="carrusel"
      className="overflow-hidden rounded-3xl border border-muted/20 bg-surface"
      onFocusCapture={(event) => setHasKeyboardFocus(event.target.matches(':focus-visible'))}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasKeyboardFocus(false);
      }}
    >
      <div role="group" aria-roledescription="diapositiva" aria-label={`${visibleIndex + 1} de ${titles.length}`}>
        <FeaturedTitle key={activeTitle.id} entry={activeTitle} titleHeading={titleHeading} onSynopsisToggle={setIsSynopsisOpen} />
      </div>
    </section>
  );
}
