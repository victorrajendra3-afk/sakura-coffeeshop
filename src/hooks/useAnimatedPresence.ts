import { useEffect, useState } from 'react';
import { prefersReducedMotion } from '../utils/motion';

/**
 * Mengelola mount/unmount dengan fase transisi masuk & keluar (enter/exit)
 * agar pop-up dan drawer tetap teranimasi halus saat dibuka maupun ditutup.
 */
export function useAnimatedPresence(open: boolean, exitDurationMs = 220) {
  const [rendered, setRendered] = useState(open);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (open) {
      setRendered(true);
      if (prefersReducedMotion()) {
        setVisible(true);
        return;
      }
      let raf2 = 0;
      const raf1 = requestAnimationFrame(() => {
        raf2 = requestAnimationFrame(() => {
          setVisible(true);
        });
      });
      return () => {
        cancelAnimationFrame(raf1);
        cancelAnimationFrame(raf2);
      };
    }

    setVisible(false);
    if (prefersReducedMotion()) {
      setRendered(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setRendered(false);
    }, exitDurationMs);
    return () => window.clearTimeout(timer);
  }, [open, exitDurationMs]);

  return { rendered, visible };
}
