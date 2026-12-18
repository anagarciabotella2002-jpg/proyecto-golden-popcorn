import { useEffect, useState } from 'react';
import type { FeaturedEntry } from '../data/featuredTitles';
import { FeaturedTitle } from './FeaturedTitle';

const rotationInterval = 8000;

export function FeaturedCarousel({ titles }: { titles: FeaturedEntry[] }) {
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
      aria-labelledby="featured-heading"
      aria-roledescription="carrusel"
      onFocusCapture={(event) => setHasKeyboardFocus(event.target.matches(':focus-visible'))}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setHasKeyboardFocus(false);
      }}
    >
      <h1 id="featured-heading" className="mb-4 text-xl font-bold tracking-tight sm:text-2xl">Películas y series destacadas</h1>
      <div role="group" aria-roledescription="diapositiva" aria-label={`${visibleIndex + 1} de ${titles.length}`} className="overflow-hidden rounded-3xl border border-muted/20 bg-surface">
        <FeaturedTitle key={activeTitle.id} entry={activeTitle} onSynopsisToggle={setIsSynopsisOpen} />
      </div>
    </section>
  );
}
