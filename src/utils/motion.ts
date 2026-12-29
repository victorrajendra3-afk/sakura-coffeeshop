const activeRecoilAnimations = new WeakMap<HTMLElement, Animation>();

export function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function isCoarsePointerDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return (
    window.matchMedia('(hover: none), (pointer: coarse)').matches ||
    window.innerWidth < 768
  );
}

/**
 * Memicu micro-recoil gelas murni di GPU compositor thread via Web Animations API
 * tanpa forced synchronous layout reflow (tanpa membaca offsetWidth).
 */
export function triggerGlassRecoil(el: HTMLElement | null): void {
  if (!el || prefersReducedMotion() || typeof el.animate !== 'function') return;

  const prev = activeRecoilAnimations.get(el);
  if (prev) {
    prev.cancel();
  }

  const anim = el.animate(
    [
      { transform: 'translate3d(0, 0, 0) scale(1, 1)' },
      { transform: 'translate3d(0, 2.5px, 0) scale(0.992, 0.986)', offset: 0.3 },
      { transform: 'translate3d(0, -1px, 0) scale(1.003, 1.005)', offset: 0.65 },
      { transform: 'translate3d(0, 0, 0) scale(1, 1)' },
    ],
    {
      duration: 280,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
    }
  );

  activeRecoilAnimations.set(el, anim);
}
