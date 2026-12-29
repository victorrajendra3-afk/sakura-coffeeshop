import React, { useEffect, useRef } from 'react';
import { isCoarsePointerDevice, prefersReducedMotion } from '../utils/motion';

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  rotation: number;
  rotationSpeed: number;
  flip: number;
  flipSpeed: number;
  swayPhase: number;
  swayAmp: number;
  opacity: number;
  spriteIdx: number;
  depth: number;
}

interface SakuraPetalsProps {
  enabled: boolean;
  /** Jeda sementara saat modal/drawer terbuka agar GPU fokus ke UI aktif */
  paused?: boolean;
}

const PETAL_PALETTES = [
  { base: '#FAD4DF', tip: '#F09BB3' },
  { base: '#FCE5EC', tip: '#F3B4C5' },
  { base: '#F7C2D1', tip: '#E489A4' },
  { base: '#FFF0F4', tip: '#F5C1CF' },
];

/**
 * Pra-render kelopak sakura ke offscreen canvas kecil satu kali saja
 * agar loop utama cukup memanggil drawImage (jauh lebih ringan di GPU HP).
 */
function createPetalSprites(): HTMLCanvasElement[] {
  const spriteSize = 44;
  const half = spriteSize / 2;
  const s = 17;

  return PETAL_PALETTES.map((palette) => {
    const offscreen = document.createElement('canvas');
    offscreen.width = spriteSize;
    offscreen.height = spriteSize;
    const octx = offscreen.getContext('2d');
    if (!octx) return offscreen;

    octx.translate(half, half);

    const grad = octx.createLinearGradient(0, -s, 0, s);
    grad.addColorStop(0, palette.base);
    grad.addColorStop(1, palette.tip);
    octx.fillStyle = grad;

    octx.beginPath();
    octx.moveTo(0, s * 0.92);
    octx.bezierCurveTo(
      -s * 0.95,
      s * 0.42,
      -s * 0.92,
      -s * 0.65,
      -s * 0.22,
      -s * 0.96
    );
    octx.lineTo(0, -s * 0.68);
    octx.lineTo(s * 0.22, -s * 0.96);
    octx.bezierCurveTo(
      s * 0.92,
      -s * 0.65,
      s * 0.95,
      s * 0.42,
      0,
      s * 0.92
    );
    octx.closePath();
    octx.fill();

    octx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    octx.lineWidth = 0.8;
    octx.beginPath();
    octx.moveTo(0, s * 0.72);
    octx.quadraticCurveTo(s * 0.08, 0, 0, -s * 0.55);
    octx.stroke();

    return offscreen;
  });
}

