import React, { useEffect, useRef } from 'react';

const INTERACTIVE = 'a, button, [data-cursor]';
/** Share of the remaining distance the ring covers per frame, and how far magnetic buttons lean */
const FOLLOW = 0.12;
const PULL = 0.2;

/**
 * Mouse effects: a dot on the pointer with a ring trailing it, a soft light on [data-glow] cards,
 * and [data-magnetic] buttons that lean toward the pointer. Off for touch and reduced motion.
 */
export function CursorEffects() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dot = dotRef.current;
    const ring = ringRef.current;
    if (!dot || !ring) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const mouse = { x: 0, y: 0 };
    const trail = { x: 0, y: 0 };
    let frame = 0;
    let visible = false;
    let magnet: HTMLElement | null = null;

    const setVisible = (value: boolean) => {
      visible = value;
      dot.dataset.visible = ring.dataset.visible = String(value);
    };
    const releaseMagnet = () => {
      if (magnet) magnet.style.translate = '';
      magnet = null;
    };

    const follow = () => {
      trail.x += (mouse.x - trail.x) * FOLLOW;
      trail.y += (mouse.y - trail.y) * FOLLOW;
      ring.style.translate = `${trail.x}px ${trail.y}px`;
      // Stop once the ring has caught up, so an idle page costs nothing
      const settled = Math.hypot(mouse.x - trail.x, mouse.y - trail.y) < 0.1;
      frame = settled ? 0 : requestAnimationFrame(follow);
    };

    const onMove = (event: PointerEvent) => {
      const target = event.target as Element | null;
      // An iframe swallows pointer events, so the ring would freeze at its edge
      if (event.pointerType !== 'mouse' || reducedMotion.matches || target?.tagName === 'IFRAME') {
        setVisible(false);
        releaseMagnet();
        return;
      }
      mouse.x = event.clientX;
      mouse.y = event.clientY;
      if (!visible) {
        Object.assign(trail, mouse);
        setVisible(true);
      }
      dot.style.translate = `${mouse.x}px ${mouse.y}px`;
      if (!frame) frame = requestAnimationFrame(follow);

      dot.dataset.hover = ring.dataset.hover = String(!!target?.closest(INTERACTIVE));

      const card = target?.closest<HTMLElement>('[data-glow]');
      if (card) {
        const box = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${mouse.x - box.left}px`);
        card.style.setProperty('--my', `${mouse.y - box.top}px`);
      }

      const nextMagnet = target?.closest<HTMLElement>('[data-magnetic]') ?? null;
      if (nextMagnet !== magnet) releaseMagnet();
      magnet = nextMagnet;
      if (magnet) {
        const box = magnet.getBoundingClientRect();
        const x = (mouse.x - box.left - box.width / 2) * PULL;
        const y = (mouse.y - box.top - box.height / 2) * PULL;
        magnet.style.translate = `${x}px ${y}px`;
      }
    };
    const onLeave = () => {
      setVisible(false);
      releaseMagnet();
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    window.addEventListener('pointerover', onMove, { passive: true });
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerover', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
      releaseMagnet();
    };
  }, []);

  return (
    <div aria-hidden="true">
      <div ref={ringRef} className="cursor cursor-ring" />
      <div ref={dotRef} className="cursor cursor-dot" />
    </div>
  );
}
