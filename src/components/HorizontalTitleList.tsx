import { useRef, type PointerEvent, type ReactNode } from 'react';

export function HorizontalTitleList({ labelledBy, className, children }: { labelledBy: string; className: string; children: ReactNode }) {
  const drag = useRef<{ pointerId: number; startX: number; startScroll: number } | null>(null);
  const didDrag = useRef(false);

  function startDrag(event: PointerEvent<HTMLUListElement>) {
    didDrag.current = false;
    const list = event.currentTarget;
    if (event.pointerType !== 'mouse' || event.button !== 0 || list.scrollWidth <= list.clientWidth) return;
    drag.current = { pointerId: event.pointerId, startX: event.clientX, startScroll: list.scrollLeft };
  }

  function moveDrag(event: PointerEvent<HTMLUListElement>) {
    const active = drag.current;
    if (!active || active.pointerId !== event.pointerId) return;

    const distance = event.clientX - active.startX;
    if (!didDrag.current && Math.abs(distance) < 6) return;
    didDrag.current = true;
    event.currentTarget.scrollLeft = active.startScroll - distance;
  }

  function stopDrag() {
    drag.current = null;
  }

  return (
    <ul
      aria-labelledby={labelledBy}
      tabIndex={0}
      className={`horizontal-title-list overflow-x-auto select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-highlight ${className}`}
      onPointerDown={startDrag}
      onPointerMove={moveDrag}
      onPointerUp={stopDrag}
      onPointerCancel={stopDrag}
      onPointerLeave={stopDrag}
      onDragStart={(event) => event.preventDefault()}
      onClickCapture={(event) => {
        // El gesto no debe abrir una ficha al soltar.
        if (!didDrag.current || event.detail === 0) return;
        event.preventDefault();
        event.stopPropagation();
      }}
    >
      {children}
    </ul>
  );
}