export const SakuraPetals: React.FC<SakuraPetalsProps> = ({
  enabled,
  paused = false,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const pointerRef = useRef<{ x: number; y: number; active: boolean }>({
    x: -999,
    y: -999,
    active: false,
  });

  useEffect(() => {
    if (!enabled || paused || prefersReducedMotion()) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isMobile = isCoarsePointerDevice();
    const sprites = createPetalSprites();
    const spriteBaseSize = 44;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    // Turunkan DPR khusus HP agar beban fill-rate GPU jauh lebih ringan
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      pointerRef.current = { x: e.clientX, y: e.clientY, active: true };
    };
    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    if (!isMobile) {
      window.addEventListener('pointermove', handlePointerMove, {
        passive: true,
      });
      window.addEventListener('pointerleave', handlePointerLeave);
    }

    const createPetal = (startRandomY: boolean): Petal => {
      const depth = 0.45 + Math.random() * 0.85;
      return {
        x: Math.random() * (width + 260) - 80,
        y: startRandomY ? Math.random() * height : -30 - Math.random() * 120,
        size: (8 + Math.random() * 9) * depth,
        speedY: (0.48 + Math.random() * 0.65) * depth,
        speedX: -(0.35 + Math.random() * 0.55) * depth,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.024,
        flip: Math.random() * Math.PI * 2,
        flipSpeed: 0.015 + Math.random() * 0.028,
        swayPhase: Math.random() * Math.PI * 2,
        swayAmp: (0.35 + Math.random() * 0.85) * depth,
        opacity: Math.min(0.86, 0.36 + depth * 0.44),
        spriteIdx: Math.floor(Math.random() * sprites.length),
        depth,
      };
    };

    const petalCount = isMobile ? 14 : 30;
    const petals: Petal[] = Array.from({ length: petalCount }, () =>
      createPetal(true)
    );

    let time = 0;
    let lastRender = performance.now();
    // Di HP, 30fps untuk kelopak latar sudah sangat halus dan hemat 50% beban GPU
    const minFrameMs = isMobile ? 32 : 0;

    const render = (now: number) => {
      if (document.hidden || pausedRef.current) {
        animationFrameId = 0;
        return;
      }

      if (minFrameMs > 0 && now - lastRender < minFrameMs) {
        animationFrameId = requestAnimationFrame(render);
        return;
      }

      const stepScale = Math.min((now - lastRender) / 16.67, 2.5);
      lastRender = now;
      time += 0.014 * stepScale;
      ctx.clearRect(0, 0, width, height);

      const windGust = Math.sin(time * 0.45) * 0.32 - 0.18;

      for (let i = 0; i < petals.length; i++) {
        const p = petals[i];
        p.swayPhase += 0.018 * stepScale;
        p.flip += p.flipSpeed * stepScale;
        p.rotation += p.rotationSpeed * stepScale;

        p.x +=
          (p.speedX + windGust * p.depth + Math.sin(p.swayPhase) * p.swayAmp) *
          stepScale;
        p.y += (p.speedY + Math.cos(p.swayPhase * 0.8) * 0.18) * stepScale;

        if (!isMobile && pointerRef.current.active) {
          const dx = p.x - pointerRef.current.x;
          const dy = p.y - pointerRef.current.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 14400 && distSq > 1) {
            const dist = Math.sqrt(distSq);
            const force = ((120 - dist) / 120) * 1.45;
            p.x += (dx / dist) * force;
            p.y += (dy / dist) * force * 0.55;
            p.rotation += 0.04 * force;
          }
        }

        if (p.y > height + 36 || p.x < -60) {
          const reset = createPetal(false);
          reset.x =
            Math.random() > 0.35
              ? Math.random() * (width + 180)
              : width + 20 + Math.random() * 80;
          reset.y =
            Math.random() > 0.35
              ? -24 - Math.random() * 60
              : Math.random() * (height * 0.45);
          petals[i] = reset;
        }

        const scaleY = 0.38 + Math.abs(Math.cos(p.flip)) * 0.62;
        const scaleX = 0.72 + Math.abs(Math.sin(p.flip * 0.7)) * 0.28;
        const drawScale = (p.size * 2.2) / spriteBaseSize;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(scaleX * drawScale, scaleY * drawScale);
        ctx.globalAlpha = p.opacity;
        ctx.drawImage(
          sprites[p.spriteIdx],
          -spriteBaseSize / 2,
          -spriteBaseSize / 2
        );
        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    const handleVisibility = () => {
      if (!document.hidden && !pausedRef.current && animationFrameId === 0) {
        lastRender = performance.now();
        animationFrameId = requestAnimationFrame(render);
      }
    };

    document.addEventListener('visibilitychange', handleVisibility);
    animationFrameId = requestAnimationFrame(render);

    return () => {
      if (animationFrameId !== 0) {
        cancelAnimationFrame(animationFrameId);
      }
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibility);
      if (!isMobile) {
        window.removeEventListener('pointermove', handlePointerMove);
        window.removeEventListener('pointerleave', handlePointerLeave);
      }
    };
  }, [enabled, paused]);

  if (!enabled) return null;

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-40 pointer-events-none"
      aria-hidden="true"
    />
  );
};
